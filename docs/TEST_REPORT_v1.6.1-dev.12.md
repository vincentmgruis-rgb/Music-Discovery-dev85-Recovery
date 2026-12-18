# v1.6.1-dev.12 test report

## Automated build

`npm run build` — **PASS**.

The build ran the profile isolation, navigation, dev.6, dev.7, dev.8, dev.9, dev.11 and dev.12 checks, decade coverage, Home integration, discovery enhancement checks, album data validation, key-track validation, quality validation, deep-data generation and offline HTML generation.

## Focused dev.12 checks

`node tests/check_dev12.js` — **11/11 PASS**.

Checks cover:
1. Relationship dataset expanded beyond dev.11.
2. Every relationship has a source URL and explanatory note.
3. Typed, directional relationship fields remain present.
4. No duplicate directed typed edges.
5. Runtime relationship bundle matches the JSON dataset.
6. Researched early hip-hop and East Coast hip-hop pathway notes.
7. Researched jazz fusion and post-punk pathway notes.
8. Style-level listening trends.
9. First-recorded artist discovery by year.
10. New-artist signal in Adventurous recommendations.
11. New-artist signal uses active-profile Heard and listening-log history.

## Data and quality validation

- 4,676 albums.
- 230 styles.
- 51 crossover rules.
- 259 reviewed records.
- 2,484 added records.
- Zero data warnings and zero data errors.
- 2,484 added albums checked; zero quality failures and zero fit warnings.
- 3 singles and 160 top-song records; no missing key-track album matches.
- Standalone offline HTML regenerated successfully.

## Not verified in this increment

- `npm test` was not run.
- Live browser interaction, map density, theme contrast, profile-specific recommendation ranking, and the new statistics tables were not manually exercised in a browser.
- No claim of visual/browser QA is made. Use the manual checklist before relying on the release.
