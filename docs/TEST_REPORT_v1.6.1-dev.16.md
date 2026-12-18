# Test Report — v1.6.1-dev.16

Date: 2026-12-17

## Automated build

`npm run build` — PASS.

The full build pipeline completed successfully, including:
- Profile namespace checks and all prior regression suites (dev.6 through dev.15).
- 10 dev.16 research structure/integration checks.
- 4,676-album data validation; 230 styles; 51 crossover rules; 0 data warnings/errors.
- KeyTrack generation: 7,426 tracks across 3,371 albums.
- Quality validation: 2,484 added albums, 0 failures, 0 fit warnings.
- Offline HTML generation.

## dev.16 coverage

- Four sourced artist profile records validate required biography/origin/active-period/source fields.
- Four sourced album-history records validate title/artist/year/context/legacy/reception/source fields.
- 104 artist relationships validate unique directed typed edges with source URLs and explanatory notes.
- Runtime integration and offline build inclusion are checked.

## Limitations

- Live-browser visual/interaction QA was not performed in this environment.
- Source records are an initial curated subset, not comprehensive biographies or album histories for all 4,676 albums.
- No Last.fm import was performed; no Last.fm scrobbles, ratings or Heard status are implied.
- `npm test` was not run; the full production build/regression pipeline `npm run build` was run and passed.
