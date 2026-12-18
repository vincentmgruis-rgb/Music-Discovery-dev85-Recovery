## \## Current release: 1.6.1-dev.85

## 

## \### Working baseline

## \- Active development repository: `Music-Discovery-dev85-Recovery`, branch `main`.

## \- Preserve dev.71 and v1.5.0 as historical references. Do not overwrite them.

## 

## \### Verified dataset totals

## \- Artist profiles: 231

## \- Typed artist relationships: 345

## \- Album histories: 396

## \- Researched styles: 230

## 

## \### dev.85 artist additions

## \- Arctic Monkeys

## \- blink-182

## \- My Chemical Romance

## \- Fall Out Boy

## \- Nine Inch Nails

## \- Deftones

## \- Avicii

## 

## Foo Fighters already existed and must not be duplicated.

## 

## \### Key project files

## \- `README.md`

## \- `CHANGELOG.md`

## \- `TEST\_REPORT\_v1.6.1-dev.85.md`

## \- `MANUAL\_TEST\_CHECKLIST\_v1.6.1-dev.85.md`

## \- `package.json` and `package-lock.json`

## \- `Music-Discovery-v1.6.1-dev.85-offline.html`

## \- `data/artist\_profiles.json`

## \- `data/artist\_relationships.json`

## \- `data/album\_history.json`

## \- `data/style\_research.json`

## \- `data/artist\_expansion\_batches/2026-12-18-dev85-mainstream-batch.json`

## \- `tests/check\_dev85.js`

## 

## \### Build and test status

## \- `npm run build` is recorded as passing in the existing test report.

## \- The complete automated test suite still needs a clean verification.

## \- Run `npm ci` from the repository root, then `npm test`.

## \- `jsdom` is declared in `package.json` and `package-lock.json`; a previous missing-module error indicates dependencies were not installed in that environment.

## \- Browser manual QA and independent verification of external source URLs remain outstanding.

## 

## \### Recovery and reconciliation

## \- The recovery repository is the active working source of truth.

## \- Comparison with dev.71 found 298 exact Git blob objects preserved, although some files were reorganized.

## \- The canonical datasets and current README, CHANGELOG, and test report agree on the totals above.

## \- Continue checking dev.71 and v1.5.0 for unique material. Do not assume a file is missing merely because its path changed.

## 

## \### Remaining release work

## 1\. Complete the comparison against dev.71 and v1.5.0.

## 2\. Install dependencies and run the complete automated test suite.

## 3\. Complete browser manual QA and verify external source URLs.

## 4\. Generate and verify a complete source-code ZIP.

## 5\. Verify the offline application build.

## 6\. Update release documentation for any changes.

## 

## \### Development direction

## Continue from dev.85 rather than rebuilding from scratch. Keep the mainstream-first expansion approach, with African and Latin American expansion planned for a later phase.

## 

## Every future numbered release must include a complete source ZIP, runnable application build, README, CHANGELOG, and AI-transfer documentation. Preserve all prior numbered releases.

## Current release: 1.6.1-dev.76

* Artist encyclopedia: 144 profiles and 267 typed relationships.
* Dev.76 adds Dinosaur Jr., Pavement, Swans, The Replacements, Hüsker Dü, Slowdive, My Bloody Valentine, Wire, Scott Walker, Boards of Canada, Squarepusher, Oneohtrix Point Never, Al Green, Isaac Hayes, Minnie Riperton, Judas Priest, Slayer and Motörhead.
* African and Latin American traditions are deliberately deferred to the final major artist-expansion phase per the user's instruction.
* Canonical artist sources: `data/artist\\\_profiles.json` and `data/artist\\\_relationships.json`; generated mirrors: `app/artist\\\_profiles.js` and `app/artist\\\_relationships.js`. Do not edit generated mirrors directly.
* New batch ledger: `data/artist\\\_expansion\\\_batches/2026-12-17-dev76-batch.json`; new regression test: `tests/check\\\_dev76.js`.
* `npm run build` and `npm test` both include the dev.76 regression test. The historical dev.75 test now checks minimum counts so future batches do not break it.
* Album histories remain 396; Rock Canon coverage remains 127/180. The separate npm installation issue reported by the user has not yet been diagnosed; their earlier `npm ci` attempt was run from `C:\\\\`, not the extracted project directory.



## Latest working state — v1.6.1-dev.75

Dev.75 adds 14 researched artist dossiers and 15 sourced artist-to-artist relationships, bringing the catalog to **126 artist profiles** and **247 relationships**. New profiles: The Velvet Underground, The Doors, The Byrds, Grateful Dead, Creedence Clearwater Revival, Ramones, Television, Joy Division, The Smiths, Pixies, Roxy Music, Serge Gainsbourg, Yellow Magic Orchestra and Os Mutantes. Each has a biography, milestones, five research dimensions, three career-period essays, two catalog-grounded listening pathways and active-listening questions. Album histories remain 396; Rock Canon remains 127/180 (53 remaining).

* Working baseline: `1.6.1-dev.75`, derived from dev.74.
* Canonical artist data: `data/artist\\\_profiles.json` (126 profiles) and `data/artist\\\_relationships.json` (247 typed relationships). Regenerate runtime mirrors with `node scripts/build\\\_artist\\\_data.js`; do not edit `app/artist\\\_profiles.js` or `app/artist\\\_relationships.js` directly.
* New batch ledger: `data/artist\\\_expansion\\\_batches/2026-12-18-batch1.json`; regression test: `tests/check\\\_dev75.js`.
* The new profiles cover American roots/psychedelic rock, New York punk and art-punk, Manchester post-punk and indie, British art rock, French chanson/pop, Japanese electronic pop and Brazilian Tropicália.
* Relationships distinguish direct influence from scene context and membership transition. Do not turn stylistic resemblance into a direct influence claim. The Joy Division → New Order relationship is a documented member transition; the YMO → Kraftwerk edge is supported as an influence relationship.
* `npm run build` passes through dev.75, including the new profile/pathway/relationship regression check, catalog and quality validation, and offline HTML generation. `npm test` remains separately blocked in this environment by the missing `jsdom` install at `tests/check4.js`.
* Browser manual QA and live verification of every external source remain outstanding. Preserve You/Dad local-storage isolation and all earlier numbered release artifacts.
* Next research direction: continue filling artist-encyclopedia gaps across underrepresented regions and styles, then return to Rock Canon batch 12 after recomputing exact title + artist + year coverage. Do not inflate history counts by fuzzy matching.

# Previous handoff — v1.6.1-dev.74

