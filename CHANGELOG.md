# Changelog

## v1.6.1-dev.85

- Added seven researched artist dossiers: Arctic Monkeys, blink-182, My Chemical Romance, Fall Out Boy, Nine Inch Nails, Deftones and Avicii. Foo Fighters was already present and was not duplicated.
- Each profile includes five research dimensions, career milestones, three career-period guides, two guided-listening pathways and four listening questions.
- Added `data/artist_expansion_batches/2026-12-18-dev85-mainstream-batch.json` and `tests/check_dev85.js`.
- Artist profiles: 224 → 231; relationships remain 345; album histories remain 396; researched styles remain 230.
- Preserved mainstream-first expansion; African and Latin American artist expansion remains reserved for the final phase.
- Preserved all earlier numbered release artifacts in the source archive.


## v1.6.1-dev.79 — Mainstream artist encyclopedia expansion

- Added 10 high-recognition artist profiles: The Beatles, Led Zeppelin, Pink Floyd, Bruce Springsteen, Fleetwood Mac, Eagles, Guns N’ Roses, Green Day, Oasis and Coldplay.
- Added detailed career milestones, musical-development and songwriting analysis, production notes, historical context, career periods and guided-listening questions.
- Added four conservative, sourced influence relationships connecting Oasis, Green Day, Guns N’ Roses and The Beatles to existing profiles.
- Prioritized artists likely to serve as accessible discovery entry points; specialist and obscure artists remain deferred. African and Latin American expansion remains reserved for the final phase, as requested.
- Album-history count is unchanged; guided pathways use album links only where corresponding album-history records exist.

# Changelog

## v1.6.1-dev.85

- Added seven researched artist dossiers: Arctic Monkeys, blink-182, My Chemical Romance, Fall Out Boy, Nine Inch Nails, Deftones and Avicii. Foo Fighters was already present and was not duplicated.
- Each profile includes five research dimensions, career milestones, three career-period guides, two guided-listening pathways and four listening questions.
- Added `data/artist_expansion_batches/2026-12-18-dev85-mainstream-batch.json` and `tests/check_dev85.js`.
- Artist profiles: 224 → 231; relationships remain 345; album histories remain 396; researched styles remain 230.
- Preserved mainstream-first expansion; African and Latin American artist expansion remains reserved for the final phase.
- Preserved all earlier numbered release artifacts in the source archive.


## v1.6.1-dev.78

- Added seven Japanese artist encyclopedia dossiers: Haruomi Hosono, Ryuichi Sakamoto, Yukihiro Takahashi, Phew, Boredoms, Merzbow and Cornelius.
- Added twelve sourced artist-relationship records connecting YMO's founding members, Happy End, Sadistic Mika Band, Aunt Sally, Flipper's Guitar and documented Japanese experimental-scene context.
- Added `tests/check_dev78.js` to validate profile completeness, research sections, dossier structure and key relationship edges.
- Preserved the dev.77 dataset and all previous numbered release artifacts in the source archive.
- African and Latin American artist expansion remains deferred, as requested.

## Earlier releases

## 1.6.1-dev.77 — 2026-12-18

### Added
- Thirteen artist dossiers: Can, Neu!, Faust, Tangerine Dream, The Fall, Gang of Four, Siouxsie and the Banshees, Bauhaus, Echo & the Bunnymen, Parliament, Donny Hathaway, Megadeth and Anthrax.
- Twenty-two sourced relationship records connecting the new artists to existing artists and documented scenes, collaborations, membership histories and influences.
- Batch ledger `data/artist_expansion_batches/2026-12-18-dev77-batch.json` and cumulative regression test `tests/check_dev77.js`.

### Updated
- Artist profiles: 144 → 157.
- Typed artist relationships: 267 → 289.
- Package version and `VERSION`: `1.6.1-dev.77`.
- Historical dev.76 regression count assertions now use minimums so later releases remain compatible.
- README and AI handoff updated to identify dev.77 as the working baseline.

### Research notes
- The batch adds coverage of the Cologne and Düsseldorf experimental scenes, Berlin School electronic music, Manchester and Leeds post-punk, gothic/post-punk, 1970s funk/soul and American thrash metal.
- Pathways use only exact artist/album pairs present in the canonical in-app album catalog. Some profiles have fewer catalog albums than others; pathways are constrained accordingly rather than inventing catalog entries.
- Relationship types distinguish shared scene context from direct membership, collaboration and influence. URLs are stored as source references; automated checks verify source labels and HTTPS formatting, not the live availability or full evidentiary content of every URL.
- African and Latin American artist expansion remains deferred to the final major phase, as requested.

## 1.6.1-dev.76 — 2026-12-17

### Added
- Eighteen researched artist dossiers: Dinosaur Jr., Pavement, Swans, The Replacements, Hüsker Dü, Slowdive, My Bloody Valentine, Wire, Scott Walker, Boards of Canada, Squarepusher, Oneohtrix Point Never, Al Green, Isaac Hayes, Minnie Riperton, Judas Priest, Slayer and Motörhead.
- Each dossier includes a sourced biography, six or more career milestones, five research dimensions, three career-period essays, two guided listening pathways grounded in canonical catalog albums, and four active-listening questions.
- Twenty sourced artist-network relationships spanning documented collaboration, membership, production and shared-scene context. Scene parallels are not represented as direct influence claims.
- Batch ledger `data/artist_expansion_batches/2026-12-17-dev76-batch.json` and regression test `tests/check_dev76.js`.

### Updated
- Artist profiles: 126 → 144.
- Sourced artist relationships: 247 → 267.
- Package version, lockfile and `VERSION`: `1.6.1-dev.76`.
- Generated runtime mirrors and artist-encyclopedia progress metadata updated.
- Album histories remain 396; Rock Canon exact-match coverage remains 127/180 (53 remaining).

### Research notes
- This batch prioritizes American alternative rock, British post-punk and shoegaze, European electronic music, soul/R&B and heavy metal. African and Latin American traditions are deliberately deferred to the final expansion phase, as requested.
- Profile pathways are validated against the canonical album catalog. Historical claims are tied to profile source lists; musical interpretation is editorial. HTTPS formatting and source labels are checked, but this automated build does not independently verify that every external URL remains live.

## 1.6.1-dev.73 — 2026-12-17

### Added
- Ten researched Rock Canon album histories: David Bowie’s “Heroes,” Neil Young’s *On the Beach*, Pink Floyd’s *The Wall*, The White Stripes’ *White Blood Cells*, Alice in Chains’ *Jar of Flies*, Pescado Rabioso’s *Artaud*, Invisible’s *El Jardín de los Presentes*, Neu!’s *Neu! 75*, Faust’s *Faust IV*, and the *Nuggets* compilation.
- Batch ledger `data/research_batches/2026-12-17-rock-batch11.json`.
- Regression test `tests/check_dev73.js`, integrated into build and test scripts.

### Updated
- Album histories: 386 → 396.
- Rock Canon exact-match coverage: 117/180 → 127/180; 53 remain.
- Package version and `VERSION`: `1.6.1-dev.73`.

### Research notes
- Selection balances major British and American records with Argentine rock and German experimental traditions, plus a foundational garage-rock compilation.
- Each history separates context, legacy and reception and includes at least two HTTPS sources.
- Source presence and HTTPS formatting are regression-checked; URLs have not all been independently live-verified.

# Changelog — dev.71

### dev.71 — 2026-12-17

- Added 27 net-new exact-match album histories across 11 underrepresented essential artists: David Bowie (3), Bruce Springsteen (3), Neil Young (3), R.E.M. (3), The Cure (3), Patti Smith (3), Pavement (3), Sonic Youth (2), Lauryn Hill (1), Bob Dylan (2) and The Strokes (1).
- Entries emphasize career transitions, stylistic shifts, production approaches and historical context. Lauryn Hill's *MTV Unplugged No. 2.0* is explicitly treated as a live album and as a post-debut career document.
- Recalculated the exact-match Rock Canon ledger: 107/180 histories complete, 73 remaining. Two dev.71 additions also qualify as exact Rock Canon matches.
- Added `tests/check_dev71.js` and integrated it into cumulative build/test scripts. Updated package metadata, lockfile and VERSION to `1.6.1-dev.71`.
- `npm run build`: PASSED through all cumulative checks, data validation, quality validation and offline HTML generation. `npm test`: dependency-blocked at `tests/check4.js` because `jsdom` is not installed. Browser manual QA remains pending.

---

# Historical changelog — earlier releases

### dev.68 — 2026-12-17

- Added six artist profiles: AC/DC, Iron Maiden, The Smashing Pumpkins, The Strokes, Madonna and Daft Punk. Expanded Prince and Public Enemy dossiers while retaining earlier biography/research content.
- Added two guided discography pathways per artist, three career-period essays, four active-listening questions and source-backed historical context.
- Added 15 net-new exact-match album histories; 17 selected records were checked, with two already-existing records retained. Total album histories: 307.
- Added 13 sourced typed artist relationships, seven historical entities and eight artist-to-entity links. New connections distinguish direct membership/production/collaboration from scene and stylistic association.
- Added `tests/check_dev68.js` and cumulative build/test integration. Updated package, lockfile and VERSION metadata to `1.6.1-dev.68`.
- `npm run build`: passed all cumulative checks, data validation, quality validation and offline HTML generation. `npm test`: attempted and blocked at `tests/check4.js` because `jsdom` is not installed. Browser manual QA remains pending.

---

## v1.6.1-dev.62 — 2026-12-17

### Added
- Added comprehensive artist dossiers for David Bowie, Miles Davis, Kraftwerk, Nas and Kendrick Lamar.
- Each dossier includes a long-form overview, musical-language/performance analysis, creative-method and collaboration context, three career-period essays, representative recordings and active-listening questions.
- Added authoritative further-reading sources to the five artist profiles.
- Added a dedicated `Comprehensive artist dossier` section to artist pages, preserving the existing profile, collection-derived views, relationship graph, album histories and separate You/Dad listening records.
- Added `tests/check_dev62.js` for dossier depth, career-period coverage, source links and renderer integration.

### Changed
- Updated package metadata, lockfile and VERSION to `1.6.1-dev.62`.
- Extended cumulative build and test scripts through dev.62.
- Regenerated `app/artist_profiles.js` from `data/artist_profiles.json` and rebuilt the offline application.

### Validation
- `npm run build`: passed through dev.62, including cumulative data and quality checks and offline HTML generation.
- `tests/check_dev62.js`: passed; 5 dossiers and 15 career-period essays validated.
- Artist profile count remains 45; 5 artist pages now have expanded dossiers.
- `npm test`: see TEST_REPORT.md for the environment's jsdom dependency status.
- Browser manual QA remains outstanding; see MANUAL_TEST_CHECKLIST.md.


## v1.6.1-dev.54 — Metal style research batch
- Added individualized, source-backed history and sound analysis for all 16 Metal styles, from traditional heavy metal and NWOBHM through thrash, death, black, doom, sludge, post-metal, blackgaze, progressive metal, metalcore, alternative/nu metal, industrial, power/symphonic, folk, drone and funk metal.
- Added at least three HTTPS further-reading references per entry, paragraph-structured historical accounts and individual research notes.
- Added `tests/check_dev54.js` and registered it in cumulative build and test scripts; updated the dev.53 regression check so it verifies historical entries remain present without incorrectly requiring the old cumulative total.
- Individually researched styles now total 153/230 (77 remaining).
- `npm run build` passed all cumulative checks, data and quality validation, offline HTML generation, and dev.45–dev.54 research checks.
- Preserved the dev.53 source and offline build as separate artifacts.


## v1.6.1-dev.46 — Hard Rock style research batch
- Added individually researched history and detailed sound analysis for all 13 Hard Rock style pages: Classic Hard Rock; Heavy Blues & Boogie; Heavy Psych & Proto-Metal; Prog & Organ Hard Rock; Occult Rock; Global Heavy Rock; Pub Rock & Aussie Boogie; Arena Rock & AOR; Glam & Sleaze Metal; Alt & Grunge-Era Hard Rock; Stoner & Desert Rock; Retro & Modern Hard Rock; and Action Rock.
- Added three or more HTTPS further-reading sources per style and retained the visible style-page source renderer.
- Added `tests/check_dev46.js`; registered it in the cumulative build and test scripts.
- Individually researched style pages now total 28/230 (15 Jazz + 13 Hard Rock); 202 remain.
- `npm run build` passed all cumulative checks, data/quality validation, offline HTML generation, dev.45 and dev.46 checks. `npm test` was attempted and stopped at `tests/check4.js` because `jsdom` is not installed; browser-level manual QA remains outstanding.
- Preserved the dev.45 source and offline build as separate artifacts.


## v1.6.1-dev.44 — Deeper artist, genre and style encyclopedia
- Added album-by-album historical notes on artist pages from exact-match researched album records, including legacy context and direct source links.
- Added curated histories, historical connections, listening guidance, timelines and sources to all 15 primary genre pages.
- Added six canonical representative starting albums for every primary genre and collection-grounded representative album picks for all 230 style pages.
- Generated 690 explicit nearby-style comparisons (three per style), using editorial lineage and shared representative artists where possible.
- Added 21 historical entities and 27 sourced artist-to-entity edges for labels, producers, collectives and scenes; surfaced these on pages and in the multi-hop connections map.
- Added three data-build scripts and `tests/check_dev44.js`; updated offline bundling and cumulative build scripts.
- Validation: `npm run build` passed. `npm test` not run (jsdom missing); live-browser QA remains outstanding.


## v1.6.1-dev.42 — Artist, genre and style encyclopedia phase

- Added collection-grounded artist sound fingerprints, era-by-era development views and more readable biography presentation.
- Expanded artist legacy panels with typed, source-backed relationship summaries.
- Added genre historical-connection panels that connect key artists, related artists, styles and cited relationship evidence.
- Added neighboring-style comparison cards and style lineage/artist-relationship panels.
- Preserved the distinction between sourced influence/collaboration claims and collection-derived similarity or taxonomy relationships.
- Added `tests/check_dev42.js` and wired it into the integrated build.
- Regenerated the deep bundle, main runtime, index and standalone offline application.

## 1.6.1-dev.41 — Artist and genre knowledge expansion
- Expanded all 45 source-attributed artist biographies with more detail on musical identity, career phases, stylistic range and the collection's relevant listening context. Existing milestones and source links were preserved.
- Expanded all 15 primary genre overview descriptions, adding clearer historical framing, scene context and distinctions between adjacent categories.
- Expanded 28 style-card descriptions and 32 detailed style histories / “What it sounds like” sections across Rock, Hard Rock, Indie, Punk and Folk.
- Added further historical and sonic context to the primary Rock, Indie, Punk, Hard Rock, Electronic, Jazz, Hip Hop, R&B and Global genre pages.
- Updated style-page rendering to split multi-paragraph history text into readable paragraphs.
- Added `tests/check_dev41.js` for biography length/source retention, profile mirror synchronization, genre overview depth, genre history/sound expansion and style history/sound coverage.
- Preserved album-history datasets and research totals: Hip Hop 134/134; Rock 103/180; 248 album-history records.
- Integrated build and offline HTML generation passed. Live-browser visual/interaction QA remains outstanding.

# Changelog

## v1.6.1-dev.85

- Added seven researched artist dossiers: Arctic Monkeys, blink-182, My Chemical Romance, Fall Out Boy, Nine Inch Nails, Deftones and Avicii. Foo Fighters was already present and was not duplicated.
- Each profile includes five research dimensions, career milestones, three career-period guides, two guided-listening pathways and four listening questions.
- Added `data/artist_expansion_batches/2026-12-18-dev85-mainstream-batch.json` and `tests/check_dev85.js`.
- Artist profiles: 224 → 231; relationships remain 345; album histories remain 396; researched styles remain 230.
- Preserved mainstream-first expansion; African and Latin American artist expansion remains reserved for the final phase.
- Preserved all earlier numbered release artifacts in the source archive.


