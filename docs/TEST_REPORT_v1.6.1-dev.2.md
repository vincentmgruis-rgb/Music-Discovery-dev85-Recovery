# Music Discovery v1.6.1-dev.2 — Test report

Date: 2026-12-17

## Passed

- `node --check app/main.template.js`
- `node tests/check_decades.js`
  - 4,676 album records mapped into all eight supported eras.
  - Era counts: pre-1960 146; 1960s 455; 1970s 841; 1980s 601; 1990s 879; 2000s 716; 2010s 608; 2020s 430.
  - Route, decade filter, genre filter, and Genres/Crossover entry-point integration checks passed.
- `npm run build`
  - Profile namespace checks passed.
  - Data validation: 4,676 albums, 230 styles, 51 crossover rules, 259 reviewed records, 2,484 added records; zero warnings and zero errors.
  - KeyTracks build: 3,371 albums with tracks, 7,426 tracks, zero missing.
  - Quality checks: 2,484 added albums, zero failures, zero fit warnings.
  - Deep genre build: 15 genres, 230 styles, zero problems.
  - Standalone offline HTML regenerated successfully.

## Not completed

- `npm test` could not start because the environment did not have `jsdom` installed. An `npm ci --ignore-scripts --no-audit --no-fund` attempt exceeded the available execution window. The full existing regression suite and browser interaction checks therefore remain pending.
- Manual browser verification of decade navigation, genre filtering, and profile-specific counts remains pending.

## Scope note

MusicBrainz persistence and local metadata helper hardening remain deferred per the owner's request. This increment does not modify those workflows.