Dev.74 adds five researched artist dossiers (The Rolling Stones, The Who, Queen, The Kinks and The Clash), bringing the profile catalog to 112. There are 396 album-history records and 127/180 exact-match Rock Canon histories (53 remain). The new batch ledger is `data/research\\\_batches/2026-12-17-rock-batch11.json`; its regression test is `tests/check\\\_dev73.js`. Continue with Rock batch 12, first recomputing missing entries from the canonical `app/albums.js` against `data/album\\\_history.json` using exact title + artist + year matches. Preserve the three-part history structure (`context`, `legacy`, `reception`) and multiple HTTPS sources.

# Current handoff — v1.6.1-dev.73

* Working baseline: `1.6.1-dev.74`, derived from dev.73.
* Dev.73 adds ten exact-match Rock Canon histories; `data/album\\\_history.json` now has 396 entries and Rock coverage is 127/180 (53 remaining).
* New batch ledger: `data/research\\\_batches/2026-12-17-rock-batch11.json`; release regression: `tests/check\\\_dev73.js`. Dev.74 regression: `tests/check\\\_dev74.js`.
* Continue with Rock Canon batch 12. Recompute exact `(title, artist, year)` coverage against `app/albums.js` (`a\\\[4] === 'rock' \\\&\\\& a\\\[7] === 1`) before selecting targets. Avoid duplicates and keep Hard Rock separate.
* Canonical data belongs in `data/`; generated `app/\\\*.js` mirrors are produced by `npm run build`. Do not hand-edit generated mirrors.
* `npm run build` passes cumulative checks through dev.73 and creates the offline HTML. `npm test` still stops at `tests/check4.js` because `jsdom` is not installed in this environment.
* Browser/manual QA and live verification of every external link remain separate tasks.

\---

# AI Handoff — Music Discovery Project v1.6.1-dev.71

## Current development state (2026-12-17)

* Current release: `1.6.1-dev.71`. Preserve every earlier numbered release as a separate artifact; never overwrite previous release ZIPs or offline builds.
* Individualized style research is complete: **230/230 styles** across 15 primary genres.
* Canonical catalog: 4,683 albums, 230 styles, 15 primary genres, 107 artist profiles, 376 exact-match album-history records, 232 sourced artist-to-artist relationships, 60 historical entities and 75 sourced artist-to-entity links.
* dev.68 added six new profiles (AC/DC, Iron Maiden, The Smashing Pumpkins, The Strokes, Madonna and Daft Punk) and expanded the Prince and Public Enemy dossiers while preserving their earlier biography and research. Each of the eight includes three career periods, two guided listening pathways, four listening prompts and sourced historical context.
* dev.68 added 15 net-new exact-match album histories (307 total); 17 target albums were checked, with two already present. The additions span hard rock, alternative rock, pop, hip-hop and electronic music.
* dev.68 added 13 typed, source-backed artist relationships (224 total), seven historical entities (52 total) and eight artist-to-entity connections in the release (66 total). Scene/style connections are distinguished from direct collaboration, membership and influence.
* Artist dossier renderer: `artistDossierHtml(name)` in `app/main.template.js`. Optional `dossier.historicalContext` and `dossier.listeningPathways\\\[]` now render as scene/movement context and ordered guided discography sequences. Older dossiers without these optional fields remain supported.
* dev.65 added 12 net-new exact-match album-history entries; three other target albums already had histories. `data/album\\\_history.json` is canonical and `app/album\\\_history.js` is its runtime mirror. Album history lookup must remain exact-match by title, artist and year; never infer history from genre tags or release year.
* `data/artist\\\_profiles.json` and `data/artist\\\_relationships.json` are canonical; regenerate runtime mirrors with `node scripts/build\\\_artist\\\_data.js`. Do not hand-edit generated mirrors.
* `data/music\\\_history\\\_entities.json` is canonical for historical entities and artist-to-entity edges; regenerate with `node scripts/build\\\_music\\\_history\\\_entities.js`. Entity membership/scene associations are not direct artist-to-artist influence claims.
* `tests/check\\\_dev68.js` validates the eight dossiers, guided pathways, selected album histories, sourced artist relationships and historical-entity links. It is included in `npm run build` and `npm test`.
* `npm run build` passes through dev.68, including cumulative checks, data/quality validation and offline HTML generation. `npm test` remains blocked at `tests/check4.js` because `jsdom` is declared but absent in this environment. Browser visual/interaction QA and full external-link verification remain outstanding.
* Preserve You/Dad local-storage isolation. Do not clear site data or change the browser origin during preservation QA.

## dev.71 release scope

* Added 27 album-history records across David Bowie, Bruce Springsteen, Neil Young, R.E.M., The Cure, Patti Smith, Pavement, Sonic Youth, Lauryn Hill, Bob Dylan and The Strokes. The records focus on artist development, career transitions and historical relationships; no new artist profiles or artist-relationship edges were added in this release.
* Canonical album-history total is 376. The Rock Canon ledger is 107/180 exact title + artist + year matches, with 73 remaining; two new entries in this batch advance that count.
* `tests/check\\\_dev71.js` validates all 27 exact artist/title/year tuples, research-field depth, at least two HTTPS source labels per entry, cumulative count and runtime mirror synchronization.
* `npm run build` passes through dev.71. `npm test` remains blocked at `tests/check4.js` because `jsdom` is declared but not installed. Browser QA and individual live-link verification remain outstanding.
* Canonical album histories remain in `data/album\\\_history.json`; regenerate `app/album\\\_history.js` with `node scripts/build\\\_album\\\_history.js`. Never hand-edit the generated runtime file.

## dev.68 research scope

* Added new artist profiles for AC/DC, Iron Maiden, The Smashing Pumpkins, The Strokes, Madonna and Daft Punk. Prince and Public Enemy received expanded dossiers while their earlier biography and research objects were retained.
* Each dev.68 dossier includes musical-language and creative-method analysis, historical context, three career-period essays, two guided listening pathways, four active-listening questions and at least three HTTPS references.
* Added 15 net-new exact-match album histories. The 17-record target list was checked; two records already existed. Total exact-match album-history records: 307.
* Added 13 sourced typed artist relationships, seven historical entities and eight artist-to-entity links. The network explicitly distinguishes direct collaboration/production/membership from stylistic adoption and scene context.
* `tests/check\\\_dev68.js` validates the eight dossiers, pathways, 17 target album records, relationship sources and historical links. It is included in cumulative `npm run build` and `npm test`.

## Next development priorities

