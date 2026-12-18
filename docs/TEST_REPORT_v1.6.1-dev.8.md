# Music Discovery v1.6.1-dev.8 — Test Report

## Build
`npm run build` passed in the development environment.

- Profile namespace validation passed.
- Generator navigation check passed.
- dev.6 checks: 14/14 passed.
- dev.7 checks: 10/10 passed.
- dev.8 focused checks: 11/11 passed.
- Decade validation: 4,676 albums mapped across eight eras.
- Data validation: 4,676 albums, 230 styles, 51 crossover rules, 259 reviewed records, 2,484 added records; zero warnings and zero errors.
- Quality validation: 2,484 additions, zero failures and zero fit warnings.
- Generated offline HTML successfully (approximately 2.8 MB).
- JavaScript syntax checks and Python build completed as part of the build.

## Full regression suite
`npm test` began and passed the generator navigation, dev.6, dev.7 and dev.8 focused checks, then stopped at `tests/check4.js` because the `jsdom` dependency is not installed (`MODULE_NOT_FOUND`). This is an environment/dependency blocker, not a passing full regression suite. Install with `npm ci` and rerun.

## New dev.8 checks
- Bundled relationship data is loaded by the app.
- Relationship records include source URLs, source names and notes.
- Influence, collaboration and related-project types are represented separately.
- Artist pages render sourced relationship groups, including relationship-only pages.
- Connections Map includes source-backed artist connections.
- Pathway steps include historical context and focused listening.
- Recommendation reasons mention newly introduced styles and negative-preference penalties.
- Statistics include year-over-year listen, unique-album and repeat-listen totals.

## Not yet verified
Manual browser checks of relationship links, map rendering, recommendation wording, pathway details, and year-over-year statistics remain outstanding. The dev.8 changes have not yet been manually tested by the user.
