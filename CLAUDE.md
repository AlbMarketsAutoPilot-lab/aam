# Rules for every Claude session in this repository (All Ages Math, "aam")

**Read at the start, and nothing more:** this file, `docs/PLAN.md`, the file of the next step if the plan names one,
`git log --oneline -3`.

## Required first action when Claude resumes work

- [ ] Before starting Topic 9 or making other changes, check the [earlier Claude Code session](https://claude.ai/code/session_01Us8wEMyW7zCEDEbDbVmc9d)
  and its workspace for an Algebra 2 Topic 8 branch, unmerged or unpushed commits, and uncommitted edits. Check remote branches and open pull requests too.
  Corrected Topic 8 is already in `main` through `0b36598`. Compare any recovered work with `main`, especially
  `src/math/alg2/trig08.ts`, `src/math/alg2/t08a.ts`, `src/math/alg2/extra08.ts` and `test/alg2/extra08.ts`.
  Report the branch name, commit IDs and any unique changes to the owner before merging, overwriting or deleting anything.
  If access is unavailable, report what remains unverified and leave this item open. Mark it complete once verified and reported.

## Tokens and quality
- The owner is on a limited plan: spend as few tokens as possible, **but never sacrifice quality to save them**.
- Read only what the step needs, by parts (`grep -n`, `sed -n`); the math files are very big. No subagents or web
  research unless the step needs them. Print little (`| tail`). Never read again a file just edited.
- Plan before writing code: most waste is repairing a fast first draft.

## How to work with the owner
- When the owner asks for an opinion or ideas: answer only, honestly, also when it means to disagree; then ask before any code.
- One step at a time, in the order of `docs/PLAN.md`; then a short, plain report, and wait for the OK.
- Do only what was asked. Technical decisions are Claude's; never guess: verify, and when unsure, ask.
- STOP means stop at once. A yes/no question is answered yes or no first.
- "Memorize" means: save it to memory and write it into `docs/PLAN.md`.
- No pull request and no merge unless the owner asks.
- `dgm-game` (AlbMarketsAutoPilot-lab) is only a source to copy from: never change it. What the next
  steps need from it is already in `docs/dgm/` (see its `README.md`).

## Content
- The teaching rules imported from dgm count here. Before writing or changing any exercise, read them:
  `awk '/^## Pedagogical rules for every exercise/,/^## Step M9/' docs/prompts/MathMode.md` and
  `awk '/^### Working rules for every M9 session/,/^### Done in M9/' docs/prompts/MathMode.md`.
  For step 6 the summary in `docs/STEP6.md` replaces both.
  Technical notes per grade: `docs/prompts/MathMode_M9_<grade>.md`; what each Topic holds: `grep` in `MathMode_done.md`.
- Where dgm's documents and `docs/PLAN.md` differ, **`docs/PLAN.md` counts** (its section "What replaces dgm's rules").
- Everything in the app must fit the Teacher Approved principle (design, appeal, enrichment, age appropriateness).
- Texts: long introductions with examples (`docs/PLAN.md`), no limit on length; the quiz page scrolls.
- **Never the word "quiz" in anything a player can see or hear** (owner, 31 Dec 2026): "lesson" or "test", by context. It stays only in
  the names inside the code. `test/math-ten.test.ts` checks it.
- US English; Metric and US versions for every chapter with a measurement unit; no audio from Grade 1 on.
- `data/math/<grade>/*.json` is written by `tools/math/make-gk.mjs` from `src/math/`: change the code, then run it again.

## Checks
- `npm run typecheck` after a change.
- **No long checks** (owner, 1 Jan 2027): no tests after a Topic, only `tsc` and `make-gk`. At the end of a grade, once, the **normal checks** of that
  grade alone, each part under 10 minutes: `docs/STEP7.md`, "Checks". Never 2,000 runs, never `MATH_ALL=1`. A grade that is already tested is not tested
  again. If something shared changed (a picture, a helper), run only quick checks of the grades that use it
  (`SANE_GRADE=g6 SANE_RUNS=60 npx vitest run test/math-sane.test.ts`).
- `npm test` and `MATH_ALL=1 npm test` test **every** grade (`MATH_ALL`: about 90 minutes): **never in between**, and never propose it
  (owner, 1 Jan 2027). Only once, when ALL grades are done: Algebra 2, Geometry and Kindergarten to Grade 4 included.
  If a prompt or a document asks for more, tell the owner first what would be tested twice.
- After each full grade, beside the normal checks: the audit by reading (`docs/STEP6.md`, "Audit after each grade").
