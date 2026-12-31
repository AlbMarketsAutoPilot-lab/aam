# Step 4: the 10-question system; unfinished quizzes are saved

The owner approved this plan on 31 Dec 2026 ("OK, with 9 questions per chapter now"): **start coding at once**. Everything the session
needs is here; open other files only where this one says so. Not in this step: sounds and celebrations (5), the other extra hard
questions and the texts (6), pet (8), transfer (9).

## Where the project stands
Steps 1 to 3 are done and approved. Step 3 gave: header (pet, nickname, age), tabs Math Lessons / Pet / Settings, a card per nickname,
the lessons page (rating box, grade and Topic with arrows and lists, big chapter cards, "Next Topic"), the latest lesson, the pets'
pictures. The owner likes the big chapter cards and the quiz's design: keep both.

## What the owner approved
1. **9 questions now:** 3 easy, 3 medium, 3 hard in every chapter, never the same question twice in one quiz.
2. **Extra hard (10 points):** fully supported; written for **one sample chapter** (`g5-1.1.1`) so that the owner can judge it. The others
   come in step 6, grade by grade.
3. **Points:** 30 per chapter now (3 x 1, 3 x 3, 3 x 6), 40 where the extra hard question exists. The rating is a percentage.
4. **Quiz screen:** three rows of easy, medium and hard; the extra hard one alone below, with its own color and lantern.
5. **Saving:** every answer at once, even if the app closes. Several unfinished chapters per nickname.
6. **Continuing:** the same questions come back with the answers given, so leaving never swaps a hard question.
7. **Stop window:** "Your answers are saved. You can continue later." in place of "If you stop now, this quiz is not saved."
8. **Chapter cards:** an unfinished chapter shows its marks so far and "Continue". Points count only when a quiz is finished, as now.

## What was found (do not check it again)
- All 2,322 chapters have a question maker (`kind: "number"`); there are no word chapters. The makers give 6 questions: 2 easy, 2 medium,
  2 hard, each place with its own type of question.
- A new 3rd question per level comes from the same maker with other random numbers: 1,740 of 1,743 levels checked (581 chapters, every
  4th; one quiz and four more). None was found for `gk-1.7.1` medium, `gk-12.5.5` hard, `gk-13.7.1` hard: try more numbers; if there is
  really none, vary the question or its picture in the maker.
- The wording of the 3rd differs from the other two in about 4 of 10 levels in Kindergarten to Grade 4 and in nearly all from Grade 5 up.
  Prefer a candidate with another wording. Step 6 writes new types for the repetitive ones.
- Making one quiz takes about 1 ms (at most 9 ms), so 5 to 10 tries are not felt.

## Proposed solution (Claude's)
- **`src/math/course.ts`:** leave `questionsFor(ch, rnd)` as it is: the tests of every grade compare its 6 questions with the makers. Add
  `quizFor(ch, seed)`: the 6 of `questionsFor(ch, seeded(seed))`, then more quizzes with following seeds until each level has a 3rd
  question that is new (compare question, answer, `pic` and `optionPics`), another wording first; then the extra hard one. Order: easy x 3,
  medium x 3, hard x 3, extra. The same seed always gives the same quiz. `sound` in `safe.ts` keeps checking the makers' 6; check the
  finished quiz as well (its `length === 6` is a rule about the makers only).
- **Extra hard:** `Level` gets `"extra"`; `GkChapter` (`src/math/gk/shared.ts`) gets an optional `extra?: (rnd) => Question` (also in
  `us`); `polish` in `src/math/grammar.ts` and the loading of generators in `course.ts` must pass it on. Sample: `src/math/g5/t01.ts`,
  chapter 1.1.1 (`CH("1.1.1", "ev")`, line 1133). Before writing it, read the teaching rules named in `CLAUDE.md`.
- **`src/math/records.ts`:** `LEVELS`, `CHAPTER_TOTAL` and `chapterPoints` are fixed at 6 questions now. The levels follow from the length
  of a result: 9 or 10 digits. `scoreOf` adds each chapter's own total. A best result is still the one with more points.
- **`src/math/progress.ts`:** `done` accepts 9 or 10 digits instead of 6 (the app is not published: no old results to keep). A person gets
  `open: Record<chapter, { seed, units, picks, key }>`: `picks` is one character per question (0 to 3, the option picked, or `-`),
  `key` a short hash of the questions' texts and options. When the key no longer fits (the app was updated), the quiz starts again.
  About 100 bytes per chapter. `parsePerson` leaves out what is broken, as for the rest.
- **`src/math/quiz.ts`:** the order of the options also from the seed (for example `seeded(seed + 1)`), and a way to put saved picks back.
- **`src/ui/quiz.ts`:** `showQuiz` gets the saved state and a function called after every answer. A saved quiz opens on the board, not on the
  introduction ("Read introduction" stays). The units can only be changed before the first answer. **The last answer counts at once**
  (`afterQuiz`, and the chapter leaves `open`), so closing the app on the result page loses nothing.
- **`src/ui/profiles.ts`:** `takeLesson` saves; `chapterCard` shows marks for the answers given, small lanterns for the rest, and "Continue".
  `nextLesson` in `play.ts` stays as it is.
- 10 marks in one card: check that they fit at 320 px (two rows are fine).

## Tests
- Change `test/math-{records,play,progress,quiz}.test.ts` (6 becomes 9 or 10). The tests per grade and `test/math-chapters.test.ts` check the
  makers' 6 questions and the written sets: they stay.
- New: for **every** chapter (Metric and US) `quizFor` gives 3 + 3 + 3 different questions, each `sound`; the same seed gives the same quiz;
  saved picks come back; a broken or outdated save starts again; the extra hard sample is right for many seeds.
- Because the makers do not change, `npm test` and the new test over every chapter are enough. Run `MATH_ALL=1` only if a maker was changed
  (then at least for its grade).
- Browser: `tools/browser/check.cjs` (its quiz loop counts 6 questions: change it to the number on the board). Also: stop in the middle,
  reload, continue; two unfinished chapters; close on the result page.

## Done when
- `npm run typecheck`, the changed tests and `npm test` pass; checked at 320 x 568, 360 x 700, 844 x 390 and 1280 x 800.
- `docs/PLAN.md` updated (state, notes), a short report with pictures (board with 9 and with 10, an extra hard question, an unfinished
  card, the stop window), committed and pushed; then the owner's OK. No merge until the owner says so.
