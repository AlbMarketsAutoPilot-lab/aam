# Step 6: the content, grade by grade

Written 31 Dec 2026, at the end of step 5, so that a new session needs no research. Facts below were checked in the code that day.
The proposal was approved by the owner on 31 Dec 2026. Part A is done; how it was built: "How Part A works" below.

## Where the project stands
Steps 1 to 5 are done, approved and merged to `main`. The screens, 9 questions per chapter, saving, celebrations and sounds work. The
words, questions and introductions are still dgm's, except one sample extra hard question (`g5-1.1.1`).

## What the owner decided
1. **Extra hard question** (10 points) for every chapter, written grade by grade. The owner saw the sample with step 4 and approved it.
2. **New question types** where the 3rd question of a level only repeats the wording of another.
3. **Every text rechecked** for clear logic and meaning. No limit on length.
4. **Every introduction rewritten long:** a full explanation on a scrolling page, with examples and pedagogical methods. Test players'
   main complaint about dgm was short, basic introductions. "Read introduction" stays on every question and correction.
5. All of this **in one pass per chapter**, so that no chapter is opened twice.
6. Algebra 2 and Geometry are step 7, not here.
7. **How to work (31 Dec 2026):** as in dgm: a whole Topic alone, then a short report. No introductions or questions shown in the chat.
   Merge only whole Topics and only on the owner's word. The long check only after a full grade, and only for that grade (`CLAUDE.md`, "Checks").
8. **No limit on length** of introductions, questions and word problems: scrolling is fine. What counts: right for the age and strongly
   based on pedagogy.

9. **Only Grades 5 to 8 and Algebra 1** (1 Jan 2027): in this order, then step 7, Algebra 2 and Geometry, also with 10 questions per chapter.
   Points 1 to 5 do not apply to Kindergarten to Grade 4; they have their own, smaller plan, next section.

## Kindergarten to Grade 4 (owner, 1 Jan 2027; after step 7)
Order: Grade 4, 3, 2, 1, Kindergarten. No sample Topic first.
- **9 questions stay as they are.** No extra hard question. Only in the audit, a 3rd question is replaced where the repetition is really dull;
  only such new question types need a new checker.
- **Every introduction is rewritten** as a lesson with a clear worked example. Words: Grades 3 and 4 about 250 to 350, Grade 2 about 150 to 250,
  Grade 1 and Kindergarten about 80 to 150 with more pictures (a parent reads them aloud; introductions have no voice).
- **US version** of the introduction for the 113 chapters of Grades 2 to 4 that have US questions (these exist already).
- **After each grade:** the long check, every screen at 4 sizes, and the audit by reading.

## How much it is
In step 6 only the rows g5 to alg1 count: 52 Topics, 939 chapters. The other rows are kept for information.

2,322 chapters in 133 Topics; 284 chapters also have a US version (introduction and questions). "Repeats": levels (3 per chapter) whose
3rd question had the wording of the 1st or 2nd in at least 4 of 6 lessons tried (numbers and names aside).

| Grade | Topics | Chapters | With US | Introduction now, words (least, middle, most) | Repeats | Topics with most repeats |
|---|---|---|---|---|---|---|
| gk | 15 | 290 | 0 | 36, 95, 155 | 576 of 870 | 3, 9, 1, 8 |
| g1 | 16 | 275 | 0 | 37, 87, 151 | 446 of 825 | 10, 2, 4, 1 |
| g2 | 16 | 262 | 36 | 40, 91, 170 | 437 of 786 | 1, 6, 9, 4 |
| g3 | 17 | 300 | 45 | 43, 89, 145 | 589 of 900 | 4, 13, 9, 3 |
| g4 | 17 | 256 | 32 | 58, 99, 157 | 478 of 768 | 9, 5, 3, 8 |
| g5 | 17 | 256 | 45 | 68, 105, 147 | 46 of 768 | 3, 4, 1, 2 |
| g6 | 8 | 190 | 47 | 87, 110, 134 | 2 of 570 | 6 |
| g7 | 8 | 154 | 32 | 75, 106, 137 | 4 of 462 | 2 |
| g8 | 8 | 143 | 30 | 91, 111, 144 | 4 of 429 | 1 |
| alg1 | 11 | 196 | 17 | 91, 115, 143 | 0 of 588 | none |

