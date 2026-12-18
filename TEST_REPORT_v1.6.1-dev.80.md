# Test report — v1.6.1-dev.80

## Build and regression checks

- `npm run build`: **Passed**. All cumulative checks through `tests/check_dev80.js` passed, including data generation, profile validation, generator navigation, historical regression checks, style/genre checks, quality checks and offline HTML generation.
- `tests/check_dev80.js`: **Passed**. It validates all nine new profiles, research depth, HTTPS source metadata, career periods, catalog-backed pathway references, eight sourced relationship edges, cumulative counts and runtime synchronization.
- Offline HTML generated at `Music-Discovery-v1.6.1-dev.80-offline.html`.
- ZIP archive integrity: to be checked after packaging.

## Separate test command

- `npm test`: **Blocked** at `tests/check4.js` because the environment does not have the declared `jsdom` package installed (`MODULE_NOT_FOUND`). The test command did not reach later tests. This is an environment/dependency issue, not a passing test result.

## Scope and counts

- Artist profiles: **183**.
- Artist relationships: **309**.
- Album histories: **396** (unchanged).
- Researched styles: **230** (unchanged).

## Outstanding

- Browser/manual interaction QA has not been performed. See `MANUAL_TEST_CHECKLIST_v1.6.1-dev.80.md`.
- Source URLs are structurally checked but have not all been independently live-verified.
