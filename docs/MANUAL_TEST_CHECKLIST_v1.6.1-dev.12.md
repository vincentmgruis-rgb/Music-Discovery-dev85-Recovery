# v1.6.1-dev.12 manual test checklist

## Before switching
1. Export separate backups for You and Dad from Profile & Backup.
2. Stop the previous local server.
3. Start the server from the extracted dev.12 project root with `py -m http.server 8000`.
4. Open `http://localhost:8000/` in the same browser. Do not use `/app/` and do not clear site data.

## Artist relationships and map
1. Open Artist Explorer and inspect R.E.M., The Cure, Kate Bush, RUN DMC / Run-D.M.C., Beastie Boys, Kraftwerk, The Beatles, Jay-Z and Ozzy Osbourne.
2. Confirm sourced relationships are shown separately from collection-derived similarity.
3. Check influence direction: the `from` artist is the documented influence and the `to` artist is listed as influenced.
4. Open Musical Connections Map and choose artists with several edges. Confirm the legend still explains line styles, edges sit behind labels, and source notes/links agree with the relationship panel.
5. Check one-hop and two-hop views and relationship filters. Watch for clutter around artists with many connections.
6. Confirm external source links open in a new tab and return to the app correctly.

## Guided pathways
1. Open Discover Pathways.
2. Expand the context for early hip-hop, East Coast hip-hop, jazz fusion and post-punk steps.
3. Confirm each has a listening question and a further-reading link.
4. Mark and unmark a step as explored; confirm progress remains profile-specific.

## Recommendations
1. In one profile, mark several albums Heard or add listening-log entries for multiple albums by the same artist.
2. Compare Familiar, Balanced and Adventurous modes. Adventurous should modestly favor artists not yet encountered; Familiar should not receive that new-artist bonus.
3. Inspect recommendation explanations for the “artist you have not logged yet” wording where applicable.
4. Mark an album by a previously unseen artist Heard and refresh recommendations; that artist should no longer count as new to the profile.
5. Switch to the other profile and confirm its history does not affect the first profile's recommendations.

## Statistics
1. Open Stats with a few listening-log entries across different dates/years.
2. Confirm Style exploration over time shows the leading style tags by year and note that one listen can count under multiple styles.
3. Confirm New artists discovered over time counts an artist in the year of their earliest logged album listen.
4. Confirm the page describes this as the first recorded encounter in the app, not necessarily the listener's first-ever encounter.

## Regression and persistence
1. Check Home, Generator, For You, Search, Artist Explorer, Genres, Decade Explorer, Connections, Pathways, Listening Log and Profile & Backup.
2. Confirm Generator and For You remain separate top-level destinations.
3. Refresh and reopen the browser; confirm You and Dad data remains intact on the same localhost origin.
4. Confirm profile exports remain separate and no new storage migration is requested.
5. Check light and dark themes for map and table readability.
