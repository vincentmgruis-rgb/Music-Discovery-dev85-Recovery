# Style expansion plan (Tier 3 and the tiers below it)

Status: **Phase A done in v1.4.0** (every style to at least 12 albums). **Fill to 25 done in v1.5.0** (every style to at least 25 albums), which the owner chose in place of Phase B. Phase B is superseded (see section 2).

This plan defines the coverage tiers, sets the targets, and lays out the batches and the steps for adding albums safely. The tier counts in the first table are from the v1.3.0 data (2,250 albums), when this plan was written; section 2 gives the v1.4.0 and v1.5.0 positions. Rerun it after any change; `node scripts/coverage.js --plan` rewrites `data/expansion_plan.json` from the current data.

## 1. Tiers

A style's coverage is the number of albums tagged with it. An album counts toward every style it carries.

| Tier | Band | Albums per style | Styles (v1.3.0) | Styles (v1.4.0) | Styles (v1.5.0) |
|---|---|---|---|---|---|
| 1 | Critical | 1-5 | 18 | 0 | 0 |
| 2 | Low | 6-10 | 82 | 0 | 0 |
| 3 | Developing | 11-20 | 78 | 174 | 0 |
| 4 | Moderate | 21-40 | 42 | 43 | 215 |
| 5 | Strong | 41+ | 10 | 13 | 15 |

The v1.2.1 audit workbook used the same bands. Since then, v1.3.0 moved the six handoff styles (synthw, northern, sophist, heartland, bedroom, srock) from Tiers 1-2 into Tier 3.

`node scripts/coverage.js --tier 3` lists every Tier 3 style. For each one it shows the album count, canon count, albums with key tracks, decade spread, and how many of the style's key artists are already covered.

## 2. Targets

The handoff guide sets a Tier 3 target of **+20 albums per style**. Followed literally, the low tiers would stay thinner than Tier 3 after expansion. The plan therefore runs in two phases:

- **Phase A: lift Tiers 1 and 2 to at least 12 albums per style.** This covers 100 styles and about 457 albums in 10 batches. It fixes the thinnest style pages first, and it is the cheapest way to make every style page useful. **Done in v1.4.0:** 419 new albums and 18 retags of albums already in the collection (where a candidate turned out to be there already, it got the style tag instead of a duplicate entry). Every new album passes `scripts/check_quality.js`.
- **Phase B: add 20 albums to each Tier 3 style, capped at 40.** This covers 78 styles and about 1,560 albums in 16 batches of 5 styles and 100 albums.

**After Phase A:** the 100 styles Phase A lifted to 12 counted as Tier 3, so Phase B as written would have covered 174 styles and about 3,480 albums.

**Decision (2026-12-16):** the owner chose "bring every style to 25 albums if it doesn't already have it" instead of Phase B. **Done in v1.5.0:**

- 187 styles were below 25. All 230 styles now have at least 25 albums (Tier 4 or 5).
- 2,007 new albums in 20 batches (`data/additions/2026-12-16-to25-*.json`), worked genre by genre.
- 87 albums already in the collection gained a style tag instead of a second entry (`data/reviews/2026-12-16-to25-retags-*.json`).
- After the batches, a check for the same album under a different artist credit found 17 more duplicates (for example "Okie from Muskogee" credited to Merle Haggard and to Merle Haggard and The Strangers). They were merged into the existing album.
- Every new album passes `scripts/check_quality.js` (0 failures, 0 fit warnings).

The Phase B batches stay in `data/expansion_plan.json` with the status `superseded`, for the record.

## 3. What a finished album needs

Use the same bar as the v1.3.0 and v1.4.0 additions in `data/additions/`. `node scripts/check_quality.js` enforces the required parts and runs in every build; `--balance` reports the balance of each style:

- **The full 11-field row:** title, artist, year, mood, primary genre, sound note (25+ characters, in plain words), when to play it, canon flag, length code, style codes, and a listening prompt.
- **One to three key tracks** for `app/keytracks.txt`. On compilations, write tracks as `Track@Performer`.
- **A classification record** with `conf` (high/medium/low), `why`, and `ev`. `ev` holds the source URL or name. Leave it empty if the album was not checked against a source; the record then says so.
- **Fit:** the album belongs to the style on its own terms. A forerunner can be tagged only when the style's description covers forerunners.
- **No duplicates.** That includes deluxe or remastered editions, and self-titled albums with near-identical names.
- **Balance inside a style:** cover several decades and regions where the style has them, mix canon and deep cuts, and cover the style's key artists before second albums by the same artist.

## 4. Batch workflow

1. **Collect candidates** into a CSV with `title,artist,year,styles,source,rank`. Chart pastes from RYM or AOTY count as candidate evidence, not as decisions.
2. **Check them:** `node scripts/check_candidates.js candidates.csv --style <code> --out data/additions/<date>-<batch>.json`. This marks each candidate as new, duplicate or check-first. It also flags unknown codes, missing years and era problems, and writes a draft batch for the new ones.
3. **Fill in the draft:** mood, canon, length, sound note, when, prompt, tracks, conf, why and ev. Confirm the year and the fit against a source for each album; Wikipedia's infobox genres, AllMusic, RYM or a label page are all fine. `scripts/add_albums.py` refuses rows that are still empty.
4. **Add the batch:** `python3 scripts/add_albums.py data/additions/<file>.json`. This appends the rows, records each album in `app/classifications.js` with status `added`, and appends the key tracks.
5. **Build and test:** `npm run build && npm test`. The build runs `scripts/check_data.js` first and stops on any bad code or duplicate.
6. **Review:** `node scripts/triage.js` lists any new flags. `node scripts/coverage.js` confirms the counts. Then set the batch to `done` in `data/expansion_plan.json`.
7. **Record the batch** in the CHANGELOG under a new version number.

## 5. Phase A batches (done in v1.4.0)

| Batch | Styles (now → target) | Albums |
|---|---|---|
| 1 | tango 3, anthememo 5, baker 5, dronem 5, earlym 5, ethio 5, flamenco 5, folkpunk 5, gothc 5, gpunk 5 → 12 each | 72 |
| 2 | indust, mafioso, primitive, reggaeton, riot, southasia, streetpunk, western (5 each), ambpop 6, bebop 6 → 12 | 68 |
| 3-10 | the remaining 80 Tier 2 styles, lowest count first | 317 |

## 5b. Fill-to-25 batches (done in v1.5.0)

| Genre | Batch files | Albums added |
|---|---|---|
| Hip Hop | h1 (+ leftovers in r1, p1, k1, hi1) | 103 |
| R&B | r1 | 138 |
| Pop | p1 | 91 |
| Rock | k1, hi1 | 144 |
| Hard Rock, Indie | hi1 | 55 and 55 |
| Punk | u1, u2, m1 | 182 |
| Metal | m1, m2, e1 | 175 |
| Electronic | e1, e2, j1 | 207 |
| Jazz | j1, f1 | 153 |
| Folk | f1, c1 | 73 |
| Country | c1, c2 | 160 |
| Ambient | a1, k2 | 137 |
| Classical | k2, g1 | 122 |
| Global | g1, g2, g3 | 212 |

## 6. Not in scope

- Raising styles above 25. Every style is now Tier 4 or 5; the next step for a style is a review of its existing albums, not more albums.
- New styles or genres. Adding a style means editing `app/genres.js` and `app/deep/`. Do that as a separate, reviewed change.
- Rewriting existing sound notes. `scripts/triage.js` lists 249 that are very short; that is a separate cleanup.
