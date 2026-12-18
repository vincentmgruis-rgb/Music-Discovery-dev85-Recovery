# Music Discovery — Historical Research Standards

## Purpose

Music Discovery should explain how artists, albums, genres, scenes and movements developed and connected, while keeping evidence and interpretation visible. The goal is a useful, growing music-history reference—not an unsourced encyclopedia assembled from genre tags.

## Evidence hierarchy

Prefer, in order:

1. Primary sources: artist/label archives, contemporaneous interviews, original documents, session records, recording credits, oral histories and archival collections.
2. Scholarly research: peer-reviewed books/articles and university-press publications in musicology, popular music studies, ethnomusicology and cultural history.
3. Public cultural institutions: Library of Congress, Smithsonian, university archives, museums and established historical societies.
4. Specialist reference and journalism: reputable music reference works and editorial outlets with named authors, clear dates and transparent sourcing.
5. Community databases: useful for identifiers, release editions and discography cross-checking, but not sufficient alone for contested historical interpretations.

Useful starting points include Grove/Oxford Music, the Garland Encyclopedia of World Music, Library of Congress collections, Smithsonian music resources, university archives, Cambridge and Oxford scholarship, the Rock & Roll Hall of Fame, and artist/label archives. Access may be limited by institutional subscriptions; cite the actual public landing page or DOI when a full text is not available.

## Claim-level sourcing

- Each artist biography, album history, genre history and relationship record must carry at least one direct source URL.
- Prefer two independent sources for consequential or contested claims.
- Cite the source that supports the particular statement, not merely a source about the same artist.
- Record publication dates where available and distinguish contemporary evidence from retrospective interpretation.
- If sources disagree, describe the disagreement rather than silently choosing one account.
- Do not infer artist formation dates, active years, recording locations, credits, awards, chart positions or reception from incomplete metadata.
- Separate original release information from later editions and reissues.
- Avoid absolute origin claims for genres with distributed, overlapping scenes. Use wording such as “one important center,” “among the early contributors,” or “a documented influence” when that is what the evidence supports.

## Relationship vocabulary

Use typed, directed relationships and explain them in plain language:

- `influence`: a documented artist-to-artist influence, supported by testimony or scholarship.
- `collaboration`: a documented shared recording, production, performance or creative project.
- `membership`: a documented membership relationship in a group.
- `side_project`: a distinct project formed by a member or members; do not imply it is the same band.
- `movement`: a documented relationship to a named style, scene or movement. Use the appropriate target code when one exists.

Do not convert sonic resemblance, shared genre tags, same-era activity or a recommendation into an influence claim. Sampling, interpolation, quotation and broader musical borrowing should be described precisely; they are not automatically collaborations.

## Recommendation labels

- “Historically connected” recommendations require a documented connection and source.
- “Comparative listening” recommendations are editorial suggestions for hearing similarities or contrasts. Explicitly say they do not establish influence.
- “Collection-similar” recommendations are algorithmic/tag-based and must remain separate from documented historical connections.
- Explain why an album is suggested and use the canonical album record, never a duplicate mini-catalog.

## Research coverage and uncertainty

- An absent research entry means “not yet researched,” not “no history exists.”
- Keep short summaries readable, with source links for deeper reading.
- Do not copy source prose. Paraphrase, synthesize and keep direct quotations minimal.
- Avoid unsupported rankings, review scores, universal consensus claims and vague superlatives.
- Update the source data and its runtime bundle together; automated checks should catch missing sources, broken references and invalid canonical album matches.

## Current implementation

- `data/artist_profiles.json` — sourced artist biographies and selected milestones.
- `data/album_history.json` — album-specific historical context, legacy and evidence notes.
- `data/genre_history.json` — genre histories, timelines, documented connections, guided listening and source lists.
- `data/artist_relationships.json` — typed, directed artist relationship edges with individual source URLs.
- Runtime bundles: `app/artist_profiles.js`, `app/album_history.js`, `app/genre_history.js`, and `app/artist_relationships.js`.

The app keeps editorial recommendations, collection-derived similarity and documented historical relationships distinct. Research coverage is intentionally incremental and should grow only when source support is adequate.


### User-chart and contemporary-list evidence

Album of the Year user year-end lists are community-curated snapshots. Repeated appearances and genre tags can be used as discovery signals, but must be labeled as user-list evidence, not as an official AOTY aggregate chart or representative polling. Pair user-list discovery with artist/label sources and independent music journalism for contextual claims. For recent releases, describe legacy as emerging or unsettled.

## Community charts as modern discovery signals
Album of the Year community year-end aggregates and user genre tags can identify current albums worth considering for discovery. Record the exact source page, year, rank or honorable-mention status where available, and the user's genre tags where directly visible. Do not treat community rankings as musicological evidence, definitive genre classification, or proof of lasting influence. Candidate albums should be reviewed for canonical metadata and genre fit before entering the primary album catalog.

## Genre-batch completion tracking
Use `data/research_progress.json` to track the work. Canonical album count and researched-history count are different measures. A genre may only be marked complete when the agreed research scope has been audited, each included history matches a canonical title/artist/year record, and source coverage has been checked. Otherwise use `in progress` or `queued`.


## dev.21 source notes

The second Hip Hop batch prioritizes institutional documentation and primary or first-person context. The Library of Congress essays are used for the documented contributors, musical construction and historical placement of The Message, Straight Outta Compton and 3 Feet High and Rising. The LOC Registry entry supports the contextual summary of Fear of a Black Planet. MoMA supports the Daisy Age and visual context of De La Soul. GRAMMY.com supports the N.W.A lineup and production background. Apple Music editorial is used as a secondary description of Paul's Boutique's collage approach, paired with the Rock & Roll Hall of Fame Library guide for group context.


## dev.22 batch note

The third Hip Hop batch prioritizes chronological and regional breadth: mid-1980s Def Jam and Bronx/Queens rap, late-1980s East Coast technique, early-1990s West Coast and Shakur solo work, late-1990s women-led and live-band approaches, Atlanta/Southern hip-hop, and 2000s–2010s mainstream and alternative developments. Each entry separates context, legacy and reception. Smithsonian/Oxford overview sources are used for period and genre context; artist- or album-specific claims are paired with relevant institutional sources where available. A contextual source should not be described as an album-specific primary source. Exact Canon matching remains title + artist + year.


## dev.35 Rock batch notes

The fourth Rock batch adds ten histories spanning Neil Young’s hybrid live/studio album construction, the Velvet Underground’s post-Cale lineup and restrained 1969 sound, Dylan’s Nashville sessions, Spiritualized’s orchestral/gospel-inflected space rock, The Band’s 1969 Hollywood Hills recording setup, Captain Beefheart’s rehearsed avant-rock compositions, the multi-location sessions for Harvest, Van Morrison’s live-in-studio ensemble approach on Moondance, Genesis’s English cultural themes and progressive arrangements, and Crosby, Stills & Nash’s vocal-harmony debut. Sources include the Library of Congress National Recording Registry, Country Music Hall of Fame, Rock & Roll Hall of Fame Library, artist/label archives, recording-engineer interviews and specialist music journalism.
