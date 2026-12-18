# v1.6.1-dev.7 Test Report

## Build and focused checks

`npm run build` passed. It runs:
- Profile namespace/isolation checks.
- Generator navigation check.
- 14 existing dev.6 focused checks.
- 10 new dev.7 focused checks.
- Decade, Home and discovery-enhancement checks.
- Album/classification data validation, KeyTracks generation and quality checks.
- Deep-content generation and standalone offline build.

Results:
- Dev.7 focused checks: **10/10 passed**.
- Decade coverage: 4,676 albums mapped across eight eras.
- Data validation: 4,676 albums, 230 styles, 51 crossover rules, 259 reviewed records, 2,484 added records; zero warnings and zero errors.
- Quality validation: 2,484 additions, zero failures and zero fit warnings.
- `node --check app/main.template.js`: passed.
- `node --check app/main.js`: passed.
- Generated standalone offline HTML parsed successfully (about 2.79 MB).

## Full regression suite

`npm test` passes the Generator navigation check, all 14 dev.6 checks and all 10 dev.7 checks, then stops at `tests/check4.js` because `jsdom` is not installed (`MODULE_NOT_FOUND`). The full legacy suite is therefore **not verified**. Install dependencies with `npm ci` in a network-enabled environment and rerun `npm test`.

## Manual browser testing required

No real-browser interaction or persistence test was performed in this build environment. Follow `docs/MANUAL_TEST_CHECKLIST_v1.6.1-dev.7.md` to verify:
- write/read/delete storage diagnostic;
- Heard, ratings, notes, logs and preference persistence after refresh and browser restart;
- You/Dad profile separation;
- JSON export and restore in both profiles;
- Generator, For You, artist relationship labels, pathway progress, Connections and Stats;
- narrow/mobile layout.

## Persistence limitations

Profile data uses browser `localStorage` and is expected to persist in the same browser profile and same origin. It is not cross-device sync. Clearing browser site data, using private browsing, changing browser profiles, or changing origin can make the data unavailable. Export backups regularly. The diagnostic confirms a small write/read/delete operation; it cannot guarantee future hardware/browser availability.
