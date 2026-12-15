# Digital Helper: Australia pack

The Australia part of the Digital Helper app: the words, colours, phone numbers, scam warning signs and examples that the app shows to people whose home country is Australia.

**This repo is Krishay's.** Only Krishay can change it. It is public, so anyone can read it, including Kairo and the app.

## What's in here

```
src/index.ts              the pack itself: G'day, English (Australia), 000, IDCARE 1800 595 160, AUD, data in ap-southeast-2
test/pack.test.ts         checks the pack is complete, has reviewed scam and safe examples, and demo contacts are never dialled
contract/countryPack.ts   a copy of the app's CountryPack contract, used only for the checks here
```

The pack fills in the `CountryPack` contract from the app's shared code (`@digital-helper/core`). It only uses the contract's types, so it needs nothing else at runtime.

This repo stands on its own: its checks use the copy in `contract/`, so they never need access to the app's repo.
The app's own checks test this pack against the real, current contract, and check that the app's scam checker agrees with every example in `sampleMessages`.
If the app changes the contract, copy its new `packages/core/src/countryPack.ts` over `contract/countryPack.ts`.

## Check it

Needs Node 22 and pnpm 10.

```sh
pnpm install
pnpm test        # 4 tests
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
