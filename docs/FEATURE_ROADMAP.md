# Feature Roadmap — owner-approved direction (updated 2026-12-17)

## Current priorities and constraints
- Cohesion is the top product requirement: discovery features must reuse the same album records, genre/style taxonomy, artist links, profile state and listening history. Avoid parallel catalogs or isolated feature silos.
- v1.6.1-dev.2 adds the first Decade Explorer; v1.6.1-dev.3 adds the profile-aware Home dashboard; and v1.6.1-dev.4 adds eight For You modes, richer Crossover Explorer summaries, collection-based artist timelines and starting picks, profile-specific pathway progress, and a discovery-profile summary in Stats.
- Keep the app easy to understand and pleasant for both household users; complexity belongs behind clear defaults, progressive disclosure and an optional advanced mode.
- Preserve the existing **Generator** and **For You** as separate top-level destinations.
- **Defer MusicBrainz metadata persistence and local helper hardening** for now at the owner's request; previous setup has been unreliable. Revisit only after the core app work is stable or the owner asks.
- Separate **You** and **Dad** local profiles are now implemented in v1.6.1-dev.1. Dad remains local-only; do not enable shared remote sync without profile-aware isolation.
- The **Genre Crossover Explorer already exists** and was enhanced in dev.4 with partner-genre rankings, listening coverage and shared-style summaries. Treat future work as enhancement, not a greenfield duplicate. The Decade Explorer is also implemented.
- The first runtime split is implemented: `index.template.html` is the shell and `main.template.js` is the runtime source. Continue modularization in safe, testable increments; preserve the standalone offline build.
- Album information should not add dedicated instrumentation, vocal-characteristic, production-characteristic or atmosphere classification fields at this stage. The owner said the other proposed album information categories are useful.

# Feature roadmap: assessment of the feature-development prompts

Status: **assessment plus incremental implementation.** Genre Crossover Explorer is implemented on the v1.6 development line. The expanded album overview now separates collection album identity from a selected MusicBrainz release and can display release-group editions; the production build and regression suites pass in GitHub Actions; live release-group API and real-browser import/reload validation remain outstanding. This file answers the "before beginning implementation" questions in the owner's feature-development prompts (eight prompts from the ChatGPT package, received 2026-12-16). It was written against **v1.5.0** (4,676 albums, 230 styles), not v1.2.1, which the prompts name as the starting point. v1.5.0 contains everything in v1.2.1 plus the v1.3.0–v1.5.0 fixes and data.

Each section below answers one of the prompts' seven questions:
- 1 says which features already exist.
- 2 says which features need new data structures.
- 3 explains the dependencies between features.
- 4 proposes a build order.
- 5 names the technical limits.
- 6 estimates what this architecture can do reliably.
- 7 lists the decisions the owner needs to make.

## 1. What already exists

