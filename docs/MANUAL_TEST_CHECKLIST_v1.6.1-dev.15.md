# Manual Test Checklist — v1.6.1-dev.15

Use the same browser and `http://localhost:8000/` origin as prior builds. Export both You and Dad profiles before switching builds.

## Artist profiles
- [ ] Open an artist with several albums (e.g. Radiohead, David Bowie, or another familiar artist).
- [ ] Confirm the in-page navigation jumps to the correct sections.
- [ ] Check genre/style footprint against albums shown in the collection.
- [ ] Check the timeline groups albums by release year and opens albums correctly.
- [ ] Confirm timeline language says it represents the collection, not a complete biography.
- [ ] Open the starting point, deep cut and latest represented album suggestions.
- [ ] Confirm sourced relationship groups distinguish influence, collaboration, membership, side projects and movements.
- [ ] Open a relationship source link and another artist page.
- [ ] Confirm Heard/Loved/rating counts and first encounter reflect the active profile.
- [ ] Switch to Dad and confirm profile progress is separate; switch back to You.
- [ ] Check primary discography and shared-credit appearances remain separate.

## Album profiles
- [ ] Open an album from an artist discography and from a recommendation card.
- [ ] Confirm overview, musical identity, tracklist, historical context, connections and personal record navigation.
- [ ] For an album with imported MusicBrainz metadata, verify the selected release tracklist and edition caveat.
- [ ] For an album without imported tracklist, confirm KeyTracks are clearly labeled as selections, not a complete tracklist.
- [ ] Confirm genre/style links open the correct guides.
- [ ] Confirm same-artist albums open in the existing album sheet.
- [ ] Confirm collection similarity is not described as verified influence.
- [ ] Confirm documented artist relationships include notes and source links.
- [ ] If explicit producer credits exist in imported metadata for a hip-hop/R&B album, confirm they display; otherwise no empty producer section should appear.
- [ ] Confirm logged session count and first/most recent dates match the active profile.
- [ ] Verify ratings, Heard/Loved marks and notes still save after closing/reopening the sheet and refreshing.

## Regression and usability
- [ ] Confirm Generator and For You remain separate top-level pages.
- [ ] Confirm Connections Map lines, line-style key, filters and artist focus still work.
- [ ] Confirm You/Dad profile separation and export/restore remain intact.
- [ ] Check sticky section navigation on desktop and narrow/mobile-width layout for overlap or excessive screen use.
- [ ] Report any missing metadata as missing rather than attempting to fill it with guesses.
