# Music Discovery

## Current release — v1.6.1-dev.85

The artist encyclopedia now contains **231 profiles** and **345 sourced artist relationships**. Dev.85 adds seven researched profiles: Arctic Monkeys, blink-182, My Chemical Romance, Fall Out Boy, Nine Inch Nails, Deftones and Avicii. Foo Fighters was already present and was not duplicated. Each new profile includes a biography, milestones, five research dimensions, three career-period guides, two guided-listening pathways and four active-listening questions. Album histories remain at **396** and researched styles at **230**.

This batch continues the mainstream-first direction across alternative rock, pop-punk, industrial rock, alternative metal and electronic dance music. Obscure/specialist artists remain deferred, and African and Latin American expansion remains reserved for the final phase. See `TEST_REPORT_v1.6.1-dev.85.md` and `MANUAL_TEST_CHECKLIST_v1.6.1-dev.85.md`. Automated build and manual QA status are recorded separately.

## Current release — v1.6.1-dev.84

The artist encyclopedia now contains **224 profiles** and **345 sourced artist relationships**. Dev.84 adds ten widely recognized acts across alternative rock, pop-punk, alternative metal and genre-crossing pop/rock: Linkin Park, Korn, Muse, Gorillaz, Paramore, Twenty One Pilots, Imagine Dragons, System of a Down, Avril Lavigne and Evanescence. Each profile includes a biography, milestones, five research dimensions, three career-period guides, two guided-listening descriptions and active-listening questions. Album histories remain at **396** and researched styles at **230**.

This batch follows the mainstream-first direction: familiar artists take priority; obscure and specialist acts are deferred until the final installment. African and Latin American expansion remains reserved for last. Guided-listening sequences are only populated when exact title/artist/year matches exist in the album-history dataset. `npm run build` passed all cumulative checks through dev.84; see `TEST_REPORT_v1.6.1-dev.84.md`. Browser manual QA remains outstanding; use `MANUAL_TEST_CHECKLIST_v1.6.1-dev.84.md`.

## Previous release — v1.6.1-dev.79

Artist encyclopedia expansion adds **10 widely recognized artists**: The Beatles, Led Zeppelin, Pink Floyd, Bruce Springsteen, Fleetwood Mac, Eagles, Guns N’ Roses, Green Day, Oasis and Coldplay. The encyclopedia now contains **174 artist profiles** and **301 typed artist relationships**. Each new profile includes a researched biography, milestones, five research dimensions, three career-period essays, two guided-listening pathway descriptions and active-listening questions. Album histories remain at **396**.

This installment deliberately prioritizes familiar, high-interest artists over specialist or obscure names. Continue broadening major artists and fill catalog-backed album-history gaps before the final specialist phase. African and Latin American artist expansion remains reserved for the final phase, as requested.

`npm run build` completes successfully, including the dev.79 regression test. `npm test` is a separate command and may depend on the installed development dependencies; see `TEST_REPORT_v1.6.1-dev.79.md`. Browser manual QA remains outstanding; use `MANUAL_TEST_CHECKLIST_v1.6.1-dev.79.md`.

## Previous release — v1.6.1-dev.74

Artist dossier expansion batch added five foundational British rock acts: The Rolling Stones, The Who, Queen, The Kinks and The Clash. Each new profile includes a sourced biography, career milestones, five research dimensions, three career-period essays, two catalog-grounded guided listening pathways and active-listening questions. The artist profile catalog now contains **112 profiles**. Album histories remain at 396; Rock Canon exact-match coverage remains 127/180 (53 remaining).

`npm run build` status for dev.74 is recorded in `TEST_REPORT.md`. `npm test` dependency status and browser manual QA remain separate; do not infer that full manual QA or live URL verification has occurred.

## Previous release — v1.6.1-dev.73

Rock Canon research batch 11 is complete. The album-history collection contains **396 records**, with **127/180 exact title + artist + year matches** in the Rock Canon; **53 remain**. See `data/research_progress.json` and `data/research_batches/2026-12-17-rock-batch11.json` for the research ledger.

- Added ten histories: David Bowie’s *“Heroes”*, Neil Young’s *On the Beach*, Pink Floyd’s *The Wall*, The White Stripes’ *White Blood Cells*, Alice in Chains’ *Jar of Flies*, Pescado Rabioso’s *Artaud*, Invisible’s *El Jardín de los Presentes*, Neu!’s *Neu! 75*, Faust’s *Faust IV*, and *Nuggets*.
- The batch strengthens coverage of art rock, singer-songwriter rock, progressive rock, 1990s alternative/grunge, Argentine rock, Krautrock and garage-rock history.
- `npm run build` passes all cumulative regression checks, catalog validation, quality validation and offline HTML generation. `npm test` remains blocked at `tests/check4.js` because `jsdom` is not installed in this environment.
- Browser manual QA and independent live verification of every external source URL remain outstanding; see `TEST_REPORT.md` and `MANUAL_TEST_CHECKLIST.md`.

## Previous release — dev.72

### dev.71 — essential artist discography expansion