## v1.6.1-dev.46 — Hard Rock style research batch
- Added individually researched history and detailed sound analysis for all 13 Hard Rock style pages: Classic Hard Rock; Heavy Blues & Boogie; Heavy Psych & Proto-Metal; Prog & Organ Hard Rock; Occult Rock; Global Heavy Rock; Pub Rock & Aussie Boogie; Arena Rock & AOR; Glam & Sleaze Metal; Alt & Grunge-Era Hard Rock; Stoner & Desert Rock; Retro & Modern Hard Rock; and Action Rock.
- Added three or more HTTPS further-reading sources per style and retained the visible style-page source renderer.
- Added `tests/check_dev46.js`; registered it in the cumulative build and test scripts.
- Individually researched style pages now total 28/230 (15 Jazz + 13 Hard Rock); 202 remain.
- `npm run build` passed all cumulative checks, data/quality validation, offline HTML generation, dev.45 and dev.46 checks. `npm test` was attempted and stopped at `tests/check4.js` because `jsdom` is not installed; browser-level manual QA remains outstanding.
- Preserved the dev.45 source and offline build as separate artifacts.


## 1.6.1-dev.37
- Added 10 sourced Rock album histories: *Ten* (Pearl Jam), *The Colour and the Shape*, *Transformer*, *At Fillmore East*, *Imagine*, *Meddle*, *Nebraska*, *Dirt*, *Green River*, and *Band on the Run*.
- Expanded album-level context, legacy, and reception with at least two HTTPS references per entry; distinguished contemporary context from retrospective recollection where relevant.
- Updated exact-match Rock research progress from 63/180 to 73/180 (107 remaining).
- Rebuilt application bundles and offline HTML; added dev.37 regression validation.


## v1.6.1-dev.35 — Rock research batch 4

- Added 10 researched Rock album histories: *Rust Never Sleeps*, *The Velvet Underground* (1969), *Blonde on Blonde*, *Ladies and Gentlemen We Are Floating in Space*, *The Band* (1969), *Trout Mask Replica*, *Harvest*, *Moondance*, *Selling England by the Pound*, and *Crosby, Stills & Nash*.
- Each entry separates historical context, legacy, and reception/evidence notes and includes at least two HTTPS sources.
- Updated Rock research progress from 43/180 to 53/180 (127 remaining).
- Regenerated runtime and offline application bundles.
- `npm run build` passed, including all integrated regression, navigation, profile, research, data-quality and offline-build checks; `node --check app/main.js` passed.
- Live-browser visual/interaction QA remains outstanding.


## v1.6.1-dev.34 — 2026-12-17

### Rock Canon research — batch 3
- Added 14 exact-match album histories: *Automatic for the People*; *Some Girls*; *Achtung Baby*; *The Kinks Are the Village Green Preservation Society*; *In the Court of the Crimson King*; *Lonerism*; *Yankee Hotel Foxtrot*; *Grace*; *Tago Mago*; *The Stone Roses*; *Screamadelica*; *F♯ A♯ ∞*; *Ágætis byrjun*; and *Elephant*.
- Expanded historical coverage across 1960s British art rock and concept songwriting, progressive rock, late-1970s rock reinvention, alternative rock, Manchester indie-dance, German experimental rock and Icelandic post-rock.
- Each new record separates context, legacy and reception/evidence, and includes at least two HTTPS sources. Contemporary reviews, retrospective criticism, artist/label documentation and broader scene context are identified accurately in the source notes.
- Rock exact-match coverage rises from 29/180 to **43/180** (137 remaining). Hip Hop remains complete at 134/134. Hard Rock remains separately queued; R&B follows Hard Rock.

### Data, tests and validation
- Updated `data/album_history.json`, generated `app/album_history.js`, and `data/research_progress.json` together.
- Added `tests/check_dev34.js` for all 14 histories, required prose fields, HTTPS sources, exact canonical title + artist + year matches and research-ledger totals.
- Updated the dev.33 cumulative regression test to retain its original 13-entry minimum while allowing later Rock batches.
- `npm run build` passed, including all integrated historical, navigation, data, quality and offline-build checks.
- `node --check app/main.js` passed. `npm test` was attempted but stopped at `tests/check4.js` because `jsdom` is not installed in this environment.
- Live-browser visual/interaction QA remains outstanding. Previous numbered releases remain preserved.

## v1.6.1-dev.32 — Rock research begins

Adds 12 new sourced Rock histories and refreshes four previously present entries with expanded context or source coverage, bringing exact-match Rock Canon coverage to 16/180: Revolver; Abbey Road; The Dark Side of the Moon; Wish You Were Here; Rumours; Low; Born to Run; Doolittle; The Velvet Underground & Nico; Are You Experienced; Nevermind; OK Computer; The Doors; Exile on Main St.; Kid A; and The Rise and Fall of Ziggy Stardust and the Spiders from Mars. Coverage spans 1960s studio experimentation and psychedelia, 1970s progressive and album-oriented rock, art rock, alternative rock and the turn-of-the-millennium electronic/experimental turn. Album-level reviews are paired with official artist pages or institutional sources where possible. Rock coverage is now 16/180 (164 remain); Hip Hop remains complete at 134/134. Hard Rock remains a separate queued Canon.

### Data and validation
- Updated `data/album_history.json`, generated `app/album_history.js`, and `data/research_progress.json` together.
- Added `tests/check_dev32.js` for exact title + artist + year matching, field completeness, source count, and research-ledger status.
- Full build and offline generation are run for this release; live-browser visual QA remains a separate manual check.

## v1.6.1-dev.28 — Hip Hop research expansion

Adds eight sourced Hip Hop album histories: *Life After Death*; *Like Water for Chocolate*; *The Marshall Mathers LP*; *Graduation*; *Late Registration*; *Blowout Comb*; *Stress: The Extinction Agenda*; and *Stakes Is High*. The batch adds East Coast double-album history, Soulquarians/neo-soul crossover, mainstream technical rap, electronic/pop-rap production, jazz rap and independent lyricism. Exact-match Hip Hop Canon coverage rises from 96 to **104 of 134**; 30 remain. Total album-history records: 119. The sequence remains Hip Hop → Rock → Hard Rock → R&B.

### Data and validation
- Updated `data/album_history.json` and generated `app/album_history.js` together.
- Updated `data/research_progress.json` with eight titles and 104/134 exact-match coverage.
- Added `tests/check_dev28.js`; retained prior release regression checks as cumulative minimums.
- Corrected prior dev.25/dev.26 version guards so future incremental releases remain testable.
- Full `npm run build` passed; offline application regenerated.
- Live-browser visual/interaction QA remains outstanding.

## v1.6.1-dev.27 — Hip Hop research expansion

Adds seven sourced Hip Hop album histories: Be; Rodeo; Licensed to Ill; Moment of Truth; Regulate... G Funk Era; AmeriKKKa’s Most Wanted; and Labor Days. Coverage deepens Chicago, contemporary trap, rap-rock crossover, East Coast jazz-rap, Long Beach G-funk and independent alternative rap. Exact-match Hip Hop Canon coverage rises from 89 to **96 of 134**; 38 remain. Rock is queued after Hip Hop, Hard Rock after Rock, and R&B after Hard Rock. Sources distinguish contemporary reviews from retrospective context.

## v1.6.1-dev.26 — 2026-12-17

### Hip Hop Canon research
- Added 10 detailed histories: CHROMAKOPIA; Operation: Doomsday; Acid Rap; Piñata; Swimming; It Was Written; Doggystyle; Reasonable Doubt; De La Soul Is Dead; and Midnight Marauders.
- Expanded coverage across contemporary independent rap, alternative hip-hop, West Coast G-funk, New York lyricism and jazz-informed rap.
- Each entry separates context, legacy and reception/evidence status and includes at least two HTTPS sources. Album-specific criticism is distinguished from broader artist or scene context.
- Exact title + artist + year matches now cover 89/134 Hip Hop Canon albums (45 remain). Total album-history records: 104. Hip Hop remains in progress; R&B remains queued.
- Added `tests/check_dev26.js`; adjusted the dev.25 cumulative regression check to accept later research-ledger versions while retaining its 79-history minimum.

### Validation
- `npm run build` passed, including all historical regression suites, dev.26 exact-match research checks, data validation, quality validation, deep genre/style checks and offline generation.
- `node --check app/main.js` passed. Live-browser visual/interaction QA remains a separate manual step.

## v1.6.1-dev.25 — 2026-12-17

### Hip Hop Canon research
- Added 18 detailed album histories: Southernplayalisticadillacmuzik; Chapter 2: World Domination; Under Construction; People’s Instinctive Travels and the Paths of Rhythm; Hell Hath No Fury; Igor; Kids See Ghosts; Yeezus; My Beautiful Dark Twisted Fantasy; Take Care; The Forever Story; Culture; Flockaveli; Trap House; Gang Signs & Prayer; The Great Adventures of Slick Rick; The Cold Vein; and Buhloone Mindstate.
- Expanded coverage across Atlanta and Southern rap, Memphis, UK rap, alternative/underground rap, jazz-informed rap and experimental mainstream hip-hop.
- Each entry separates context, legacy and reception/evidence status and includes at least two HTTPS sources. Where sources document a scene or genre rather than the specific album, the entry states that limitation.
- Exact title + artist + year matches now cover 79/134 Hip Hop Canon albums (55 remain). Total album-history records: 94. Hip Hop remains in progress; R&B remains queued.
- Added `tests/check_dev25.js` and included it in build/test scripts.

### Validation
- Full regression, data, quality and offline-build checks are run through `npm run build`; see `TEST_REPORT.md`.
- Live-browser visual/interaction QA remains a separate manual step.

## v1.6.1-dev.18 — 2026-12-17

### Expanded historical research
- Added `data/genre_history.json` and its offline runtime module with six source-backed genre histories: Hip Hop, House, Techno, Reggae, Jazz and Rock.
- Genre histories include contextual explanations, historically grounded connections/influences, selected timelines, guided listening and source/further-reading links.
- Added cross-genre comparative-listening suggestions on researched genre pages. Picks are selected from canonical Canon album records and explicitly labeled editorial comparison rather than evidence of direct influence.
- Expanded artist profiles from four to eight with Frankie Knuckles, Juan Atkins, Derrick May and Kevin Saunderson, each with sourced biography and selected milestones.
- Expanded album histories from four to seven with Bitches Brew, Low and Doolittle. Notes separate historical context, legacy and reception/evidence status.
- Expanded the typed artist relationship network from 107 to 112 sourced edges, including specific Kraftwerk/Detroit techno, Chicago house/Detroit exchange and artist-to-movement connections.

### Research integrity and architecture
- Added `docs/RESEARCH_STANDARDS.md` defining source hierarchy, claim-level sourcing, relationship semantics, uncertainty language and the distinction between historical and editorial recommendations.
- Research data remains separate from the canonical album catalog. Comparative recommendations resolve to existing album records; no duplicate catalog was created.
- Offline build now embeds `genre_history.js` alongside existing artist, album and relationship research modules.

### Tests
- Added `tests/check_dev18.js` for genre history coverage, source URLs, artist and album research, recommendation labeling and relationship data.
- Full `npm run build` passed, including prior regression suites, data validation, quality validation, deep genre/style validation and offline generation.
- Live-browser visual/interaction testing remains outstanding; see the dev.18 manual checklist.

## v1.6.1-dev.16 — 2026-12-17

### Sourced artist biographies and career milestones
- Added a dedicated `data/artist_profiles.json` dataset with four initial, source-attributed artist profiles: Nirvana, Miles Davis, Kraftwerk and David Bowie.
- Artist pages now show verified origin, active-period wording, concise biography, selected career milestones and direct source links when a curated record exists.
- Kept the existing album-year collection timeline separate from biographical milestones; neither is presented as an exhaustive career chronology.

### Sourced album history and reception context
- Added `data/album_history.json` with four researched album entries: Nevermind, Kind of Blue, Trans-Europe Express and The Rise and Fall of Ziggy Stardust and the Spiders from Mars.
- Album profiles now render historical context, legacy framing, reception/evidence status and source links from the research dataset.
- Other albums explicitly show that album-specific research has not yet been curated; no review scores, awards or influence claims are invented.

### Artist relationships
- Expanded the typed, source-attributed relationship dataset to 104 records.
- Added a documented Kraftwerk → Afrika Bambaataa musical-transmission connection, carefully described as a borrowing pathway rather than a formal collaboration.
- Preserved distinct relationship types and a source URL for each edge.

### Architecture and validation
- Research records are separate, provenance-bearing datasets; album history resolves to canonical album rows by exact title, artist and year.
- Added runtime modules for artist profiles and album histories and embedded both into the offline build.
- Added 10 focused dev.16 research-structure checks. The full `npm run build` pipeline passed, including all prior regression checks and collection/data-quality checks.
- Live-browser visual/interaction QA remains outstanding; use the manual checklist before treating this increment as fully user-verified.

## v1.6.1-dev.15 — 2026-12-17

### Artist profiles
- Reorganized artist pages into navigable profiles: overview, musical identity, career timeline represented by collection albums, essential listening entry points, documented historical significance, relationship groups, profile-specific listening progress, and discography.
- Added a chronological album timeline grouped by release year, with album links and collection style/genre context. Explicitly labels the timeline as collection coverage rather than a complete biography or career start/end record.
- Added genre/style footprint and decade/period coverage derived from canonical album classifications.
- Added starting-point, deep-cut and latest-represented-album suggestions drawn from the existing canonical album records.
- Added profile-specific heard/loved/rating summaries and first logged encounter.
- Distinguished shared-credit artist names from documented influence/collaboration relationships.

### Album profiles
- Expanded the album detail sheet into a navigable album profile with overview, musical identity, tracklist, historical/source context, connections and personal listening record.
- Added full imported MusicBrainz tracklist display when available; otherwise shows KeyTracks with an explicit warning that they are not a complete tracklist.
- Added more-by-this-artist, collection-similar album and sourced artist-relationship navigation. Similarity is explicitly not represented as historical influence.
- Added profile-specific listening-session count and first/most recent logged dates.
- Added conditional producer/beatmaker credit display only when explicit producer metadata exists, with focus on relevant hip-hop/R&B releases; no credits are inferred.
- Kept release-edition metadata separate from the canonical album identity and editorial classification.

### Architecture and safeguards
- Artist and album views reuse the same canonical `RECS`/`BYKEY` records; no parallel album catalog or duplicate artist catalog was introduced.
- Preserved existing You/Dad profile isolation and local persistence.
- Kept unsupported biography, origin, awards, reception and historical-influence claims out of the page when no source exists.
- Added 13 focused dev.15 structural regression checks.

### Validation
- `npm run build` passed, including all existing regression checks and 13/13 dev.15 checks.
- Dataset validation: 4,676 albums, 230 styles, 51 crossover rules, 259 reviewed records, 2,484 added records, zero warnings/errors.
- Quality validation: 2,484 added albums, zero failures and zero fit warnings.
- Offline application generated successfully. Live-browser visual/interaction QA remains outstanding.

# Changelog

## v1.6.1-dev.85

- Added seven researched artist dossiers: Arctic Monkeys, blink-182, My Chemical Romance, Fall Out Boy, Nine Inch Nails, Deftones and Avicii. Foo Fighters was already present and was not duplicated.
- Each profile includes five research dimensions, career milestones, three career-period guides, two guided-listening pathways and four listening questions.
- Added `data/artist_expansion_batches/2026-12-18-dev85-mainstream-batch.json` and `tests/check_dev85.js`.
- Artist profiles: 224 → 231; relationships remain 345; album histories remain 396; researched styles remain 230.
- Preserved mainstream-first expansion; African and Latin American artist expansion remains reserved for the final phase.
- Preserved all earlier numbered release artifacts in the source archive.


