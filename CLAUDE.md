# Market Game

A single-player desktop game that simulates a stock market. The player starts with cash and tries to grow it by trading. The game runs in real time: prices keep moving while the player decides what to do. The market is fictional: no real market data, brokerages, or real money.

## How we work together

The user writes the code by default, to keep their coding skills sharp. Claude reviews and gives hints.

- Don't write or edit game code unless the user hands over that feature. A handover covers only that feature.
- When the user is stuck, start with a hint or a question. Show a full solution only if they ask for one.
- When reviewing, point out problems and explain why they matter, but let the user make the fixes.

## Current milestone: 1, a small tradable market

In scope:
- A handful of fictional companies whose stock prices change over time
- The player can buy and sell shares
- The player can see their cash, holdings, and total portfolio value

Not in scope yet: bonds, high-yield savings accounts (HYSA), CDs, market events, and detailed company behavior. These are planned for later. Don't build them or add abstractions for them unless asked.

## Stack

- Electron. The main-process entry point is `src/main.ts`.
- TypeScript in strict mode. Source is in `src/`; `tsc` compiles it to `dist/`, which is git-ignored. Never edit `dist/`.
- Write `import` / `export`. The compiled output is CommonJS.
- Ask before adding a dependency or a framework

## Commands

- `npm install`: install dependencies
- `npm run typecheck`: check types without building
- `npm run build`: compile to `dist/`
- `npm start`: build, then launch the app. It keeps running until it is closed.
- `npm test`: run the Vitest tests in `src/` once. Test files are named `*.test.ts`.

## Branches and versions

- `main` is the only long-lived branch. It can be unfinished, but it must always run.
- Do work on short-lived branches from `main`, and merge them back through a pull request.
- Name branches `type/short-description`, using `feature/`, `fix/`, `refactor/`, `chore/`, or `docs/`. Example: `feature/buy-shares`.
- Mark releases with an annotated tag on `main`. Milestone 1 will be `v0.1.0`, the first version.
- Undo a bad change on `main` with `git revert`. Never force-push `main`.

## Design rules

- Keep the simulation (prices, trades, portfolio) in plain TypeScript modules that don't import Electron or touch the DOM, so it can be tested without launching the app. The UI displays state and sends player actions; it doesn't contain market rules.
- Advance the market in ticks through a simulation function. The real-time timer lives outside the simulation and calls it, so tests can run many ticks instantly.
- Store money as integer cents and format it as dollars only for display.
- Reject invalid trades without changing any state: not enough cash, selling more shares than owned, or a quantity that isn't a positive whole number.
- Pass the random number generator into the simulation instead of calling `Math.random()` inside it, so tests can be repeatable.
