# Test Report — v1.6.1-dev.78

## Automated validation

- `npm run build`: PASS (exit code 0).
- Data generation and runtime bundle synchronization: PASS.
- Existing cumulative regression checks through dev.77: PASS after updating the expected cumulative profile and relationship totals to reflect the additive dev.78 dataset.
- `tests/check_dev78.js`: PASS — seven new Japanese artist dossiers, five research dimensions per profile, dossier structure, required relationship edges and sourced relationship integrity.
- Current cumulative data: 164 artist profiles, 301 artist relationships, 396 album histories and 230 researched styles.

## Known limitations

- The build log contains a non-fatal spreadsheet warm-up warning from the bundled artifact tooling (`Element ordering requires an owning element collection`). The build pipeline nevertheless completed with exit code 0 and generated the offline HTML.
- The new Japanese profiles currently have empty album-listening pathway sequences because no matching artist/album-history entries exist in the canonical album-history dataset. This avoids inventing catalog references.
- Browser-based manual QA has not been performed in this environment. Use `MANUAL_TEST_CHECKLIST_v1.6.1-dev.78.md`.
- `npm test`: BLOCKED because the environment does not have the `jsdom` dependency required by `tests/check4.js` (`MODULE_NOT_FOUND`). No dependency installation was completed. The separate `npm run build` chain completed successfully.

## Scope

Seven Japanese artist profiles added: Haruomi Hosono, Ryuichi Sakamoto, Yukihiro Takahashi, Phew, Boredoms, Merzbow and Cornelius. Twelve relationship records added. African and Latin American expansion remains deferred per user direction.


## dev.81 update

Added ten mainstream artist profiles and eleven sourced relationships. Dataset totals: 193 profiles, 320 relationships, 396 album histories and 230 researched styles. See `TEST_REPORT_v1.6.1-dev.81.md`; `npm run build` passed (including the new dev.81 check); `npm test` remains blocked by missing `jsdom`; browser QA remains outstanding.