## v1.6.1-dev.46 — Hard Rock style research batch
- Added individually researched history and detailed sound analysis for all 13 Hard Rock style pages: Classic Hard Rock; Heavy Blues & Boogie; Heavy Psych & Proto-Metal; Prog & Organ Hard Rock; Occult Rock; Global Heavy Rock; Pub Rock & Aussie Boogie; Arena Rock & AOR; Glam & Sleaze Metal; Alt & Grunge-Era Hard Rock; Stoner & Desert Rock; Retro & Modern Hard Rock; and Action Rock.
- Added three or more HTTPS further-reading sources per style and retained the visible style-page source renderer.
- Added `tests/check_dev46.js`; registered it in the cumulative build and test scripts.
- Individually researched style pages now total 28/230 (15 Jazz + 13 Hard Rock); 202 remain.
- `npm run build` passed all cumulative checks, data/quality validation, offline HTML generation, dev.45 and dev.46 checks. `npm test` was attempted and stopped at `tests/check4.js` because `jsdom` is not installed; browser-level manual QA remains outstanding.
- Preserved the dev.45 source and offline build as separate artifacts.


## v1.6.1-dev.14 — 2026-12-17

### Added
- Added three historically grounded regional pathways: Chicago House to Detroit Techno; The Bristol Sound; and Jamaican Reggae & Dub.
- Added regional and broad-period metadata to these pathways, displayed as context chips.
- Added approximate era labels to individual steps so users can follow the sequence chronologically without implying exact start dates.
- Added researched historical notes, listening questions and further-reading sources for Detroit techno, the Bristol sound, jungle/drum and bass, and Jamaican reggae/dub.
- Kept pathways connected to the existing canonical styles and album records; no duplicate catalog or separate progress store was introduced.

### Research and framing
- Chicago house and Detroit techno are presented as distinct but mutually influential scenes, not interchangeable genres.
- Bristol's trip-hop label is contextualized alongside the broader local scene and its overlapping musical networks.
- Jamaican dub is attributed to a collective musical and technical culture, including engineers and producers, rather than a single-inventor narrative.
- Regional and era labels are intentionally broad; pathways are listening guides rather than definitive linear histories.

### Validation
- Added 10 focused dev.14 structural checks; all passed.
- `npm run build` passed, including prior profile, navigation, data, quality and release checks.
- Dataset remains 4,676 albums, 230 styles, 51 crossover rules, with zero data warnings/errors.
- Live-browser visual and interaction testing remains a manual step.

## v1.6.1-dev.10 — 2026-12-17

### Fixed
- Fixed Connections Map nodes rendering with an undefined `--card` CSS variable, which caused browsers to fall back to opaque black circles. Nodes now use the app theme surface/ink/accent tokens explicitly.
- Increased node fill opacity slightly while using theme-aware borders and edge labels with a contrasting text halo, improving readability across light and dark themes.
- Shortened long node labels more conservatively and set explicit text weights/contrast so names remain legible inside their circles.
- Preserved the existing map layout, links, filters and profile data; this is a visual-only correction.

### Validation
- Build and structural checks recorded in the accompanying test report. Manual browser confirmation is still recommended across the app themes.


## v1.6.1-dev.9 — 2026-12-17

### Added and improved
- Expanded the artist relationship dataset from 15 to 25 sourced records, including documented group membership and additional collaborations/production relationships. Each relationship has a note, source label and URL.
- Rebuilt the Connections Map as a focused multi-hop explorer with starting artist, relationship-type and depth controls. It combines sourced artist/movement edges with collection album, genre and style nodes around the focal artist.
- Added step-specific historical notes, listening questions and further-reading links for selected pathway styles (blues rock, krautrock, synth-pop, boom bap, jazz rap, punk rock and house). Unresearched steps retain cautious generic framing.
- Added a capped, time-decayed listening-log genre/style affinity signal to recommendation scoring, in addition to explicit ratings and existing preferences. Recommendation explanations can disclose when recent listening history contributes.
- Added year-by-year genre listening activity to Statistics. Counts are based on log dates and album primary genres, not release dates.
- Added `tests/check_dev9.js` with eight focused checks. Updated legacy structural tests to recognize the expanded map renderer.

### Validation and limitations
- `npm run build` passes: profile isolation, navigation, dev.6–dev.9 checks, decade/Home/discovery checks, dataset validation (4,676 albums, 230 styles, 51 crossover rules), quality checks and offline build.
- `npm test` cannot complete because `jsdom` is not installed (`MODULE_NOT_FOUND` at `tests/check4.js`).
- The relationship dataset is a curated starter set, not comprehensive. Some relationships describe production credits or membership rather than co-writing/performance; each note states the relationship's nature.
- The Connections Map is a focused radial graph, not a force-directed graph. Two-hop views can be dense.
- Pathway historical notes are only populated for selected steps; other steps deliberately remain generic until individually researched.
- Browser-level testing is still required for graph controls, recommendations and profile-specific statistics.


## v1.6.1-dev.6 — Profile safety and deeper exploration

- Added profile backup/export as a versioned JSON file, with validation and a confirmation step before restoring. Backups are scoped to the active profile; the You export explicitly excludes Dad's `mpg-dad-*` namespace. Restore merges into the selected profile and leaves the other profile untouched.
- Added a Musical Connections Map with selectable genre hubs and navigable style/artist nodes derived from the canonical album, genre and style records. The UI explicitly distinguishes tag-based musical overlap from verified influence/collaboration claims.
- Improved artist similarity context so collection-based similarity is not misrepresented as confirmed influence or collaboration.
- Improved recommendation explanations with additional same-era, mood and novelty cues, alongside existing taste/style reasons.
- Expanded pathway steps with direct links to the corresponding style guides and available deeper historical notes.
- Added a listening-log-by-year chart to the statistics page.
- Added Profile & backup and Connections navigation plus Home shortcuts.
- Added `tests/check_dev6.js` with 14 focused checks.

### Limitations
- Artist influence, collaboration and side-project relationships are not newly asserted from unsourced data. Existing explicit artist credits and collection-derived similarity remain distinct. A sourced relationship dataset is still needed for a true influence/collaboration graph.
- The map currently shows a genre-centred slice of the canonical collection; it is an initial interactive explorer, not yet a force-directed, multi-hop graph.
- Backup restore merges keys; it does not delete destination-only keys. Always export the destination profile first.

## v1.6.1-dev.5 — 2026-12-17

- Fixed the Generator tab: it previously linked to `#/`, which now correctly resolves to Home after the Home dashboard was introduced.
- Changed the tab destination to `#/generate` and added an explicit Generator route in the hash router.
- Added a regression check to prevent the tab and route from drifting again.
- Rebuilt the regular and standalone offline application.
- Validation: `npm run build` passes, including profile isolation, generator navigation, decade, Home, discovery enhancement, data and quality checks. The full `npm test` suite remains dependent on the `jsdom` dev dependency being installed. Browser-level manual testing is still recommended.

# Changelog

## v1.6.1-dev.85

- Added seven researched artist dossiers: Arctic Monkeys, blink-182, My Chemical Romance, Fall Out Boy, Nine Inch Nails, Deftones and Avicii. Foo Fighters was already present and was not duplicated.
- Each profile includes five research dimensions, career milestones, three career-period guides, two guided-listening pathways and four listening questions.
- Added `data/artist_expansion_batches/2026-12-18-dev85-mainstream-batch.json` and `tests/check_dev85.js`.
- Artist profiles: 224 → 231; relationships remain 345; album histories remain 396; researched styles remain 230.
- Preserved mainstream-first expansion; African and Latin American artist expansion remains reserved for the final phase.
- Preserved all earlier numbered release artifacts in the source archive.


## v1.6.1-dev.46 — Hard Rock style research batch
- Added individually researched history and detailed sound analysis for all 13 Hard Rock style pages: Classic Hard Rock; Heavy Blues & Boogie; Heavy Psych & Proto-Metal; Prog & Organ Hard Rock; Occult Rock; Global Heavy Rock; Pub Rock & Aussie Boogie; Arena Rock & AOR; Glam & Sleaze Metal; Alt & Grunge-Era Hard Rock; Stoner & Desert Rock; Retro & Modern Hard Rock; and Action Rock.
- Added three or more HTTPS further-reading sources per style and retained the visible style-page source renderer.
- Added `tests/check_dev46.js`; registered it in the cumulative build and test scripts.
- Individually researched style pages now total 28/230 (15 Jazz + 13 Hard Rock); 202 remain.
- `npm run build` passed all cumulative checks, data/quality validation, offline HTML generation, dev.45 and dev.46 checks. `npm test` was attempted and stopped at `tests/check4.js` because `jsdom` is not installed; browser-level manual QA remains outstanding.
- Preserved the dev.45 source and offline build as separate artifacts.


## v1.6.1-dev.10 — 2026-12-17

### Fixed
- Fixed Connections Map nodes rendering with an undefined `--card` CSS variable, which caused browsers to fall back to opaque black circles. Nodes now use the app theme surface/ink/accent tokens explicitly.
- Increased node fill opacity slightly while using theme-aware borders and edge labels with a contrasting text halo, improving readability across light and dark themes.
- Shortened long node labels more conservatively and set explicit text weights/contrast so names remain legible inside their circles.
- Preserved the existing map layout, links, filters and profile data; this is a visual-only correction.

### Validation
- Build and structural checks recorded in the accompanying test report. Manual browser confirmation is still recommended across the app themes.


## v1.6.1-dev.4 — 2026-12-17 (in development)

### Added
- Added eight selectable For You discovery modes: Balanced discovery, Familiar favorites, Outside my comfort zone, Essential listening, Hidden gems & deep cuts, Unexplored corners, Short listens and Long-form albums. Modes adjust the existing recommendation scorer and constraints; they do not create a separate recommendation system. The selected mode is saved in the active profile.
- Expanded each genre's existing Crossover Explorer with bridge counts, partner-genre rankings, heard/loved coverage and the most common shared styles. Partner chips filter the existing album results.
- Expanded artist pages with a collection-based decade timeline and a suggested starting album selected from the artist's represented albums. The interface explicitly distinguishes this collection view from a complete biography or discography.
- Added profile-specific pathway-step progress. Users can mark a step explored or clear that mark; progress is stored through the active profile storage namespace.
- Added a discovery-profile summary to Statistics, showing the most explored genres and decade based on Heard marks.
- Added `tests/check_discovery_enhancements.js` to verify the new UI and state contracts; included it in build and test scripts.

### Changed
- Updated package and VERSION metadata to `1.6.1-dev.4`.
- Updated README, roadmap, test report and AI handoff documentation.
- Preserved Generator and For You as separate top-level pages, existing album records, profile isolation and standalone offline build.

### Deferred / limitations
- MusicBrainz persistence and local helper hardening remain deferred at the owner's request.
- Artist biography, origin, active years, influences and full discographies are not fabricated; the current enhancement only summarizes data already represented in the collection.
- Recommendation modes are rule-based presets over the existing scorer, not machine-learning models.
- Full jsdom regression tests and real-browser interaction testing remain outstanding in this environment.

### Validation
- `npm run build` — passed, including profile checks, Decade Explorer coverage, Home checks, discovery-enhancement checks, album data validation, track generation, quality checks, deep-guide generation and online/offline packaging.
- Data validation — 4,676 albums, 230 styles, 51 crossover rules, 259 reviewed records, 2,484 added records; zero warnings and zero errors.
- Quality validation — 2,484 added albums; zero failures and zero fit warnings.
- `node --check app/main.template.js` — passed.
- `npm test` — blocked at startup because `jsdom` is not installed (`MODULE_NOT_FOUND`). The regression suite is not claimed as passing.
- Manual browser, mobile and cross-browser tests — not yet completed.

## v1.6.1-dev.1 — 2026-12-17 (in development)

### Added
- Added a visible listening-profile selector with **You** and **Dad** profiles.
- Isolated local browser state by profile. Existing `mpg-*` data remains the **You** profile; Dad's profile uses `mpg-dad-*` keys. Ratings, Heard/Loved marks, notes, logs, recommendation settings, song filters and cached app state use the active profile namespace.
- Added a profile regression check (`scripts/check_profiles.js`) to verify storage-key separation and the profile/cloud-sync guard.
- Extracted the main application runtime from the HTML template into `app/main.template.js`; the build generates `app/main.js` for the normal web build and embeds the runtime in the standalone offline HTML.

### Changed
- Renamed the primary navigation label from **Generate** to **Generator**; its route and functionality are unchanged.
- Dad's profile is local-only. Existing cloud synchronization remains attached to **You** only, preventing the two local profiles from sharing the same remote collection until profile-aware synchronization is implemented.
- Updated build and test scripts to run the profile-isolation check.
- Updated README and AI handoff instructions for the new source layout and profile behavior.

### Deferred by owner
- MusicBrainz imported-metadata persistence and local helper security refinements are intentionally postponed. The owner has had difficulty setting up the helper reliably and prefers to focus on core application development first. Do not describe these items as fixed.

### Validation
- `node --check app/main.template.js` — passed.
- `node --check app/main.js` — passed after build.
- `node scripts/check_profiles.js` — passed.
- `node scripts/check_data.js` — passed: 4,676 albums, 230 styles, 51 crossover rules, 259 reviewed records, 2,484 added records, zero warnings and zero errors.
- `node scripts/check_quality.js` — passed: 2,484 added albums, zero failures and zero fit warnings.
- `python3 scripts/build.py` — passed; generated web and standalone offline builds.
- Full jsdom regression suite not run in this environment because npm dependency installation did not complete; this remains an outstanding validation item.


## v1.6.0 candidate — 2026-12-16

This candidate packages the expanded album overview and MusicBrainz release-history work on `feature/album-overview-release-history` (commit `5b16bdd74e20fdbacde02268aed87254842d8519`). It is intentionally kept separate from `main`; no merge, tag or formal GitHub release has been made.

### Validation
- GitHub Actions run `49917467474` completed successfully. All steps passed: dependency setup, production build, regression tests, candidate package assembly and artifact upload.
- Owner manual QA confirmed the main album collection workflows, discovery, listening notes/ratings/status, prompt generation and artist discovery are working.
- MusicBrainz search and metadata display were manually verified to work again. Persistence of imported database metadata after a page refresh was not confirmed and is deferred; this does not block use of the other app features.
- The standalone offline HTML and complete source archive are included in the distribution bundle.

### Known limitation / follow-up
- Imported MusicBrainz metadata is currently stored in browser localStorage and disappeared after the owner's refresh test. Revisit browser storage scope/persistence in a later maintenance update. Do not describe this as fixed.
- The `VERSION` file and npm package metadata remain `1.5.0` pending explicit approval of a formal numbered release. This archive is labeled a v1.6.0 candidate to distinguish it from the v1.5.0 baseline.


## Unreleased — MusicBrainz metadata expansion

### Added
- The local MusicBrainz helper now supports a second-stage release lookup by MusicBrainz ID. It requests artist credits, labels, recordings, release groups and media/track data.
- Selecting a search result now retrieves the full release record before import. The album overview can show label(s), release-group type, artist credit and a collapsible track listing.
- Imported records retain their MusicBrainz source URL and import date and remain separate from editorial album content and personal listening data.
- The expanded album overview now labels the curated collection album separately from the selected MusicBrainz release edition, links artist credits and release groups, and displays available editions from the release group with date, country and status.
- Release-history wording explicitly avoids treating the earliest dated MusicBrainz entry as proof of the first-ever issue; the app does not change the album's title, artist, key or personal data.
- The helper continues to bind only to loopback, identifies the application with a versioned User-Agent and spaces requests by at least 1.1 seconds.

### Changed
- Fixed the release-history lookup to request only the `releases` subquery supported by MusicBrainz release-group lookups; the former extra `artists` include could cause the entire history request to fail.
- Track titles now fall back to the linked recording title and render a clear “Title unavailable” label rather than blank numbered entries when older saved imports contain empty titles.
- Release-history lookup failures retain their diagnostic message in the album overview instead of silently hiding the reason.

### Validation status
- These fixes are committed to `feature/album-overview-release-history` (latest fix commit `caca20f`). The previous candidate run `49903275646` validated the earlier code, not these new changes. A fresh CI run and updated candidate package are still required.
- The owner has confirmed the app opens, MusicBrainz search results and metadata appear, and imported metadata persists after refresh. Manual checks of the corrected release history and track-title rendering are still outstanding. The candidate remains unreleased; the baseline project version remains 1.5.0 until the owner approves a numbered release.


