# Step 3: header, three tabs, profiles, everything open, latest lesson

Everything the session needs is here; open other files only where this one says so. Not in this step: 10 questions and saving
unfinished quizzes (4), sounds and celebrations (5), content (6), pet needs, moods and shop (8), transfer and legal pages (9).

## What the owner asked for
**Header, two rows.** Row 1: a circle on the left, the nickname on the right. Row 2: the age. With no profile yet, the nickname
place invites to enter a nickname, the circle to choose a pet (dog, cat or panda), row 2 to enter the age. Later the circle shows the
pet, its ring from red (bad) to green (good).

**Three tabs under the header.**
1. The big tab, as dgm's Math Quizzes page: "The math points and lanterns of each nickname on this device." and its text; "Don't see your
   nickname? Create new:" with the button "New nickname"; then a card per nickname: grade, rating, lanterns, points, the button
   "Math Lessons" (dgm: Quizzes) and the button "Pet" (dgm: Gifts). Also the latest lesson: the one just started or left in the
   middle; if it was finished, the next one.
2. Pet. 3. Settings. Their contents come in steps 8 and 9.

**"Math Lessons"** opens the nickname's page: nickname, "Back", the grade with left and right, the rating box (rating, lanterns,
points), "Each chapter with its answers, right and wrong…", then the Topics with their Lessons and Chapters. **Every grade, Topic and
chapter is open. Very important.** The numbering stays: Topic 1, Lesson 1.1, Chapter 1.1.1.

## What exists
- `src/ui/quiz.ts`: `showQuiz(host, entry, rnd?)` → `{ chapter, done, points, total, right[] }`, or null if the texts did not load. It
  loads the grade itself (`loadGrades`; a failed load rejects). `src/ui/theme.css`: colors, buttons, font. Exported from neither
  yet: the level lanterns and the right / not quite marks in `quiz.ts` (`lantern`, `mark`); export them for the chapter cards.
- `src/main.ts`, `src/ui/start.css`: the plain list of step 2, to be replaced.
- `src/ui/lantern-row.ts`: `lanternRow(halves)`, the 5 rating lanterns.
- `src/math/progress.ts`: people kept in `localStorage["dgm.math.v1"]` as `{ v: 1, people: [{ nick, age, done, block, gifts, gift }] }`;
  `loadPeople, addPerson, updatePerson, deletePerson, findPerson, nickProblem, parsePerson, NICK_MAX (12), GRADES, courseFor(age), adult`.
  Ages 5 to 13, and 14 for "14 or older". `done[chapter]` is the best result as a string: "101101", one digit per question.
- `src/math/records.ts`: `scoreOf(p)` → points, total, percent, halves (of the chapters done only), `gradeOf`, `gradeLine`, `chapterPoints`,
  `chapterState` ("done", "open", "locked"), `GRADE_NAMES`, `LEVELS`, `POINTS`.
- `src/math/play.ts`: `afterQuiz(p, result, kind)` keeps the better result; `offerFor` is only for the board game.
- Tests: `test/math-{progress,records,play,gifts}.test.ts` check today's rules (locks, names, gifts) and change with them.
- dgm's pages, to adapt: `docs/dgm/code/records-page.ts`, then `math-mode.ts` (`askAge`, `askNick`, `newNickname`, `confirmDelete` only).

## Proposed solution (Claude's; the owner confirms it at the start)
- **Files:** `src/ui/app.ts` (header, tabs), `src/ui/profiles.ts` (tab 1, lessons page), `src/ui/who.ts` (nickname, age, pet, delete), one CSS
  file, `src/render/art-pets.ts` (dog, cat and panda drawn as SVG by code, happy face; the moods come in step 8). Dialogs are native
  `<dialog>` elements, as the stop window in `quiz.ts`.
- **Saved data:** new names `aam.people.v1`, `aam.units.v1` and `aam.current.v1` (the profile in the header). A person gets
  `pet: "dog" | "cat" | "panda" | null` and `last: { chapter, done } | null`; `gifts` and `gift` go. No import of dgm's data: another app.
  Reading must survive broken or missing data, as `parsePeople` does now.
- **Everything open:** `chapterState` becomes "done" or "open"; `offerFor` and Math mode on / off (`mathOn`, `setMathOn`, `dropMathAsked`)
  go. The age only chooses the grade shown first; after that, the grade of the latest lesson.
- **Latest lesson:** set when a chapter starts (`done: false`), and when it ends (`done: true`, then the next chapter in course order is
  offered; after the last one of all, none). Until step 4 an unfinished quiz begins again. The card and the big button on
  tab 1 say "Continue" or "Next lesson" with the number and the name.
- **Header:** the current profile; tapping the nickname or the age changes it, tapping the circle changes the pet. Choosing a card in
  tab 1 makes it the current one. The ring is green until step 8.
- **Tabs 2 and 3** in this step: the pet's picture with a short line, and "Delete this nickname" in settings. Nothing that
  pretends to work.
- **Nickname words:** keep dgm's advice that it should not be the real name (children's privacy). No Mr. Lin speaking: "I" goes.
- Long lists: a grade has up to 300 chapters. Topics are folded (`<details>`), the one of the latest lesson open.
- `src/render/art.ts` brings the board pictures (`art-places`, `art-travel`, `art-modern`, `art-lantern`): take out what nothing uses.

## Done when
- `npm run typecheck`, the changed tests and `npm test` pass.
- Checked in the browser at 320 x 568, 360 x 700, 844 x 390 and 1280 x 800: nothing cut, buttons at least 44 px high, keyboard and
  screen reader names work, no console errors. New profile → lesson → result kept after a reload; two profiles kept apart; delete.
- `docs/PLAN.md` updated (state, notes), a short report with pictures, committed and pushed; then the owner's OK.
