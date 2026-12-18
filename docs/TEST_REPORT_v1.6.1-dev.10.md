# Test report — v1.6.1-dev.10

## Scope
Visual correction to the Connections Map SVG only. No relationship data, routing, profile storage, recommendations or listening history were changed.

## Checks
- `node --check app/main.template.js`: passed.
- `npm run build`: passed, including profile isolation, navigation, dev.6–dev.9 feature checks, decade/Home/discovery checks, 4,676-album data validation, quality validation and offline build.
- `npm test`: not rerun; the previous dev.9 environment was missing `jsdom`, which blocks the full suite at `tests/check4.js`.
- Browser theme verification: manual check required.

## Change details
- Replaced undefined `--card` with the defined `--surface` theme token.
- Explicitly set SVG text to `--ink` and focal-node text to `--accent-ink`.
- Used `--line` borders and `--muted` relationship edges.
- Added a background-colored text halo to relationship labels.