1. Continue expanding artist coverage, prioritizing Rock, Hard Rock, Pop, Hip-Hop and Electronic as requested.
2. Add exact-match album histories for catalog albums where coverage is missing, especially albums that clarify artist career transitions, with clear historical context, musical analysis, reception/evidence status and sources.
3. Continue connecting artists to scenes, movements, labels, producers and collaborators only when the specific relationship is documented.
4. Expand guided discography pathways to help listeners compare an artist’s changing musical language across distinct periods.
5. Preserve all prior numbered release artifacts and update the README, CHANGELOG, AI handoff, test report and manual checklist with every release.

## Key source files

* `data/artist\\\_profiles.json` — canonical biographies, dossiers, milestones, historical context and guided pathways.
* `data/artist\\\_relationships.json` — typed, source-backed artist-to-artist relationships.
* `data/album\\\_history.json` — exact-match album context, legacy and reception.
* `data/music\\\_history\\\_entities.json` — historical entity catalog and source-backed artist-to-entity edges.
* `data/genre\\\_history.json` — source-backed primary genre essays and listening guides.
* `data/style\\\_research.json` — individualized research for all 230 styles.
* `app/main.template.js` — editable application logic; do not patch generated app bundles directly.
* `scripts/build.py` — creates the standalone offline HTML application.

## Build and validation

Run `npm run build`. It regenerates runtime data, executes cumulative regression checks, validates the catalog and quality metrics, and generates `app/Music Prompt Generator offline.html`. `npm test` cannot currently complete because `jsdom` is missing from this execution environment; do not report it as passed. Browser manual QA is still required.

## dev.62 artist dossier scope

* Dossier fields: `overview`, `musicalLanguage`, `creativeMethod`, `careerPeriods\\\[]` (`period`, `detail`, `recordings`) and `listeningQuestions\\\[]`.
* Renderer: `artistDossierHtml(name)` in `app/main.template.js`; integrated into the artist page before the existing deeper-research and milestone sections.
* Regression test: `tests/check\\\_dev62.js`. Keep prose source-grounded and distinguish editorial interpretation from factual biographical claims.

## Key source files

* `data/artist\\\_profiles.json` — source of truth for biographies, research dimensions, milestones, sources and expanded artist dossiers. Keep `app/artist\\\_profiles.js` synchronized from this file.
* `data/style\\\_research.json` — source of truth for all 230 individualized style histories, sound analyses, sources and research notes.
* `data/artist\\\_profiles.json` — sourced artist biographies and research dimensions.
* `data/album\\\_history.json` — exact-match researched album context, legacy and reception.
* `data/genre\\\_history.json` — source-backed genre essays, timelines, listening guides and sources.
* `data/music\\\_history\\\_entities.json` — historical entity catalog and source-backed artist-to-entity edges.
* `data/artist\\\_relationships.json` — source-backed artist-to-artist relationship edges.
* `app/genres.js` — canonical primary genre/style taxonomy.
* `app/deep.js` — generated runtime deep taxonomy; regenerate with `node scripts/build\\\_deep.js`.
* `app/main.template.js` — editable application logic; do not hand-edit generated `app/main.js` or offline HTML.
* `scripts/build.py` — creates the standalone offline application.

## Recommended next development sequence

1. Broaden artist coverage before deepening existing profiles; investigate the six profiles without exact-match album-history notes.
2. Add further sourced artist-to-artist relationships with individually cited evidence, clear relationship types and explanatory notes.
3. Expand the interactive network across artists, albums, genres, styles, labels, producers, collectives and scenes while keeping edge types explicit.
4. Develop more detailed, sourced historical pathways connecting scenes, movements, artists and recordings.
5. Audit all 15 primary genre pages for historical accuracy, regional representation, musical specificity and consistent sourcing.
6. Complete a cross-page consistency pass, then return to album-page expansion and Discover Pathways.
7. Preserve You/Dad profile namespaces and all previous release artifacts. Do not clear site data or change browser origin during preservation QA.

## Build and validation

Run `npm run build`. It regenerates deep data, style comparisons, genre history and historical-entity bundles; runs cumulative regression checks, data validation and quality checks; and generates `app/Music Prompt Generator offline.html`. Copy that generated file to the release root as `Music-Discovery-v1.6.1-dev.NN-offline.html` when packaging. Edit source JSON and templates, not generated runtime bundles.

`npm test` currently cannot complete because `jsdom` is declared but not installed in this execution environment. Do not report it as passed. Browser visual/interaction QA also remains outstanding. Keep these limitations explicit in release notes.

\---

# AI Handoff — Music Discovery Project v1.6.1-dev.68

## Current development state (2026-12-17)

* Current release: `1.6.1-dev.68`. Preserve all earlier numbered releases as separate artifacts; never overwrite previous release ZIPs or offline builds.
* Current priority: finish individualized, source-backed research for all 230 style pages. Do not count generic taxonomy/lineage scaffolding as researched content.
* Individually researched style coverage is **196/230**: 20 Hip-Hop, 16 R\&B \& Soul, 13 Pop, 19 Rock, 13 Hard Rock, 10 Indie, 18 Punk \& Post-Punk, 16 Metal, 18 Electronic, 15 Jazz, 11 Folk, 14 Country, and 13 Ambient. **34 styles remain.** These are cumulative counts across the 15 primary genre taxonomies.
* dev.54 added all 16 Metal styles: `heavy`, `thrash`, `death`, `black`, `doom`, `sludge`, `postm`, `gaze`, `progm`, `core`, `altmetal`, `indust`, `power`, `folkm`, `dronem`, and `funkmetal`.
* Each researched entry in `data/style\\\_research.json` contains an individualized historical account, detailed sound analysis, at least three HTTPS source links, and a short research note. Broad or contested labels should be described with appropriate nuance.
* All 230 style pages already have general history/sound/listening scaffolding, editorial roots/branches, three nearby-style comparisons, representative artists and collection-grounded album entry points. These are navigation aids, not individualized research or proof of direct influence.
* Artist pages include sourced biographies and milestones, collection-grounded sound fingerprints and career timelines, era-based development, essential listening, exact-match album-by-album historical notes, typed artist relationships, and sourced links to labels, producers, collectives and scenes.
* The 248 researched album-history records currently provide 71 album-specific notes for 39 of the 45 profiled artists. Artists without exact-match researched albums retain collection timelines and existing sourced profile research; do not infer album histories from tags or release years.
* All 15 primary genre pages have curated source-backed history, historical connections, guided listening, timelines and six representative album entry points. `data/genre\\\_history.json` also preserves three legacy non-primary scene records.
* The connections map includes 135 source-backed artist-to-artist edges plus 36 artist-to-entity edges for labels, producers, collectives and scenes. The entity catalog contains 24 entries. Entity relationships must not be presented as artist-to-artist influence claims.
* Project totals: Hip Hop Canon 134/134; Rock Canon 103/180; 248 album histories; 45 artist profiles; 135 artist-to-artist edges; 36 artist-to-entity edges; 24 historical entities; 4,683 canonical albums; 15 primary genres; 230 styles.
* dev.55 added the five previously unresearched Electronic styles: `bigbeat`, `folktron`, `ebm`, `expclub`, and `electronica`. All 18 Electronic styles are now individually researched.
* dev.56 added 11 Folk styles: `revival`, `brfolk`, `folkrock`, `ssw`, `psyfolk`, `primitive`, `trad`, `darkfolk`, `chfolk`, `indfolk`, and `folkpunk`.
* dev.57 added 14 Country styles: `oldtime`, `honky`, `western`, `blue`, `nash`, `baker`, `outlaw`, `texas`, `cosmic`, `csoul`, `neotrad`, `altc`, `gothc`, and `modc`.
* `npm run build` passed for dev.57, including cumulative regression checks, data/quality validation, deep taxonomy generation, style comparison generation and offline HTML generation. `npm test` stops at `tests/check4.js` because `jsdom` is not installed (`MODULE\\\_NOT\\\_FOUND`). Live-browser visual/interaction QA remains outstanding.
* Preserve You/Dad local-storage isolation. Do not clear site data or change browser origin during data-preservation tests.

