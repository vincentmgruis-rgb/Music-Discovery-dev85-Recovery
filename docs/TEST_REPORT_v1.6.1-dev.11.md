# v1.6.1-dev.11 test report

- `npm run build`: PASS.
- Existing checks: profile isolation, navigation, dev.6 (14/14), dev.7 (10/10), dev.8 (11/11), dev.9 (8/8), decade mapping (4,676 albums across 8 eras), Home, discovery enhancements, data validation (4,676 albums, 230 styles, 51 crossover rules, 0 warnings/errors), quality validation (2,484 added albums, 0 failures), and offline generation all passed.
- New `tests/check_dev11.js`: 6/6 passed for SVG edge rendering, relationship-type styles, collection spokes, draw order, legend and theme-aware strokes.
- `node --check app/main.js`: PASS.
- The full `npm test` suite was not run in this increment; prior environment limitation was missing `jsdom`.
- No live browser visual QA is claimed. Follow the manual checklist for light/dark and skin contrast, filtering, depth and navigation.