- Added **27 sourced album histories** across David Bowie, Bruce Springsteen, Neil Young, R.E.M., The Cure, Patti Smith, Pavement, Sonic Youth, Lauryn Hill, Bob Dylan and The Strokes. The batch prioritizes underrepresented canonical artists and meaningful career transitions rather than simply adding the most obvious debut or breakthrough records.
- The additions trace several useful historical arcs: Bowie's transition from *Hunky Dory* through *Station to Station* into *Scary Monsters*; Springsteen's shift from E Street Band epics to the inward *Tunnel of Love* and later *The Rising*; Neil Young's early Crazy Horse partnership and mid-1970s raw recording aesthetic; R.E.M.'s college-rock development; The Cure's post-punk-to-alternative evolution; Patti Smith's early New York art-punk sequence; Pavement's 1990s indie development; Sonic Youth's transition into wider alternative-rock visibility; Lauryn Hill's post-debut live document; and later Dylan/Strokes career turns.
- Updated exact-match Rock Canon coverage from **105/180 to 107/180** (73 remaining). Only two of this batch's histories match the flagged Rock Canon exactly; other entries broaden artist-level coverage outside that fixed list.
- Cumulative catalog: **4,683 albums, 230 styles, 15 primary genres, 107 artist profiles, 376 album histories, 232 sourced artist relationships, 60 historical entities and 75 artist-to-entity links**.
- `npm run build` passes all cumulative checks through dev.71, including the new 27-entry source/content/runtime regression check, catalog validation, quality validation and offline HTML generation. `npm test` remains blocked at `tests/check4.js` because `jsdom` is not installed. Browser manual QA and live verification of every external link remain outstanding; see `TEST_REPORT.md`.

### dev.68 — Rock, hard rock, pop, hip-hop and electronic artist/album expansion

- Added six new artist profiles: AC/DC, Iron Maiden, The Smashing Pumpkins, The Strokes, Madonna and Daft Punk. Expanded the artist dossiers for Prince and Public Enemy while preserving their earlier biographical and research material. All eight profiles include three career-period essays, musical-language and creative-method analysis, historical context, two guided listening pathways, four listening questions and at least three HTTPS sources.
- Added 15 net-new exact-match album-history records, taking the database from 292 to **307**. Seventeen target albums were checked against the batch scope; two already had entries. New histories cover AC/DC, Iron Maiden, The Smashing Pumpkins, The Strokes, Madonna, Prince, Public Enemy and Daft Punk.
- Added 13 sourced typed artist relationships (224 total), seven historical entities (52 total), and eight artist-to-entity connections in this release (66 total). New context includes NWOBHM, the Minneapolis sound, early-2000s New York indie rock, French house, the Bomb Squad, Chicago alternative rock and Australian pub rock. A Madonna electronic-pop link is explicitly framed as stylistic adoption, not direct scene membership.
- Cumulative catalog: **4,683 albums, 230 styles, 15 primary genres, 99 artist profiles, 307 album histories, 224 sourced artist relationships, 52 historical entities and 66 sourced artist-to-entity links**.
- `npm run build` passes through dev.68, including cumulative regression checks, data/quality validation and offline HTML generation. `npm test` still stops at `tests/check4.js` because the declared `jsdom` dependency is not installed in this environment. Browser manual QA and live verification of every external link remain outstanding; see `TEST_REPORT.md`.

### dev.65 — Artist histories, historical pathways and guided discographies

- Added eight substantial artist dossiers: Brian Eno, PJ Harvey, The Cure, Cocteau Twins, R.E.M., David Byrne, Björk and Sonic Youth. Each includes an expanded biography, musical-language analysis, creative-method discussion, three career-period essays, historical/scene context, at least three HTTPS sources, four active-listening questions and two guided discography pathways.
- Added dedicated artist-page rendering for **Scenes, movements & historical connections** and **Guided discography pathways**. The pathways present a purposeful sequence of recordings and explain what a listener should compare.
- Expanded the exact-match album-history database from 248 to **260 records**. Twelve new records were added in this release; three other selected albums already had histories and were deepened/checked against the artist-pathway scope. New additions cover Brian Eno, PJ Harvey, The Cure, Cocteau Twins, R.E.M., Talking Heads, Björk and Sonic Youth.
- Added 31 sourced typed artist relationship records, bringing the network from 164 to **195**. Added seven historical entities (31 total) and eight sourced artist-to-entity links (44 total), connecting artists to regional scenes, movements and label contexts. Documented collaboration, membership, production and scene association remain distinct from stylistic similarity.
- Cumulative artist catalog: **83 profiles**. Cumulative researched album histories: **260**. Historical entity catalog: **31**. Sourced artist-to-artist relationships: **195**. Sourced artist-to-entity links: **44**.
- `npm run build` passes through dev.65, including cumulative checks, data/quality validation and offline HTML generation. `npm test` remains blocked at `tests/check4.js` because `jsdom` is declared but not installed in this environment. Browser manual QA and full external-link verification remain outstanding; see `TEST_REPORT.md`.


### dev.62 — Comprehensive artist dossier expansion

- Expanded five artist pages—David Bowie, Miles Davis, Kraftwerk, Nas and Kendrick Lamar—with dedicated long-form dossiers.
- Each dossier adds artistic identity and historical significance, musical language/performance, creative method and collaborators, three career-period essays with representative recordings, and active-listening questions.
- Added authoritative further-reading sources to each profile and a dedicated dossier section in the artist-page renderer. The new material supplements rather than replaces the existing biography, research, milestones, collection timeline, album histories, relationships and personal listening data.
- Artist profile count remains 45; five of those pages now have a deeper multi-period dossier. `npm run build` passes through dev.62. The existing `npm test` dependency blocker and browser QA status are recorded in `TEST_REPORT.md`.


### dev.61 — Global style research completed; 230/230 milestone

- Added individualized research for all 17 Global styles: Afrobeat & Afro-Funk (`afro`), West & Central African (`wafrica`), Desert Blues & Tuareg (`desert`), Ethiopian & Ethio-Jazz (`ethio`), Bossa Nova & Samba (`bossa`), MPB & Tropicália (`mpb`), Salsa, Son & Afro-Cuban (`salsa`), Latin American Folk & Nueva Canción (`latfolk`), Tango (`tango`), Reggaeton & Latin Urban (`reggaeton`), Reggae & Dub (`reggae`), Flamenco & Iberian (`flamenco`), European Song & Folk (`euro`), Irish & Celtic (`celtic`), Middle East & North Africa (`mena`), South Asian (`southasia`), and East Asian Pop & Psych (`asia`).
- Every entry contains a multi-paragraph historical account, detailed sound analysis, three HTTPS references and an individualized research note. The text emphasizes regional specificity and avoids treating Global as one coherent musical tradition.
- Individually researched style coverage is now **230/230 (100%)**. This completes the project's individualized style-research milestone.
- `npm run build` passes through dev.61. `npm test` is still blocked at `tests/check4.js` because `jsdom` is not installed in this environment; browser QA remains outstanding.
- Next phase: broaden artist coverage, investigate the six artist profiles without exact-match album-history notes, and then audit all 15 primary genre pages and the cross-catalog historical connections.

