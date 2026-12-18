# Screenshot plan

iPhone only, so no iPad set. Check the required sizes in App Store Connect on the day.

| Set | Size | Folder |
|---|---|---|
| 6.9-inch (required) | 1320 × 2868 | `6.9/` |
| 6.5-inch (only if asked) | 1284 × 2778 | `6.5/` |

| # | Screen | Caption | Status |
|---|---|---|---|
| 1 | résumé in the editor | A résumé that looks finished | draft |
| 2 | design gallery | 150+ designs | draft |
| 3 | colours panel | Make it yours | draft |
| 4 | Copilot sheet | Ask the Copilot | draft |
| 5 | home: résumés and saved jobs | Résumés and jobs together | draft |
| 6 | iOS share sheet after "Download PDF" | Send your PDF from your iPhone | to take in the simulator |

## These are drafts

The captures in `raw/` are from a development server in WebKit at iPhone size with the app's User-Agent,
using invented data. They have no iOS status bar. Before submitting, take the final set from the app
itself (iPhone 16 Pro Max simulator or a real phone) with the demo account on an active plan or trial:

1. Put the captures in `raw/` under the same names.
2. `PLAYWRIGHT=<path to playwright/index.mjs> node store/screenshots/frame.mjs`
3. Look at every image: no real people or companies, no test text, no locked buttons, "trial ended" bar or red check badge.

Also needed: one **review screenshot per in-app purchase** (the purchase screen), see `../iap.md`.
