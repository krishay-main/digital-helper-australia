# Digital Helper: Australia pack

The Australia part of [Digital Helper](https://github.com/krishay-main/digital-helper): the words, colours, phone numbers, scam warning signs and examples that the app shows to people whose home country is Australia.

**This repo is Krishay's.** Only Krishay can change it. Kairo and the main app can read it.

## What's in here

```
src/index.ts         the pack itself: G'day, English (Australia), 000, IDCARE 1800 595 160, AUD, data in ap-southeast-2
test/pack.test.ts    checks the pack is complete, the scam checker agrees with every example, and demo contacts are never dialled
```

The pack follows the `CountryPack` contract from the main app's shared code (`packages/core`).
The tests use that shared code too, so `pnpm install` fetches it from the main app's repo.

## Check it

Needs Node 22 and pnpm 10.

```sh
pnpm install
pnpm test        # 7 tests
pnpm typecheck
```

## How the app gets this pack

The main app lists this repo as a package in `apps/mobile/package.json`, pinned to one exact commit:

```json
"@digital-helper/country-au": "github:krishay-main/digital-helper-australia#<commit id>"
```

So a change here reaches the app only when you choose to send it:

1. Change `src/index.ts` here. The **CI** check runs the tests; wait for it to go green.
2. In the main app, put the new commit id after the `#` in `apps/mobile/package.json`, run `pnpm install`, and open a pull request.

Easiest: ask Claude to "send the latest Australia pack to the app".