### dev.59 — Final Rock style research batch

- Added the final two unresearched Rock styles: Modern Rock (`modernrock`) and Space Rock (`spacerock`).
- Individually researched style coverage now stands at **198/230 (86.1%)**; **32 remain**.
- Each entry includes a multi-paragraph history, detailed sound description, three HTTPS references and an individualized research note.
- `npm run build` passes through dev.59. `npm test` remains blocked at `tests/check4.js` because `jsdom` is not installed; see `TEST_REPORT.md`.
- Remaining styles, recomputed directly from `app/genres.js` and `data/style_research.json`: 15 Classical and 17 Global.
- Next batch: Classical.

### dev.58 — Ambient style research batch

- Added 13 individually researched Ambient styles: Classic Ambient, Berlin School & Kosmische, Synth & Modular, New Age, Japanese Environmental, Fourth World & Ambient Jazz, Drone, Dark Ambient, Tape Loops & Hauntology, Neo-Classical & Piano Ambient, Ambient Folk & Field Recordings, Film & TV Scores, and Ambient Pop.
- Individually researched style coverage now stands at **196/230**; **34 remain**.
- Each new entry includes a multi-paragraph history, detailed sound description, three HTTPS references, and an individualized research note.
- `npm run build` validation is recorded in `TEST_REPORT.md`; browser QA remains outstanding.
- Remaining unresearched styles: two Rock entries (`modernrock`, `spacerock`), 15 Classical entries, and 17 Global entries. The next batch should finish Rock before moving to Classical.

### dev.57 — Country style research batch
- Added 14 individually researched Country styles: Old-Time & Early Country, Honky-Tonk & Classic Country, Western & Western Swing, Bluegrass, Nashville Sound & Countrypolitan, Bakersfield Sound, Outlaw Country, Texas Songwriters, Cosmic & Country Rock, Country Soul & Southern Gothic, Neo-Traditional, Alt-Country & Americana, Gothic Country & Cowboy Noir, and Modern & Pop Country.
- Each entry includes a multi-paragraph historical account, detailed sound analysis, three HTTPS references and a research note. The entries distinguish regional traditions, industry movements, musical hybrids and aesthetic labels.
- Individually researched style coverage at dev.57 stood at **183/230**; **47 remained**.
- `npm run build` passes through dev.57. `npm test` remains blocked by the missing `jsdom` dependency; browser QA remains outstanding.

### dev.56 — Folk style research batch
- Added 11 individually researched Folk styles, with multi-paragraph histories, detailed sound analyses, three HTTPS references and research notes.
- Cumulative individualized research coverage reached 169/230 styles.

### dev.55 — Electronic style research batch
- Added five individually researched Electronic styles: Big Beat, Folktronica, EBM, Experimental/Deconstructed Club, and Electronica.
- Cumulative individualized research coverage reached 158/230 styles.

### dev.54 — Metal style research batch
- Added individualized histories and detailed sound analyses for all 16 Metal styles: Heavy Metal & NWOBHM, Thrash & Groove, Death Metal, Black Metal, Doom Metal, Sludge, Post-Metal, Blackgaze & Doomgaze, Progressive Metal, Metalcore & Mathcore, Alternative & Nu Metal, Industrial Metal, Power & Symphonic Metal, Folk & Atmospheric Metal, Drone Metal, and Funk Metal.
- Each page includes three HTTPS further-reading references, a research note, and a multi-paragraph historical account. The batch distinguishes regional scenes and adjacent styles, and treats contested genre labels as porous rather than fixed.
- Individually researched style coverage now stands at **153/230**; **77 remain**.
- `npm run build` passes through dev.54, including cumulative checks, catalog/data/quality validation and offline HTML generation. See `TEST_REPORT.md` for limitations.
- Preserved dev.53 and all earlier numbered release artifacts separately.


### dev.52 — Pop style research batch
- Added individualized, source-backed histories and detailed sound analyses for all 13 Pop styles: Sixties & Sunshine Pop, Singer-Songwriter Pop, Soft Rock, Sophisti-Pop, Synth-Pop, Dance-Pop, Electropop, Art Pop, Chamber Pop, Alternative Pop, Bedroom Pop, Hyperpop and Pop Rock.
- Entries distinguish historically bounded movements from broad production or market labels, and explain overlaps without treating styles as mutually exclusive.
- Each entry includes at least three HTTPS further-reading sources.
- Individually researched style coverage now stands at **137/230**; **93 remain**.
- Added cumulative dev.52 validation and preserved all earlier numbered releases.


### dev.51 — R&B & Soul style research batch
- Added individualized, source-backed history and detailed sound analysis for all 16 R&B & Soul style pages: Classic Soul & Motown, Deep/Southern Soul, Philadelphia Soul, Funk, Sweet Soul, Disco, Quiet Storm, New Jack Swing, Neo-Soul, Alternative R&B, Contemporary R&B, Retro Soul, Soul Blues, Gospel, Pop Soul and Northern Soul.
- Entries distinguish regional recording cultures, radio/industry formats, sacred and secular traditions, dance-floor scenes, and production/performance vocabularies. Overlapping categories are not treated as mutually exclusive.
- Each entry includes at least three HTTPS further-reading sources.
- Individually researched style coverage now stands at **107/230**; **123 remain**.
- Added cumulative dev.51 validation and preserved all earlier numbered releases.

