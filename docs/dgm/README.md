# Copied from dgm-game (commit 272ba37), only to read: nothing here is built or tested

Open a file only when its step comes. `docs/PLAN.md` counts where they differ. Whatever a file says of the board game, Mr. Lin,
Bonus cards, areas, robots or gifts as tokens does not apply here.

| Step | File |
|---|---|
| 3 | `code/records-page.ts` (profiles and the lessons page), `code/math-mode.ts` (age, nickname, delete), `code/pages.css` (lines found by class name, not a whole stylesheet) |
| 5 | `code/sound.ts`, `U7_sounds.md` |
| 6 | `../prompts/MathMode*.md` (rules for exercises; notes per grade) |
| 8 | `code/gifts-page.ts`; the data is in `src/math/gifts.ts`, the pictures in `src/render/gifts/` |
| 9 | `code/copyright.html`, `code/privacy.html`, `code/legal.js`; transfer: `../prompts/MathMode.md` section 7 |
| 10 | `Step8_android_app.md`, `StepF_google_play.md`, `UPDATE_APPS.md` (store steps; dgm's own paths and names) |

Not copied: `android/`, `windows/`, `vite.config.ts` (offline, security and size parts), `public/icons`, `public/sw.js`. For step 10, add
the repository `AlbMarketsAutoPilot-lab/dgm-game` to the session, to read only.