## dev.62 artist dossier scope

* Dossier fields: `overview`, `musicalLanguage`, `creativeMethod`, `careerPeriods\\\[]` (`period`, `detail`, `recordings`) and `listeningQuestions\\\[]`.
* Renderer: `artistDossierHtml(name)` in `app/main.template.js`; integrated into the artist page before the existing deeper-research and milestone sections.
* Regression test: `tests/check\\\_dev62.js`. Keep prose source-grounded and distinguish editorial interpretation from factual biographical claims.

## Key source files

* `data/artist\\\_profiles.json` — source of truth for biographies, research dimensions, milestones, sources and expanded artist dossiers. Keep `app/artist\\\_profiles.js` synchronized from this file.
* `data/style\\\_research.json` — source of truth for individualized style histories, sound analyses, sources and research notes (158/230 covered).
* `data/artist\\\_profiles.json` — sourced artist biographies and research dimensions.
* `data/album\\\_history.json` — exact-match researched album context, legacy and reception.
* `data/genre\\\_history.json` — source-backed genre essays, timelines, listening guides and sources.
* `data/music\\\_history\\\_entities.json` — historical entity catalog and source-backed artist-to-entity edges.
* `data/artist\\\_relationships.json` — source-backed artist-to-artist relationship edges.
* `app/genres.js` — primary genre/style taxonomy, representative artists and genre starting albums.
* `app/deep/<genre>.js` — source-maintained deep style/genre history and listening content.
* `app/deep.js` — generated deep taxonomy; regenerate with `node scripts/build\\\_deep.js`.
* `app/main.template.js` — editable application logic; do not hand-edit generated `app/main.js` or the offline HTML.
* `scripts/build.py` — creates the standalone offline application.
* `tests/check\\\_dev45.js` through `tests/check\\\_dev51.js` — cumulative style-research coverage checks.

## Build and validation

Run `npm run build`. It regenerates deep data, style comparisons, genre history and ecosystem entity bundles; runs cumulative regression checks, data validation and quality checks; and generates `app/Music Prompt Generator offline.html`. Copy that generated file to the release root as `Music-Discovery-v1.6.1-dev.NN-offline.html` when packaging. Edit source JSON and templates, not generated runtime bundles.

`npm test` currently cannot complete because `jsdom` is declared but not installed in this execution environment. Do not report it as passed. Browser visual/interaction QA also remains outstanding. Keep those limitations explicit in release notes.

## Next development sequence

1. Continue style research with a coherent group of remaining styles. For each one, write its own historical account and sound analysis, attach at least three credible HTTPS sources, and explain contested boundaries where relevant.
2. Add each new batch to `data/style\\\_research.json`, create a cumulative test that checks content depth, source count, runtime synchronization and taxonomy mapping, and register the test in both `npm run build` and `npm test`.
3. Once all 230 styles have individualized research, broaden artist profiles before deepening existing ones; investigate the six profiles without exact-match album-history notes.
4. Audit all 15 primary genre pages for historical accuracy, scene coverage, musical specificity and consistent sourcing.
5. Complete a final cross-page consistency pass, then return to album-page expansion and Discover Pathways.
6. Preserve You/Dad profile namespaces and all prior release artifacts. Do not clear site data or change browser origin during preservation QA.

## Release dev.51 — R\&B \& Soul style research

Added 16 individually researched style entries: `soul60`, `deep`, `psoul`, `funk`, `sweet`, `disco`, `qs`, `njs`, `neo`, `altrnb`, `modern`, `retrosoul`, `sblues`, `gospel`, `popsoul`, and `northern`. Each has a bespoke history, sound analysis, at least three HTTPS sources and a research note. The batch emphasizes distinctions between regional soul traditions, radio formats, dance scenes, sacred music and contemporary industry categories. Total researched styles: 107/230 (123 remaining). `tests/check\\\_dev51.js` validates batch coverage, prose depth, source count, runtime synchronization and taxonomy mapping.

The dev.49 and dev.50 cumulative checks were updated to expect the current total of 107, preserving their checks of the original Electronic and Hip-Hop records.

## Release dev.49 — Electronic batch

Added individualized research for `pioneer`, `house`, `techno`, `dubtech`, `minimal`, `ambtech`, `idm`, `dnb`, `ukg`, `trip`, `down`, `french`, and `synthw`. `tests/check\\\_dev49.js` validates all 13 records, their content depth, three-or-more HTTPS sources, runtime embedding, Electronic taxonomy mapping and retention of all 230 catalog styles.



## Release dev.50 — Hip-Hop style research

* Added individualized source-backed histories and sound analyses for all 20 Hip-Hop taxonomy styles.
* The entries explicitly distinguish geography-based scenes (East Coast, West Coast, Southern, Midwest, international) from production/performance categories (boom bap, trap, jazz rap, conscious, hardcore, instrumental beats) and industry/critical labels (mainstream, underground, pop rap). These labels overlap; do not imply they are mutually exclusive.
* Research sources include Oxford's Rap Music and Hip-Hop Language and Linguistics reference works, Oxford Bibliographies' Rap/Hip-Hop overview, NMAAHC's Hip-Hop Origins exhibit, Tulane Music Rising's Gulf South materials, TSHA's Rap and Hip-Hop history, and city/institutional archives.
* `tests/check\\\_dev50.js` validates all 20 Hip-Hop entries; the cumulative research total at dev.50 was 91/230.
* Next style-research batches should continue through the remaining 139 style IDs before moving to the queued artist expansion and 15-genre audit.