### dev.50 — Hip-Hop style research batch
- Added individualized, source-backed history and detailed sound analysis to all 20 Hip-Hop style pages, from East Coast and West Coast rap to trap, boom bap, jazz rap, international hip-hop, and instrumental beat tapes.
- Each entry distinguishes its scene, production vocabulary, lyrical/performance conventions and relationship to adjacent labels; each includes at least three HTTPS further-reading sources.
- Individually researched style coverage at that release stood at **91/230**; **139 remained**.
- Added cumulative dev.50 validation while preserving previous numbered releases.

### dev.49 — Electronic style research batch
- Added individualized, source-backed history and detailed sound analysis to 13 Electronic styles: Synth Pioneers & Kosmische, House, Techno, Dub Techno, Minimal & Microhouse, Ambient Techno & Ambient House, IDM & Braindance, Jungle & Drum and Bass, UK Garage/Dubstep/Bass, Trip-Hop, Downtempo & Chill, French Touch & Electro, and Synthwave & Chillwave.
- Each page includes a historically specific account, musical listening analysis and at least three HTTPS further-reading sources.
- Individually researched style coverage now stands at 71/230; 159 remain.
- Added cumulative dev.49 validation while preserving previous numbered releases.

### dev.48 — Rock style research batch
- Added individualized, source-backed history and detailed sound analysis to 12 Rock styles.
- Each page includes scene context, representative musicians and at least three HTTPS further-reading sources.
- Combined with dev.45–dev.47, 58 of 230 style pages now have individually researched histories and sound descriptions; 172 remain.
- Added repeatable dev.48 validation while preserving all earlier releases.

### dev.47 — Punk & Post-Punk style research batch
- Added individualized, source-backed history and detailed sound analysis to 18 Punk & Post-Punk styles.
- Each page includes scene context, representative musicians and at least three HTTPS further-reading sources.
- Combined with dev.45 and dev.46, 46 of 230 style pages now have individually researched histories and sound descriptions; 184 remain.
- Added repeatable dev.47 validation while preserving all earlier releases.

### dev.46 — Hard Rock style research batch
- Added individualized, source-backed history and sound analysis to all 13 Hard Rock styles.
- Each page includes scene context, representative musicians and at least three HTTPS further-reading sources.
- Combined with dev.45, 28 of 230 style pages now have individually researched histories and sound descriptions; 202 remain.
- Added repeatable dev.46 validation while preserving all earlier releases.

### dev.45 — Jazz style research batch
- Expanded all 15 jazz style pages with individually written historical narratives and detailed sound descriptions.
- Added source trails to each researched jazz style and rendered them directly on style pages.
- Added a repeatable style-research data file and dev.45 validation.
- The remaining 215 style pages still require individualized research; existing coverage remains intact.
: v1.6.1-dev.45

This increment deepens the artist/genre/style encyclopedia and makes its historical network more useful. Artist pages now show chronological, source-linked album-history notes wherever the exact artist credit has researched album entries. Every one of the 15 primary genre pages has a curated historical essay, scene/connection discussion, listening guide, timeline and six representative starting albums resolved against the canonical catalog. All 230 style pages now have three explicit nearby-style comparisons and representative albums selected from the collection. The connections map and artist/genre pages now include source-backed links to labels, producers, collectives and regional scenes as well as artist-to-artist relationships.

The release adds 12 primary-genre histories, 24 historical ecosystem entities and 36 sourced artist-to-entity edges. The previous six genre-history records are preserved, including three legacy scene entries not used as primary genre pages. Style comparison prompts are generated from the style taxonomy, editorial lineage and shared representative-artist data; they are listening aids, not claims of direct influence. Representative album lists are collection entry points, not definitive rankings.

### v1.6.1-dev.44 — Deeper encyclopedia research and historical ecosystem
- Added album-by-album historical notes to artist development pages using exact-match `data/album_history.json` records; context, legacy notes and source links remain attached to each album.
- Added curated source-backed history, connections, guided listening, timelines and source lists for all 15 primary genres.
- Added six canonical representative starting albums to every primary genre page and three collection-grounded representative album picks to every style page.
- Added 690 nearby-style comparison prompts covering all 230 style pages, prioritizing explicit lineage links and shared representative artists before same-genre fallback comparisons.
- Added 24 historical ecosystem entities and 36 source-backed links from artists to labels, producers, collectives and scenes; surfaced them on artist/genre/style pages and in the multi-hop connections map.
- Added `scripts/build_genre_history.js`, `scripts/build_music_history_entities.js`, `scripts/build_style_comparisons.js` and `tests/check_dev44.js`.
- Preserved previous artist biographies, 135 source-backed artist-to-artist relationships, all 248 album histories, the 4,683-album catalog, profile-local listening data and all earlier numbered releases.
- `npm run build` passed, including cumulative regression tests, data/quality validation, deep taxonomy generation, the dev.44 checks and offline HTML generation. `npm test` was not run because `jsdom` is not installed in this environment. Live-browser visual/interaction QA remains outstanding.

### Current project totals
- Hip Hop Canon: **134/134 complete**.
- Rock Canon: **103/180 complete; 77 remaining**.
- Album-history records: **248**.
- Artist profiles: **45**; existing artist-to-artist edges: **135**; new artist-to-ecosystem edges: **27**.
- Primary genres: **15**, each with curated history; style taxonomy: **230**, each with comparison prompts.
- Historical ecosystem catalogue: **24 entities**.
- Canonical album catalog: **4,683 albums**.

### Build and maintenance
Run `npm run build`. It regenerates genre-history, entity and style-comparison runtime bundles, runs cumulative regression/data/quality checks, regenerates the deep taxonomy and builds the standalone offline HTML. Edit source JSON and templates; do not hand-edit generated runtime bundles or the offline HTML.


