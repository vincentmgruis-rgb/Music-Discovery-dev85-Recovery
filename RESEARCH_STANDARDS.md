## Current coverage ledger (dev.37)

Hip Hop is complete at 134/134 exact-match histories. Rock is in progress at 73/180 (107 remaining). Continue Rock before Hard Rock; Hard Rock remains a separate Canon and must not be counted toward Rock. R&B follows Hard Rock. See `data/research_progress.json` for the live ledger.

## Research sequencing update (dev.28)

Complete Hip Hop first, then research Rock, then Hard Rock, then R&B. Keep exact title + artist + year matching, source scope labels, and context/legacy/reception separation.

## Research status update — v1.6.1-dev.28

Hip Hop remains in progress: 104 of 134 exact-match Canon album histories are complete, with 30 remaining. dev.28 adds eight researched histories. Rock follows Hip Hop, Hard Rock follows Rock, and R&B follows Hard Rock. See `data/research_progress.json` and `TEST_REPORT.md`.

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


## dev.24 source note
The dev.24 batch deliberately combines album-specific retrospective/label documentation with scholarly scene histories. When the available source is genre- or scene-level (for example, a scholarly overview of jazz rap or Southern hip-hop), the entry uses it only to contextualize the album's place in that scene; it does not imply that the source documents every recording detail. Where a claim is especially album-specific, prefer the relevant label release, archival essay, interview or retrospective.


## dev.25 evidence-scope reminder

For album histories, at least two source records are required, but source count alone does not establish claim-level support. Album-specific release, award or reception claims should use album-specific institutional, archival, label, artist or reputable editorial evidence. Scholarly scene histories may support regional context, stylistic lineage and the social setting around an album, but must be described as contextual rather than as direct proof of the album’s reception or influence. Keep uncertainty visible and avoid turning chronology or stylistic similarity into a causal influence claim.


### dev.29 scope notes
- A soundtrack or collaborative compilation can be included when it is an exact Canon record, but the history must clearly identify its function and multiple contributors.
- Separate a posthumous album's documented release circumstances from speculation and later mythology.
- Use contemporary sources to document original context/reception where possible; use retrospective criticism for later reassessment and label the difference.


### dev.30 scope notes
- Hip Hop Canon coverage is 120/134 exact title + artist + year matches; 14 remain. Continue the current genre until all remaining canonical titles have been researched or explicitly dispositioned under the agreed scope.
- The new batch uses multiple source types: contemporary album reviews, retrospective reviews, artist interviews, anniversary features and local reporting. Reception text must say which type supports the claim; do not present a retrospective as a contemporaneous review.
- Do not infer influence solely from sonic similarity. For *LP!*, document the Online/Offline release distinction as an edition/sequence issue, not as two separate canonical album histories.
- Keep the queue Hip Hop → Rock → Hard Rock → R&B.


## dev.31 completion and format distinctions
- Hip Hop Canon completion requires exact title + artist + year matching for all 134 canonical entries; the ledger now records 134/134 and zero remaining.
- Preserve the actual release format. *Exmilitary* is a self-released mixtape; *Coloring Book* is a mixtape/streaming-first release. Do not silently relabel mixtapes as standard studio albums merely because the Canon's general collection is album-oriented.
- Use album-specific reviews for musical and reception claims. Use institutional award records for awards. Use retrospective profiles for career context, and explicitly label their scope.
- A count of two sources is a floor, not a guarantee: source selection must support the specific claims made. Avoid treating a general artist profile as an album review.
- Following completion of Hip Hop, proceed to Rock, then Hard Rock, then R&B, as requested.


## dev.32 Rock batch notes

The first Rock batch prioritizes a chronological and stylistic spine rather than treating Rock as a single uniform sound: mid-1960s studio experimentation, late-1960s psychedelia and art rock, 1970s progressive and album-oriented work, late-1980s alternative songwriting, early-1990s grunge, and the electronic/experimental turn around 2000. Rock and Hard Rock remain distinct canonical genres in this project; albums tagged `hardrock` are not counted toward the 180-album Rock Canon. Sources pair album-specific criticism with official artist pages or institutional history where possible. Contemporary reviews and retrospective essays are labeled by their actual publication context.


## dev.33 Rock batch evidence note

The second Rock batch adds 13 album histories across roots rock, art/ambient rock, experimental rock, post-rock, alternative rock and grunge. Each record requires at least two HTTPS sources. Use album-specific critical sources where possible and pair them with a second critical, archival, official artist/label or institutional source. Clearly label retrospective reviews as retrospective; do not imply contemporary reception where the cited evidence is later. Avoid treating a later genre label as the band's original self-description.