## Latest continuation: dev.52

* Current version: `1.6.1-dev.52`.
* Source of truth: `data/style\\\_research.json` (120/230 individually researched style pages).
* New batch: 13 Pop styles (`s60`, `piano`, `softrock`, `sophist`, `synth`, `dpop`, `epop`, `artpop`, `chpop`, `altpop`, `bedroom`, `hyper`, `poprock`) in dev.52.
* Runtime mirror: generated `app/deep.js`; rebuild with `npm run build` rather than editing generated files.
* Regression test: `tests/check\\\_dev52.js`; cumulative checks through dev.52 are integrated in `package.json`.
* Next logical batch: continue the remaining style research; 93 style pages remain. Preserve profile namespace isolation and all prior numbered releases.



## dev.53 handoff

Latest release is v1.6.1-dev.53. Research source of truth remains `data/style\\\_research.json`; this release adds 17 Rock/Indie entries and a `tests/check\\\_dev53.js` regression check. Total research count: 137/230. Continue remaining styles with the existing schema (`history`, `sound`, `sources`, `research\\\_note`) and build pipeline.



## Latest release: v1.6.1-dev.58

The current source of truth is `data/style\\\_research.json`; `app/deep.js` is generated by `scripts/build\\\_deep.js`. Do not patch generated runtime research directly. dev.56 adds 11 Folk entries (`revival`, `brfolk`, `folkrock`, `ssw`, `psyfolk`, `primitive`, `trad`, `darkfolk`, `chfolk`, `indfolk`, `folkpunk`) and raises cumulative individualized style research to 169/230. Each new entry has a multi-paragraph history, sound description, three HTTPS sources and a research note. `tests/check\\\_dev56.js` covers this batch. The dev.55 test was adjusted to preserve historical entries without pinning the cumulative total to its old value.

Next research batch: audit all remaining taxonomy keys against `app/genres.js` and `data/style\\\_research.json`, then select the next group (likely Classical or Global). Preserve all previous entries. Continue source-first research and distinguish adjacent styles. Build with `npm run build`; `npm test` is currently blocked by the environment's missing `jsdom` dependency.



## v1.6.1-dev.58 — Ambient research expansion

Added 13 Ambient entries: `amb`, `berlin`, `modular`, `newage`, `kankyo`, `fourth`, `drone`, `darkamb`, `loops`, `neoclass`, `ambfolk`, `score`, and `ambpop`. Each contains a multi-paragraph history, a detailed sound description, at least three HTTPS sources, and an individualized research note. The cumulative research dataset now contains 196/230 styles (34 remaining). `tests/check\\\_dev58.js` validates the batch and runtime mirror. Source of truth remains `data/style\\\_research.json`; regenerate `app/deep.js` through `scripts/build\\\_deep.js`.

Next: audit remaining taxonomy keys against the research dataset before choosing Classical or Global. Preserve all earlier numbered releases.



## Latest release: v1.6.1-dev.59

The latest source tree is dev.59. This release adds the final two Rock research entries: `modernrock` and `spacerock`. The canonical research dataset is now 198/230 styles (86.1%). `tests/check\\\_dev59.js` verifies both entries, their Rock taxonomy mappings, history/sound depth, paragraph breaks, HTTPS source count, runtime mirror and cumulative count.

The remaining taxonomy keys were recomputed programmatically from `app/genres.js` against `data/style\\\_research.json`: Classical has 15 unresearched styles (`earlym`, `baroque`, `clera`, `romantic`, `laterom`, `modern20`, `minim`, `contemp`, `choral`, `opera`, `song`, `cpiano`, `chamber`, `symph`, `concerto`); Global has 17 (`afro`, `wafrica`, `desert`, `ethio`, `bossa`, `mpb`, `salsa`, `latfolk`, `tango`, `reggaeton`, `reggae`, `flamenco`, `euro`, `celtic`, `mena`, `southasia`, `asia`). Next: research Classical.

Build with `npm run build`. The build passes through dev.59. `npm test` is currently blocked at `tests/check4.js` because this environment does not have `jsdom` installed. Do not edit generated `app/deep.js` directly; update `data/style\\\_research.json` and regenerate using `scripts/build\\\_deep.js`. Preserve all prior numbered releases.

## Latest release: v1.6.1-dev.60

* Latest source directory: `Music-Discovery-v1.6.1-dev.60/`.
* Version: `1.6.1-dev.60`.
* Latest individualized style research count: **213/230 (92.6%)**.
* dev.60 adds all 15 Classical taxonomy keys: `earlym`, `baroque`, `clera`, `romantic`, `laterom`, `modern20`, `minim`, `contemp`, `choral`, `opera`, `song`, `cpiano`, `chamber`, `symph`, `concerto`.
* Remaining style-research inventory: 17 Global entries. Recompute against `app/genres.js` and `data/style\\\_research.json` before starting the next batch; do not rely on an older estimated list.
* Source of truth remains `data/style\\\_research.json`; runtime mirror is generated in `app/deep.js` by `scripts/build\\\_deep.js`.
* New regression test: `tests/check\\\_dev60.js`. It validates all 15 keys, minimum narrative lengths, 3+ HTTPS sources, paragraph breaks, taxonomy ownership, runtime mirror and cumulative count.
* `npm run build` passed through dev.60. `npm test` is blocked at `tests/check4.js` because `jsdom` is absent in the current environment. Install dependencies with `npm ci` in a network-enabled development environment before treating that broader test suite as runnable.
* Preserve all prior numbered release directories, ZIPs and offline builds. Never overwrite previous releases.
* Required deliverables for the next numbered release remain: complete source ZIP, standalone offline HTML, README, CHANGELOG, AI\_HANDOFF, TEST\_REPORT and MANUAL\_TEST\_CHECKLIST.

## Handoff update — dev.63

Current release: `1.6.1-dev.63`.

Artist profiles now total 50. dev.63 adds Aretha Franklin, Joni Mitchell, Prince, Stevie Wonder and Fela Kuti. Their dossiers use the existing `dossier` schema (`overview`, `musicalLanguage`, `creativeMethod`, `careerPeriods`, `listeningQuestions`) and the existing `research` fields. Each has three career periods, four listening prompts and at least three HTTPS references. The additions are intended to be additive and preserve all prior artist records.

Five new relationship records were added to `data/artist\\\_relationships.json`; `app/artist\\\_relationships.js` and `app/artist\\\_profiles.js` are synchronized runtime mirrors. Edit JSON source files, not generated JS mirrors. New test: `tests/check\\\_dev63.js`. Historical exact profile-count checks in dev.41–44 were converted to lower-bound checks to allow additive growth while retaining baseline coverage.