## Previous release snapshot: v1.6.1-dev.41

This release pivots the current development focus from Rock album-history expansion to richer artist, genre and style pages. All **45 artist profiles** now have expanded biographies; all **15 primary genre overviews** have fuller descriptions; and **32 style pages** have expanded historical narratives and more detailed “What it sounds like” explanations. Nine genre pages also receive additional history and sonic context, and 28 style-card descriptions have been expanded. Rock album-history progress remains **103/180**; Hip Hop remains **134/134** complete.

### v1.6.1-dev.41 — Artist and genre knowledge expansion
- Expanded all 45 sourced artist biographies while preserving existing milestones and source links.
- Expanded all 15 primary genre overview descriptions, clarifying scene histories, stylistic diversity and category boundaries.
- Expanded 28 style-card descriptions and 32 detailed style pages across Rock, Hard Rock, Indie, Punk and Folk.
- Added historical context and more detailed listening descriptions to nine genre pages: Rock, Indie, Punk, Hard Rock, Electronic, Jazz, Hip Hop, R&B and Global.
- Updated style-page rendering to display multi-paragraph history sections cleanly.
- Added `tests/check_dev41.js` to validate profile/runtime synchronization, HTTPS sources, genre coverage and expanded genre/style prose.

### Current project totals
- Hip Hop Canon: **134/134 complete**.
- Rock Canon: **103/180 complete; 77 remaining**.
- Album-history records: **248**.
- Artist profiles: **45**; sourced relationship edges: **135**.
- Canonical album catalog: **4,683 albums**.

## v1.6.1-dev.35 — Rock research batch 4

This release adds 10 sourced Rock histories: *Rust Never Sleeps* (Neil Young & Crazy Horse), *The Velvet Underground* (The Velvet Underground, 1969), *Blonde on Blonde* (Bob Dylan), *Ladies and Gentlemen We Are Floating in Space* (Spiritualized), *The Band* (The Band, 1969), *Trout Mask Replica* (Captain Beefheart & His Magic Band), *Harvest* (Neil Young), *Moondance* (Van Morrison), *Selling England by the Pound* (Genesis), and *Crosby, Stills & Nash* (Crosby, Stills & Nash). Each entry separates context, legacy and reception/evidence notes and includes at least two HTTPS sources.

The batch adds late-1960s experimental and roots-rock history, Nashville recording culture, early-1970s singer-songwriter and progressive rock, and late-1990s space rock. It also strengthens coverage of live/studio hybrid production, ensemble recording, and artist-led studio practice. The integrated `npm run build` validation suite passed; live-browser QA remains outstanding.

### Current research totals
- Hip Hop Canon: **134/134 complete**.
- Rock Canon: **73/180 complete; 107 remaining**.
- Album-history records across the project: **218**.
- Artist profiles: **45**.
- Typed, sourced artist relationship edges: **135**.
- Canonical album catalog: **4,683 albums**.

### Next genre sequence
1. Continue Rock — 180-album Canon.
2. Hard Rock — 102-album Canon.
3. R&B — 105-album Canon.

Hard Rock remains a separate research category; do not count it toward Rock.

## v1.6.1-dev.33 — Rock research batch 2

This release adds 13 sourced Rock histories: *Workingman's Dead* (Grateful Dead), *Another Green World* (Brian Eno), *Spirit of Eden* (Talk Talk), *In Rainbows* (Radiohead), *Rain Dogs* (Tom Waits), *To Be Kind* (Swans), *Spiderland* (Slint), *Daydream Nation* (Sonic Youth), *In Utero* (Nirvana), *Hotel California* (Eagles), *All Things Must Pass* (George Harrison), *Superunknown* (Soundgarden), and *Siamese Dream* (The Smashing Pumpkins). Each includes context, legacy, reception and at least two HTTPS sources. Coverage spans roots rock, ambient/art rock, post-rock precursors, experimental rock, alternative rock and grunge.

### Current research totals
- Hip Hop Canon: **134/134 complete**.
- Rock Canon: **29/180 complete; 151 remaining**.
- Album-history records across the project: **174**.
- Artist profiles: **45**.
- Typed, sourced artist relationship edges: **135**.
- Canonical album catalog: **4,683 albums**.

### Next genre sequence
1. Continue Rock — 180-album Canon.
2. Hard Rock — 102-album Canon.
3. R&B — 105-album Canon.

Hard Rock remains a separate research category; do not count it toward Rock. Run `npm run build` from the project root to execute integrated checks and regenerate the offline application. See `TEST_REPORT.md`, `MANUAL_TEST_CHECKLIST.md`, and `AI_HANDOFF.md`.

### Run locally
Run `npm install` once if dependencies are available, then `npm run build` and start the project’s local server from the project root. Open `http://localhost:8000/`. Use the same browser and origin when preserving local profile data; do not clear site data.

## Run and edit the project

### Requirements
- Node.js (the project was validated with Node.js 22).
- Python 3 for the offline HTML build step.
- The `jsdom` development dependency is declared in `package.json`; install project dependencies with `npm install` when package installation is available.

### Run the local app
1. Extract the source ZIP.
2. Open a terminal in the extracted `Music-Discovery-v1.6.1-dev.47` project root.
3. Run `python -m http.server 8000`.
4. Open `http://localhost:8000/` in your browser. The project’s app entry point is served from the project root in the validated local setup; do not switch browser/origin if you need to preserve local profile data.

### Edit data and application logic
- Canonical album catalog: `app/albums.js` (source catalog used by the current app).
- Album-history research source: `data/album_history.json`.
- Artist profiles: `data/artist_profiles.json`.
- Typed artist relationships: `data/artist_relationships.json`.
- Genre history: `data/genre_history.json`.
- Research ledger: `data/research_progress.json`.
- Main application logic template: `app/main.template.js`.
- HTML shell template: `app/index.template.html`.
- Research datasets are mirrored into runtime JavaScript files under `app/`; update the JSON source files and regenerate the mirrors through the build. Do not hand-edit generated `app/main.js` or the offline HTML.