## v1.5.0 — 2026-12-16

Brings every style up to at least 25 albums, at the owner's request ("Bring every style to 25 albums if it doesn't already have it"). This replaces the Phase B proposal in `docs/TIER3_PLAN.md`. All v1.4.0 albums, keys, records and saved user data are kept; the only change to them is that 87 albums gained a style tag.

### Added
- **2,007 albums across the 187 styles that had fewer than 25**, in 20 batches worked genre by genre (`data/additions/2026-12-16-to25-*.json`). The collection now has 4,676 albums, and every one of the 230 styles has at least 25.
  - Every new album has the full row, 1-3 key tracks and a classification record with a confidence (538 high, 980 medium, 489 low) and a reason.
  - 11 forerunners (for example Fripp & Eno's *(No Pussyfooting)* under Tape Loops & Hauntology, and Motörhead's *Bomber* under Action Rock) say why in their record.
  - By genre: Global 212, Electronic 207, Punk 182, Metal 175, Country 160, Jazz 153, Rock 144, R&B 138, Ambient 137, Classical 122, Hip Hop 103, Pop 91, Folk 73, Hard Rock 55, Indie 55.
- **87 albums already in the collection gained a style tag** instead of a second entry (`data/reviews/2026-12-16-to25-retags-*.json`), for example Rumours (Soft Rock & Yacht), Harvest (Cosmic & Country Rock) and Room on Fire (Post-Punk & Garage Revival).

### Changed
- **Duplicates under a different artist credit:** a check after the batches found 17 new rows that repeated an album already in the collection under another credit, for example "Okie from Muskogee" by Merle Haggard and by Merle Haggard and The Strangers, and "Money Jungle" by Duke Ellington and by Ellington, Mingus & Roach. They were removed, and their style tags moved to the existing album.
- **Beat-tape albums** (Madlib, Knxwledge, Onra and others) are filed under Hip Hop, the home genre of Beat Tapes & Instrumental Hip Hop, so the fit check passes.
- **Spot check:** 6 randomly chosen low-confidence additions were checked against a source. 4 were right. Two had small errors, now fixed: Grant Green's *Am I Blue* came out in 1964 (it was recorded in 1963), and the second key track on Conway Twitty & Loretta Lynn's *We Only Make Believe* is "It's Only Make Believe". The 6 records now cite their source and are marked high confidence.
- **`scripts/apply_edits.py`:** an album added with a record keeps its `added` status, evidence and version when a later batch retags it; the new reason is appended. Before, a retag replaced the record.
- **Coverage:** Tiers 1-3 are empty. 215 styles are in Tier 4 and 15 in Tier 5.
- **`data/expansion_plan.json`:** records the fill-to-25 batches and totals. The 35 Phase B batches are marked `superseded`.
- **Artist consistency:** the new albums made `triage.js` flag 7 albums whose artist now sits mostly in another genre. Four new albums were moved so each artist stays in one genre: Rage Against the Machine's *Evil Empire* and *The Battle of Los Angeles* go to Rock like the band's debut, and Teenage Fanclub's *Grand Prix* and *Songs from Northern Britain* go to Indie like *Bandwagonesque*. The other five (Kali Uchis's *Isolation*, The Who's *Who's Next* and *Quadrophenia*, Cheap Trick's *Heaven Tonight* and Enya's *Watermark*) were reviewed and kept, with the reason in their records (`data/reviews/2026-12-16-artist-consistency.json`).
- **For You recommendations:** with a taste centred on one large genre (for example five loved hip hop albums), the bigger collection filled the whole candidate pool with that genre, so even the Adventurous setting showed only hip hop. The pool now also takes each other genre's best few candidates, more of them the more adventurous the setting: none at Familiar, up to 6 per genre at Adventurous. The genre cap (35% of the list) then has something to choose from.
- **Audit workbook:** Review Status now shows which release added an album ("Added in v1.3.0", "v1.4.0" or "v1.5.0") instead of labelling every added album with the current version.
- **`tests/check13.js`:** the plan test accepts an empty plan when no style is below its target, as is now the case.
- `docs/TIER3_PLAN.md`, `README.md` and `AI_HANDOFF.md` describe the new position. `docs/FEATURE_ROADMAP.md` assesses the feature prompts from the ChatGPT package (see that file).

### Notes
- **Provenance:** 9 of the 2,007 new records cite a source. The rest are editorial picks from general music knowledge, not checked against a source. Treat years, track names and fit as reviewed by an AI assistant, not as verified. The low-confidence records (489) should be checked first, and the 2-in-6 spot-check result suggests some of them contain small errors.
- **Classical and opera** entries name a specific recording (composer: work — performers). Where the collection already had a recording of the same work, a different recording was added only when the performers differ, as with three recordings of Ravel's *Daphnis et Chloé*.
- `check_quality --balance` notes 4 styles: British Invasion & '60s Rock and West Coast '90s cover one decade by definition; Bedroom & Indie Pop and Retro & Modern Hard Rock have no canon album.

### Validation
- `npm run build`: passed. `check_data`: 4,676 albums, 0 errors. `check_quality`: 0 failures, 0 fit warnings for all 2,484 added albums.
- `triage.js`: only the 249 short-note flags from earlier releases remain.
- `npm test`: all 12 suites passed.
- Offline HTML in headless Chrome: Generate, For You, Pathways, genre, Start, Artists and Songs views open with no console errors.
- Audit workbook recalculated: 490 formulas, 0 errors.

## v1.4.0 — 2026-12-15

Carries out Phase A of `docs/TIER3_PLAN.md`: every style now has at least 12 albums, and every new album meets the plan's quality bar (section 3). All v1.3.0 albums, keys, records and saved user data are unchanged, except the 18 albums that gained a style tag (listed in `data/reviews/2026-12-15-phaseA-retags-*.json`).

### Added
- **419 albums across the 100 styles that had 10 or fewer**, in five batches (`data/additions/2026-12-15-phaseA-b1.json` to `b5.json`). The collection now has 2,669 albums.
  - Every new album has the full row, 1-3 key tracks, a classification record with confidence (227 high, 192 medium) and a reason. Where it was checked against a source, the record has the evidence; otherwise it says it is an editorial pick not individually checked.
  - Candidates went through `scripts/check_candidates.js` first. 18 candidates were already in the collection. Those albums got the style tag instead of a second entry, for example Ironman and Fishscale (Mafioso Rap), Red Headed Stranger (Western) and Geogaddi (Tape Loops & Hauntology).
  - Forerunners are tagged only where the style's own description covers them, with the reason in the record: for example, X-Ray Spex under Riot Grrrl & Feminist Punk, and MC5's Back in the USA under Punk 'n' Roll.
- **`scripts/check_quality.js`** turns the quality bar into a check. It runs in `npm run build` and fails the build if an added album lacks a required part. It reports:
  - fit warnings: a primary genre outside every style tag, or an unexplained forerunner;
  - with `--balance`, each style's decades, canon/deep-cut mix, key-artist coverage and most albums by one artist.
  - npm script `check-quality`.
- `coverage.js --plan --out <file>`, so tests no longer overwrite `data/expansion_plan.json`.

### Changed
- **Coverage:** Tier 1 and Tier 2 are now empty (0 styles with fewer than 11 albums). 174 styles are in Tier 3, 43 in Tier 4 and 13 in Tier 5.
- **`data/expansion_plan.json`:** the ten Phase A batches are marked done. Phase B was recalculated: because Phase A lifted 100 styles into Tier 3, the "+20 per Tier 3 style" rule would now mean about 3,480 albums. `docs/TIER3_PLAN.md` asks for a fresh scope decision.
- **Fit fixes** made during the quality check:
  - Mother's Milk adds Alternative Rock, Time's Up adds Alt & Grunge-Era Hard Rock, Pornograffitti adds Arena Rock and From Elvis in Memphis adds Roots & Americana Rock, so each primary genre matches one of its styles.
  - Ode to Billie Joe is tagged Country Soul only, since Gothic Country doesn't cover 1960s forerunners.
  - The Detroit proto-punk band is listed as "Death (Detroit)", so its page isn't merged with the Florida death-metal band Death.
- `scripts/triage.js` now also skips albums added with a record, since they passed the candidate and quality checks.

