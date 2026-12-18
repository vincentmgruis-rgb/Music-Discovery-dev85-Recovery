# Test report — v1.6.1-dev.14

Date: 2026-12-17

## Automated build

`npm run build` completed successfully. This includes profile-isolation, navigation, prior dev.6 through dev.13 regression checks, the new dev.14 checks, decade mapping, Home/discovery enhancements, dataset validation, quality validation, derived-data generation and offline build generation.

## New dev.14 checks

10/10 passed:
1. Chicago-to-Detroit pathway exists.
2. Bristol regional pathway exists.
3. Jamaican reggae/dub pathway exists.
4. Regional and period metadata is present.
5. Step-era labels render.
6. Regional/period chips render.
7. Detroit techno context distinguishes it from Chicago house.
8. Bristol context credits overlapping local networks.
9. Jamaican dub context avoids a single-inventor claim.
10. New historical notes include further-reading sources.

## Dataset and quality

- 4,676 albums
- 230 styles
- 51 crossover rules
- 259 reviewed records
- 2,484 added records
- 0 data warnings and 0 errors
- 2,484 added albums passed quality checks with 0 failures and 0 fit warnings

## Limitations

- No live-browser visual/interaction QA was performed in this build.
- `npm test` was not run; the build pipeline and its included regression checks did run. The existing environment previously lacked `jsdom` for the full test suite.
- Historical pathway era ranges are broad contextual labels, not exact origin claims.