### Build and test
- Run `npm run build` from the project root. This runs integrated regression checks, data validation, quality checks, deep style checks and regenerates the runnable app and offline HTML.
- Run `npm test` for the broader test script. It was attempted but stopped at `tests/check4.js` because the declared `jsdom` dependency is not installed. The integrated `npm run build` regression suite passed.
- Run `node --check app/main.js` for a JavaScript syntax check.

### Profile-data preservation
Profile data is stored locally in the browser. Keep the same browser and origin when moving between builds if you want the same local data to remain visible. Do not clear site data as a troubleshooting step. You and Dad remain isolated profiles; keep separate exports as backups.

### Release contents
The source ZIP includes the complete project source, data, tests, scripts and documentation. The separate offline HTML is a standalone generated build. Previous numbered release artifacts are intentionally preserved and are not overwritten by this release.


## Historical research status (dev.33)

At dev.34, Rock stood at 43/180. The dev.37 ledger advances this to 73/180; see `data/research_progress.json`.

### v1.6.1-dev.38
This release adds ten researched Rock album histories and advances the Rock research ledger to 83/180. Run `npm run build` to regenerate the offline application.

### v1.6.1-dev.39
This release adds ten researched Rock album histories and advances the Rock research ledger to 93/180. Run `npm run build` to regenerate the offline application. See `TEST_REPORT_v1.6.1-dev.39.md` for validation results.

### v1.6.1-dev.40 research update
Rock research is now **103/180** exact Canon matches, with 77 remaining. The ninth Rock batch adds ten histories. See `data/research_batches/2026-12-17-rock-batch9.json`, `TEST_REPORT_v1.6.1-dev.40.md`, and `AI_HANDOFF.md`.


## v1.6.1-dev.43 research expansion

All 45 artist profiles now include five editorial research dimensions (development, songwriting, production, influences/collaborators, career transitions) displayed in a dedicated section alongside the profile's further-reading links. All 15 genre pages and every style page receive additional scene/branch context and a focused listening expansion. Derived style pathways are explicitly editorial navigation aids, not claims of direct historical influence. Run `npm run build` to regenerate the offline application and deep-history runtime.

## dev.45 research scope and validation
The first individualized style-research batch expands all 15 Jazz style pages. Each now has a longer history, a more specific sound description, and visible institutional/scholarly source links. The other 215 style pages remain in the research queue. Run `npm run build` to regenerate the offline application and run the cumulative checks. `npm test` requires the declared `jsdom` development dependency to be installed. See `TEST_REPORT.md` and `MANUAL_TEST_CHECKLIST.md` for validation status.


## v1.6.1-dev.47 research scope

The individualized style-research queue now covers 46/230 styles: 15 Jazz styles, 13 Hard Rock styles and 18 Punk & Post-Punk styles. The remaining 184 styles still require individually researched historical narratives, sound descriptions and source trails. The current batch is stored in `data/style_research.json` and validated by `tests/check_dev47.js`. The full taxonomy remains at 230 styles.


## v1.6.1-dev.47 — Punk style research batch

This release adds individually researched histories and detailed sound analyses for 18 Punk & Post-Punk styles: Proto-Punk, '77 Punk, Hardcore, Post-Punk, Gothic Rock & Darkwave, New Wave, Art Punk, Post-Hardcore, Emo & Midwest Emo, Pop Punk, Riot Grrrl, Ska & 2 Tone, Garage Punk & Psychobilly, Dance-Punk, Punk Blues, Punk 'n' Roll, Street Punk & Oi!, and Anthem Emo. Each page includes a curated source trail. The style research dataset now covers 46/230 styles; 184 remain.

## v1.6.1-dev.48 — Rock style research

This release adds 12 individually researched Rock style pages: British Invasion & '60s Rock, Classic Rock, Psychedelic Rock, Garage Rock, Progressive Rock, Krautrock, Art Rock, Glam Rock, Blues Rock, Roots & Americana Rock, Grunge, and Britpop. Each has a multi-paragraph historical account, detailed sound analysis and at least three HTTPS further-reading sources. The curated source of truth is `data/style_research.json`; `scripts/build_deep.js` embeds it in `app/deep.js`, and the style-page renderer displays the sources.

Individualized style research now covers **58/230 styles** (15 Jazz, 13 Hard Rock, 18 Punk & Post-Punk, 12 Rock); **172 remain**. This count is deliberately limited to entries with bespoke histories, sound descriptions and source trails; generic catalog descriptions do not count.

Run `npm run build` to regenerate the application and execute cumulative regression checks. `tests/check_dev48.js` validates this batch. The latest integrated build passed. `npm test` remains dependent on the declared `jsdom` development dependency; see `TEST_REPORT.md` for the exact validation status.


## dev.53 research update
Added 7 Rock and 10 Indie style research pages (17 total), each with an individualized historical overview, sound analysis, three HTTPS references, and a research note. Total individually researched styles: 137/230.


## v1.6.1-dev.56 — Folk research expansion

This release adds 11 individually researched Folk style entries: Folk Revival, British Folk Revival, Folk Rock, Singer-Songwriter, Psychedelic Folk, Primitive Guitar, Traditional Folk, Dark Folk, Chamber Folk, Indie Folk, and Folk Punk. Each entry includes a multi-paragraph history, sound analysis, three HTTPS references, and a research note. The cumulative style-research dataset now contains 169 of 230 catalog styles.

Run `npm run build` to regenerate runtime research data and the standalone offline HTML. Run `npm test` for the broader suite; see `TEST_REPORT.md` for the environment-specific result.

