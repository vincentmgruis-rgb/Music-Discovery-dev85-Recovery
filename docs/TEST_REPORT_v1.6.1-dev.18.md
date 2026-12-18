# Test Report — v1.6.1-dev.18

## Automated build

`npm run build` — **passed**.

The full pipeline ran all prior regression suites, the new dev.18 research checks, collection validation, KeyTracks generation, quality validation, deep genre/style validation and offline application generation.

## New dev.18 checks

- Eight source-backed artist profiles, seven album histories, six genre histories and 112 typed artist relationships are included.
- Six source-backed genre history records exist and each has context, connections, listening guidance, a timeline and at least two sources.
- Genre pages integrate the research block and cross-genre comparative listening suggestions.
- Comparative listening suggestions are explicitly labeled editorial and not claims of direct influence.
- Album research includes `Bitches Brew`, `Low` and `Doolittle` with appropriate source references.
- All artist relationship records retain endpoints, type and source URL.
- Kraftwerk–Juan Atkins, Kraftwerk–Derrick May and Chicago House–Derrick May relationships are represented with source-specific notes. Frankie Knuckles, Juan Atkins, Derrick May and Kevin Saunderson also have movement links.

Result: **all dev.18 checks passed**.

## Collection validation

- 4,676 albums.
- 230 styles.
- 51 crossover rules.
- 259 reviewed records.
- 2,484 added records.
- 0 data warnings or errors.
- 2,484 added albums passed quality validation with 0 failures and 0 fit warnings.

## Offline build

- Offline HTML regenerated with genre-history, artist-relationship, artist-profile and album-history datasets embedded.
- Full source ZIP includes source data, application modules, tests, docs and build scripts.
- ZIP integrity checked after packaging.

## Not performed

Live-browser visual and interaction testing has not been performed in this build. Manual review is still needed for genre pages, album histories, artist relationship links, recommendation buttons and existing You/Dad profile persistence. Do not treat automated structural checks as a substitute for browser QA.
