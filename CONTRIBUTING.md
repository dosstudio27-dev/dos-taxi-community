# Contributing / Катышуу
DOS TAXI Community is independent of the commercial DOS TAXI product. It is a small, offline, trilingual learning project. Contributions that make local transport software easier to understand, test, and reuse are welcome.

## Start here
1. Fork this repository and clone your fork.
2. Use Node.js 20 or newer. There are no external npm dependencies.
3. Run `npm run check`, then `npm start` for the local UI.
4. Create a branch for one focused change. Include tests and update the relevant documentation.
5. Open a pull request describing the problem, solution, test results, and limitations.

## Useful contributions
- Improve Kyrgyz/Russian/English translations, keyboard navigation and accessibility.
- Add documented, synthetic tariff scenarios and rounding-boundary tests.
- Improve the simulation without introducing any real passenger or driver data.
- Report reproducible bugs with Node version, steps, and expected/actual results.

Do not add keys, private addresses, phone numbers, tracking, real service credentials, commercial DOS TAXI source, or production integration. Keep the examples synthetic and dependencies minimal. See SECURITY.md for vulnerability handling.
