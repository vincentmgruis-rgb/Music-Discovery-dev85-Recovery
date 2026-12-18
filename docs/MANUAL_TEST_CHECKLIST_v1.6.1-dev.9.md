# Manual test checklist — v1.6.1-dev.9

Use the same browser profile and `http://localhost:8000/` origin as the previous persistence tests. Export You and Dad backups before testing.

## Connections Map
1. Open Musical Connections Map.
2. Select starting artist Brian Eno; verify the graph and relationship cards show documented collaborations/membership with source links.
3. Change relationship type to Influence, Collaboration and Membership; verify edges/cards change accordingly.
4. Switch from 1 hop to 2 hops; verify additional connected artists appear and the page remains usable.
5. Change starting genre, then choose an artist from that genre's selector.
6. Click artist, style and genre nodes; confirm they navigate to the corresponding pages. Album nodes should open Search with that album title.
7. Try an artist with no albums in the collection but with sourced relationships; verify relationship-only artist pages still render.

## Recommendations
1. Open For You and note the first several recommendations.
2. Add several listens from a genre/style you enjoy, without changing ratings.
3. Refresh For You; verify recommendations remain plausible and that reasons may mention listening-log affinity.
4. Give a similar album a low rating; verify the negative preference still discourages close matches.
5. Compare You and Dad profiles to confirm each profile's log affects only its own recommendations.

## Guided pathways
1. Open Understanding Rock, Exploring Hip-Hop and Electronic Music.
2. Expand notes for Blues Rock, Punk Rock, Boom Bap, Jazz Rap, Synth-Pop, Krautrock and House where present.
3. Open further-reading links; confirm they load and are relevant to the note.
4. Verify unresearched steps still show cautious general context rather than fabricated specifics.

## Statistics
1. Log a listen with a known date and album primary genre.
2. Open Statistics and verify the count appears in the matching calendar year/genre cell.
3. Add a second listen to the same album and verify the count increments.
4. Switch profiles and confirm the other profile's table is independent.

## Data safety
- Do not clear browser storage during testing.
- Do not restore backups unless testing with a known exported backup and the correct profile selected.
- Keep exported You and Dad backups outside the project folder.
