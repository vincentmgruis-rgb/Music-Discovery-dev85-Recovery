# Test Report — Music Discovery v1.6.1-dev.76

Date: 2026-12-17

## Integrated build

- `npm run build`: PASS.
- Artist data generation: 144 profiles and 267 typed relationships.
- Album-history generation: 396 sourced records.
- Style research: 230 entries; 15 primary genre histories generated.
- Historical entities: 60; sourced artist-to-entity links: 75.
- Catalog validation: 4,683 albums; 0 warnings; 0 errors.
- Quality validation: 2,484 added albums; 0 failures; 0 fit warnings.
- All cumulative checks invoked by `npm run build`, including `tests/check_dev76.js`: PASS.

## Dev.76-specific checks

- 18 new artist profiles retained with minimum biography and research depth.
- At least three distinct HTTPS source references per profile.
- Three career-period entries, two catalog-backed listening pathways and four listening questions per profile.
- 20 new sourced artist relationships.
- Generated artist profile and relationship runtime files match canonical JSON.
- Historical dev.75 test updated to use minimum cumulative counts, preserving its original batch checks without freezing the catalog at 126 profiles / 247 relationships.

## Not run / outstanding

- `npm test` was not run in this build session. The user previously encountered a missing `jsdom` error, but their `npm ci` attempt was made from `C:\` rather than the extracted project directory, so dependency installation in the correct directory remains unverified.
- Browser-based manual QA remains outstanding. Use `MANUAL_TEST_CHECKLIST.md` after opening the generated offline HTML in a browser.
- External source URLs are checked for HTTPS formatting and source labels by regression tests; automated validation does not prove every URL is currently live or independently verify every statement against the full source page.