## v1.6.1-dev.60 — Classical research expansion

The individualized style-research dataset now covers **213 of 230 styles (92.6%)**. This release adds all 15 Classical taxonomy entries: Medieval & Renaissance, Baroque, Classical Era, Romantic, Late Romantic & Impressionist, 20th-Century Modernism, Minimalism, Contemporary Classical, Choral & Sacred, Opera & Oratorio, Art Song & Lieder, Solo Piano, Chamber Music & String Quartets, Symphonies & Orchestral, and Concertos. Each has a multi-paragraph history, a detailed sound description, three HTTPS references and a research note.

The remaining inventory is **17 Global styles**. Run `npm run build` to regenerate the runtime mirror and standalone offline application. `tests/check_dev60.js` validates this batch and its taxonomy/runtime integration. The broader `npm test` script remains blocked in this environment because the declared `jsdom` dependency is not installed; see `TEST_REPORT.md`.

## dev.63 — Artist Expansion

This release expands the artist encyclopedia from 45 to 50 profiles. Five new dossiers cover Aretha Franklin, Joni Mitchell, Prince, Stevie Wonder and Fela Kuti. Each dossier includes an interpretive overview, musical-language analysis, creative-method discussion, three chronological career periods, representative recordings and active-listening prompts. Each new profile has at least three HTTPS research references and is synchronized into the offline runtime bundle.

Five individually sourced relationship records were also added, covering Franklin/Wonder, Mitchell/Charles Mingus, Prince/The Revolution, Wonder/Motown and Kuti/Africa 70. The canonical JSON files in `data/artist_profiles.json` and `data/artist_relationships.json` remain the editable sources; `app/artist_profiles.js` and `app/artist_relationships.js` are generated runtime mirrors.

Build with `npm run build`. The new cumulative test is `node tests/check_dev63.js`.

## dev.64 artist expansion

Release `1.6.1-dev.64` expands the artist encyclopedia to 75 profiles. The 25 additions are Lou Reed, Patti Smith, Neil Young, Robert Plant, Ronnie James Dio, Rakim, André 3000, MF DOOM, JAY-Z, Pusha T, Marvin Gaye, Curtis Mayfield, Sade, D’Angelo, Erykah Badu, Aphex Twin, Autechre, The Chemical Brothers, Burial, Giorgio Moroder, John Coltrane, Thelonious Monk, Alice Coltrane, Youssou N’Dour and King Sunny Adé.

Each dossier contains historical overview, musical-language and creative-method analysis, three career-period essays, listening entry points, active-listening questions and research references. Canonical data lives in `data/artist_profiles.json` and `data/artist_relationships.json`; runtime mirrors are regenerated by `node scripts/build_artist_data.js` (also run automatically by `npm run build`).

## Release 1.6.1-dev.66

Dev.66 expands the connected artist-history resource with four new artist profiles: Kate Bush, Depeche Mode, New Order, and Nick Cave and the Bad Seeds. It also deepens the existing Kraftwerk, Fela Kuti, Missy Elliott, and Lauryn Hill pages with improved historical context and/or guided discography pathways. Artist pages now include more explicit listening routes through major career transitions.

The album-history collection grows from 260 to 273 records (13 net-new histories). New entries cover Kate Bush, Depeche Mode, Kraftwerk, Fela Kuti, Missy Elliott, Lauryn Hill/Fugees, New Order, and Nick Cave and the Bad Seeds. The research distinguishes album context, musical development, legacy and documented reception, with source links attached to each record.

The connected network now contains 87 artist profiles, 203 typed artist relationships, 39 historical entities and 52 sourced artist-to-entity links. Canonical sources remain `data/artist_profiles.json`, `data/album_history.json`, `data/artist_relationships.json` and `data/music_history_entities.json`; generated runtime mirrors must be rebuilt with `npm run build`.

## Release 1.6.1-dev.67

Dev.67 expands the artist and album-history encyclopedia together. Six new artist dossiers were added: Bob Dylan, Radiohead, Nick Drake, Janet Jackson, Selena, and Lucinda Williams. Each includes a historical overview, musical-language and creative-method analysis, historical context, three career periods, two guided listening pathways, four listening questions, and three HTTPS sources.

Nineteen new album histories were added across these artists. Artist relationships and historical-entity links now connect the dossiers to collaborators, scenes, styles and movements. Rock Canon coverage is recalculated from exact title + artist + year matches and now stands at 105/180.

Canonical research data remains in `data/artist_profiles.json`, `data/album_history.json`, `data/artist_relationships.json`, and `data/music_history_entities.json`. Runtime mirrors are generated by `scripts/build_artist_data.js`, `scripts/build_album_history.js`, and the existing graph builders. Do not edit generated runtime files directly.

Build with `npm run build`. The new dev.67 regression test is `tests/check_dev67.js`.

## dev.69 research expansion

This release adds eight artist dossiers across hard rock/metal, hip-hop, electronic music and pop, 16 guided discography pathways, and 18 net-new album histories (21 target titles reviewed). Canonical research lives in `data/artist_profiles.json`, `data/album_history.json`, `data/artist_relationships.json` and `data/music_history_entities.json`. Regenerate runtime mirrors with `npm run build`; do not hand-edit generated files under `app/`.

## Release 1.6.1-dev.70 — canonical album-history expansion

Dev.70 adds 24 album histories chosen to address canonical artists with comparatively thin coverage. The additions span Bob Dylan, The Strokes, Joni Mitchell, Talking Heads, The Clash, The Smiths, Stevie Wonder, Prince, Fleetwood Mac, Aphex Twin and Aretha Franklin. They are designed as connected listening-history entries: each explains the album's place in its artist's development and identifies stylistic or historical links that can support future network work.

