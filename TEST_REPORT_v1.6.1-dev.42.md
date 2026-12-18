# Test Report — v1.6.1-dev.42

## Automated build

`npm run build` completed successfully. The integrated build ran profile-isolation checks, navigation and cumulative regression checks through dev.42, data validation, KeyTrack generation, quality validation, deep genre/style generation and standalone offline HTML generation.

## dev.42 coverage

- 45 artist profiles retained with biography and source records.
- 15 primary genre pages retain artist and style pathways.
- 135 typed artist relationship edges retain HTTPS source URLs and explanatory notes.
- Artist sound fingerprint and era-by-era development renderers are present and wired into artist pages.
- Genre historical-connection renderer is wired into genre pages.
- Style comparison and connected-history renderers are wired into style pages.
- Existing album histories, catalog and profile storage boundaries remain covered by cumulative regression checks.

## Data/quality results

- Canonical albums: 4,683.
- Album-history records: 248.
- Data validation: 0 warnings, 0 errors.
- Quality checks: 0 failures, 0 fit warnings.
- Deep taxonomy: 15 genres, 230 styles; no missing or invalid style-lineage references.

## Outstanding manual QA

Live-browser visual and interaction testing has not been performed in this environment. Manually inspect artist, genre and style pages at desktop and mobile widths, follow all internal links, test long names/paragraphs, and confirm You/Dad profile-local listening data remains isolated. The full `npm test` suite was not separately run; the integrated `npm run build` suite passed.