| Prompt | Already in the app | Missing |
|---|---|---|
| 1. Preference learning | Ratings (0.5–5★), Loved/Heard marks, notes, listening log, **Not for me**. The For You profile uses primary and crossover genres, styles, mood, era and sound. It also has recency weighting, a Familiar ↔ Adventurous slider, MMR diversity with artist and genre caps, reasons on picks, onboarding-quiz cold start, and eight rule-based discovery modes added in dev.4. | "Saved for later" and "revisit" states. Reasons for disliking an album. A dashboard explaining learned preferences with correction controls. Additional dimensions beyond genre, style, mood and era (these depend on prompt 2). |
| 2. Detailed classifications | Primary genre; secondary (crossover) genres, derived or reviewed; style tags. One mood out of 4. Length band and canon/deep-cut flag. Per-album review records with status, confidence, reason, evidence URL and previous values. Triage flags, the audit workbook with an import path, and `check_data` / `check_quality`. | Multi-value mood and atmosphere, instrumentation, production, vocals, tempo/energy/complexity, acoustic–electronic and experimental–conventional balance, lyrical themes. Classifications for artists. Provenance **per value**: today it is per album. |
| 3. Artist relationships | Artist pages group albums by exact artist name. "Also appears on" and "In this credit" come from credits. "Similar artists" is computed from album similarity. | A relationship store (influences, influenced, collaborators, associated acts, movements, producers, labels) with type, period, explanation, source and status. Artist identity: the app has no artist IDs or aliases, so "Merle Haggard" and "Merle Haggard and The Strangers" are two artists. |
| 4. Artist exploration | Albums in the collection in date order, genre and style chips, heard count and average rating, KeyTracks, similar artists, an Apple Music link, a collection-based decade timeline and a suggested starting album (dev.4). | Biography, origin, active years and movements, all from sources. A full discography beyond the collection. Essential-album categories. Discovery chains. Per-artist status (saved, revisit, familiarity). Comparing two artists. |
| 5. Discover Pathways | The 13 pathways named in the prompt. Each has a description, intro, ordered steps mapped to styles, listening question per step and representative albums. Deep genre guides exist in `app/deep/`. Profile-specific explored/not-explored step tracking was added in dev.4. | Structured sections (history, musical traits, essential albums by kind, listening guide, further exploration). Parallel or branching stages. Step notes. Personalised suggestions. New pathways. |
| 6. Personal statistics | The Stats page has collection tiles and personal tiles (heard, loved, rated, average and median rating, notes, canon share, genres touched). It also has log tiles (listens, streaks, active days), listens over the last 12 months, and tables by genre and decade with heard, loved, rated, average rating and listens. Plus top artists, styles and moods, and the rating distribution. Collection numbers are already kept apart from personal numbers. | Filters (date range, genre, decade, artist, status, rating). Discovery source (recommendation, pathway or browsing) is not recorded, so it can't be reported. Trends over time per genre. An insights section labelled as app-generated. |
| 7. Navigation & interface | Sections: Generate, Start, For You, Genres, Pathways, Artists, Songs, Glossary, Search, Log, Stats, Import. Search covers albums, artists, genres, styles and KeyTracks. There are a scrollable section bar, visible focus outlines and mobile layouts. | Grouped navigation with dropdowns. Search over pathways, notes and the glossary. Recently viewed items, favourites and shortcuts. Breadcrumbs. A written design system. |
| 8. Exploration tools | Crossover data: 51 curated rules plus style-derived crossovers, shown on genre and album pages. Album years. The canon flag. The recommender. Genre Crossover Explorer is implemented. MusicBrainz release-group editions are shown in the expanded album overview when imported. **Decade Explorer is now implemented in v1.6.1-dev.2**, with decade/genre filtering and links into album, artist and genre views. | Musical Influence Map, Album Roulette and the Exploration Graph. |

## 2. Features that need new data structures

