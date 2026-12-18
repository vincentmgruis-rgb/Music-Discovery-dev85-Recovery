# Test Report — v1.6.1-dev.17

## Automated checks
- `npm run build`: PASS. All pre-existing checks and `tests/check_dev17.js` passed.
- Full dataset validation: PASS — 4,676 albums, 230 styles, 51 crossover rules; zero warnings/errors in data validation.
- Quality validation: PASS — 2,484 added albums, zero failures and zero fit warnings.
- `node --check app/main.js`: PASS.
- Canon coverage: 1,362 of 4,676 canonical album records receive the Canon guide by the existing `r[7]` classification flag.
- Offline HTML generated successfully by the build script.

## Not performed
- Live-browser visual QA and manual navigation/interaction testing.
- Full `npm test` suite.

## Interpretation
Automated checks establish source structure, build integrity and data validation. They do not establish that every pathway card and album-sheet interaction has been visually tested in a real browser. Use the manual checklist before treating browser QA as complete.
