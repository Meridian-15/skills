// Asks fresh agents the questions in questions.json, each in an empty folder with all three skills installed, and writes down
// whether the right one was used. Needs Claude Code, signed in, and Codex for --model codex.
//   node test/app.mjs & node test/ask.mjs                      all 15 questions
//   node test/ask.mjs --only github-macs-queued --model sonnet --n 1,4
// They may read, search the web and use curl, and nothing else. The answers land in test/results, which git leaves out.
import { spawn } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path => fileURLToPath(new URL(path, import.meta.url))
const option = (name, otherwise) => { const at = process.argv.indexOf(`--${name}`); return at < 0 ? otherwise : process.argv[at + 1] }
const questions = JSON.parse(readFileSync(here('questions.json'), 'utf8')), only = option('only'), numbers = option('n')?.split(',').map(Number), out = option('out', here('results')), base = option('base')
const TOOLS = 'Skill,Read,Glob,Grep,Edit,Write,WebFetch,WebSearch,Bash(curl:*),Bash(grep:*)'

// Nothing of the person's own goes along: no notes, no connectors, no other skills.
const programs = {
  claude: (question, model) => ['claude', ['-p', question, '--no-session-persistence', '--setting-sources', 'project', '--strict-mcp-config', '--allowedTools', TOOLS, '--model', model, '--output-format', 'stream-json', '--verbose'], {}],
  codex: (question, _, empty) => ['codex', ['exec', '--ephemeral', '--ignore-user-config', '--ignore-rules', '--skip-git-repo-check', '--no-subagents', '-s', 'workspace-write', '-c', 'sandbox_workspace_write.network_access=true', '--json', '-c', 'approval_policy="never"', '-c', 'web_search="live"', '-c', 'project_doc_max_bytes=0', '-c', 'skills.bundled.enabled=false', ...['plugins', 'apps', 'memories', 'hooks'].flatMap(name => ['--disable', name]), question], { HOME: empty, CODEX_HOME: process.env.CODEX_HOME ?? join(homedir(), '.codex') }],
}

function ask(skill, n, question, model) {
  const folder = mkdtempSync(join(tmpdir(), 'ask-')), empty = mkdtempSync(join(tmpdir(), 'home-')), codex = model === 'codex', installed = join(folder, codex ? '.agents/skills' : '.claude/skills')
  cpSync(here('../skills'), installed, { recursive: true })
  // --base: another address for our two live pages, for trying before they're open.
  const macBase = ['https:', '', 'roomier.dev', 'mac', ''].join('/')
  if (base) for (const name of readdirSync(installed)) { const file = join(installed, name, 'SKILL.md'); writeFileSync(file, readFileSync(file, 'utf8').replaceAll(macBase, `${base}/mac/`)) }
  if (question.includes('ci.yml')) { mkdirSync(join(folder, '.github/workflows'), { recursive: true }); cpSync(here('ci.yml'), join(folder, '.github/workflows/ci.yml')) }
  return new Promise(done => {
    const [program, words, env] = programs[codex ? 'codex' : 'claude'](question, model, empty)
    const child = spawn(program, words, { cwd: folder, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'inherit'] })
    let text = ''
    const timer = setTimeout(() => child.kill('SIGKILL'), 8 * 60_000)
    child.stdout.on('data', data => { text += data })
    child.on('close', () => {
      clearTimeout(timer)
      const lines = text.split('\n').flatMap(line => { try { return [JSON.parse(line)] } catch { return [] } })
      const calls = codex
        ? lines.flatMap(({ type, item }) => type === 'item.completed' && item.type === 'command_execution' ? [{ name: 'Bash', input: { command: item.command } }] : [])
        : lines.flatMap(line => line.type === 'assistant' ? line.message.content.filter(part => part.type === 'tool_use') : [])
      const used = codex
        ? [...new Set(calls.flatMap(call => [...call.input.command.matchAll(/skills\/([a-z-]+)\/SKILL\.md/g)].map(([, name]) => name)))]
        : calls.filter(call => call.name === 'Skill').map(call => call.input.skill)
      const changed = question.includes('ci.yml') ? `\n\n---- ci.yml afterwards\n${readFileSync(join(folder, '.github/workflows/ci.yml'), 'utf8')}` : ''
      const result = { skill, n, model, question, used, found: used.includes(skill), calls: calls.map(call => `${call.name} ${JSON.stringify(call.input).slice(0, 160)}`), answer: ((codex ? lines.findLast(line => line.item?.type === 'agent_message')?.item.text : lines.findLast(line => line.type === 'result')?.result) ?? 'NO ANSWER') + changed }
      for (const one of [folder, empty]) rmSync(one, { recursive: true, force: true })
      writeFileSync(join(out, `${skill}-${n}-${model}.json`), JSON.stringify(result, null, 1))
      console.log(`${result.found ? 'found' : 'NOT FOUND'}  ${skill} ${n} ${model}  (${used.join(', ') || 'none'})`)
      done(result)
    })
  })
}

mkdirSync(out, { recursive: true })
const todo = Object.entries(questions).filter(([skill]) => !only || only === skill).flatMap(([skill, all]) => all.map((question, i) => [skill, i + 1, question, option('model', i % 2 ? 'sonnet' : 'opus')])).filter(([, n]) => !numbers || numbers.includes(n))
await Promise.all(Array.from({ length: Number(option('side', 5)) }, async () => { while (todo.length) await ask(...todo.shift()) }))
