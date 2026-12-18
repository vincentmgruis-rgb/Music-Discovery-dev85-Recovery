# Manual Test Checklist — dev.8

1. Open the app at the same `http://localhost:8000/` origin used for dev.7. Back up You and Dad first as a precaution; no import is required for the bundled relationship dataset.
2. Open artist pages for Nirvana, David Bowie, Brian Eno and Kraftwerk. Check that relationships are grouped and labeled distinctly, and that each source opens the cited reference.
3. Follow a relationship to an artist not represented in the album collection. Confirm its relationship-only page still shows the sourced connection.
4. Open Connections Map for a genre containing one of the artists above. Confirm that documented connections appear separately from the genre/style taxonomy and the source links work.
5. Open Discover Pathways. Expand a few “Historical context & focused listening” sections and verify the step completion controls still work and persist after refresh.
6. Open For You. Inspect recommendation explanations for shared style/genre, new-style exploration and negative-preference reasons. Confirm existing filters and modes still work.
7. Open Statistics. Verify year-over-year totals are derived from the active profile's listening log and that unique albums/repeat listens make sense.
8. Switch between You and Dad and repeat the profile-specific checks. Confirm data remains separate after refresh and browser restart.
9. Test the standalone offline HTML separately. Note that opening a different file URL may use a different local-storage origin; keep backups before switching storage locations.
