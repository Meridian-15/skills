# iOS without a Mac

You're on Windows or Linux and want an iPhone app out. Or your macOS build has been waiting at GitHub for 40 minutes. This plugin teaches Claude what to do then, in two short text files.

| Skill | When Claude uses it |
| --- | --- |
| ios-app-without-a-mac | You want to build, sign, try out or publish an iPhone, iPad or Mac app, and you have no Mac or one that's too old for Xcode 27 |
| github-macs-queued | Your macOS job on GitHub Actions waits for a runner, or ends without ever getting one |

```
/plugin install roomier-ios-without-a-mac --marketplace Meridian-15/skills
```

Then just ask, in your own words:

- "I built this Expo app on Windows. How do I get it into the App Store?"
- "My macOS build has been waiting for 40 minutes. What do I do?"
- "Do I need to buy a Mac for this, or can I rent one for a few days?"

## What it does

- **It looks at your project first** and picks the one way that fits: Expo's build service, Codemagic, GitHub Actions or something else. With the first command and what it costs.
- **The free way comes first.** Renting a Mac only comes up when a build in the cloud can't do it.
- **It knows who has a Mac to rent right now.** Then Claude reads a [live list](https://roomier.dev/mac/available-now?from=skill) of more than 25 companies and names three, cheapest first. It orders nothing.

## Who made it

Roomier, by Meridian 15 Ltd. in Calgary, Canada. We keep that list and rent out Macs too. The skills say so when it comes up.

## What leaves your computer

Only text files are in here: no scripts, no server, nothing that runs by itself, no telemetry. For the live list, and for how long GitHub's Macs take right now, Claude downloads a public text file from roomier.dev. Nothing about you or your project goes along. We see the IP address, like any website, and [delete it after 7 days](https://roomier.dev/privacy).

If you pick a build in the cloud, your project goes to the service you picked, such as Expo, Codemagic or GitHub, through its own tool and your own account there. Nothing of it comes to us.

Prices and versions in the files are from December 27, 2026, and link to where they come from.

Something wrong, or out of date? hello@roomier.dev

MIT License. Not affiliated with Apple, GitHub, Expo or Codemagic. Mac, iPhone and Xcode are trademarks of Apple Inc.
