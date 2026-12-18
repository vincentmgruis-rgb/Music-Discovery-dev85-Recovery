# Test Report — v1.6.1-dev.15

Date: 2026-12-17

## Automated build

`npm run build` — **PASSED**.

The build completed the profile-isolation checks, navigation checks, legacy dev.6–dev.14 regression checks, new dev.15 checks, decade mapping, Home/discovery checks, dataset validation, KeyTracks build, quality validation, deep-data build and offline HTML generation.

## New dev.15 checks

`tests/check_dev15.js`: **13/13 passed**.

Coverage includes artist page navigation, canonical classification-derived musical identity, collection-scoped chronology, primary/shared-credit discography distinction, canonical album starting points, source-safe historical significance, active-profile listening progress, album profile sections, MusicBrainz tracklist vs KeyTracks distinction, conditional producer-credit display, relationship/similarity distinctions, shared canonical records and profile presentation styles.

## Dataset and quality validation

- Albums: 4,676
- Styles: 230
- Crossover rules: 51
- Reviewed records: 259
- Added records: 2,484
- Data warnings/errors: 0 / 0
- Quality failures: 0
- Fit warnings: 0
- Offline application: generated successfully

## Not completed

- No live-browser visual/interaction QA was performed.
- `npm test` was not run in this increment. A prior environment note records that the broader test command may stop where `jsdom` is unavailable; `npm run build` does not require it.
- Real-world completeness of individual biographies, album tracklists, producer credits, reception and historical context depends on imported/curated source data. The new UI intentionally avoids inventing missing facts.
