# v1.6.1-dev.6 Test Report

## Build and focused checks

`npm run build` passed after the dev.6 changes. It runs profile namespace checks, Generator navigation checks, 14 dev.6 checks, decade and Home checks, discovery enhancement checks, dataset validation, KeyTracks generation, quality checks, deep-content generation and offline HTML generation.

- Profile namespace check: passed.
- Generator navigation check: passed.
- Dev.6 focused checks: 14/14 passed.
- Decade check: 4,676 albums mapped across all 8 eras.
- Home and discovery enhancement checks: passed.
- Data check: 4,676 albums, 230 styles, 51 crossover rules, 259 reviewed records, 2,484 added records; zero warnings and zero errors.
- Quality check: 2,484 additions, zero failures and zero fit warnings.
- `node --check app/main.template.js` and `node --check app/main.js`: passed.
- Generated standalone offline HTML: parsed successfully with Python HTMLParser (about 2.79 MB).

## Full regression suite

`npm test` starts successfully and passes the Generator navigation and all 14 dev.6 checks, then stops at `tests/check4.js` because the declared development dependency `jsdom` is not installed in this environment (`MODULE_NOT_FOUND`). The full legacy regression suite is therefore **not verified** in this run. Install dependencies with `npm install` in a network-enabled development environment and rerun `npm test`.

## Manual testing still needed

- Exercise profile export and restore in both You and Dad profiles in a real browser. Confirm You backups never include Dad keys and vice versa.
- Verify malformed/edited backups are rejected and confirm merge behavior.
- Click through map nodes on desktop and mobile widths.
- Confirm pathway style links, recommendation explanations and annual listening chart render correctly with real profile data.
- Cross-browser and file-download behavior remain untested.

## Known scope limits

The Connections Map is a first genre-centred interactive view based on canonical tags. It is not yet a multi-hop graph. The app does not invent influence, side-project or collaboration claims; existing compound-artist credit parsing and similarity-by-collection remain distinct. A sourced relationship dataset is required for reliable historical relationship edges.
