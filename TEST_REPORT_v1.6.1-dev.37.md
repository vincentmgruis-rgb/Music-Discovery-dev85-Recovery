# Test Report — v1.6.1-dev.37

Date: 2026-12-17

## Integrated build

`npm run build` completed successfully. It ran the profile-isolation checks, feature regressions, cumulative historical checks through dev.37, canonical data validation, KeyTrack generation, quality checks, deep-style validation, and offline HTML generation.

## Research validation

- Ten new exact title + artist + year matches in the Rock Canon.
- Each new entry includes context, legacy, reception/evidence notes and at least two HTTPS source records.
- Rock Canon: 73/180; 107 remain.
- Hip Hop Canon: 134/134 complete.
- Total album-history records: 218.

## Data and quality checks

- `scripts/check_data.js`: 4,683 albums, 230 styles, 51 crossover rules, 259 reviewed records, 2,484 added records; zero warnings and zero errors.
- Profile namespace isolation passed.
- KeyTrack generation: 3,371 albums with tracks, 7,426 tracks, zero missing.
- Quality check: 2,484 added albums, zero failures and zero fit warnings.
- Deep-style validation: 15 genres, 230 styles, no problems.
- `node --check app/main.js`: passed.

## Limitations

`npm test` was attempted but stopped at `tests/check4.js` because `jsdom` was not installed. `npm ci` was attempted but timed out in this environment. The full npm test suite is therefore not reported as passing. Live-browser visual and interaction QA has not been performed.
