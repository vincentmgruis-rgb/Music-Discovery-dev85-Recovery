# Test report — Music Discovery v1.6.1-dev.84

## Release data
- Artist profiles: 224
- Artist relationships: 345
- Album histories: 396
- Researched styles: 230

## Results
- `npm run build`: **Passed**. The complete build finished, including generated artist/album/style/genre/entity runtime data, data validation, quality validation, offline HTML generation and cumulative regression checks through `tests/check_dev84.js`.
- `scripts/check_data.js`: **Passed** — 4,683 albums, 230 styles, 51 crossover rules, 0 warnings and 0 errors.
- `scripts/check_quality.js`: **Passed** — 2,484 added albums, 0 failures and 0 fit warnings.
- Dev.84 profile/dossier/source/relationship regression: **Passed**.
- ZIP integrity: to be confirmed after packaging.
- `npm test`: **Blocked** at `tests/check4.js` because `jsdom` is not installed (`MODULE_NOT_FOUND`). The full `npm test` suite did not pass.
- Browser manual QA: **Outstanding**. Use `MANUAL_TEST_CHECKLIST_v1.6.1-dev.84.md`.

## Scope notes
Automated tests verify schema, profile completeness, source-link presence, data counts and runtime synchronization. They do not independently verify every interpretive statement or guarantee all external links remain live. Guided-listening sequences remain empty where exact album-history matches have not been verified. Career-period recordings are editorial entry-point suggestions, not assertions that a corresponding album-history record exists.
