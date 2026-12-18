# Test report — Music Discovery v1.6.1-dev.82

## Automated build
- `npm run build`: **Passed**. All cumulative regression checks through dev.82 completed, including data checks, quality checks and standalone offline HTML generation.
- Dev.82 regression coverage validates all 12 new profiles for five substantial research fields, three HTTPS sources, three career periods, two pathway descriptions and four listening questions.
- The regression check also verifies 11 sourced relationship edges and cumulative totals of 205 profiles / 331 relationships.
- The legacy dev.81 regression was adjusted from exact counts to minimum baseline counts so subsequent additive releases do not fail its historical assertions.

## Separate test command
- `npm test`: **Blocked** at `tests/check4.js` because `jsdom` is not installed in this execution environment (`MODULE_NOT_FOUND`). This is not reported as a pass.

## Known validation limits
- Source URL presence and HTTPS formatting do not independently verify every page's current availability or every factual claim.
- Empty pathway sequences are intentional where exact album-history catalog matches have not been verified.
- Browser visual and interaction QA must be completed separately using the manual checklist.
