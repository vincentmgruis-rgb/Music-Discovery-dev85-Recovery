# Manual QA checklist — Music Discovery v1.6.1-dev.7

This checklist verifies the real browser behavior that static build checks cannot prove. Use a desktop browser first, then repeat the core navigation and persistence checks at a narrow/mobile width.

## 1. Start the app consistently

For the most reliable browser storage behavior, serve the source folder from a stable local origin rather than double-clicking an HTML file.

1. Open a terminal in the `Music-Discovery-v1.6.1-dev.7-source` folder.
2. Run `py -m http.server 8000` (or `python -m http.server 8000`).
3. Open `http://localhost:8000/app/`.
4. Keep using that exact address. Do not alternate between `localhost` and `127.0.0.1`, another port, HTTPS, or a direct `file://` URL during the same persistence test; browsers treat different origins as separate storage areas.
5. Keep the terminal/server running while using the app. The app itself is local; this is not a cloud service.

## 2. Verify that saving works

1. Select **You** in the Listening profile selector.
2. Open **Profile & backup**.
3. Confirm the profile bar says **Saved locally** after a saved interaction, then click **Test local saving now**.
4. Confirm the diagnostic reports that local storage write, read and delete passed.
5. Go to **Search**, find a familiar album and open it.
6. Mark it **Heard**, give it a rating, add a short listening note, and log a listen if those controls are available on its detail/card view.
7. Refresh the page (Ctrl+R). Confirm the Heard mark, rating, note and listening-log entry remain.
8. Close the browser window completely. Reopen the browser, navigate to the same exact local address and confirm the same items remain.
9. Reopen the album and change one value. Refresh again to verify the new value—not merely the first save—persists.

## 3. Verify profile separation (You vs Dad)

1. With **You** selected, choose one test album and mark it Heard; record its rating/note.
2. Switch the selector to **Dad**. The page reloads into Dad's separate profile.
3. Confirm the You-only test mark is not present in Dad.
4. In Dad, mark a different album Heard and give it a different rating.
5. Refresh while Dad is selected; confirm Dad's change remains.
6. Switch back to **You**; confirm the original You mark remains and Dad's test mark is absent.
7. Repeat once after closing and reopening the browser.

## 4. Verify backup and restoration

1. Select **You** and open **Profile & backup**. Export a JSON backup and keep the file somewhere safe.
2. Make a harmless test change (for example, rate a test album differently).
3. Restore the backup into **You**, confirm the prompt, and wait for the app to reload.
4. Confirm the old rating/state returns. Confirm the other profile has not changed.
5. Export a separate backup while **Dad** is selected. Confirm the downloaded filename identifies Dad.
6. Restore Dad's backup only while Dad is selected. Verify the You profile remains unchanged.
7. Optional negative test: make a copy of a backup and edit its JSON structure; restoration should reject malformed data rather than silently accepting it.
8. Do not test destructive/corrupt backups against the only copy of real profile data. Keep the original exports.

## 5. Feature regression checks

- **Generator:** click Generator; confirm it opens the prompt generator, not Home. Generate a set, use its album links and return with browser Back.
- **For You:** switch among all recommendation modes, refresh and confirm the selected mode remains for the active profile.
- **Artist Explorer:** open an artist. Confirm shared-credit entries and collection-similar artists are clearly distinguished; similar does not claim direct influence.
- **Discover Pathways:** mark a step explored, navigate away, return and refresh. Confirm the step and per-path progress remain. Repeat in Dad to verify isolation.
- **Connections:** change the starting genre and open several style/artist nodes. Confirm nodes navigate to the correct pages and labels describe tag relationships rather than unsupported historical claims.
- **Statistics:** add a listening-log entry and confirm relevant counts/charts update for the active profile.
- **Mobile layout:** narrow the browser to phone width. Check tabs can scroll, buttons remain tappable, text does not overlap and the connections SVG can be viewed/scroll horizontally.

## 6. Understand what persistence does and does not mean

- Saved profile changes are written to browser `localStorage` during the interaction; the app does not wait for the tab/window close event to save.
- Data should survive refreshes and browser restarts when using the same browser profile and same origin.
- Data is not automatically synced to another computer or another browser profile.
- Private/incognito sessions may clear data when closed. Browser settings/extensions can block storage. Clearing site data removes local profile data.
- Different origins (for example, `http://localhost:8000` vs `http://127.0.0.1:8000`, or a different port) have separate storage.
- Direct `file://` launch behavior varies by browser. Prefer the stable local HTTP address above for testing and regular use.
- Export periodic JSON backups. A successful storage diagnostic verifies that the browser can write/read/delete a small test value; it cannot guarantee the device will never fail or the user will never clear browser data.

## Results log

Record browser/version, exact URL, date, and pass/fail for sections 2–5. Report any failure with the selected profile and the exact action immediately before the failure. Do not include private listening notes in bug reports unless necessary.
