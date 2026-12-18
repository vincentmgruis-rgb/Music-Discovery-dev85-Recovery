# Test Report — v1.6.1-dev.79

## Release contents
- New artist profiles: 10 mainstream/high-recognition artists.
- Total artist profiles: 174.
- Typed artist relationships: 301.
- Album histories: 396 (unchanged).
- Researched styles: 230 (unchanged).

## Automated validation
- `npm run build`: **PASS**. All cumulative regression checks through dev.79 passed, including profile/runtime synchronization, the existing encyclopedia and app checks, data integrity checks, and the new dev.79 profile-depth check.
- Data checker: 0 warnings and 0 errors; 4,683 album records across the broader catalog and 396 curated album-history records.
- Generated offline application: created successfully by the build process.
- ZIP integrity: verified after packaging.

## Manual validation still required
- Browser-based visual and interaction checks have not been performed. Use `MANUAL_TEST_CHECKLIST_v1.6.1-dev.79.md`.
- Source URLs are included in each profile; independent live verification of every linked source remains a separate research/QA task.

## Known limitations
- New profile pathway sequence arrays are intentionally empty where a matching curated album-history target has not been confirmed. The pathways still explain what to compare.
- Influence edges describe documented or contextual influence, not direct collaboration.