Build: `npm run build`. This succeeds. `npm test` currently fails before later tests because `jsdom` is declared in `package.json` but not installed in this environment (`MODULE\\\_NOT\\\_FOUND` from `tests/check4.js`). Manual browser QA remains necessary. Do not claim all external source URLs have been live-verified.

Next artist expansion should continue across underrepresented scenes, eras and regions. Add musician profiles in sizeable but source-disciplined batches; ensure each biography distinguishes documented fact from interpretation, and use relationship edges only where the cited source supports the stated relationship type. Keep You/Dad profile namespaces and all earlier release artifacts intact.

## dev.64 continuation state

Current release: `1.6.1-dev.64`. Artist profiles: 75 total. Artist relationship records: 164. dev.64 adds 25 artists, 75 career-period essays and 100 listening questions. Canonical data is in `data/artist\\\_profiles.json` and `data/artist\\\_relationships.json`; generated mirrors are `app/artist\\\_profiles.js` and `app/artist\\\_relationships.js`. Regenerate with `node scripts/build\\\_artist\\\_data.js`; do not edit generated mirrors directly. `tests/check\\\_dev64.js` validates the new dossier and relationship coverage. `npm run build` passes. `npm test` is blocked by missing `jsdom` at `tests/check4.js`. External references have not all been live-verified and browser QA remains outstanding. Next, deepen artist-specific album histories and relationship citations, maintain regional balance, and do not infer direct influence from stylistic similarity. Preserve all prior numbered releases and You/Dad data namespaces.



## dev.65 artist-history expansion

* Current release: `1.6.1-dev.68` (2026-12-17). Preserve dev.64 and all earlier release artifacts separately.
* Added eight artist dossiers: Brian Eno, PJ Harvey, The Cure, Cocteau Twins, R.E.M., David Byrne, Björk and Sonic Youth. Dossier additions include historical context, three career periods, two guided listening pathways and four active-listening questions per artist.
* `artistDossierHtml(name)` in `app/main.template.js` now renders optional `dossier.historicalContext` and `dossier.listeningPathways\\\[]` (`title`, `sequence\\\[]`, `purpose`). Existing dossiers without these optional fields continue to render normally.
* `data/artist\\\_profiles.json` is canonical; regenerate `app/artist\\\_profiles.js` and `app/artist\\\_relationships.js` with `node scripts/build\\\_artist\\\_data.js`. Do not hand-edit generated runtime mirrors.
* Added 12 net-new exact-match album-history entries. `data/album\\\_history.json` now contains 260 records; `app/album\\\_history.js` is its runtime mirror and was refreshed for this release. Only exact canonical album/artist/year matches are used.
* `data/artist\\\_relationships.json` now contains 195 typed, sourced edges. `data/music\\\_history\\\_entities.json` now contains 31 entities and 44 artist-to-entity edges. Run `node scripts/build\\\_music\\\_history\\\_entities.js` to regenerate the runtime entity bundle.
* `tests/check\\\_dev65.js` validates the eight profiles, pathways, album-history records, sourced artist relationships, scene/entity links and UI integration. It is included in `npm run build` and `npm test`.
* Build: `npm run build`. It passes through dev.65 and generates `app/Music Prompt Generator offline.html`. `npm test` still stops at `tests/check4.js` because `jsdom` is declared but absent in the current environment. Browser manual QA and external-link availability review remain outstanding.
* Next work should extend artist coverage while prioritizing exact album histories for artists already represented in the catalog; add historical links only when evidence supports the specific relationship. Keep direct documented influence/collaboration separate from stylistic comparison.

## Dev.66 continuation notes

* Release: `1.6.1-dev.66`.
* New canonical artist profiles: Kate Bush, Depeche Mode, New Order, Nick Cave and the Bad Seeds.
* Existing artist dossier additions: Kraftwerk and Fela Kuti receive historical-context fields and guided pathways; Missy Elliott and Lauryn Hill receive expanded dossier structures and discography pathways.
* Album history: `data/album\\\_history.json` now contains 273 records (13 net-new records versus dev.65). Check for exact `(title, artist, year)` matches before adding records; shared-credit albums must retain their canonical credited artist.
* Artist relationships: 203 typed records. Historical graph: 39 entities and 52 artist-to-entity links.
* Canonical data files are JSON under `data/`; generated mirrors are built by `scripts/build\\\_artist\\\_data.js` and `scripts/build\\\_music\\\_history\\\_entities.js`. Do not patch generated `app/\\\*.js` files directly.
* `tests/check\\\_dev66.js` verifies the eight dossiers/pathway sets, 18 targeted album-history records (including six from the prior batch), and sourced relationship/entity coverage.
* `npm run build` passed. `npm test` is still blocked at `tests/check4.js` by missing `jsdom`; do not claim it passes. Browser QA remains pending.
* Preserve earlier numbered releases and user data namespaces. Do not clear site data or change browser origin during QA.

## Current release: 1.6.1-dev.67

The latest release expands the encyclopedia to 93 artist profiles, 292 album histories, 211 artist relationship records, 45 historical entities and 58 artist-to-entity links. Dev.67 adds Bob Dylan, Radiohead, Nick Drake, Janet Jackson, Selena and Lucinda Williams, each with a three-period dossier and two guided listening pathways. It adds 19 album histories and sourced relationship/context links.

Canonical sources: `data/artist\\\_profiles.json`, `data/album\\\_history.json`, `data/artist\\\_relationships.json`, `data/music\\\_history\\\_entities.json`, and `data/research\\\_progress.json`. Runtime mirrors are generated by `scripts/build\\\_artist\\\_data.js`, `scripts/build\\\_album\\\_history.js`, `scripts/build\\\_music\\\_history\\\_entities.js` and the offline builder; do not patch generated files directly. Run `npm run build` to regenerate and validate. New regression test: `tests/check\\\_dev67.js`.

The Rock Canon exact-match count is 105/180. The dev.40 historical regression was made forward-compatible: it still verifies the original batch and requires the baseline to remain, but now checks the current count dynamically rather than requiring 103 forever. Do not roll that assertion back to a fixed historical total.

## dev.69 handoff

