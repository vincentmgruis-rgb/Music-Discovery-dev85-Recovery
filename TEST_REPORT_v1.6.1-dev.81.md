# Test Report — v1.6.1-dev.81

- Artist profiles: 193.
- Artist relationships: 320.
- Album histories: 396.
- Researched styles: 230.
- New dev.81 regression test: added; run as part of `npm run build`.
- `npm run build`: **Passed** (exit code 0); cumulative regression suite and new dev.81 check passed.
- `npm test`: **Blocked** by missing `jsdom` dependency (`MODULE_NOT_FOUND` in `tests/check4.js`).
- Browser manual QA: outstanding; see `MANUAL_TEST_CHECKLIST_v1.6.1-dev.81.md`.
- Source URL presence is tested, but automated checks do not validate all page contents or guarantee continued availability.
