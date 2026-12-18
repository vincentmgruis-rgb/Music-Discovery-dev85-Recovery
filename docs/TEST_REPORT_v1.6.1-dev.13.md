# v1.6.1-dev.13 test report

## Automated build

`npm run build` — **PASS**.

The complete build pipeline passed: profile isolation, navigation, legacy dev.6–dev.9 checks, dev.11 and dev.12 checks, the new dev.13 checks, decade mapping, Home integration, discovery enhancement checks, album data validation, key-track validation, quality validation, deep-data generation, and offline HTML generation.

## Focused dev.13 checks

`node tests/check_dev13.js` — **8/8 PASS**.

1. Relationship database contains at least 100 sourced records.
2. Sixteen Earth, Wind & Fire influence relationships retain the Rock Hall source.
3. Artist pages offer direct network exploration.
4. Network route restores the requested artist focus.
5. Connections Map continues to support the selected focal artist.
6. Chronological network list is rendered.
7. Timeline uses the earliest album year represented in the collection.
8. Timeline explicitly avoids claiming artist formation or career-start dates.

## Data and build validation

- 103 artist relationship records, each with a source URL and explanatory note.
- 4,676 albums, 230 styles, 51 crossover rules.
- 2,484 added albums checked; zero quality failures and zero fit warnings.
- Zero album data warnings and zero errors.
- Standalone offline HTML regenerated successfully.

## Not verified

No live-browser visual QA was performed. Manually test artist-page network navigation, names with punctuation, the chronology list, map density, and mobile/narrow-window layout. The full `npm test` suite was not run in this increment.
