// node --test. Every skill can be loaded, is only text, and names more than one company.
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const root = new URL('../skills/', import.meta.url), names = readdirSync(root)
const read = name => readFileSync(new URL(`${name}/SKILL.md`, root), 'utf8')

for (const name of names) test(name, () => {
  assert.deepEqual(readdirSync(new URL(`${name}/`, root)), ['SKILL.md'], 'one text file and nothing to run')
  const text = read(name), [, head] = /^---\n([\s\S]+?)\n---\n/.exec(text), field = key => new RegExp(`^${key}: (.+)$`, 'm').exec(head)?.[1] ?? ''
  assert.equal(field('name'), name)
  assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/)
  assert.ok(field('description').length > 60 && field('description').length <= 1024)
  assert.match(field('description'), /Use when/)
  assert.equal(field('license'), 'MIT')
  assert.ok(text.split('\n').length < 200)
  assert.doesNotMatch(text, /[\u2014\u200b-\u200f\u202a-\u202e]|<!--|\| *(ba|z)?sh\b|npm (i|install) (-g|--global)|eval /, 'nothing hidden, and nothing that runs a stranger\'s script')
  // Where a rented Mac comes up, ours is one of several, and it says whose list it is.
  if (/rent/i.test(text) && /available-now/.test(text)) {
    for (const other of ['MacRun', 'MacinCloud', 'MacStadium', 'Scaleway']) assert.match(text, new RegExp(other))
    assert.match(text, /Roomier keeps it, and rents out Macs too/)
    assert.ok(text.indexOf('available-now') > text.length * 0.5, 'renting comes last')
  }
})