From Grade 5 on, few new types are needed: the work is the extra hard question, the introduction and the recheck.

## Plan (approved)
- **Part A, once: the base and one sample Topic.** The technical points below, then **Grade 5, Topic 1** complete (22 chapters: it has the
  approved extra hard sample). The owner judges the look and the depth of the introductions before anything else is written.
- **Part B:** Grade 5, then 6, 7, 8 and Algebra 1. Commit and push per Topic, a short report, the owner's OK. Merge only when the owner says so.
- **An introduction, proposed shape:** what it is and why it is useful; the idea in small steps, one per paragraph; 2 or 3 worked examples from
  simple to hard, each step explained; a common mistake and how to notice it; how to check an answer; a short summary. About 250 to 500 words
  from Grade 3 on, fewer for the youngest (a parent reads Kindergarten's aloud). Length follows the idea, never padding.

## How Part A works (use the same for every next Topic)
- **Introduction:** `src/math/<grade>/introNN.ts`, written as plain text with `lesson(text, pics)` (`src/math/intro.ts`): `# heading`, `#example`,
  `#watch`, `#check`, `#sum`; `1.` steps, `-` points, empty line = new paragraph; `pics` puts a picture under a heading. Shown by `src/ui/intro.ts`.
- **Reserved numbers, instead of `noBan`:** what is **bold** in an introduction, and every calculation written whole, is never asked. `own(intro, quiz)`
  draws the lesson again if it is, `ownOne` does so for one question. So bold only worked results, never a small number like 3.
- **Extra hard and third questions:** `src/math/<grade>/extraNN.ts`; `make-gk.mjs` marks `"extra": true` by itself. 1.1.3 gets them through `EXTRA_CODE` in `course.ts`.
- **Checker:** `test/<grade>/extraNN.ts` works every answer out again; add it to `EXTRA` in the grade's test (see `test/math-g5.test.ts`).
  Quick run: `G5_TOPIC=1.3 G5_RUNS=400 npx vitest run test/math-g5.test.ts -t "extra hard"` (a Lesson is enough as `G5_TOPIC`; `RANK_LOG=<file>` logs the answer's rank).
- The grade's long check takes about 4 minutes for a Topic, mostly to build the lists of Grades 3 and 4: run it in the background.
- **From Topic 2 on, copy `extra02.ts`:** `dq` makes the right number equally often the smallest, second, third or greatest; `steps` does so for
  options at equal distances; `more` in `t02.ts` adds the extra and third questions, also to a US version.
- **Whole numbers, from Topic 3 on:** `wq` in `extra03.ts` is `dq` for whole numbers. Give each extra and third maker its own stride (`one` in `t03.ts`):
  all of them start from the lesson's seed, and with the same stride two questions of a lesson get the same numbers, so one can answer the other.
- **Stories fit their numbers:** `groups` and `costs` in `mul03.ts` choose a story by the size of the number (no jacket for $7,000).
- **Decimals and money, from Topic 4 on:** `xq` in `extra04.ts` is `dq` for exact decimals `[n, p]`, money (`M`) and counts; the helpers are in `dec04.ts`, where
  `thing` and `goods` choose what is sold by its price. Topic 6 uses `dec04.ts`, too (through `t04.ts`): a change there changes its questions.
- **Whole-number division, Topic 5:** the helpers (`mk`, `how`, `es`, `am`) are in `div05.ts`; `wq` and `tx` come from `extra03.ts`. Its checker's `far` keeps the
  other options of an estimate far from the exact value, too.
- **From Topic 6 on, the shared parts of a grade** (Topics 6 to 17 of Grade 5 are built this way; copy `extra16.ts`, `intro16.ts`, the end of `t16.ts`):
  `build.ts`: `builder({ T, intro, introUS, extra, third, stride, after })` makes the chapters (`CH`) and those with units (`CU`); `sys.us` tells the
  unit system; `wn` (whole numbers), `bq` (any number shown by a function, also below 0), `tt` (texts) put the right answer equally often in each rank.
  `test/g5/kit.ts`: what all checkers share. Helpers per Topic: `frac07`, `frac08`, `data10`, `vol11`, `unit12`, `expr13`, `plane14`, `line15`, `geo16`, `step17`.
  A chapter without a US version has no measurement unit anywhere, also not in its introduction.
- **Options of equal value are never shown** (`distinct` in `src/math/safe.ts`): "which one is NOT equal" needs whole equations as options.
- **Reading a lesson of each chapter with own eyes is worth it:** in Topic 1 it found old mistakes that no test saw (a bookmark dearer than its
  book, "1 ten thousands", "the whole numbers place", a correction that was not true).

## Technical facts (before Part A)
- **A chapter** is a `GkChapter` (`src/math/gk/shared.ts`, line ~175): `{ id, intro, quiz, us?, extra?, third? }`; `us` holds `intro`, `quiz`, `extra`,
  `third` again. The files are `src/math/<grade>/tNN.ts`, one per Topic, 50 to 200 KB: find a chapter with `grep -n '"1.1.1"'`, then `sed -n`.
- **`extra: (rnd) => Question`** with level `"extra"`: sample `evExtra` in `src/math/g5/t01.ts` (line ~77), used as `{ ...CH("1.1.1", "ev"), extra: evExtra }`.
  `third: { easy?, medium?, hard? }`: samples in `src/math/gk/third.ts` and `src/math/g1/t03.ts`. `quizFor` in `src/math/course.ts` puts all together.
- **`"extra": true` in `data/math/course.json`** is written by hand today. Better: let `tools/math/make-gk.mjs` set it when the chapter has `extra`,
  and add it to the pattern there that keeps a chapter on one line (it only knows `file`).
- **`g5-1.1.3`** is special: `src/math/gen-power-of-ten.ts` and its own `data/math/g5/1.1.3.json`, never written by the tool and not in `G5`, so its
  introduction is changed in that file and its `extra` needs its own entry in `MORE` (`course.ts`).
- **An introduction** is `IntroPart[]` = `{ heading, text }`, today two parts: the text and "Example" (Grade 5: `I(heading, text, example)`,
  `g5/shared.ts`). Shown in `intro()` of `src/ui/quiz.ts`, one `<h3>` and one `<p>` per part; `rich()` in `math-text.ts` knows a new line, `**bold**`,
  stacked fractions, roots and exponents. Not yet possible: real paragraphs, numbered steps, a framed worked example, a picture. Add these in Part A.
- **Limit to remove:** `toBeLessThan(880)` on the introduction's letters in `test/math-{g1,g2,g3,g4,g5,g6,g7,g8,alg1}.test.ts`.
- **An introduction never answers a question** (still a rule). The tests take every `a + b`, `a − b`, `a × b`, `a ÷ b` written in signs and every
  **bold** result of the introduction, and no question may show them. So dgm wrote operations in words. With long introductions: use numbers past
  the questions' range, or numbers the makers never give, and then signs are fine.
- **Trap, `noBan` (`g5/shared.ts`; look for the like in other grades):** every decimal and fraction in an introduction is forbidden as an answer of
  its chapter, and the maker draws again. Many examples can leave too few questions or none. Limit it to the worked results, or choose
  examples outside the range.
- Changing a maker or `noBan` changes the questions of a seed: run `node tools/math/make-gk.mjs` after every change, never edit the other json files.
- **Extra hard questions are not seen by the checkers of each grade** (`test/<grade>/checkNN.ts`, they get `quiz` only). Today they go through
  `test/math-sane.test.ts` (a calculator, but only for questions that are plain calculations), and the sample has its own test at the end of
  `test/math-ten.test.ts`. Part A should give them the grade's checkers too, so that every answer is worked out twice.
- **Kindergarten has a voice** for questions: a new question needs an existing clip (`src/assets/voice/`, 1,248 files; `say` names it). A question
  without a fitting clip: list the missing clips for the owner, who decides. No audio from Grade 1 on. Introductions have no voice.

## The teaching rules, in short
They come from `docs/prompts/MathMode.md`; for step 6 this summary is enough, open the long text only in doubt.
1. Numbers and thinking fit the grade (Common Core) and the chapter's title. One idea per question, the chapter's idea.
2. Never the same exercise in two grades: the same kind of question only with numbers past the lower grade's range, or in a harder form.
3. Easy, medium and hard really climb: larger numbers, the unknown in a harder place, fewer supports, one step more.
   **Extra hard:** at least one step the question does not name, still only with what the grade and the chapter have taught; not just big numbers.
4. Pictures are models of a strategy where the chapter asks for one, never decoration (Kindergarten counts things in pictures).
5. The introduction is a worked example: the strategy step by step. It teaches what all the questions need, the extra hard one too.
6. Wrong answers are real mistakes of children, alike in form and length, none absurd; exactly one answer is right. Each correction names the mistake
   and shows the way. The right number is equally often the smallest, second, third or biggest of the four.
7. A lesson mixes at least two kinds of question and never asks the same one twice.
8. Word problems: situations of the chapter, each grade its own story sentences; only names, things and numbers change.
9. Plain words, short sentences, the same words in question and correction. US English. Numbers past 999 with commas.
10. Units: a Metric and a US version, each with its own whole numbers, never a conversion, never both in one question.
11. Never the word "quiz" for the player: "lesson" or "test". Nothing unsuitable for a child (Teacher Approved).

More on one Topic: `grep -n "Grade 5 Topic 4 " docs/prompts/MathMode_done.md`, then `sed -n` that part only.

## Checks per Topic
```
npx tsc --noEmit
node tools/math/make-gk.mjs
G5_TOPIC=1 npx vitest run test/math-g5.test.ts        # the grade's long check on that Topic (G1_ to G8_, ALG1_TOPIC); Kindergarten: MATH_ALL=1 with test/math-gk.test.ts
SANE_GRADE=g5 SANE_RUNS=60 npx vitest run test/math-sane.test.ts
npx vitest run test/math-ten.test.ts test/math-chapters.test.ts test/math-grammar.test.ts test/math-place.test.ts test/math-distinct.test.ts
```
- Read one whole lesson of every chapter with your own eyes, its introduction and extra hard question too: no test judges the sense of a text.
- After a full grade: `MATH_ALL=1 npx vitest run test/math-g8.test.ts` (that grade only, about 45 minutes, in the background). Grades already tested are
  not tested again; `npm test` and `MATH_ALL=1 npm test` (every grade) run only once, when **all** grades are done, never in between.
- Whole Topics in the browser: `node tools/browser/walk.cjs g7-1` opens every introduction, question and answer (Metric and US) at the 4 sizes and prints what is
  cut off, overlapping, too wide or very small (about 90 seconds per Topic; "small text" of 8 to 9 px at 320 is known and readable).
- Labels in pictures: `node tools/browser/labels.cjs alg1- 60 all` draws the pictures of 60 random lessons per chapter and prints letters and numbers
  that touch (30 seconds per grade; `walk.cjs` sees only one lesson per chapter). Once per new grade. **Start the server again after changing a file**,
  for `walk.cjs` too: a server that saw a change shows one fixed lesson only; "lessons differ" must say `true`.
- Browser: start `npx vite --port 5199`, then `node tools/browser/check.cjs <folder>` (320 x 568, 360 x 700, 844 x 390, 1280 x 800); it must end with
  `errors []`. Needed when the lesson page changes or a new kind of picture comes. Look at the introduction and extra hard question on 320 and 1280.

## Audit after each grade (owner, 1 Jan 2027)
Beside the long check, when a grade is written: read the whole grade once more, every chapter, Metric and US: its introduction, one lesson
(easy, medium, hard), the extra hard question, the third questions and all corrections. Only what no test covers:
1. **Grammar and style:** correct, natural US English; the same word for the same thing in question, options and correction.
2. **Language fits the grade:** plain words, short sentences; every math word is known from a lower grade or explained in the introduction.
3. **The introduction teaches:** it has at least one clear worked example, step by step, of exactly what the chapter introduces, and it prepares for
   every kind of question in the chapter, the extra hard one too. "Watch out", "Check yourself" and "Remember" are true and useful.
4. **Mathematical logic:** each step follows from the one before; every correction is true and names the mistake that leads to that option; the
   question has all it needs and can be read in one way only.
5. **Stories make sense:** possible amounts, prices, speeds and sizes; the question is one a person would ask.
6. **Pedagogy:** the chapter's own idea, the climb from easy to extra hard, pictures that help: "The teaching rules, in short" above; the full
   standards with their sources are in `docs/prompts/MathMode.md` ("Pedagogical rules for every exercise").

Right answers, one right option, broken text, repeated questions and lower-grade questions are left to the tests. Fix everything together, run again
only what the fixes touch, then report briefly: what was read, what was found, what was fixed.

## Progress
| Topic | State |
|---|---|
| Part A (base and Grade 5, Topic 1) | done, approved and merged 31 Dec 2026 |
| Grade 5, Topic 2 | done, approved and merged 31 Dec 2026 |
| Grade 5, Topic 3 | done, approved and merged 31 Dec 2026 |
| Grade 5, Topic 4 | done, approved and merged 31 Dec 2026 |
| Grade 5, Topic 5 | done, approved and merged 31 Dec 2026 |
| Grade 5, Topic 6 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 7 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 8 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 9 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 10 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 11 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 12 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 13 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 14 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 15 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 16 | done, tested and merged 1 Jan 2027 |
| Grade 5, Topic 17 | done, tested and merged 1 Jan 2027 |
| Grade 5, tests, screens and audit | done 1 Jan 2027, merged to `main` on the owner's word; the full test passed but for an old example in `math-records.test.ts`, corrected and run again |
| Grade 6, Topic 1 | done, tested and merged 1 Jan 2027 |
| Grade 6, Topic 2 | done, tested and merged 1 Jan 2027 |
| Grade 6, Topic 3 | done, tested and merged 1 Jan 2027 |
| Grade 6, Topic 4 | done, tested and merged 1 Jan 2027 |
| Grade 6, Topic 5 | done, tested and merged 1 Jan 2027 |
| Grade 6, Topic 6 | done, tested and merged 1 Jan 2027 |
| Grade 6, Topic 7 | done, tested and merged 1 Jan 2027 |
| Grade 6, Topic 8 | done, tested and merged 1 Jan 2027 |
| Grade 6, tests, screens and audit | done 1 Jan 2027, merged to `main` on the owner's word; 144 of 145 long tests passed, the last one (a number without its comma in 7.6.1) corrected and run again |
| Grade 7, Topic 1 | done, tested and merged 1 Jan 2027 |
| Grade 7, Topic 2 | done, tested and merged 1 Jan 2027 |
| Grade 7, Topic 3 | done, tested and merged 1 Jan 2027 |
| Grade 7, Topic 4 | done, tested and merged 1 Jan 2027 |
| Grade 7, Topic 5 | done, tested and merged 1 Jan 2027 |
| Grade 7, Topic 6 | done, tested and merged 1 Jan 2027 |
| Grade 7, Topic 7 | done, tested and merged 1 Jan 2027 |
| Grade 7, Topic 8 | done, tested and merged 1 Jan 2027 |
| Grade 7, tests, screens and audit | done 1 Jan 2027, merged to `main` on the owner's word; 145 of 146 long tests passed, the last one (an estimate too far off in 3.2.3) corrected and run again |
| Grade 8, Topics 1 to 8 | done, tested and merged 1 Jan 2027 |
| Grade 8, tests, screens and audit | done 1 Jan 2027: every long test passed (2,000 runs per chapter, Metric and US), run as four parts side by side (`G8_TOPIC=1,8`, `2,7`, `3,4`, `5,6` with `G8_RUNS=2000`), about 9 minutes; each chapter has its own fixed seed, so this checks the same as `MATH_ALL=1` |
| Algebra 1, Topic 1 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, Topic 2 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, Topic 3 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, Topic 4 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, Topic 5 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, Topic 6 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, Topic 7 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, Topic 8 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, Topic 9 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, Topic 10 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, Topic 11 | done and tested 1 Jan 2027, not merged yet |
| Algebra 1, tests, screens and audit | done 1 Jan 2027, not merged yet: every long test passed (2,000 runs per chapter, Metric and US), four parts side by side (`ALG1_TOPIC=1,7`, `4,6`, `3,8,9`, `2,5,10,11` with `ALG1_RUNS=2000`), about 17 minutes. Shared pictures changed (`src/render/art-vol.ts`, `art-func.ts`, `art-biv.ts`, `art-stat.ts`: labels make room for dots, names and the letter y); quick checks of Grades 5 to 8 passed. |
