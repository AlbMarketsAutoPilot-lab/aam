# Step 7: Algebra 2, then Geometry (owner, 1 Jan 2027)

Read for every Topic: this file, `docs/STEP6.md` ("How Part A works", "The teaching rules, in short"), nothing longer without need.

## How we work
- **One Topic at a time.** Plan, the owner's OK, code, commit, push, a short report, then wait for the OK for the next Topic.
- The plan of a Topic: one line per chapter (what it teaches, its kinds of question, its extra hard question, US version or not) and, at the end,
  questions only if the decision is really the owner's. No code before the OK.
- The owner sends the Topic list. Never invent or rename a Topic, lesson or chapter; short titles for the game are proposed with the plan.
- No pull request and no merge unless the owner asks. Before a new session starts, the finished Topics must be in `main` (a new session
  starts from there): tell the owner when that is needed.
- No subagents, no web research. Show no introductions, questions or code in the chat.

## Checks (owner, 1 Jan 2027: no long checks, never)
- **After a Topic: no test.** Only the two steps the build needs, `npx tsc --noEmit` and `node tools/math/make-gk.mjs` (seconds). Read the new
  texts once while writing them. The checker of the Topic (`test/<grade>/extraNN.ts` and the grade's test file) is written with the Topic, but
  not run.
- **At the end of the grade, once, the normal checks**, only this grade, side by side, each part under 10 minutes:
  1. `npx tsc --noEmit`; the calculations in the introductions (a small script).
  2. The grade's test file with 150 runs per chapter, in parts by Topic, and its "extra hard" test with 600 runs. Never 2,000 runs, never `MATH_ALL=1`.
  3. `SANE_GRADE=<grade> SANE_RUNS=60` on `test/math-sane.test.ts`; `DISTINCT_GRADE=<grade>` on the distinct test; the ten, chapters, grammar, place and records tests.
  4. The audit by reading (`docs/STEP6.md`, "Audit after each grade").
  5. Screens: `tools/browser/check.cjs` (`errors []`), `walk.cjs` for every Topic, `labels.cjs <grade>- 60 all`. Look at every picture of the introductions.
  Then fix everything together and run again only what the fixes touch.
- Grades already finished are not tested again. If a shared picture or helper changed: only `SANE_GRADE=<grade> SANE_RUNS=60` of the grades that use it.
- `npm test` only when **all** grades are done: Geometry and Kindergarten to Grade 4 included.

## Content
- The same as Grade 8 and Algebra 1: 10 questions (3 easy, 3 medium, 3 hard, 1 extra hard, 40 points), a long introduction with 7 worked examples (the
  last one like the extra hard question), 200 to 620 words; a new kind of question where the 3rd one repeats. Ages 14 and up.
- Each chapter goes past Algebra 1 (and Geometry past Grade 8): never the same exercise again, only in a harder form or with a new idea.
- Corrections name the real mistake behind each wrong option. Amounts, prices, speeds and sizes must be possible, at the smallest and the greatest.
- Commas over 999, also in pictures; money with two places ($2.50); no long decimals; whole names, never "she" or "he" for a name.
- Metric and US versions, each with its own numbers, for every chapter with a unit. A chapter without a US version has no unit anywhere.
- In pictures no label touches another; every point a text names is in its picture.

## Technical start (with Topic 1 of each course)
- Copy the base of Algebra 1: `src/math/alg1/{build,pics,shared}.ts`, the end of `t01.ts`, `extra01.ts`, `intro01.ts`, `test/math-alg1.test.ts`,
  `test/alg1/extra01.ts`. Grade ids: `alg2` and `geo`.
- Enter the course in `data/math/course.json` (Topics, lessons, chapters from the owner's list), `CODE` in `src/math/course.ts`, `tools/math/make-gk.mjs`, and
  wherever `grep -rn "alg1" src tools test vite.config.ts` shows a list of grades.
- Algebra 2 may need new signs in `src/ui/math-text.ts` (logarithms with a base, i, sums, matrices) and new pictures (circles, sine curves): see what the
  list asks for before the first plan.

## Prompts (the owner copies them)
### 1. Start of a course (new session)
```
Step 7: we start Algebra 2, Topic by Topic.
Read only CLAUDE.md, docs/PLAN.md, docs/STEP7.md, the parts of docs/STEP6.md it names, and git log --oneline -3.
My Topic list for Algebra 2 is below. First send me the plan for the set-up and Topic 1, short. No code before my OK.
Checks only as docs/STEP7.md says: no tests after a Topic, the normal checks once at the end of the grade, never a long check.

[paste the list here]
```
### 2. Next Topic (same session, or a new one)
```
OK. Next: Algebra 2, Topic [number].
Work as docs/STEP7.md says. First the short plan, no code before my OK. No tests after the Topic. Then commit, push, a short report, and wait.
```
### 3. End of the grade
```
All Topics of Algebra 2 are written. Do the normal checks at the end of the grade as docs/STEP7.md says, only Algebra 2, no long check.
Fix everything together and run again only what the fixes touch. Then a report of at most 15 lines, and wait for my OK to merge.
```
For Geometry: the same three prompts with "Geometry" instead of "Algebra 2".

## Progress
| Topic | State |
|---|---|
| Algebra 2, set-up | done: `src/math/alg2/` (`shared.ts`, `build.ts`), new signs ∑ and matrices (`src/ui/math-text.ts`), V as a border (`hp` with `v`), `test/alg2/kit.ts` for the checkers |
| Algebra 2, Topic 1 (Linear Functions and Systems, 26 chapters; US: 1.1.5, 1.6.4, 1.7.2) | written; its checker (`test/alg2/check01.ts`, `extra01.ts`) is **written, never run yet**: first mistakes may be its own |
| Algebra 2, Topic 2 (Quadratic Functions and Equations, 22 chapters; US: 2.1.3, 2.6.2) | written; `quad02.ts` holds its helpers (fractions in rules, numbers with i), new picture `arch`; its checker (`test/alg2/check02.ts`, `extra02.ts`, numbers with i in `kit.ts`) is **written, never run yet**. Extra question of 2.4.1 differs from the plan (greatest or least value of f, because products of numbers with i come later). In introductions avoid "² − 4" when answers contain "b² − 4ac": the maker then never ends |
| Algebra 2, Topic 3 (Polynomial Functions, 26 chapters; US: 3.5.5) | written; questions in `t03a.ts` (Lessons 1 to 4) and `t03b.ts` (Lessons 5 to 7); `poly03.ts` holds its helpers (polynomials as lists of numbers, division, zeros); new pictures `synd`, `ldiv`, `pasc` (`src/render/art-poly.ts`); its checker (`test/alg2/check03.ts`, `extra03.ts`) is **written, never run yet** |
| Algebra 2, Topic 4 (Rational Functions, 8 chapters; US: 4.1.1, 4.5.1) | written; questions in `t04a.ts` (Lessons 1 to 3) and `t04b.ts` (Lessons 4 and 5); `rat04.ts` holds its helpers (rational expressions as lists of factors, graphs in branches); picture `win` can draw dashed asymptotes (`asy`); its checker (`test/alg2/check04.ts`, `extra04.ts`) is **written, never run yet** |
| Algebra 2, Topic 5 (Rational Exponents and Radical Functions, 21 chapters; US: 5.4.1, 5.5.5) | written; questions in `t05a.ts` (Lessons 1 to 4) and `t05b.ts` (Lessons 5 and 6); `rad05.ts` holds its helpers (roots of any index in simplest form, two graphs in one picture, a table of f and g); its checker (`test/alg2/check05.ts`, `extra05.ts`) is **written, never run yet**; for it, the reader of expressions in `test/alg1/check06.ts` now also knows odd roots of negative numbers |
| Algebra 2, Topic 6 (Exponential and Logarithmic Functions, 27 chapters; US: 6.1.2, 6.7.3) | written; questions in `t06a.ts` (Lessons 1 to 4) and `t06b.ts` (Lessons 5 to 7); `log06.ts` holds its helpers (powers and logarithms in text, graphs with a dashed asymptote, recursive rules, ∑), and its own `imp` for fractions with a denominator over 2,000; new signs in `src/ui/math-text.ts`: `log_b x`, `log_(1/2) 8`, `log_(√7) 343`; its checker (`test/alg2/check06.ts`, `extra06.ts`) is **written, never run yet** |
| Algebra 2, Topic 7 (Trigonometric Functions, 23 chapters; US: 7.1.2, 7.2.2) | written; 7.5.1 (tangent graphs) is a chapter of our own, because Lesson 7.5 has none in the owner's list; "Graph translations of cosine functions" is there twice on purpose: 7.4.3 has one move, 7.6.2 has all of them; questions in `t07a.ts` (Lessons 1 to 3) and `t07b.ts` (Lessons 4 to 6); `trig07.ts` holds its helpers (angles in degrees and radians, exact values, waves); new pictures in `src/render/art-trig.ts`: `rtri` a right triangle, `ucirc` an angle in a circle, `wave` graphs with π on the x-axis; its checker (`test/alg2/check07.ts`, `extra07.ts`) is **written, never run yet** |
| Algebra 2, Topic 8 (Trigonometric Equations and Identities, 22 chapters, US versions for 8.1.6 and 8.2.1 to 8.2.3) | Written from the five lessons, including the seven “Also consider” chapters. `t08a.ts` covers inverses, equations and triangles, `t08b.ts` covers identities and `t08c.ts` covers complex numbers. Each chapter has three dedicated third questions and an extra hard question. `argand` in `src/render/art-complex.ts` draws the complex plane. The checkers in `test/alg2/check08.ts` and `extra08.ts` await the end-of-grade checks. |
| Algebra 2, Topic 9 (Conic Sections, 26 chapters, no measurement units) | Written from four lessons, including 14 “Also consider” chapters. `t09a.ts` covers parabolas and circles, `t09b.ts` covers ellipses and hyperbolas. `conic09.ts` builds the ten tasks per chapter. The `conic` picture in `src/render/art-conic.ts` draws curves, focal data and guide rectangles. The independent checkers in `test/alg2/check09.ts` and `extra09.ts` await the end-of-grade checks. |
| Algebra 2, Topic 10 (Matrices, 21 chapters, US versions for 10.3.5 and 10.3.6) | Written from five lessons, including seven “Also consider” chapters. `t10a.ts` covers matrix operations and multiplication, `t10b.ts` vectors and `t10c.ts` determinants, inverses and systems. `art-vector.ts` draws arrows and parallelograms. The independent checkers in `test/alg2/check10.ts` and `extra10.ts` await the end-of-grade checks. Write dimensions using “by” so reversed dimensions remain distinct from a numerical product. |
| Algebra 2, Topic 11 (Data Analysis and Statistics, unitless) | Six lessons with nine chapters, including all three “Also consider” skills. Lessons 11.1 and 11.5 play directly under their own numbers. Each has a single playable record with the same number as its lesson and no separate chapter heading. `t11a.ts` covers studies, `t11b.ts` spread and normal scores, and `t11c.ts` statistical inference. Independent checkers in `test/alg2/check11.ts` and `extra11.ts` await the end-of-grade checks. |
| Algebra 2, Topic 12 (Probability, unitless) | Six lessons with 16 chapters including the “Also consider” graph skill. Lesson 12.6 plays directly under its own number. `t12a.ts` covers events and conditional probability, `t12b.ts` counting and distributions, and `t12c.ts` expected value and decisions. Reuses two-way tables and bar graphs. Independent checkers in `test/alg2/check12.ts` and `extra12.ts` await the end-of-grade checks. |
| Geometry | after Algebra 2; waits for the owner's Topic list |
