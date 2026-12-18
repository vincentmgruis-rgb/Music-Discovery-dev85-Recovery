# Test report — Music Discovery v1.6.1-dev.83

## Release data
- Artist profiles: 214
- Artist relationships: 339
- Album histories: 396
- Researched styles: 230

## Results
- `npm run build`: **Passed**. The full build completed, including cumulative regression checks through `tests/check_dev83.js`, runtime-data generation, data validation and offline HTML generation.
- `scripts/check_data.js`: **Passed** — 4,683 albums, 230 styles, 51 crossover rules, 0 warnings and 0 errors.
- `scripts/check_quality.js`: **Passed** — 2,484 added albums, 0 failures and 0 fit warnings.
- Dev.83 profile/dossier/source/relationship regression: **Passed**.
- ZIP integrity: to be confirmed after packaging.
- `npm test`: **Blocked** because `jsdom` is not installed in the environment (`MODULE_NOT_FOUND` from `tests/check4.js`). This is an environment dependency issue; the full `npm test` suite did not pass.
- Browser manual QA: **Outstanding**. Use `MANUAL_TEST_CHECKLIST_v1.6.1-dev.83.md`.

## Scope notes
Automated tests verify schema, profile completeness, source-link presence, data counts and runtime synchronization. They do not independently verify every interpretive statement or guarantee all external links remain live. Listening pathway sequences remain empty where exact album-history matches have not been verified.