All of these should be **shared files**, so one store feeds every feature that needs it (prompt 8's warning about disconnected databases):

1. **`app/artists.js`: artist identity.** One record per artist:
   - a stable ID, the canonical name and the aliases or credit variants it covers;
   - person or group, plus origin, active years and members, where a source gives them;
   - source URLs.

   Album rows keep their artist string (album keys depend on it); an alias map links each string to an ID. This fixes the duplicate-credit problem seen in v1.5.0, and every artist feature needs it.
2. **`app/dimensions.js` and `app/attributes.js`: classification dimensions.** The dimensions file holds the controlled vocabulary per dimension: mood and atmosphere, instrumentation, production, vocals, tempo, energy, complexity, two balance scales, lyrical themes and region.

   The attributes file holds per-album values. Each value is stored as `{v, src, conf, status}`, where status is `confirmed`, `imported` or `suggested`. Separate dimensions stay separate, as prompt 2 asks. Artist-level attributes live on `artists.js`.
3. **`app/relations.js`: artist relationships.** These are typed edges: member of, side project, collaborated with, produced by, on label, influenced by, part of movement. Each edge has a period, a one-line note, a source URL and a status (`documented` or `inferred`).

   Stylistic similarity stays computed and is never stored as influence.
4. **User state v2, kept in the browser.** It adds:
   - listening status (`saved`, `revisit`);
   - reasons for disliking an album;
   - discovery source on each mark and log entry;
   - pathway progress and notes;
   - corrections to the preference profile.

   The synced Claude-account documents keep their v1.2.1 shape unless the owner approves a schema change (see section 7).
5. **Pathway content model.** It moves `PATHWAYS` out of the template into `app/pathways.js`. Each stage gets its own sections and can point to parallel stages.
6. **Graph index.** It is built at build time from albums, artists, styles and relations, and is not authored by hand.

## 3. Dependencies

```text
artists.js (identity) ──┬──> relations.js ──┬──> Artist Relationships (3) ──> Artist pages (4)
                        │                   ├──> Influence Map (8B)
                        │                   └──> Exploration Graph (9)
dimensions/attributes ──┼──> Preference learning (2) ──> Preference dashboard
                        ├──> Stats by dimension (6)
                        └──> Crossover Explorer details (8A)
user state v2 ──────────┼──> Discovery modes, feedback (2)
                        ├──> Pathway progress (5)
                        └──> Discovery statistics (6)   [cannot be back-filled: start recording early]
external data importers ┴──> sourced artist facts, relations, discographies (3, 4, 10)
```

Current constraint: **external data import is deferred.** The owner asked to postpone MusicBrainz persistence and helper work because setup has been unreliable. Artist facts and relationships must therefore remain unfilled unless supported by sources already in the project or carefully reviewed manual curation. Do not introduce an API-dependent setup requirement into the core app. Discovery-source tracking should begin with the user-state foundation because it cannot be back-filled reliably.

## 4. Proposed sequence

This sequence supersedes the older v1.6.0–v2.0.0 proposal below; release numbers are planning targets, not promises. Each numbered release should preserve prior packages and include source ZIP, runnable offline build, README, CHANGELOG, AI handoff and validation results.

| Step | Target | Contents | Status |
|---|---|---|---|
| 1 | v1.6.1 | Reliability baseline, first runtime split, separate You/Dad local profiles, profile-safe storage, Decade Explorer and profile-aware Home dashboard. | In development; dev.1–dev.3 implemented; browser QA and full jsdom suite remain |
| 2 | v1.7.0 | Backup/export/import for profiles; further feature-level modularization; improve existing Genre Crossover Explorer. | Next priority |
| 3 | v1.8.0 | Recommendation improvements: eight discovery modes, richer preference signals using only supported data, and clear explanations for recommendations. | Planned |
| 4 | v1.9.0 | Artist identity and profiles: aliases, biography/origin/active years where sourced, discography, essential starting points and artist comparisons. | Planned |
| 5 | v1.10.0 | Expand guided pathways with history, artists, albums, representative tracks, musical characteristics, listening questions, cross-style connections and progress tracking. | Planned |
| 6 | v1.11.0 | Listening statistics and insights, musical taste evolution, personal listening journal and revisit support. | Planned |
| 7 | v1.12.0 | User-friendly navigation, universal search, adjustable density/text size, light/dark themes, customizable home and simplified/advanced modes. Preserve Generator and For You as separate destinations. | Planned |
| 8 | v1.13.0 | Album Roulette, Album Comparison and improved album relationship explanations. | Planned |
| 9 | v1.14.0 | Musical Connections Map and focused artist/genre/album relationship exploration. | Planned |
| 10 | v2.0.0 | Carefully scoped wider data integrations and advanced review tooling, only when they do not compromise offline use or require unreliable setup. | Long-term |

Album overview should continue to support title, artist, year, genre, styles, historical context, essential tracks, related albums, listening guide and personal experience. At the owner's request, do not add dedicated instrumentation, vocal-characteristic, production-characteristic or atmosphere classification fields at this stage.

The app must become more comprehensive behind the scenes while remaining increasingly intuitive on the surface. Prefer progressive disclosure and useful defaults over exposing every control at once.

## 5. Technical limits

- **No server.** The app is one static page with data in JavaScript files, plus an offline single-file build of about 2.75 MB. Attributes for 4,676 albums and a relations file could add 1–3 MB. Expect lazy loading per genre or compact encodings.
- **Network:** the offline build can't call APIs, and the Claude environment may block them. Imports should run at build time with sources stored, so the app itself stays offline-capable.
- **Account sync:** the synced documents (`data/users/<id>`) were deliberately frozen in v1.3.0 after a rejected write switched the app to local-only. New personal fields stay in the browser unless a tested schema change is approved. Until then they won't follow the owner between devices.
- **Source availability:** influence data is sparse in open sources, and full biographies would need licensed text. Critical or commercial status (prompt 4) needs chart or certification data. The app can show these only where a source exists; it shouldn't fill gaps from memory.
- **Review capacity:** suggested dimension values for 4,676 albums are quick to generate but slow to confirm. The provenance labels keep that honest, and the audit workbook is the review route.
- **Graph size:** albums, artists and styles together are about 8,000 nodes before relations. A whole-collection view would be unreadable and slow, so the design uses focused views around one node, as prompt 8 suggests.
- **Testing:** jsdom suites take about 4 minutes now. Graph and dropdown work needs browser tests (Playwright).

## 6. What the current architecture can do reliably

| Reliability | Features |
|---|---|
| **High**: existing data and patterns | Album Roulette (its "critical favourite" mode can only use the collection's canon flag, labelled as such). Genre Crossover Explorer. Discovery modes on existing dimensions. Saved/revisit and feedback reasons (in the browser). Pathway progress. Stats filters and labelled insights. Wider search. Grouped navigation. Comparing two artists on collection data. |
| **Medium**: new data, built step by step | Classification dimensions (schema and UI are reliable; values are only as good as their review). The preference dashboard. Sourced artist facts from MusicBrainz. Decade Explorer (album lists are reliable; context text needs sourced writing). Expanded Pathway content. |
| **Limited**: depends on sources that may not exist | A documented Influence Map (only where a source records the influence). Full biographies (short sourced notes or links instead). "Commercially successful" and "historically influential" album categories without chart, certification or critic data. |

## 7. Decisions needed from the owner

1. **External data at build time:** may the build scripts query MusicBrainz and Wikidata (open data) for artist facts and relationships? Every value would keep its source URL.
2. **Suggested values:** may dimension values derived from style tags be shown as "suggested" until reviewed, or should dimensions only hold sourced or manually reviewed values?
3. **Sync:** should the new personal fields stay in the browser, or should a tested change to the account documents be planned so they sync?
4. **Quick wins:** ship Album Roulette and the Crossover Explorer in v1.6.0, or keep them in step 8?
5. **Acclaim data:** for "Critical Acclaim" modes and essential-album categories, should the app use chart data you provide (for example your RYM or AOTY lists)?


## v1.6.1-dev.6 progress

- Profile management: active-profile JSON export and validated merge-restore implemented; destination backup is recommended before restore.
- Artist relationships: existing credits and similarity remain available; no unsupported influence claims. Next: add source-attributed influence, collaboration and side-project records.
- Guided discovery: pathways link to style guides and deeper notes where available. Next: add editorially reviewed step-specific introductions and curated track-level listening exercises.
- Recommendation refinement: expanded human-readable rationale with era, mood and novelty cues. Next: evaluate explanations against real user feedback and avoid overstating scorer certainty.
- Statistics: annual listening-log trends added. Next: richer year-over-year comparisons and exportable insights.
- Interface: added dedicated Connections and Profile & backup destinations.
- Musical Connections Map: first interactive genre-centred map is available; next: multi-hop graph layout and sourced relationship edges.

## v1.6.1-dev.8 status
- [x] Source-backed starter artist relationship dataset (15 entries; influence, collaboration, related projects, one movement association).
- [x] Artist pages display cited relationships separately from collection similarity.
- [x] Connections Map displays sourced artist connections alongside tag-based genre/style links.
- [x] Pathway steps include collapsible context and focused-listening exercises.
- [x] Recommendation explanations disclose newly introduced styles and negative-preference penalties.
- [x] Statistics include year-over-year listens, unique albums and repeat listens.

## Next development priorities
1. Expand relationship coverage with a per-record source and explicit direction/type; include group membership, producer credits, side projects and movements only when documented.
2. Evolve the Connections Map into a filterable multi-hop graph with artist, album, genre, style and movement node types.
3. Replace generic pathway context with researched, cited histories and region-aware timelines.
4. Continue testing and calibrating preference learning and explanation usefulness against real profile activity.
5. Add longer-term statistical comparisons (yearly genre/style trends, first-time discoveries and repeat-listen patterns) while preserving profile privacy.


## v1.6.1-dev.9 progress
- [x] Expanded source-attributed artist relationship records (25 records; influence, collaboration, membership, side project and movement).
- [x] Connections Map focused artist selector, relationship-type filter and one/two-hop graph; album, genre and style nodes attach from the canonical collection.
- [x] Researched historical context, listening questions and further-reading links for selected pathway steps. Remaining steps are explicitly pending editorial research.
- [x] Capped, time-decayed listening-log genre/style affinity in recommendations.
- [x] Year-by-year genre listening activity in statistics.
- [ ] Broaden relationship coverage across the artist index with source review.
- [ ] Research remaining pathway steps and add curated key artists/album examples.
- [ ] Browser-test map density, filters, recommendations and statistics; add Playwright coverage when available.

## v1.6.1-dev.12 progress
- [x] Expanded artist relationship coverage from 25 to 87 individually sourced records, with typed and directional links.
- [x] Added researched historical context and listening prompts for early hip-hop, East Coast hip-hop, jazz fusion and post-punk pathway steps.
- [x] Added a small new-to-profile artist novelty signal to Adventurous recommendations, based on Heard and listening-log activity, with an explanation in recommendation reasons.
- [x] Added year-by-year style-tag listening trends and first-recorded artist discovery statistics.
- [ ] Continue expanding relationship coverage to more artist clusters, especially electronic, jazz, metal, country and global music; source each relationship independently.
- [ ] Research remaining pathway steps and develop regional timelines without presenting broad style labels as single-origin histories.
- [ ] Calibrate recommendation weights against actual user feedback and add browser-based regression tests for profile-dependent ranking.
- [ ] Add richer year-over-year comparisons once enough listening history exists, while preserving local profile privacy.