Canonical source: `data/album_history.json`. Run `npm run build` to regenerate the runtime data and standalone offline application. Run `node tests/check_dev70.js` for the release-specific regression check.

## Current development release: v1.6.1-dev.76

The artist encyclopedia now contains 144 profiles and 267 typed artist relationships. Dev.76 adds 18 profiles across American alternative rock, British post-punk/shoegaze, European electronic music, soul/R&B and heavy metal. African and Latin American traditions are intentionally deferred to the final expansion phase. Canonical artist data lives in `data/artist_profiles.json` and `data/artist_relationships.json`; regenerate runtime mirrors with `npm run build`. The release-specific regression check is `node tests/check_dev76.js`.


## dev.78 artist encyclopedia expansion

This release adds seven Japanese artists spanning electronic pop, experimental composition, punk-derived avant-garde music, noise and Shibuya-kei: Haruomi Hosono, Ryuichi Sakamoto, Yukihiro Takahashi, Phew, Boredoms, Merzbow and Cornelius. Their dossiers include career milestones, five research dimensions, career-period summaries and listening questions. The release adds sourced relationship records for documented memberships and collaborations, while explicitly labeling shared-scene context as such.

Run `npm run build` from the project root to regenerate the application and execute the build's regression checks. Run `npm test` for the project's test command. Browser-based manual checks are listed in `MANUAL_TEST_CHECKLIST_v1.6.1-dev.79.md`.


## Latest artist encyclopedia expansion — dev.80

The current source release is **1.6.1-dev.80**. It contains 183 artist profiles and 309 typed artist relationships. Dev.80 adds U2, Red Hot Chili Peppers, Elton John, ABBA, Whitney Houston, Beyoncé, Taylor Swift, Eminem and Drake. The profiles include career milestones, musical-development and production analysis, songwriting context, career periods and listening prompts.

Canonical artist data is stored in `data/artist_profiles.json` and `data/artist_relationships.json`; generated runtime files are `app/artist_profiles.js` and `app/artist_relationships.js`. Edit the canonical JSON, then run `node scripts/build_artist_data.js`. The dev.80 regression test is `tests/check_dev80.js` and is included in both `npm run build` and `npm test`.

Research priorities favor widely recognized artists before specialist or obscure names. African and Latin American expansion remains deliberately deferred to the final phase.


## Current release — v1.6.1-dev.81

The latest artist-encyclopedia expansion adds **10 widely recognized artists**: Michael Jackson, Mariah Carey, Rihanna, Jay-Z, Kanye West, Lady Gaga, Adele, Justin Timberlake, Bruno Mars and Billie Eilish. The encyclopedia now contains **193 artist profiles** and **320 typed artist relationships**. Each profile includes five research dimensions, career periods, pathway guidance and active-listening questions. Album histories remain at **396** and researched styles at **230**.

This installment prioritizes major pop, R&B and hip-hop artists before the final specialist/obscure-artist phase. African and Latin American expansion remains reserved for last. See `CHANGELOG.md`, `AI_HANDOFF.md` and `TEST_REPORT_v1.6.1-dev.81.md` for release details.

## Current release — v1.6.1-dev.83

The current release contains **214 artist profiles**, **339 sourced artist relationships**, **396 album histories**, and **230 researched styles**. Dev.83 adds The Weeknd, Kendrick Lamar, Nicki Minaj, Post Malone, Miley Cyrus, Harry Styles, Olivia Rodrigo, Sabrina Carpenter, Lana Del Rey and The Killers. It includes updated runtime data, regression checks, release notes and AI handoff documentation.

This batch continues the mainstream-first strategy. Obscure/specialist artists remain deferred to the final installment, and African and Latin American artist expansion remains reserved for last. Guided-listening sequences are populated only when exact album-history matches are confirmed; otherwise the profile supplies a listening focus without inventing catalog records. See `TEST_REPORT_v1.6.1-dev.83.md` and `MANUAL_TEST_CHECKLIST_v1.6.1-dev.83.md` for validation status.

## Current release — v1.6.1-dev.85

The artist encyclopedia now contains **231 profiles** and **345 sourced artist relationships**. Dev.85 adds seven researched profiles: Arctic Monkeys, blink-182, My Chemical Romance, Fall Out Boy, Nine Inch Nails, Deftones and Avicii. Foo Fighters was already present and was not duplicated. Each new profile includes a biography, milestones, five research dimensions, three career-period guides, two guided-listening pathways and four active-listening questions. Album histories remain at **396** and researched styles at **230**.

This batch continues the mainstream-first direction across alternative rock, pop-punk, industrial rock, alternative metal and electronic dance music. Obscure/specialist artists remain deferred, and African and Latin American expansion remains reserved for the final phase. See `TEST_REPORT_v1.6.1-dev.85.md` and `MANUAL_TEST_CHECKLIST_v1.6.1-dev.85.md`. Automated build and manual QA status are recorded separately.

## Current release — v1.6.1-dev.84

The artist encyclopedia now contains **224 profiles** and **345 sourced artist relationships**. Dev.84 adds ten broadly recognized acts across alternative rock, pop-punk, alternative metal and genre-crossing pop/rock: Linkin Park, Korn, Muse, Gorillaz, Paramore, Twenty One Pilots, Imagine Dragons, System of a Down, Avril Lavigne and Evanescence. Each profile includes a biography, career milestones, five research dimensions, three career-period guides, guided-listening descriptions and active-listening questions. Album histories remain at **396** and researched styles at **230**.

This batch follows the mainstream-first direction: familiar artists take priority; obscure and specialist acts are deferred until the final installment. African and Latin American expansion remains reserved for last. Listening pathway sequences are not populated unless exact album-history matches are verified. See `TEST_REPORT_v1.6.1-dev.84.md` and `MANUAL_TEST_CHECKLIST_v1.6.1-dev.84.md` for validation and outstanding manual checks.