### Notes
- 3 of the 419 new records cite a source (the Japanese environmental music picks); the rest are editorial picks from general music knowledge. Treat years, track names and fit as reviewed by an AI assistant, not source-checked. The audit workbook lists them for spot checks.
- `check_quality --balance` notes three styles with no canon/deep-cut mix or a single decade. Two are single-decade by definition (British Invasion & '60s Rock, California & Soft Rock), and Ambient Folk & Field Recordings has no canon album yet.

### Validation
- `npm run build`: passed. `check_data`: 2,669 albums, 0 errors. `check_quality`: 0 failures, 0 fit warnings.
- `npm test`: all 12 suites passed.
- Offline HTML in headless Chrome: no console errors.

## v1.3.0 — 2026-12-15

Continues the v1.2.1 application from the ChatGPT transfer package. All 2,192 v1.2.1 albums are kept (2,250 now), their album keys are unchanged, and saved ratings, marks, notes, logs and imported metadata still load.

### Fixed
- **v1.2.1 did not start.** The search index read the crossover genres before they were computed, so the script stopped at load: no genre chips and no album cards. Search text now gets crossover names after classification runs.
- **Crossover map:** 14 of the 29 keys in `STYLE_CROSS_GENRES` were style codes that don't exist, and it pointed at genres "soul" and "blues", which don't exist either. Only 205 albums got a crossover. Replaced by the classification layer below.
- **Pathways:** 20 of 64 steps used style codes that don't exist, and four pointed to the wrong style (Blues Rock → Roots, Southern Soul → Soul-Blues, and two Pop steps). The step picks were just the first three matches. All codes are corrected and the picks are chosen (see Changed).
- **Recommender:** an unexplored genre was rewarded twice (`novelty` and `explorationBoost`).
- **Test suite:** `check4` and `check12` assumed single-select filters and primary-only genres; both are updated for v1.2.1's multi-select filters and crossovers.

### Added
- **Classification layer (`app/classifications.js`):**
  - Crossover rules for the style taxonomy, plus per-album review records. Each record has a status, confidence, reason, evidence URL, previous values and release.
  - Crossover genres come from a reviewed record, or from each style tag's home genre plus a narrow curated table. 822 albums now have a crossover.
  - Album pages have a Classification panel, and genre pages list their crossover albums.
- **Generate:** a Match row for **Primary + crossover** or **Primary genre only** (remembered as `mpg-xo`).
- **✕ Not for me** on every album card and page. It hides the album from For You and Generate and counts as a negative signal. It is stored in the browser as `mpg-nfm` and added as a column to the exported list.
- **For You:**
  - A **Familiar ↔ Adventurous** range slider (`mpg-adv`).
  - Quiz answers start the list when nothing is loved or rated yet.
  - Reasons name the shared styles and say when a pick steps into a new genre.
- **Data tools:**
  - `scripts/check_data.js` runs at the start of every build.
  - `scripts/triage.js`, `scripts/coverage.js`, `scripts/check_candidates.js`, `scripts/add_albums.py`, `scripts/apply_edits.py`, `scripts/export_audit.py`, `scripts/import_audit.py` and `scripts/mpgdata.py`.
  - npm scripts `check-data`, `triage` and `coverage`.
- **`docs/TIER3_PLAN.md` and `data/expansion_plan.json`:** the tier definitions and a proposed, batched expansion plan. **No Tier 3 albums have been added.** The plan needs approval first.
- **`tests/check13.js`:** covers classification, the crossover toggle, Not for me, the recommender (exclusions, range setting, diversity, cold start, reasons), Pathways codes and picks, and the data tools.
- **Audit workbook v1.3.0**, generated by `scripts/export_audit.py`:
  - Review status, accuracy, evidence and notes filled in from the review records.
  - The derived crossovers and their sources.
  - Live coverage formulas, a Crossover Rules sheet and dropdowns.
  - Reviewed rows come back in with `scripts/import_audit.py`.

### Changed: genre accuracy review
The review covered the 153 albums that `scripts/triage.js` flagged on genre grounds; the remaining 249 flags are short sound notes only. Every flagged album now has a record: 15 were corrected and 138 were checked and kept, each with a reason. Primary-genre changes were checked against Wikipedia's genre listings where linked.
- **Punk → Indie** (jangle pop with no post-punk tag, as The Smiths are filed):
  - 16 Lovers Lane and Liberty Belle and the Black Diamond Express (The Go-Betweens)
  - Reckoning (R.E.M.)
  - Starfish (The Church)
  - High Land, Hard Rain (Aztec Camera)
  - Pacific Street (The Pale Fountains)
  - Lazy Ways (Marine Girls)
- **Metal → Hard Rock** (stoner rock): Blues for the Red Sun and Welcome to Sky Valley (Kyuss), Dungeon Vision (Earth Tongue).
- **Back to Black** (Amy Winehouse): Pop → R&B & Soul. Styles changed from Dance-Pop + Pop Soul to Retro & Blue-Eyed Soul + Pop Soul.
- **John Prine** (John Prine): Country → Folk, with Country kept as an explicit crossover.
- **Aja** (Steely Dan): Sophisti-Pop → Jazz Rock (Soft Rock & Yacht kept).
- **Foxbase Alpha** (Saint Etienne): Bedroom Pop → Indie Pop.
- **Space Ritual** (Hawkwind): Stoner Rock tag removed.
- **Kept with reasons:**
  - Action Rock on the MC5, Stooges and Motörhead records (the style's own definition names them).
  - Doom on early Black Sabbath.
  - Boris's Pink as Metal.
  - Distinct releases that the duplicate check had flagged.

### Changed: style expansion
Albums added, as the handoff guide set. Every new album has a full row, key tracks and a record with confidence, reason and, for the Northern Soul set, a source.

| Style | v1.2.1 | Added | Retags | v1.3.0 |
|---|---|---|---|---|
| Synthwave & Chillwave | 4 | 10 | | 14 |
| Northern Soul | 5 | 10 (source-checked) | | 15 |
| Sophisti-Pop | 6 | 6 | +Diamond Life, −Aja | 12 |
| Heartland Rock | 6 | 10 | +Lost in the Dream, +Guitar Town | 18 |
| Bedroom & Indie Pop | 8 | 11 | −Foxbase Alpha | 18 |
| Southern Rock | 9 | 11 | +Tres Hombres; −Nantucket Sleighride (Mountain), −Endless Skies (Ashbury) | 19 |

Each retag that adds a style was checked against Wikipedia's genre listing. Each style gained at least its target net of the corrections; Sophisti-Pop got one extra album to make up for Aja.

### Changed: recommender and Pathways
- Crossover genres count in the taste profile and genre affinity, and the For You genre filter matches crossovers.
- Recently logged favourites carry slightly more weight.
- Results are diversified with maximal marginal relevance. Caps relax instead of cutting the list short when a taste centres on one genre.
- Pathways:
  - Pathway picks prefer albums filed under the style's own genre, then canon albums, albums with key tracks and tightly tagged ones. They use one album per artist and spread across decades.
  - The Soul pathway now has separate Philly Soul and Disco steps.
  - The Folk pathway adds Folk Revival.
  - The Blues pathway is rebuilt around styles the collection has.

### Notes
- "AI editorial review" means an AI assistant made the call and wrote the reason. Where a record has a Wikipedia or label URL, the decision was checked against it. 2,033 albums remain original curation without a review record.
- Not for me, range and crossover-toggle settings are stored per browser; they are not synced to the Claude account, so the synced records keep their v1.2.1 shape.

### Validation
- `npm run build`: passed (`check_data`: 2,250 albums, 0 errors).
- `npm test`: all 12 suites passed (`check4`–`check13`, `remote4`, `viewer`).
- Offline HTML opened in headless Chrome: genre chips, cards, For You, Pathways, Genres and an album page render with no console errors.

## v1.2.1 — 2026-12-15

### Added
- Added multi-select genre filters to the Generate page. Albums match if their primary or inferred secondary genre matches any selected genre.
- Added multi-select style filters, dynamically populated from the central genre/style taxonomy for all selected genres.
- Added clear controls: Genre → Any clears selected genres; Style → All styles clears selected styles while retaining genre choices.
- Added concise filter guidance and updated filter summaries to show all active genre/style selections.

### Changed
- Genre and style selections now combine with AND logic between groups and OR logic within each group.
- The match count and generated set respond immediately to multi-select changes.
- Automatic fallback no longer silently drops selected genre or style constraints; it relaxes only length, depth, era and show-status filters. When a strict genre/style combination has fewer than ten albums, the set contains only matching albums and explains the limited result.
- Existing album rows, primary genre fields, inferred crossover classifications, localStorage data and prior release files remain compatible.

### Notes
- Secondary genre matches continue to be inferred from curated style-code mappings in `STYLE_CROSS_GENRES`; they are not represented as independently verified metadata.
- This release adds functional filters to the Generate page; it does not yet add manual editing or external provenance fields for album genre assignments.

## v1.2.0 — 2026-12-15

### Added
- Added a backward-compatible multi-genre classification layer for albums: one primary genre, inferred secondary crossover genres, and multiple subgenre/style tags. Legacy album rows and their primary genre field remain intact.
- Added crossover classification for styles that commonly connect genres, including jazz rap, neo-soul, alternative R&B, art pop, synth-pop, blues rock, folk rock, shoegaze, post-rock, funk, disco, house, industrial and related styles.
- Artist pages now aggregate genre tags across their catalog rather than displaying only a single genre per album.
- Album detail pages now distinguish primary genre, crossover genres and subgenres/styles.
- Expanded Rock, Hip-Hop, Soul and Pop Discover Pathways with additional historical steps, introductory context, step-specific listening prompts and transition questions.
- Improved navigation on narrow screens with horizontally scrollable, keyboard-focusable section tabs.

### Changed
- Search indexing now includes secondary genre labels.
- Existing data structures, localStorage keys, ratings, listening history and MusicBrainz metadata remain compatible.

### Notes
- Secondary genres are inferred from curated style-code mappings, not asserted as independently verified facts. The primary genre remains the original curated classification. Future metadata imports should preserve provenance and allow manual review.
- Some newly introduced pathway steps may not yet have confidently tagged album examples in the current dataset; the app continues to indicate when no reliable starting points are available.


## v1.1.0 — 2026-12-15

### Added
- Added a Discover Pathways tab with 13 guided journeys spanning rock, hip-hop, atmospheric music, electronic music, soul, punk, metal, experimental music, pop, jazz, folk, blues and alternative R&B.
- Pathway steps surface matching albums from the current collection when the dataset supports a confident style match, and explicitly indicate when no confident match is available.
- Added an album listening-guide section to the album detail sheet, using existing dataset information for overview, genre/style, sound, listening prompt, key tracks, related artists and similar albums.
- Added a MusicBrainz import workflow with candidate review and explicit import. Imported metadata is kept separate from editorial album content and stored locally.
- Added a local MusicBrainz helper server that supplies an identifiable User-Agent and enforces at least 1.1 seconds between API requests.
- Added a metadata-server npm script and documentation for setup and use.

### Improved
- Recommendation positives now include 3.5★ ratings, preserving half-star nuance.
- Negative feedback now includes ratings up to 2.5★ and penalizes similar albums without excluding whole genres.
- Added a small listening-log engagement signal, a stronger novelty component and a stronger early same-artist diversity guard.
- Clarified in the UI and documentation that the recommendation engine is a transparent heuristic, not a trained machine-learning model.

### Preserved
- All original album, genre, style, glossary, track, Spotify, personal-pick and deep-genre datasets.
- Existing ratings, heard/loved marks, notes, listening log, stats, Spotify integration and artist explorer behavior.

### Validation
- `npm run build`: passed.
- Inline application JavaScript syntax check: passed.
- `npm test`: blocked because `jsdom` was unavailable; dependency installation timed out in this environment. Run `npm install` then `npm test` locally.

### Known limitations
- Historical significance, critical reception and detailed credits are not fabricated. The album sheet clearly labels context that is not yet sourced.
- MusicBrainz import currently retrieves release-level metadata; richer artist/label/recording credit lookups are a future increment.
- External metadata is stored in localStorage, so it is not synced between devices.
- The browser-based app requires the local helper process for MusicBrainz searches.


## v1.6.1-dev.2 — Cohesive exploration increment

### Added
- Initial Decade Explorer, accessible from the existing Genres & styles area without adding another top-level navigation tab.
- Browse the shared album collection by pre-1960, 1960s, 1970s, 1980s, 1990s, 2000s, 2010s and 2020s.
- Filter decade results by primary genre; view album counts, profile-specific heard/loved counts, genre mix and artists represented.
- Album results reuse the existing album rows and actions, linking naturally to album details, artist pages, ratings, notes and related-album suggestions.
- Genres landing page now surfaces the Decade Explorer and links into the existing per-genre Crossover Explorer rather than duplicating it.
- Added a dataset/route integration check for decade coverage and the shared exploration entry points.

### Design decisions
- Cohesion is the top product requirement: the explorer reuses the existing album dataset, genre taxonomy, profile state and navigation patterns.
- No separate decade album database was created. Decade views are derived from the canonical album records.
- MusicBrainz persistence and local helper hardening remain deferred at the owner's request.

### Validation
- Production build and existing data/quality/profile checks pass.
- Decade Explorer coverage check passes for all eight supported eras.
- Full regression suite remains blocked in this environment because `jsdom` is not installed; `npm ci` did not complete within the available execution window.


## v1.6.1-dev.3 — Home dashboard and cohesive entry point

### Added
- Added a dedicated Home destination as the default fresh-visit landing page.
- Added profile-aware listening totals for Heard, Loved and rated albums.
- Added a daily album pick and a stable-for-the-day suggested next listen, excluding albums marked Heard or Not for me where possible.
- Added a recent listening-log section and a highly rated albums section, both driven by the active profile's existing state.
- Added clear entry points from Home to the existing Generator, For You, Genres, Decade Explorer, Discover Pathways, Artist Explorer and Search destinations.
- Added a lightweight Home dashboard regression check and included it in build and test scripts.

### Design decisions
- Home is an orientation and continuation page, not a replacement for the Generator or For You. Both remain separate top-level navigation destinations.
- Home reuses the canonical album dataset, existing profile state and listening log. No parallel album or recommendation database was introduced.
- The daily pick and next-listen suggestion are deterministic for the day, avoiding a page refresh changing the suggestion unexpectedly.

### Validation
- `npm run build`: passed, including profile isolation, decade coverage, Home integration, album data validation, album quality checks and offline build generation.
- Home dashboard integration check: passed.
- Full `npm test`: blocked because `jsdom` is not installed in this execution environment. The missing dependency is documented; the full suite has not been represented as passing.
- Browser interaction testing remains outstanding.


## v1.6.1-dev.7 — persistence diagnostics and discovery refinements

### Added / improved
- Profile-scoped storage writes now verify read-back and surface storage failures in the profile bar rather than silently ignoring errors.
- Profile & Backup now offers a local storage write/read/delete diagnostic.
- Backup restore rejects files over 5 MB, verifies writes and attempts rollback if a restore batch cannot be saved.
- Artist pages distinguish shared-credit links from collection-derived similarity, without implying that similarity proves influence.
- Discover Pathways shows completion progress for each individual journey.
- Added `tests/check_dev7.js` with ten focused checks.

### Persistence contract
- Data is stored locally in the active browser profile using profile-scoped `localStorage` keys.
- Writes happen as interactions are saved; refresh/close does not serve as the save trigger.
- Same-browser/same-origin persistence is expected, not cross-device sync. Clearing browser site data or changing origin can make data appear missing.
- Manual refresh/reopen and You/Dad isolation tests are documented in `docs/MANUAL_TEST_CHECKLIST_v1.6.1-dev.7.md`.

### Validation
- `npm run build`: passed. This includes profile isolation, Generator navigation, 14 dev.6 checks, 10 dev.7 checks, decade coverage, Home, discovery enhancements, data validation, quality checks and offline generation.
- Data validation: 4,676 albums, 230 styles, 51 crossover rules, 259 reviewed records and 2,484 added records; zero warnings/errors.
- `node --check app/main.template.js` and generated `app/main.js`: passed.
- `npm test`: not fully verified; it stops at `tests/check4.js` because `jsdom` is not installed (`MODULE_NOT_FOUND`).
- Real-browser interaction, refresh/close/reopen and profile restoration tests remain manual.

## v1.6.1-dev.8 — sourced relationships and deeper discovery

- Added a versioned, app-bundled `data/artist_relationships.json` dataset with 15 initial source-backed relationship records covering documented influence, collaborations and related projects. Each record includes a plain-language note, source name and source URL.
- Artist pages now show sourced relationship groups separately from collection-based similarity. Artists with a documented connection but no albums in the current collection can still open a relationship-only artist page.
- Expanded the Musical Connections Map with a sourced-relationships section for artists represented in the selected genre. Existing genre/style taxonomy and album connections remain intact and are not conflated with influence claims.
- Expanded every pathway step with progressive-disclosure historical context and a repeatable focused-listening exercise.
- Refined recommendation explanations to identify newly introduced styles and explain when negative preference similarity lowers a candidate's ranking.
- Added year-over-year listening totals for listens, unique albums and repeat listens.
- Added 11 focused dev.8 checks. Build passed. Full legacy `npm test` remains blocked because `jsdom` is not installed in this environment; browser interaction remains to be manually checked.
- No existing user profile data or album records were modified. Relationship data is bundled with the app; no manual import is required.

## v1.6.1-dev.11 — Connections Map link visibility
- Restored clearly visible connecting lines for documented artist relationships, with distinct solid/dashed treatments for influence, collaboration, membership, side projects and movements.
- Added dotted focal-artist spokes to collection albums, genres and styles so those contextual nodes are visibly attached rather than appearing as unrelated dots.
- Kept all lines behind circles and labels, increased line contrast/weight, and added an on-screen legend.
- Added focused structural checks for SVG edges, relationship styles, collection spokes, draw order and legend.

## v1.6.1-dev.12 — artist coverage and discovery refinement

- Expanded `data/artist_relationships.json` from 25 to 87 source-attributed records (+62). New influence edges follow the direction explicitly shown by Rock & Roll Hall of Fame “Influenced” lists or its Kraftwerk library overview. Added coverage across R.E.M., The Cure, Kate Bush, RUN DMC, Beastie Boys, Kraftwerk, Joy Division/New Order, The Beatles, Jay-Z and Ozzy Osbourne. Existing collaboration, membership, side-project and movement records remain intact.
- Kept relationship edges typed, directional and individually attributable with explanatory notes and source URLs. Updated `app/artist_relationships.js`; the offline build bundles the same dataset.
- Added step-specific researched notes, listening questions and further reading for early hip-hop, East Coast hip-hop, jazz fusion and post-punk.
- Refined For You: adventurous recommendations get a small, capped new-artist novelty signal based on active-profile Heard marks and listening-log entries. Familiar mode receives no new-artist boost. Recommendation explanations disclose when a pick introduces an artist not yet logged.
- Expanded Stats with style-tag listening trends by calendar year and first-recorded artist encounters by year. The UI explains multi-tag counting and the meaning of first recorded encounter.
- Added `tests/check_dev12.js` (11 focused checks) to the build pipeline.
- Build: `npm run build` passed. Data validation: 4,676 albums, 230 styles, 51 crossover rules, 259 reviewed records, 2,484 added records, zero warnings/errors. Quality validation: 2,484 added albums, zero failures and zero fit warnings. Offline HTML regenerated.
- Full `npm test` and live-browser visual/interaction QA were not run in this increment; use the manual checklist. No profile migration or storage-key changes were made.

## v1.6.1-dev.13 — Artist networks and chronological exploration

- Expanded the sourced artist relationship dataset from 87 to 103 records with 16 influence connections documented by the Rock & Roll Hall of Fame's Earth, Wind & Fire profile. Each record retains a directional relationship type, explanatory note, source title and source URL.
- Added a direct **Explore this artist's network** action to artist pages. It opens the Connections Map centered on that artist rather than requiring users to select the artist manually.
- Connections Map now restores a requested focal artist from its route, including artist names with spaces and punctuation.
- Added a chronological network exploration list. Connected artists are ordered by the earliest album year represented for them in the current collection, with album counts. The interface explicitly distinguishes this from an artist's formation or career-start date.
- Added eight focused automated checks for relationship coverage, source attribution, artist-to-map navigation and chronology semantics.
- Preserved existing relationship types, line styles, legend, filters, profile separation, recommendation behavior, pathways, and statistics.

## v1.6.1-dev.17 — 2026-12-17

### Added
- Replaced the long Discover Pathways running list with a responsive card directory.
- Each pathway card opens a dedicated hash-routed detail page with its description, region/period, steps, historical notes, albums and listening prompts.
- Added clear return navigation to the pathway directory.
- Preserved pathway step progress and ensured progress toggles keep the currently open pathway detail page visible.
- Added a Canon guide section to every Canon album profile: editorial classification meaning, decade placement, primary genre/style context and focused listening guidance.

### Notes
- Canon guide coverage is generated from the canonical album records and applies to all 1,362 Canon albums. It is contextual orientation, not a substitute for album-specific research.
- Sourced album-history claims continue to appear only where curated source records exist; no awards, reviews, personnel or influence claims are fabricated.

### Validation
- `npm run build` passed, including the new dev.17 structural checks, full collection validation and offline build.
- `node --check app/main.js` passed.
- Live-browser visual and interaction testing remains a manual step.


## v1.6.1-dev.19 — Modern electropop and album-history expansion

- Added sourced artist profiles for Slayyyter, PVRIS and ADÉLA.
- Added researched histories for Troubled Paradise, STARFUCKER, WOR$T GIRL IN AMERICA, White Noise, Use Me and PRIMA.
- Added PVRIS's White Noise and Use Me plus Slayyyter's Troubled Paradise and STARFUCKER to the canonical album catalog, with electropop/alternative-pop style links. Existing Slayyyter 2026 releases remain represented.
- Added a small, source-attributed modern AOTY selection set based on recurring appearances in 2026 user year-end lists: Slayyyter, ADÉLA, underscores, Tinashe and Kelela. These are explicitly treated as user-list signals, not official AOTY aggregate rankings.
- Added dev.19 regression checks for artist coverage, album histories and modern AOTY source attribution.

## v1.6.1-dev.20 — Hip Hop research batch

### Added
- 11 sourced album histories: *Paid in Full*, *Raising Hell*, *The Low End Theory*, *Illmatic*, *Ready to Die*, *Enter the Wu-Tang (36 Chambers)*, *The Chronic*, *The Miseducation of Lauryn Hill*, *Aquemini*, *The Score*, and *To Pimp a Butterfly*.
- Eight artist profiles: Nas, Run-D.M.C., A Tribe Called Quest, Wu-Tang Clan, OutKast, Tupac Shakur, Lauryn Hill and Kendrick Lamar.
- Six source-backed relationship edges drawn from documented Rock & Roll Hall of Fame influence listings.
- Expanded AOTY 2026 community-chart discovery candidates, with ranking/mention basis and provenance kept separate from historical research.
- `data/research_progress.json`, a genre-by-genre research ledger with canonical album counts and explicit status.
- Automated dev.20 validation for exact canonical album matching, complete history fields, artist profiles, relationship data and AOTY source provenance.

### Research integrity
- Hip Hop is marked **in progress**, not complete. The initial batch does not cover every Hip Hop Canon album.
- The Miseducation of Lauryn Hill is a cross-genre addition (R&B primary catalog grouping, with hip-hop context), not counted as a Hip Hop primary-genre album.
- AOTY community lists are discovery signals, not authoritative historical sources or automatic Canon admission.
- Historical context, long-term legacy and reception are kept distinct; unsupported review scores and simplistic single-origin claims are avoided.


## v1.6.1-dev.21 — Hip Hop research batch 2

- Added six source-backed Hip Hop Canon album histories: The Message; It Takes a Nation of Millions to Hold Us Back; Straight Outta Compton; 3 Feet High and Rising; Fear of a Black Planet; and Paul's Boutique.
- Reused the existing artist profiles and membership relationships for Grandmaster Flash and the Furious Five, Public Enemy, De La Soul, N.W.A and Beastie Boys; no duplicate profile or relationship records were created.
- Updated the genre research tracker while keeping Hip Hop explicitly marked in progress; R&B remains queued.
- Added `tests/check_dev21.js` to build and test scripts.
- Research notes distinguish historical influence, membership and collaboration; no similarity-based influence claims were added.


## v1.6.1-dev.22 — Hip Hop research batch 3

- Added 16 sourced Hip Hop album histories: *Run-D.M.C.*, *Radio*, *Criminal Minded*, *Follow the Leader*, *Death Certificate*, *Me Against the World*, *All Eyez on Me*, *Supa Dupa Fly*, *Things Fall Apart*, *Stankonia*, *The College Dropout*, *Get Rich or Die Tryin'*, *Tha Carter III*, *DS2*, *Flower Boy* and *DAMN.*
- Added six artist profiles: LL Cool J, Ice Cube, Missy Elliott, Lil Wayne, Future and Tyler, the Creator.
- Added two typed, sourced relationship edges: Missy Elliott–Timbaland collaboration and OutKast–Southern Hip Hop movement.
- Updated canonical Hip Hop research coverage to 32 of 134 albums (102 remaining). The batch remains explicitly in progress.
- Added dev.22 regression checks and regenerated the offline application bundle.
- Research sources include the Library of Congress, Smithsonian, Rock & Roll Hall of Fame, Oxford Academic and UNC Press. Sources are linked per entry; broad contextual sources are identified as such rather than presented as album-specific archival evidence.


## v1.6.1-dev.23 — 2026-12-17

### Hip Hop research batch 4
- Added 12 source-backed album histories: *Donuts*, *Madvillainy*, *ATLiens*, *The Infamous*, *Liquid Swords*, *good kid, m.A.A.d city*, *Speakerboxxx/The Love Below*, *Sobrevivendo no Inferno*, *Konnichiwa*, *Invasion of Privacy*, *Endtroducing.....* and *Only Built 4 Cuban Linx...*.
- The batch broadens coverage across instrumental/alternative hip-hop, Queensbridge and Wu-Tang-era New York rap, Atlanta/Southern hip-hop, UK grime and Brazilian hip-hop.
- Added nine sourced artist profiles: J Dilla, Madlib, Mobb Deep, GZA, DJ Shadow, Raekwon, Skepta, Racionais MC’s and Cardi B.
- Added six typed, source-backed relationship records, bringing the network to 130 edges.
- Updated the research ledger: 44 of 134 Hip Hop Canon albums have exact title + artist + year history matches; 90 remain. Hip Hop remains in progress and R&B remains queued.
- Added `tests/check_dev23.js`; refreshed generated research bundles and updated the dev.22 coverage assertion to reflect the cumulative dev.23 dataset.

### Validation
- Full `npm run build` passed, including prior regression suites, the dev.23 research checks, data validation, quality validation, deep style checks and offline generation.
- Live-browser visual QA remains outstanding; see the manual checklist.


## v1.6.1-dev.24 — 2026-12-17

### Hip Hop research batch 5
- Added 17 source-attributed album histories: *Modal Soul*, *Alfredo*, *Black on Both Sides*, *Bizarre Ride II the Pharcyde*, *Atrocity Exhibition*, *The Money Store*, *Mos Def & Talib Kweli Are Black Star*, *Daily Operation*, *Mecca and the Soul Brother*, *Soul Food*, *Trap Muzik*, *Prose Combat*, *Psychodrama*, *MM..FOOD*, *Funcrusher Plus*, *Critical Beatdown* and *Run the Jewels 2*.
- Coverage spans Japanese jazz rap, alternative West Coast rap, Detroit experimental rap, underground New York, jazz rap, Atlanta/Southern rap, French-language rap and contemporary UK hip-hop.
- Added six artist profiles: Nujabes, The Pharcyde, Danny Brown, MC Solaar, Dave and Goodie Mob.
- Added five typed, sourced artist-to-movement relationship records; relationship network now contains 135 edges.
- Updated exact Canon coverage to 61/134 Hip Hop albums (73 remain). Total album histories: 76; artist profiles: 45. Hip Hop remains active and R&B remains queued.
- Added `tests/check_dev24.js` and adjusted prior cumulative coverage assertions to preserve their historical minimum while allowing later research increments.

### Sources and research quality
- Used scholarly and institutional context from Oxford Academic, the University of Michigan, the University of California, Irvine, Southern Spaces, and the Library of Congress ecosystem, alongside album-specific retrospective/label sources where available.
- Broad contextual sources are labeled as such; they are not represented as album-specific archival documentation. Reception notes avoid invented scores, awards or universal consensus.

### Validation
- Full `npm run build` passed, including regression checks, dev.24 checks, data validation, quality validation, deep-style checks and offline application generation.
- ZIP integrity and JavaScript syntax checks are recorded in the release test report.
- Live-browser visual/interaction QA remains outstanding; see the manual checklist.


## v1.6.1-dev.29 — Hip Hop research batch 10

- Added eight exact-match album histories: *The Don Killuminati: The 7 Day Theory*, *Lifestylez ov da Poor & Dangerous*, *Illadelph Halflife*, *Lord Willin’*, *Wu-Tang Forever*, *Deltron 3030*, *2001* and *Samurai Champloo Music Record: Departure*.
- The batch spans late-1990s West Coast rap, Harlem lyricism, Philadelphia live-band hip-hop, Virginia/Neptunes production, Wu-Tang’s second collective era, alternative/concept rap and Japanese instrumental hip-hop soundtrack culture.
- Hip Hop Canon research coverage is now 112/134 exact title + artist + year matches; 22 remain. Rock remains queued until Hip Hop is complete; Hard Rock remains queued after Rock; R&B follows Hard Rock.
- Added `tests/check_dev29.js` and changed the dev.28 cumulative assertion to a minimum baseline so later research increments do not invalidate earlier tests.
- Updated the source-attributed history JSON and generated app mirror through the standard build.

### Research notes
- Contemporary coverage and later retrospective criticism are distinguished in the reception fields. The Makaveli entry does not repeat conspiracy claims as fact. *Departure* is explicitly identified as an anime soundtrack collaboration rather than presented as a conventional solo studio album.
- Sources include the *Los Angeles Times*, *Pitchfork*, *AllMusic*, *Red Bull Music Academy*, Apple Music, Qobuz, MusicBrainz and a contemporary CMJ issue.


## v1.6.1-dev.30 — Hip Hop research batch 11

- Added eight exact-match album histories: *ASTROWORLD* (Travis Scott), *Bacdafucup* (Onyx), *E. 1999 Eternal* (Bone Thugs-n-Harmony), *Strictly Business* (EPMD), *Enta da Stage* (Black Moon), *It’s Dark and Hell Is Hot* (DMX), *LP!* (JPEGMAFIA), and *We Got It From Here… Thank You 4 Your Service* (A Tribe Called Quest).
- Coverage extends across Houston blockbuster rap, New York hardcore rap and Brooklyn underground hip-hop, Midwest melodic rap, Long Island funk-based production, experimental rap and A Tribe Called Quest’s final studio album.
- Hip Hop Canon history coverage is now **120/134** exact title + artist + year matches; **14 remain**. Rock remains queued until Hip Hop is complete, followed by Hard Rock and then R&B.
- Added `tests/check_dev30.js`; cumulative dev.29 checks now enforce a minimum historical baseline instead of requiring the active research ledger to remain frozen at dev.29.
- Updated `data/album_history.json`, its generated app mirror, and `data/research_progress.json`.

### Research notes
- Contemporary reviews, later retrospectives, artist interviews and regional reporting are identified by source type in each reception note.
- The *LP!* entry documents its Online/Offline edition distinction without treating the two versions as separate canonical albums.
- *We Got It From Here… Thank You 4 Your Service* is represented using the exact canonical album title and artist credit.

### Validation
- Full `npm run build` passed, including cumulative regression checks, dev.30 exact-match research checks, data validation, quality validation, deep style checks and offline generation.
- Live-browser visual and interaction QA remains outstanding; see `MANUAL_TEST_CHECKLIST_v1.6.1-dev.30.md`.


## v1.6.1-dev.31 — Hip Hop Canon completed

- Added 14 exact-match album histories: *Jenny Death*, *Bottomless Pit*, *Exmilitary* (Death Grips); *Doe or Die* (AZ); *Let’s Get It: Thug Motivation 101* (Young Jeezy); *Quik Is the Name* (DJ Quik); *The Predator* (Ice Cube); *Tical* (Method Man); *Fantastic Damage* (El-P); *The Eminem Show* (Eminem); *Coloring Book* (Chance the Rapper); *Tha Carter II* (Lil Wayne); *Vocal Studies + Uprock Narratives* (Prefuse 73); and *The Sun Rises in the East* (Jeru the Damaja).
- Hip Hop Canon history coverage is now **134/134** exact title + artist + year matches; zero remain. The research ledger marks Hip Hop complete and Rock as next. Hard Rock remains after Rock; R&B remains after Hard Rock.
- Each new record includes context, legacy, reception and at least two HTTPS sources. The *Coloring Book* record now includes the official GRAMMY.com album record for its award.
- Explicitly distinguished mixtape formats for *Exmilitary* and *Coloring Book* rather than describing them as conventional studio albums.
- Added `tests/check_dev31.js`; included it in both `npm run build` and `npm test`. Updated earlier progress assertions to accept a later completed state while retaining their historical minimum coverage baselines.
- Updated `data/album_history.json`, its generated app mirror, and `data/research_progress.json`.

### Validation
- `npm run build` passed: all integrated regression checks, research checks, data validation, quality validation, deep checks and offline generation.
- `npm test` was attempted but stops at the legacy DOM suite because `jsdom` is not installed in this environment. This is an environment/dependency limitation, not a failing assertion.
- `node --check app/main.js` passed.
- Live-browser visual and interaction QA remains outstanding; see `MANUAL_TEST_CHECKLIST.md`.

### Research transition
Hip Hop is complete. The next research sequence is Rock → Hard Rock → R&B. Do not start R&B before Hard Rock is complete.


## v1.6.1-dev.33 — 2026-12-17

- Added 13 exact-match, source-attributed Rock album histories: Workingman's Dead, Another Green World, Spirit of Eden, In Rainbows, Rain Dogs, To Be Kind, Spiderland, Daydream Nation, In Utero, Hotel California, All Things Must Pass, Superunknown and Siamese Dream.
- Each new history contains contextual background, a measured legacy statement, a reception summary and at least two HTTPS sources.
- Expanded Rock coverage from 16/180 to 29/180; 151 remain. Hip Hop remains complete at 134/134.
- Updated the research ledger, runtime history mirror, release documentation and regression tests.
- Kept Hard Rock separate and queued after Rock.

## v1.6.1-dev.36 — Rock research batch 5

- Added 10 exact-match Rock album histories: *American Beauty* (Grateful Dead), *Astral Weeks* (Van Morrison), *Close to the Edge* (Yes), *Lift Your Skinny Fists Like Antennas to Heaven* (Godspeed You! Black Emperor), *Blackstar* (David Bowie), *Darkness on the Edge of Town* (Bruce Springsteen), *Let It Bleed* (The Rolling Stones), *Electric Warrior* (T. Rex), *Weezer* (Weezer, 1994) and *Hot Rats* (Frank Zappa).
- Each entry separates historical context, legacy and reception/evidence notes and includes at least two HTTPS sources. Primary/participant sources are paired with independent retrospective criticism or scholarly context where available.
- Coverage advances from 53/180 to **63/180** Rock Canon histories; **117 remain**. Hip Hop remains complete at 134/134. Hard Rock remains queued after Rock; R&B follows Hard Rock.
- Added `tests/check_dev36.js`, registered it in build/test scripts, and made the dev.35 cumulative regression check accept later Rock research increments while preserving its original minimum coverage requirement.
- Updated `data/album_history.json`, the research ledger, runtime mirror and standalone application.

### Validation
- Integrated build results and environment limitations are recorded in `TEST_REPORT.md`.
- Live-browser visual/interaction QA remains outstanding; see `MANUAL_TEST_CHECKLIST.md`.

## v1.6.1-dev.38 — 2026-12-17
- Added ten source-attributed Rock album histories: Oasis, Blur, Pulp, Rage Against the Machine, The Beatles, The Band, Crosby, Stills, Nash & Young, Neil Young, The Rolling Stones, and The Doors.
- Updated the canonical album-history dataset, browser runtime bundle, research batch archive, and research progress ledger (Rock 83/180).
- Research entries distinguish recording context, historical legacy, and reception; sources include artist/producer interviews, institutional catalogues, label archives, and specialist music journalism.


## v1.6.1-dev.39 — 2026-12-17
- Added ten exact-match, source-attributed Rock album histories: *The Piper at the Gates of Dawn*, *Electric Ladyland*, *Future Days*, *The Lamb Lies Down on Broadway*, *The Joshua Tree*, *Layla and Other Assorted Love Songs*, *Larks' Tongues in Aspic*, *Laughing Stock*, *MTV Unplugged in New York*, and *The Bends*.
- Each entry separates recording/historical context, legacy, and reception/evidence notes, with at least two HTTPS sources.
- Expanded Rock research from 83/180 to **93/180**; **87 remain**. Hip Hop remains complete at 134/134; Hard Rock remains queued after Rock and R&B follows Hard Rock.
- Updated the canonical album-history dataset, runtime mirror, research batch archive, research ledger, README, AI handoff, and cumulative regression checks.
- Preserved previous numbered releases.

## v1.6.1-dev.40 — Rock research batch 9
- Added ten exact-match Rock album histories: *Highway 61 Revisited* (Bob Dylan), *Cosmo's Factory* (Creedence Clearwater Revival), *Surfer Rosa* (Pixies), *Sgt. Pepper's Lonely Hearts Club Band* (The Beatles), *Born in the U.S.A.* (Bruce Springsteen), *Brothers in Arms* (Dire Straits), *Fragile* (Yes), *A Hard Day's Night* (The Beatles), *Aftermath* (The Rolling Stones), and *Something Else by the Kinks* (The Kinks).
- Each record separates historical context, legacy and reception/evidence notes and includes at least two HTTPS sources. Sources include artist/label archives, institutional collections, participant interviews and specialist criticism.
- Expanded Rock from 93/180 to **103/180** exact title + artist + year matches; **77 remain**. Hip Hop remains complete at 134/134. Hard Rock remains queued after Rock; R&B follows Hard Rock.
- Added `data/research_batches/2026-12-17-rock-batch9.json` and `tests/check_dev40.js`; registered the new regression check in build and test scripts.
- Updated the authoritative history dataset, research progress ledger, runtime mirror and standalone offline application. Previous numbered releases remain preserved.

### Validation
- See `TEST_REPORT_v1.6.1-dev.40.md` for exact integrated build results and outstanding manual QA.


## v1.6.1-dev.43 — Artist research and complete genre/style page enrichment

- Added five focused research dimensions to all 45 artist profiles: musical development, songwriting and vocal approach, production and recording approach, influences and collaborators, and important career transitions.
- Added a dedicated artist research section with profile source links and explicit separation between editorial synthesis and individually sourced relationship edges.
- Expanded the History and What it sounds like experiences across all 15 genre pages and every style page with scene/lineage context and focused listening detail derived from each page's era, locations, representative artists, listening cues and taxonomy links.
- Clarified that style lineage links are navigation/editorial relationships, not automatic claims of direct influence.
- Added regression coverage for profile research completeness and generated genre/style enrichment.

### Validation note

The dev.43 integrated production build and all build-invoked regression checks passed. The standalone `npm test` command was attempted but could not complete because `jsdom` is not installed in the execution environment. Live-browser visual and interaction testing remains outstanding; see `MANUAL_TEST_CHECKLIST.md`.


## v1.6.1-dev.47 — 2026-12-17
- Added 18 individualized, source-backed Punk & Post-Punk style histories and sound analyses.
- Added regression checks for research length, HTTPS source trails, runtime embedding and preservation of all 230 style entries.
- Expanded individualized style research coverage from 28/230 to 46/230; 184 styles remain.
- Regenerated deep-history runtime and standalone offline build. Preserved dev.46 and earlier releases.

## v1.6.1-dev.48 — Rock style research batch
- Added individually researched historical narratives and sound analyses for 12 Rock styles: British Invasion & '60s Rock, Classic Rock, Psychedelic Rock, Garage Rock, Progressive Rock, Krautrock, Art Rock, Glam Rock, Blues Rock, Roots & Americana Rock, Grunge, and Britpop.
- Added at least three HTTPS further-reading sources to each entry, drawing on university-press books, scholarly chapters and articles, and Rock & Roll Hall of Fame research materials.
- Preserved the existing style-page source renderer and multi-paragraph history presentation.
- Added `tests/check_dev48.js` and included it in the integrated build and test scripts.
- Individually researched style coverage advances from 46/230 to **58/230**; 172 remain.
- `npm run build` passed the cumulative regression suite, data validation, quality checks, offline HTML generation and dev.44–dev.48 checks. Browser-level manual QA remains outstanding.
- Preserved the dev.47 source ZIP and offline build as separate release artifacts.


## v1.6.1-dev.49 — Electronic style research batch
- Added 13 individualized, source-backed Electronic style histories and sound analyses: Synth Pioneers & Kosmische, House, Techno, Dub Techno, Minimal & Microhouse, Ambient Techno & Ambient House, IDM & Braindance, Jungle & Drum and Bass, UK Garage/Dubstep/Bass, Trip-Hop, Downtempo & Chill, French Touch & Electro, and Synthwave & Chillwave.
- Each entry includes at least three HTTPS sources, with references to university-press scholarship, institutional music-history resources and specialist educational material.
- Added `tests/check_dev49.js` to validate research depth, source count, runtime embedding, taxonomy mapping and preservation of all 230 style records.
- Individually researched style coverage advances from 58/230 to **71/230**; **159 remain**.
- `npm run build` passed all cumulative checks, data validation, quality checks and offline HTML generation. `npm test` and browser QA status are recorded in `TEST_REPORT.md`.
- Preserved dev.48 and all earlier release artifacts.


## v1.6.1-dev.51 — R&B & Soul style research batch

- Added individualized historical narratives, detailed sound analyses and at least three HTTPS sources to all 16 R&B & Soul style pages: Classic Soul & Motown, Deep/Southern Soul, Philadelphia Soul, Funk, Sweet Soul, Disco, Quiet Storm, New Jack Swing, Neo-Soul, Alternative R&B, Contemporary R&B, Retro Soul, Soul Blues, Gospel, Pop Soul and Northern Soul.
- Distinguished regional recording cultures (including Memphis, Muscle Shoals, Detroit and Philadelphia), radio formats, UK dance subcultures, sacred traditions, and production-led categories. The writing explicitly treats broad or overlapping labels as contextual categories rather than fixed mutually exclusive genres.
- Added `tests/check_dev51.js`; cumulative dev.49 and dev.50 checks now correctly expect the expanded total of 107 researched styles.
- Individualized style research now covers **107/230** pages; **123 remain**.
- `npm run build` passed all integrated regression checks, data and quality validation, generated runtime synchronization and standalone offline HTML generation. `npm test` remains blocked by the missing `jsdom` dependency; browser-level QA remains outstanding.

## v1.6.1-dev.50 — Hip-Hop style research batch
- Added 20 individually researched Hip-Hop style histories and sound analyses: East Coast, West Coast, '90s West Coast & G-Funk, Southern, Memphis Rap, Midwest, UK & International, Old School & Golden Age, Boom Bap, Jazz Rap, Conscious & Political, Street Rap, Mafioso Rap, Abstract & Experimental, Trap, Beat Tapes & Instrumental, Hardcore Hip Hop, Underground Rap, Pop Rap, and Mainstream Rap.
- Each page includes at least three HTTPS sources, drawing on Oxford scholarship, the National Museum of African American History and Culture, Tulane's Music Rising project, the Texas State Historical Association, the City of Minneapolis and other institutional resources.
- Added `tests/check_dev50.js` to validate research depth, source count, runtime embedding, Hip-Hop taxonomy mapping and preservation of all 230 style entries.
- Individually researched style coverage advances from 71/230 to **91/230**; **139 remain**.
- `npm run build` passed the cumulative regression suite, data validation, quality checks, offline HTML generation and dev.45–dev.50 checks. `npm test` remains dependent on the declared `jsdom` development dependency; browser QA remains outstanding.
- Preserved the dev.49 source ZIP and offline build as separate release artifacts.


## v1.6.1-dev.52 — Pop style research batch

- Added 13 individually researched Pop histories and sound analyses, covering Sixties & Sunshine Pop, Singer-Songwriter Pop, Soft Rock, Sophisti-Pop, Synth-Pop, Dance-Pop, Electropop, Art Pop, Chamber Pop, Alternative Pop, Bedroom Pop, Hyperpop and Pop Rock.
- Each entry exceeds the research-depth thresholds, includes three HTTPS references and is embedded in the generated runtime.
- Added `tests/check_dev52.js`; cumulative research checks now validate the 120-entry total while retaining all 230 catalog styles.
- Individually researched style coverage advances from 107/230 to **120/230**; **110 remain**.
- `npm run build` passed all cumulative regression, data, quality and offline-generation checks. `npm test` and browser QA status are recorded in `TEST_REPORT.md`.
- Preserved dev.51 and all earlier numbered releases.

## v1.6.1-dev.53
- Added 17 individually researched Rock and Indie style pages.
- Expanded cumulative research coverage to 137/230 styles.
- Added dev.53 research integrity checks and retained all prior release data.


## v1.6.1-dev.56 — 2026-12-17

### Added
- 11 individualized Folk style research pages: revival, British folk revival, folk rock, singer-songwriter, psychedelic folk, primitive guitar, traditional folk, dark folk, chamber folk, indie folk, and folk punk.
- Multi-paragraph histories, detailed sound descriptions, three HTTPS references per entry, and research notes.
- `tests/check_dev56.js` to verify the new Folk entries, taxonomy mappings, runtime synchronization, and cumulative catalog counts.

### Changed
- Historical dev.55 regression now checks that its five Electronic entries remain present and that cumulative research has not fallen below its historical baseline, rather than requiring the dataset to remain frozen at exactly 158 entries.
- Version metadata advanced to `1.6.1-dev.56`.

### Validation
- `npm run build` passed, including all cumulative checks through dev.56.
- Catalog remains at 230 styles; 169 now have individualized research entries.
- Album validation: 4,683 albums, 0 warnings, 0 errors.
- Quality validation: 2,484 added albums, 0 failures, 0 fit warnings.


## v1.6.1-dev.57 — 2026-12-17

### Added
- 14 individualized Country style research pages: Old-Time & Early Country, Honky-Tonk & Classic Country, Western & Western Swing, Bluegrass, Nashville Sound & Countrypolitan, Bakersfield Sound, Outlaw Country, Texas Songwriters, Cosmic & Country Rock, Country Soul & Southern Gothic, Neo-Traditional, Alt-Country & Americana, Gothic Country & Cowboy Noir, and Modern & Pop Country.
- Multi-paragraph histories, detailed sound analyses, three HTTPS references per entry, and research notes.
- `tests/check_dev57.js` to verify all 14 Country entries, taxonomy mappings, runtime synchronization and cumulative research count.

### Changed
- Updated the historical dev.56 regression to require its original Folk research entries while allowing subsequent research batches to increase the cumulative count.
- Version metadata advanced to `1.6.1-dev.57`.

### Validation
- `npm run build` passed, including cumulative checks through dev.57, catalog/data/quality validation and offline HTML generation.
- Catalog remains at 230 styles; 183 now have individualized research entries (47 remain).
- Album validation: 4,683 albums, 0 warnings, 0 errors.
- Quality validation: 2,484 added albums, 0 failures, 0 fit warnings.
- `npm test` remains blocked at `tests/check4.js` because `jsdom` is not installed in this environment.


## v1.6.1-dev.58 — 2026-12-17

### Added
- 13 individualized Ambient style research pages: Classic Ambient, Berlin School & Kosmische, Synth & Modular, New Age, Japanese Environmental, Fourth World & Ambient Jazz, Drone, Dark Ambient, Tape Loops & Hauntology, Neo-Classical & Piano Ambient, Ambient Folk & Field Recordings, Film & TV Scores, and Ambient Pop.
- Multi-paragraph histories, detailed sound analyses, three HTTPS references per entry, and individualized research notes.
- `tests/check_dev58.js` to validate the new entries, taxonomy mappings, runtime synchronization and cumulative count.

### Changed
- Updated release metadata to `1.6.1-dev.58`.
- Extended cumulative `npm run build` and `npm test` scripts through dev.58.

### Validation
- See `TEST_REPORT.md` for build, catalog, album, syntax, ZIP and test-suite results.
- Individualized style research now covers 196/230 entries (34 remain).


## v1.6.1-dev.59 — 2026-12-17

### Added
- Final two individualized Rock style research pages: Modern Rock (`modernrock`) and Space Rock (`spacerock`).
- Multi-paragraph histories, detailed sound analyses, three HTTPS references per entry, and individualized research notes.
- `tests/check_dev59.js` validates both entries, Rock taxonomy mappings, runtime synchronization and cumulative research count.

### Changed
- Updated package, lockfile and VERSION metadata to `1.6.1-dev.59`.
- Extended cumulative `npm run build` and `npm test` scripts through dev.59.
- Recomputed remaining style inventory directly from the canonical taxonomy: 15 Classical and 17 Global entries remain.

### Validation
- `npm run build`: passed, including all cumulative checks through dev.59, catalog/data/quality validation and offline HTML generation.
- Research coverage: 198/230 (86.1%); 32 remain.
- Catalog: 4,683 albums, 230 styles, 0 warnings and 0 errors.
- Quality validation: 2,484 added albums, 0 failures and 0 fit warnings.
- JavaScript syntax checks passed for `app/main.js`, `app/deep.js` and `app/style_comparisons.js`.
- `npm test` remains blocked at `tests/check4.js` because `jsdom` is not installed (`MODULE_NOT_FOUND`).
- Browser manual QA remains outstanding.

## v1.6.1-dev.60 — 2026-12-17

### Added
- 15 individually researched Classical style pages: Medieval & Renaissance (`earlym`), Baroque (`baroque`), Classical Era (`clera`), Romantic (`romantic`), Late Romantic & Impressionist (`laterom`), 20th-Century Modernism (`modern20`), Minimalism (`minim`), Contemporary Classical (`contemp`), Choral & Sacred (`choral`), Opera & Oratorio (`opera`), Art Song & Lieder (`song`), Solo Piano (`cpiano`), Chamber Music & String Quartets (`chamber`), Symphonies & Orchestral (`symph`), and Concertos (`concerto`).
- Multi-paragraph histories, detailed sound analyses, three HTTPS references per entry and individualized research notes.
- `tests/check_dev60.js` for entry depth, source count, paragraph breaks, taxonomy mapping, runtime synchronization and cumulative coverage.

### Changed
- Updated package, lockfile and VERSION metadata to `1.6.1-dev.60`.
- Extended cumulative `npm run build` and `npm test` scripts through dev.60.
- Recomputed the remaining research inventory against the canonical taxonomy and dataset: 17 Global styles remain.

### Validation
- `npm run build` passed, including cumulative checks through dev.60, data validation, quality checks and offline HTML generation.
- Individualized style research now covers 213/230 entries (92.6%).
- Catalog remains at 230 styles and 4,683 albums; validation reported 0 warnings and 0 errors.
- Quality validation reported 2,484 added albums, 0 failures and 0 fit warnings.
- JavaScript syntax checks passed for `app/main.js`, `app/deep.js` and `app/style_comparisons.js`.
- `npm test` remains blocked at `tests/check4.js` because `jsdom` is not installed (`MODULE_NOT_FOUND`).
- Browser manual QA remains outstanding.

## 1.6.1-dev.63 — 2026-12-17

### Added
- Five comprehensive musician dossiers: Aretha Franklin, Joni Mitchell, Prince, Stevie Wonder and Fela Kuti.
- Fifteen career-period narratives, twenty active-listening prompts and fifteen-plus profile source links.
- Five sourced, typed artist/entity relationships.
- `tests/check_dev63.js` to validate dossier completeness, source presence, career-period depth, listening prompts and relationship provenance.

### Changed
- Artist catalog expanded from 45 to 50 profiles.
- Synchronized `data/artist_profiles.json` and `data/artist_relationships.json` with their runtime JavaScript bundles.
- Relaxed four historical exact-count regression assertions to minimum-count assertions so future additive artist expansion does not break historical coverage tests.
- Updated package version and `VERSION` to `1.6.1-dev.63`.

### Validation
- `npm run build` passed, including cumulative regression tests through dev.63, data checks, quality checks and offline HTML generation.
- `npm test` remains blocked by the environment's missing `jsdom` dependency at `tests/check4.js`.
- Browser-based manual QA remains outstanding.

## 1.6.1-dev.64 — 2026-12-17

### Artist encyclopedia expansion
- Expanded artist profiles from 50 to 75, adding all 25 approved artists: Lou Reed, Patti Smith, Neil Young, Robert Plant, Ronnie James Dio, Rakim, André 3000, MF DOOM, JAY-Z, Pusha T, Marvin Gaye, Curtis Mayfield, Sade, D’Angelo, Erykah Badu, Aphex Twin, Autechre, The Chemical Brothers, Burial, Giorgio Moroder, John Coltrane, Thelonious Monk, Alice Coltrane, Youssou N’Dour and King Sunny Adé.
- Each new profile has an overview, musical-language analysis, creative-method discussion, three career-period essays, listening entry points, four active-listening questions and three HTTPS research references.
- Added 24 individually explained, typed and sourced artist/ensemble/label/collaborator relationships; relationship catalog now contains 164 records.
- Added `scripts/build_artist_data.js` to regenerate artist and relationship runtime mirrors before build/test.
- Added `tests/check_dev64.js` for dossier, source and relationship coverage.
- Updated package version and `VERSION` to `1.6.1-dev.64`.

### Validation
- `npm run build` passes through cumulative checks and offline HTML generation.
- `npm test` is blocked at `tests/check4.js` because declared dependency `jsdom` is not installed.
- External URLs are checked for HTTPS formatting and minimum count, not individually live-verified. Browser/manual QA remains outstanding.

## 1.6.1-dev.66 — 2026-12-17

### Added
- Four artist profiles: Kate Bush, Depeche Mode, New Order, and Nick Cave and the Bad Seeds.
- Eight artist dossiers expanded or refreshed: the four new pages plus guided pathway/historical-context additions for Kraftwerk and Fela Kuti, and dossier development for Missy Elliott and Lauryn Hill.
- Thirteen net-new sourced album histories, taking the collection from 260 to 273 records; The Score's existing record also received an additional source.
- Six new typed artist relationship records and eight new artist-to-scene/collective connections across the release batch.
- Six new historical entities, bringing the entity collection to 39.
- `tests/check_dev66.js` and build/test integration.

### Validation
- `npm run build` passed all cumulative checks through dev.66, including data and quality checks and offline HTML generation.
- `npm test` remains blocked at `tests/check4.js` because `jsdom` is not installed in this environment.
- Browser-based manual QA was not performed; see `TEST_REPORT.md` and `MANUAL_TEST_CHECKLIST.md`.

## 1.6.1-dev.67 — 2026-12-17

### Added
- Six researched artist dossiers: Bob Dylan, Radiohead, Nick Drake, Janet Jackson, Selena, and Lucinda Williams.
- Twelve guided listening pathways across the six artist pages, plus career-period essays and active-listening questions.
- Nineteen album histories covering key career stages across the six artists.
- Eight sourced artist-relationship records and six historical entity records with six artist-to-entity links.
- `scripts/build_album_history.js` to regenerate and validate the album-history runtime mirror from canonical JSON.
- `tests/check_dev67.js`, integrated into build and test scripts.

### Updated
- Artist catalog: 87 → 93 profiles.
- Album-history catalog: 273 → 292 records.
- Artist relationships: 203 → 211 records.
- Historical entities: 39 → 45; artist-to-entity relationships: 52 → 58.
- Exact-match Rock Canon coverage: 103/180 → 105/180; research progress now reflects 75 remaining.
- Updated the dev.40 cumulative Rock-history regression to validate the retained baseline and current exact-match progress rather than asserting a frozen historical count.

### Validation
- `npm run build` passed all cumulative checks through dev.67, including data and quality checks and offline HTML generation.
- `tests/check_dev67.js` passed all six artist dossiers, 12 pathways, 19 histories, source links and graph connections.
- Full `npm test` status and browser manual QA are recorded in `TEST_REPORT.md`.

## 1.6.1-dev.69 — 2026-12-17

### Added
- Eight researched artist dossiers focused on the approved Rock/Hard Rock/Metal, Hip-Hop, Electronic and Pop priorities: Black Sabbath, Metallica, Van Halen, Dr. Dre, Snoop Dogg, The Prodigy, Moby and George Michael.
- Sixteen guided listening pathways, three career-period narratives per artist, musical-language and creative-method analysis, historical context and active-listening questions.
- Eighteen net-new album-history records (21 target titles checked, with existing exact-match entries retained): Black Sabbath, Paranoid, Sabbath Bloody Sabbath, Kill 'Em All, Ride the Lightning, Master of Puppets, Van Halen, 1984, Straight Outta Compton, The Chronic, 2001, Doggystyle, Bush, Experience, Music for the Jilted Generation, The Fat of the Land, Play, 18, Faith, Listen Without Prejudice Vol. 1 and Older. Three target histories were already present and were not duplicated.
- Eight typed artist relationships and eight historical entities with nine artist-to-entity edges, covering Birmingham heavy-metal origins, Bay Area thrash, Los Angeles hard rock, Death Row, G-funk, British rave, New York electronic dance and Wham!/British pop context.
- `tests/check_dev69.js` with profile, pathway, album-history, source, relationship, entity and generated-runtime checks.

### Updated
- Artist profiles: 99 → 107.
- Album histories: 307 → 325.
- Artist relationships: 224 → 232.
- Historical entities: 52 → 60; artist-to-entity links: 66 → 75.
- Package version and `VERSION` updated to `1.6.1-dev.69`.

### Research notes
- Direct collaboration and membership edges are distinguished from broader stylistic or scene relationships.
- Album histories explain each recording's place in the artist's development, with editorial listening analysis distinguished from sourced historical claims.
- Source URLs are checked for HTTPS formatting and presence; this release does not claim that every external destination was independently live-verified.

## 1.6.1-dev.70 — 2026-12-17

### Added
- 24 new album histories, deliberately selected to improve canonical coverage and connect major songwriting, alternative-rock, punk/post-punk, soul, funk and electronic lineages.
- Bob Dylan: *The Times They Are A-Changin’* and *Another Side of Bob Dylan* (the collection already contained several other major Dylan histories).
- The Strokes: *First Impressions of Earth* and *The New Abnormal*, complementing the existing early-career histories.
- Joni Mitchell: *Blue*, *Court and Spark* and *Hejira*.
- Talking Heads: *77* and *Fear of Music*.
- The Clash: *The Clash*, *London Calling* and *Sandinista!*.
- The Smiths: *The Smiths* and *The Queen Is Dead*.
- Stevie Wonder: *Talking Book*, *Innervisions* and *Songs in the Key of Life*.
- Prince: *Dirty Mind*; Fleetwood Mac: *Fleetwood Mac* and *Tusk*.
- Aphex Twin: *Selected Ambient Works 85–92* and *Richard D. James Album*.
- Aretha Franklin: *I Never Loved a Man the Way I Love You* and *Lady Soul*.
- `tests/check_dev70.js` validates all 24 exact artist/title/year records, minimum research depth, HTTPS source presence and runtime synchronization.

### Research and cohesion notes
- Selection prioritizes artists whose historical importance is underrepresented by the album-history count, rather than adding another broad batch for already well-covered artists.
- The set strengthens bridges between folk songwriting and electric rock (Dylan, Mitchell), early-2000s guitar revival (The Strokes), punk and post-punk expansion (The Clash, The Smiths, Talking Heads), classic soul and funk (Franklin, Wonder, Prince), and experimental electronic music (Aphex Twin).
- Entries distinguish documented historical framing from editorial listening guidance. Source links are checked for HTTPS formatting and presence, not represented as individually live-verified.


## 1.6.1-dev.72 — 2026-12-17

### Added
- Ten sourced album histories for the tenth Rock Canon research batch: Red Hot Chili Peppers, The Beatles, Pink Floyd, Queen, King Crimson, Can, T. Rex, Suede, Big Star and Elvis Presley.
- Batch ledger `data/research_batches/2026-12-17-rock-batch10.json`.
- Regression test `tests/check_dev72.js`, appended to both integrated build and test scripts.

### Updated
- Album histories: 376 → 386.
- Rock Canon exact-match coverage: 107/180 → 117/180; 63 remain.
- Package version and `VERSION`: `1.6.1-dev.72`.

### Research notes
- Each record separates historical context, legacy and reception, and includes at least two HTTPS references.
- Selection deliberately spans several rock lineages rather than concentrating on one decade or subgenre.
- Source presence and HTTPS formatting are regression-checked; the build does not claim that every external URL was independently live-verified.


## 1.6.1-dev.75 — 2026-12-17

### Added
- Fourteen researched artist dossiers: The Velvet Underground, The Doors, The Byrds, Grateful Dead, Creedence Clearwater Revival, Ramones, Television, Joy Division, The Smiths, Pixies, Roxy Music, Serge Gainsbourg, Yellow Magic Orchestra and Os Mutantes.
- Each dossier includes a sourced biography, career milestones, five research dimensions (musical development, songwriting, production, influences/collaborators and career transitions), three career-period essays, two guided listening pathways grounded in catalog albums, and four active-listening questions.
- Fifteen sourced artist-network relationships connecting the new profiles to musicians and documented music-history contexts. Contextual parallels are typed as scene relationships rather than unsupported direct influence claims; Joy Division-to-New Order is identified as a member-transition, and YMO-to-Kraftwerk is supported as an influence link.
- Batch ledger `data/artist_expansion_batches/2026-12-18-batch1.json` and regression test `tests/check_dev75.js`.

### Updated
- Artist profiles: 112 → 126.
- Sourced artist-to-artist relationships: 232 → 247.
- Package version and `VERSION`: `1.6.1-dev.75`.
- Generated runtime mirrors `app/artist_profiles.js` and `app/artist_relationships.js`; research progress and AI handoff documentation updated.
- Album histories remain 396; Rock Canon exact-match coverage remains 127/180 (53 remaining).

### Research notes
- This batch broadens regional and stylistic representation across American roots/psychedelic rock, New York punk and art-punk, Manchester post-punk and indie, British art rock, French chanson/pop, Japanese electronic pop and Brazilian Tropicália.
- Historical claims are tied to the profile source lists; musical analysis is editorial. Similarity or parallel development is not represented as direct influence. Pathways are checked against the canonical album catalog.
- HTTPS formatting and source labels are regression-checked; this does not mean every URL was independently live-verified or every claim independently checked against the complete source text.

## 1.6.1-dev.74 — 2026-12-17

### Added
- Five sourced artist dossiers: The Rolling Stones, The Who, Queen, The Kinks and The Clash.
- Each dossier includes a researched biography, career milestones, musical development, songwriting, production, influences/collaborators, career transitions, three career-period essays, two guided listening pathways grounded in albums present in the catalog, and four active-listening questions.
- `tests/check_dev74.js` validates the five profiles, minimum research depth, HTTPS source labels, catalog-backed pathways, cumulative profile count and generated runtime synchronization.

### Updated
- Artist profiles: 107 → 112.
- Package version and `VERSION`: `1.6.1-dev.74`.
- Rock Canon album-history coverage remains 127/180; this release prioritizes artist discovery and does not add album histories.

### Research notes
- The batch strengthens foundational British rock coverage across blues-based rock, mod, theatrical hard rock, observational pop-rock and politically engaged punk.
- Scene context and documented events are distinguished from editorial listening analysis. Source URLs are checked for HTTPS formatting and presence, not represented as independently live-verified.



## 1.6.1-dev.80 — 2026-12-18

### Added
- Nine artist encyclopedia profiles prioritizing widely recognized artists: U2, Red Hot Chili Peppers, Elton John, ABBA, Whitney Houston, Beyoncé, Taylor Swift, Eminem and Drake.
- Each profile includes a researched biography, milestones, five research dimensions, three career-period essays, guided-listening pathways and active-listening questions.
- Eight sourced artist-network relationships connecting U2 with Brian Eno, Red Hot Chili Peppers with George Clinton, Beyoncé with JAY-Z, Taylor Swift with Kendrick Lamar, Eminem with Dr. Dre and Snoop Dogg, and Drake with Lil Wayne and Future.
- Batch ledger `data/artist_expansion_batches/2026-12-18-dev80-mainstream-batch.json` and regression test `tests/check_dev80.js`.

### Updated
- Artist profiles: 174 → 183.
- Artist relationships: 301 → 309.
- Package version and `VERSION`: `1.6.1-dev.80`.
- Generated artist runtime mirrors updated from canonical JSON. Album histories remain 396 and researched styles remain 230.

### Research and sequencing notes
- This batch prioritizes artists with broad recognition and high likelihood of being explored in the encyclopedia. More specialist/obscure artists remain deferred to the final installment. African and Latin American artist expansion remains reserved for last, as previously requested.
- Guided-pathway sequences are populated only where exact artist/title/year album-history records already exist. Other profiles retain pathway guidance without fabricated catalog references; adding their album histories is a future task.
- Direct collaboration and producer relationships are distinguished from stylistic influence. Source links are HTTPS and named; automated checks validate source presence and structure, not the live accuracy of every destination.


## 1.6.1-dev.81 — 2026-12-18

### Added
- Ten widely recognized artist encyclopedia profiles: Michael Jackson, Mariah Carey, Rihanna, Jay-Z, Kanye West, Lady Gaga, Adele, Justin Timberlake, Bruno Mars and Billie Eilish.
- Each profile includes a sourced biography, career milestones, five research dimensions, three career-period essays, two guided-listening pathway descriptions and four active-listening questions.
- Eleven sourced artist-network relationships documenting producer and collaborator connections, including Michael Jackson–Quincy Jones, Rihanna–Jay-Z, Jay-Z–Kanye West, Lady Gaga–Beyoncé, Justin Timberlake–Timbaland, Bruno Mars–Anderson .Paak and Billie Eilish–Finneas.
- Batch ledger `data/artist_expansion_batches/2026-12-18-dev81-mainstream-batch.json` and regression test `tests/check_dev81.js`.

### Updated
- Artist profiles: 183 → 193.
- Artist relationships: 309 → 320.
- Package version and `VERSION`: `1.6.1-dev.81`.
- Album histories remain 396; researched styles remain 230.

### Research and sequencing notes
- This batch continues the mainstream-first strategy, spanning major pop, R&B and hip-hop artists likely to be useful starting points for exploration. Specialist and obscure artists remain deferred; African and Latin American expansion remains reserved for the final phase.
- Profile sources are named and linked. Listening pathway sequences remain empty unless exact catalog matches are verified, avoiding invented catalog entries. Career-period recording suggestions are editorial listening references, not claims that those albums have corresponding album-history records.
- Automated checks validate structure, source-link presence and counts; they do not independently validate every claim or guarantee that every external page remains live.

## 1.6.1-dev.82 — 2026-12-17

### Added
- Twelve widely recognized artist encyclopedia profiles: Britney Spears, Ariana Grande, Katy Perry, Justin Bieber, Usher, Alicia Keys, Mary J. Blige, Frank Ocean, 50 Cent, Travis Scott, Ed Sheeran and Foo Fighters.
- Each profile includes a sourced biography, career milestones, five substantive research dimensions, three career-period essays, two guided-listening pathway descriptions and four active-listening questions.
- Eleven sourced artist-network relationships covering documented production, mentorship, collaboration and band-member transition connections.
- Batch ledger `data/artist_expansion_batches/2026-12-18-dev82-mainstream-batch.json` and cumulative regression test `tests/check_dev82.js`.

### Updated
- Artist profiles: 193 → 205.
- Artist relationships: 320 → 331.
- Package version and `VERSION`: `1.6.1-dev.82`.
- Album histories remain 396; researched styles remain 230.

### Research and sequencing notes
- This batch follows the user's instruction to prioritize familiar, widely recognized artists over obscure or specialist acts. African and Latin American artist expansion remains reserved for the final phase.
- Career-period recording lists are suggested listening references. Guided pathway sequences remain empty unless exact catalog matches are verified; no album-history records were fabricated.
- Source links are named and use HTTPS. Automated checks validate structure and source presence, not the live accuracy of every destination or every factual claim.

## 1.6.1-dev.83 — 2026-12-18

### Added
- Ten widely recognized artist encyclopedia profiles: The Weeknd, Kendrick Lamar, Nicki Minaj, Post Malone, Miley Cyrus, Harry Styles, Olivia Rodrigo, Sabrina Carpenter, Lana Del Rey and The Killers.
- Profiles include biographies, career milestones, five substantive research dimensions, three career-period guides, two guided-listening pathway descriptions and four active-listening questions.
- Eight sourced artist-network relationships covering documented collaborations, production and band membership.
- Batch ledger `data/artist_expansion_batches/2026-12-18-dev83-mainstream-batch.json` and regression test `tests/check_dev83.js`.

### Updated
- Artist profiles: 205 → 214 records (the inherited JAY-Z/Jay-Z alias duplication remains unchanged).
- Artist relationships: 331 → 339.
- Package version and `VERSION`: `1.6.1-dev.83`.
- Album histories remain 396; researched styles remain 230.

### Research and sequencing notes
- This release continues the user's mainstream-first preference. Obscure/specialist acts remain deferred; African and Latin American expansion remains reserved for the final phase.
- Guided-listening sequences remain empty until exact artist/title/year matches are confirmed in the album-history dataset. Career-period recordings are editorial entry-point suggestions.
- Automated checks validate structure, completeness, source-link presence and counts; they do not establish that every source page remains live or independently verify every interpretive statement.

## 1.6.1-dev.84 — 2026-12-18

### Added
- Ten widely recognized artists across alternative rock, pop-punk, alternative metal and genre-crossing pop/rock: Linkin Park, Korn, Muse, Gorillaz, Paramore, Twenty One Pilots, Imagine Dragons, System of a Down, Avril Lavigne and Evanescence.
- Each profile includes a sourced biography, milestones, five substantive research dimensions, three career-period guides, two guided-listening pathway descriptions and four listening questions.
- Six sourced artist-network relationships covering documented collaborations and Grammy-stage performances.
- Batch ledger `data/artist_expansion_batches/2026-12-18-dev84-mainstream-batch.json` and regression test `tests/check_dev84.js`.

### Updated
- Artist profiles: 214 → 224.
- Artist relationships: 339 → 345.
- Package version and `VERSION`: `1.6.1-dev.84`.
- Album histories remain 396; researched styles remain 230.

### Research and sequencing notes
- This batch follows the user's preference for familiar, high-interest artists. Obscure/specialist acts remain deferred; African and Latin American artist expansion remains reserved for the final phase.
- Guided-listening sequences remain empty pending exact title/artist/year matches in the album-history dataset. Career-period recordings are suggested entry points, not claims that separate album-history records exist.
- Automated checks validate profile structure, substantive research fields, source-link presence, dossier completeness and totals. They do not independently verify every interpretive claim or guarantee every external source remains live.
