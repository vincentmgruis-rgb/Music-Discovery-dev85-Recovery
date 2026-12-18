# Test report — v1.6.1-dev.85

## Changes
- Added seven researched artist profiles: Arctic Monkeys, blink-182, My Chemical Romance, Fall Out Boy, Nine Inch Nails, Deftones and Avicii.
- Foo Fighters was already present in the baseline and was not duplicated.
- Each new profile includes a biography, milestones, five research dimensions, three career-period guides, two guided-listening pathways and four listening questions.
- Added a dated artist-expansion batch ledger and cumulative regression test.
- Artist profiles: 224 → 231. Artist relationships remain 345. Album histories remain 396; researched styles remain 230.
- African and Latin American artist expansion remains reserved for the final phase.

## Automated checks
- `node tests/check_dev85.js`: passed.
- `npm run build`: passed on the second run, including cumulative regression checks through dev.85, runtime dataset generation, `check_data.js`, `check_quality.js` and offline HTML generation. The first attempt exposed an exact-count assertion in the dev.84 historical test; that assertion was updated to a minimum-count check so additive releases remain compatible, and the complete build then passed.
- `npm test`: blocked at `tests/check4.js` because `jsdom` is not installed (`MODULE_NOT_FOUND`). The full test suite did not pass.

## Manual QA
The versioned offline HTML artifact was generated from the updated runtime data. Browser interaction, profile rendering, guided pathway navigation, local-storage isolation and offline operation still require manual browser verification. External source links are HTTPS-formatted and selected from research sources; automated checks do not prove every link remains live or independently validate every editorial interpretation.