* Version: `1.6.1-dev.69`.
* Added artist dossiers: Black Sabbath, Metallica, Van Halen, Dr. Dre, Snoop Dogg, The Prodigy, Moby, George Michael.
* Added 18 album-history records after checking 21 target titles; existing exact-match records were retained without duplication.
* New research is canonical in `data/artist\\\_profiles.json`, `data/album\\\_history.json`, `data/artist\\\_relationships.json`, and `data/music\\\_history\\\_entities.json`.
* Runtime generation: `scripts/build\\\_artist\\\_data.js`, `scripts/build\\\_album\\\_history.js`, `scripts/build\\\_music\\\_history\\\_entities.js`.
* New regression test: `tests/check\\\_dev69.js`; it is appended to both `npm run build` and `npm test`.
* Preserve prior numbered release directories and ZIP/HTML artifacts. Continue distinguishing documented direct relationships from scene-level or stylistic context.

## dev.70 continuation notes

Dev.70 adds 24 album-history records focused on canonical artists with comparatively low collection coverage. See `tests/check\\\_dev70.js` for the exact title/artist/year set. The editorial logic is to balance the album canon across songwriting, punk/post-punk, soul/funk and electronic music, and to make each entry a useful node in future artist/scene/production pathways. Continue by auditing coverage counts across the full artist profile list, then prioritize artists with major historical importance and low album-history density. Do not treat broad stylistic similarity as a documented direct collaboration.



## Handoff update — v1.6.1-dev.79

The current source baseline is v1.6.1-dev.79. This release adds seven Japanese artist profiles (Haruomi Hosono, Ryuichi Sakamoto, Yukihiro Takahashi, Phew, Boredoms, Merzbow and Cornelius) and twelve sourced relationship records. Do not assume African and Latin American expansion has begun; the user explicitly asked to reserve those areas for the final phase. The new regression test is `tests/check\\\_dev78.js`. Check `data/artist\\\_profiles.json` and `data/artist\\\_relationships.json` before selecting further candidates to avoid duplicates. Some new dossiers have empty listening-pathway sequences because these artists do not currently have matching entries in `data/album\\\_history.json`; do not populate those with unverified catalog references.



## dev.79 update

The artist encyclopedia now prioritizes widely recognized artists before specialist additions. This release adds The Beatles, Led Zeppelin, Pink Floyd, Bruce Springsteen, Fleetwood Mac, Eagles, Guns N’ Roses, Green Day, Oasis and Coldplay, with researched career phases and listening prompts. Four sourced influence edges were added. Current sequencing constraint: keep African and Latin American artist expansion for the final phase; defer obscure/specialist artists until the last installment. Continue with other major, broadly familiar artists and fill album-history gaps where the existing schema and research support them.



## dev.79 priority and continuation guidance

* The user has explicitly asked to prioritize well-known, widely listened-to artists and postpone obscure/specialist names until the final installment.
* dev.79 added ten familiar artists: The Beatles, Led Zeppelin, Pink Floyd, Bruce Springsteen, Fleetwood Mac, Eagles, Guns N’ Roses, Green Day, Oasis and Coldplay.
* Current counts: 174 artist profiles, 301 typed artist relationships, 396 album histories and 230 researched styles.
* African and Latin American artist expansion remains reserved for the final phase.
* Prefer the next major artists with broad recognition, then address missing landmark album histories for already-profiled artists where reliable sourcing supports it.
* New release regression: `tests/check\\\_dev79.js`. Build command: `npm run build`.



# Current handoff — v1.6.1-dev.80 (2026-12-18)

* Current baseline: `1.6.1-dev.80`, based on dev.79. Preserve all prior numbered release archives and offline builds.
* Artist encyclopedia: **183 profiles**, **309 sourced typed relationships**; album histories: **396**; researched styles: **230**.
* Dev.80 adds U2, Red Hot Chili Peppers, Elton John, ABBA, Whitney Houston, Beyoncé, Taylor Swift, Eminem and Drake, plus eight sourced network edges. Batch ledger: `data/artist\\\_expansion\\\_batches/2026-12-18-dev80-mainstream-batch.json`; regression test: `tests/check\\\_dev80.js`.
* Canonical artist sources: `data/artist\\\_profiles.json` and `data/artist\\\_relationships.json`; regenerate runtime mirrors with `node scripts/build\\\_artist\\\_data.js`. Do not hand-edit generated files.
* The user's sequencing preference is now explicit: prioritize familiar, widely recognized artists first because they are more likely to be explored. Leave obscure/specialist artists until the final installment. African and Latin American artist expansions remain last.
* Pathway sequences are only populated when exact title + artist + year records exist in `data/album\\\_history.json`. Several dev.80 artists have no album-history entries yet; future work should add carefully sourced histories before populating those sequences. Do not fabricate catalog references.
* Build validation: `npm run build` should include all cumulative tests through `check\\\_dev80.js`, generated data checks, quality checks and offline HTML generation. `npm test` may remain blocked by the environment's missing `jsdom` dependency; report the actual result. Browser manual QA and live verification of every external source remain outstanding unless independently completed.



## Handoff update — dev.81

Current baseline: `1.6.1-dev.81`. The artist encyclopedia has 193 profiles and 320 sourced relationships; album histories remain 396 and researched styles remain 230. This release adds Michael Jackson, Mariah Carey, Rihanna, Jay-Z, Kanye West, Lady Gaga, Adele, Justin Timberlake, Bruno Mars and Billie Eilish.

Continue prioritizing broadly recognized artists with high likelihood of being explored. Do not spend the next batch on specialist/obscure names; reserve those for the final installment. African and Latin American artists remain last by explicit user direction. Before adding anyone, inspect `data/artist\\\_profiles.json` for duplicates. Add only supported, direct relationships to `data/artist\\\_relationships.json`, with source names and URLs. Verify guided-pathway album references against `data/album\\\_history.json`; do not fabricate catalog matches.

Build with `npm run build`; `npm test` may remain blocked if `jsdom` is not installed. Preserve previous release ZIPs and offline HTML builds.

## Handoff update — dev.82

Current baseline: `1.6.1-dev.82`. Artist encyclopedia totals: **205 profiles and 331 typed relationships**; album histories: **396**; researched styles: **230**. Dev.82 adds Britney Spears, Ariana Grande, Katy Perry, Justin Bieber, Usher, Alicia Keys, Mary J. Blige, Frank Ocean, 50 Cent, Travis Scott, Ed Sheeran and Foo Fighters, plus 11 sourced relationship edges.

* Continue prioritizing recognizable, broadly listened-to artists and major gaps across pop, R\&B, hip-hop, rock and electronic music. Do not add obscure acts simply to inflate profile count; reserve specialist/obscure artists for the final installment.
* African and Latin American artist expansion remains explicitly reserved for last.
* Canonical data remains `data/artist\\\_profiles.json` and `data/artist\\\_relationships.json`; regenerate runtime bundles using `node scripts/build\\\_artist\\\_data.js`. Do not edit generated app bundles directly.
* Dev.82 regression test: `tests/check\\\_dev82.js`; batch ledger: `data/artist\\\_expansion\\\_batches/2026-12-18-dev82-mainstream-batch.json`.
* Pathway sequences remain empty unless exact catalog title/artist/year matches are verified. Career-period recording lists are suggested entry points, not proof of a separate album-history record.
* Build using `npm run build`. `npm test` must not be reported as passed unless its full command completes. Browser manual QA remains separate.

