# Manual Test Checklist — v1.6.1-dev.16

Use the same browser, server origin and port as the existing profile data. Do not clear site data. Back up both profiles before switching application builds.

## Artist profiles
- [ ] Open Nirvana, Miles Davis, Kraftwerk and David Bowie from Artist Explorer or album links.
- [ ] Confirm biography, origin and active-period wording appears with source links.
- [ ] Confirm selected career milestones are separate from the collection-derived album timeline.
- [ ] Open an artist without a curated biography and confirm the app clearly indicates research is not yet available.
- [ ] Open the Musical Connections Map from Kraftwerk and verify the Afrika Bambaataa edge is visible and its source link opens.

## Album profiles
- [ ] Open Nevermind, Kind of Blue, Trans-Europe Express and The Rise and Fall of Ziggy Stardust and the Spiders from Mars.
- [ ] Confirm context, legacy, evidence/reception wording and source links render.
- [ ] Open an album without a curated history record and confirm it displays the unresearched-state message.
- [ ] Confirm existing Heard/Loved/rating/note/log actions still work and remain profile-specific.

## Regression and offline
- [ ] Verify Generator and For You remain separate top-level pages.
- [ ] Verify You and Dad retain separate profile data and backups.
- [ ] Open the offline HTML without a network connection and confirm the research modules load.
- [ ] Confirm album links return to the same canonical album records and no duplicate catalog is presented.
