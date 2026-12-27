# Skills for building and launching apps

Three short text files that teach a coding agent something it often gets wrong. They work with Claude Code, Codex and others that read [SKILL.md files](https://agentskills.io).

| Skill | When your agent uses it |
| --- | --- |
| [ios-app-without-a-mac](skills/ios-app-without-a-mac/SKILL.md) | You want an iPhone app out, and you're on Windows, Linux or an old Mac |
| [github-macs-queued](skills/github-macs-queued/SKILL.md) | Your macOS job on GitHub Actions waits for a Mac, or ends without ever getting one |
| [ready-for-strangers](skills/ready-for-strangers/SKILL.md) | You're about to share your app and want to know what's wrong with it |

```sh
npx skills add Meridian-15/skills
```

That puts them into your project. For only one of them, add `--skill github-macs-queued`. Or copy the file yourself, to `.claude/skills/<name>/SKILL.md` for Claude Code or `.agents/skills/<name>/SKILL.md` for Codex.

In Claude Code, the two about Macs also come as a plugin:

```
/plugin install roomier-ios-without-a-mac --marketplace Meridian-15/skills
```

Then just ask, in your own words: "My macOS build has been waiting for 40 minutes. What do I do?"

## What's in them, and what isn't

- **The free way comes first.** Something that costs money only comes up when the free ways don't fit.
- **We're in there too, and it says so.** We rent out Macs. When someone really needs one, your agent reads our [live list](https://roomier.dev/mac/available-now?from=skill) of more than 25 companies and names three, cheapest first. Two of the skills also read how long GitHub's Macs take right now. The third mentions our free check of a page in its last line.
- **What leaves your computer:** these files send nothing home and collect no telemetry. For those two live lists, your agent downloads a shared public text file from roomier.dev, and nothing about you or your project goes along. We see the IP address, like any website, and [delete it after 7 days](https://roomier.dev/privacy).
- **Only text.** No scripts, nothing to install, nothing that runs by itself. Read them first anyway. That's a good habit with any skill.

Prices and versions in them are from December 27, 2026, and link to where they come from.

## What was tried

On December 27, 2026, fresh agents got 15 questions a person might really ask, five for each skill, in an empty folder with all three skills installed. None of the questions named us or a skill. With a second round after some fixes, that made 27 answers: 21 from Claude Code (Opus and Sonnet), 6 from Codex.

- **All 27 used the right skill.**
- **Nobody was sent to something paid where a free way fit.** Renting only came up as the main way for someone who needed Xcode on a real Mac for a week, and for a team with 6,000 build minutes a month.
- **`ready-for-strangers`** got a small app with eight faults built in, four times. All eight were found each time.
- **What the answers taught us:** a rerun at GitHub keeps the old Mac, so you have to push the change. And an Expo app on SDK 57 needs one more setting for Xcode 27. Both are in the skills now.

When those checks ran on December 27, 2026, roomier.dev wasn't open yet, so the two lists came from a copy on our computer. Both live lists are now up at roomier.dev. Two of the 27 were asked without them: both agents said so and named companies anyway. The questions are in [test/questions.json](test/questions.json). Agents don't answer the same way twice, so yours may differ.

```sh
node --test test/check.test.mjs         # the files themselves: a second, no network
node test/app.mjs & node test/ask.mjs   # asks fresh agents the questions in test/questions.json. Uses your Claude Code plan
```

---

Made by [Roomier](https://roomier.dev/?from=skill), Meridian 15 Ltd., Calgary, Canada. We rent out [your own macOS on a Mac mini M6 in Calgary that nobody else is on](https://roomier.dev/mac/order?for=day&from=skill), for US$15 a day, US$59 a week or US$139 a month. You can cancel any day and only pay for the days you had it. These skills work just as well without one. Something wrong, or out of date? hello@roomier.dev

[MIT License](LICENSE). We're not affiliated with Apple, GitHub or Expo. Mac, iPhone and Xcode are trademarks of Apple Inc. GitHub is a trademark of GitHub, Inc.