## Handoff update — dev.83

Current baseline: `1.6.1-dev.83`. Artist encyclopedia totals: **214 profiles and 339 typed relationships**; album histories: **396**; researched styles: **230**. Dev.83 adds The Weeknd, Kendrick Lamar, Nicki Minaj, Post Malone, Miley Cyrus, Harry Styles, Olivia Rodrigo, Sabrina Carpenter, Lana Del Rey and The Killers, plus eight sourced relationship edges.

* The user's latest direction is to prioritize familiar, well-known artists because they are more likely to explore them. Save obscure/specialist artists for the final installment. African and Latin American artist expansion remains last by explicit request.
* Canonical data: `data/artist\\\_profiles.json` and `data/artist\\\_relationships.json`; rebuild generated mirrors with `node scripts/build\\\_artist\\\_data.js`.
* Dev.83 regression test: `tests/check\\\_dev83.js`; batch ledger: `data/artist\\\_expansion\\\_batches/2026-12-18-dev83-mainstream-batch.json`.
* Guided-listening sequences remain empty unless exact title/artist/year matches are verified in `data/album\\\_history.json`. Suggested career-period recordings are not claims that album-history records exist.
* Run `npm run build` and report its actual outcome. `npm test` may be blocked if dependencies such as `jsdom` are absent. Browser manual QA remains separate.

## Handoff update — dev.84

Current baseline: `1.6.1-dev.84`. Artist encyclopedia totals: **224 profiles and 345 sourced typed relationships**; album histories: **396**; researched styles: **230**. Dev.84 adds Linkin Park, Korn, Muse, Gorillaz, Paramore, Twenty One Pilots, Imagine Dragons, System of a Down, Avril Lavigne and Evanescence, plus six sourced collaboration/performance edges.

* Continue prioritizing familiar, widely recognized artists. Obscure/specialist acts remain deferred until the final installment. African and Latin American artist expansion remains last by explicit user request.
* Canonical data: `data/artist\\\_profiles.json` and `data/artist\\\_relationships.json`; regenerate runtime mirrors with `node scripts/build\\\_artist\\\_data.js`.
* Dev.84 regression test: `tests/check\\\_dev84.js`; batch ledger: `data/artist\\\_expansion\\\_batches/2026-12-18-dev84-mainstream-batch.json`.
* Guided-listening sequences remain empty unless exact title/artist/year matches are verified in `data/album\\\_history.json`. Career-period recordings are suggested entry points, not claims that album-history records exist.
* Run `npm run build` and report its actual outcome. `npm test` may be blocked if dependencies such as `jsdom` are absent. Browser manual QA remains separate.



## \# Current Handoff — 1.6.1-dev.85

## 

## \## Working Baseline

## 

## The active development baseline is \*\*Music-Discovery-dev85-Recovery\*\*, using its `main` branch.

## 

## Preserve the older repositories as historical references:

## \- `Music-Discovery-v1.6.1-dev.71-source`

## \- `Music-Discovery-Project-v1.5.0`

## 

## Do not overwrite or discard those repositories.

## 

## \## Verified Dataset Status

## 

## The recovered dev.85 project contains:

## 

## \- \*\*231 artist profiles\*\*

## \- \*\*345 artist relationships\*\*

## \- \*\*396 album histories\*\*

## \- \*\*230 researched styles\*\*

## 

## The seven documented dev.85 artist additions are:

## 

## \- Arctic Monkeys

## \- blink-182

## \- My Chemical Romance

## \- Fall Out Boy

## \- Nine Inch Nails

## \- Deftones

## \- Avicii

## 

## Foo Fighters was already present and should not be duplicated.

## 

## \## Important Project Files

## 

## The recovery repository includes:

## 

## \- `README.md`

## \- `CHANGELOG.md`

## \- `TEST\_REPORT\_v1.6.1-dev.85.md`

## \- `MANUAL\_TEST\_CHECKLIST\_v1.6.1-dev.85.md`

## \- `package.json`

## \- `package-lock.json`

## \- `Music-Discovery-v1.6.1-dev.85-offline.html`

## \- `data/artist\_profiles.json`

## \- `data/artist\_relationships.json`

## \- `data/album\_history.json`

## \- `data/style\_research.json`

## \- `data/album\_history.json`

## \- `tests/check\_dev85.js`

## 

## The dev.85 mainstream artist expansion batch is recorded under `data/artist\_expansion\_batches/`.

## 

## \## Build and Testing Status

## 

## The existing test report records a successful production build.

## 

## The full automated test suite still requires verification in a clean environment:

## 

## 1\. Run `npm ci` from the repository root.

## 2\. Run `npm test`.

## 3\. Resolve any failures.

## 4\. Verify the offline application in a browser.

## 5\. Complete the manual QA checklist.

## 6\. Verify external data/source links.

## 

## `jsdom` is already declared in the package manifest and lockfile. A previous missing-module error indicates dependencies were not installed in that environment.

## 

## \## Recovery and Reconciliation

## 

## The dev.85 recovery repository is the working source of truth.

## 

## The comparison with dev.71 found 298 exact Git blob objects preserved, although some files were reorganized into different directories.

## 

## The recovered datasets and documentation agree on the counts listed above.

## 

## Continue checking older repository contents for any unique material that should be carried forward. Do not assume a file is missing merely because its path changed.

## 

## \## Outstanding Release Work

## 

## Before declaring dev.85 fully reconciled:

## 

## 1\. Complete the comparison against dev.71 and v1.5.0.

## 2\. Finish automated and manual testing.

## 3\. Generate a complete source-code ZIP.

## 4\. Verify the runnable offline build.

## 

## Update the README and CHANGELOG if additional fixes are made.

## 

## Preserve this handoff documentation for future AI-assisted development.

## 

## Development Direction

## 

## Continue the existing music-discovery project rather than rebuilding it unnecessarily.

## 

## Maintain the mainstream-first expansion strategy, with African and Latin American music expansion as a later research phase.

## 

## Preserve historical releases and datasets. Future numbered releases should include:

## 

## Complete source-code ZIP

## 

## Runnable application build

## 

## Updated README

## 

## Updated CHANGELOG

## 

## AI-transfer documentation

## 

## The historical handoff sections below this point should remain intact.

