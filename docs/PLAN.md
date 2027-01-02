# All Ages Math: the owner's decisions and the plan (30-31 Dec 2026)

A math test game for all ages, on the web, the Microsoft Store and Google Play. Its engine is Math mode of `dgm-game`,
imported from commit `272ba37`. No sign-in, no server, no ads, no real-money purchases, no music.

## What replaces dgm's rules
- **All open:** every grade, Topic and chapter can be taken at any time. Age only suggests a starting grade.
- **10 questions per chapter, from Grade 5 up** (Grades 5 to 8, Algebra 1, Algebra 2, Geometry): 3 easy (1 point), 3 medium (3), 3 hard (6),
  1 extra hard (10): 40 points.
- **Kindergarten and Grades 1 to 4 stay at 9 questions** (owner, 1 Jan 2027, replaces "6 questions"): the 6 of the maker and the automatic 3rd one
  per level. No extra hard question. Their introductions are rewritten and they get the audit: `docs/STEP6.md`, "Kindergarten to Grade 4".
- **Order of work** (owner, 1 Jan 2027): step 6 for Grade 5, then 6, 7, 8 and Algebra 1; then step 7, Algebra 2 and Geometry, also with 10 questions.
- **Two more courses:** Algebra 2 and Geometry, from the owner's Topic lists.
- **Longer texts:** the limit on sentences and letters is lifted (new font). Every existing text is rechecked for clear logic
  and meaning.
- **Long introductions** (owner, 31 Dec 2026; test players' main complaint about dgm was its short, basic introductions): each
  one is a full explanation on a scrolling page, with examples and pedagogical explanatory methods. The "Read introduction"
  button stays in every exercise, as in dgm. Written in step 6. **No limit on length** for
  introductions, questions and word problems either; they must fit the age and be strongly based on pedagogy.
- **Way of working in step 6** (owner, 31 Dec 2026): a whole Topic alone, then a short report, no texts shown in the chat; merge only
  whole Topics on the owner's word; the long tests only after a full grade.
- **Audit after each grade** (owner, 1 Jan 2027), for every grade and course, also Kindergarten to Grade 4 and the new ones: beside the long check, the whole grade is read once more for what no test covers: grammar,
  language that fits the grade, a clear worked example in every introduction, logic, stories, pedagogy. The list: `docs/STEP6.md`, "Audit after each grade".
- **No Mr. Lin** or other instructor, no board game, robots, Bonus cards or areas.
- **Pet instead of Gifts.**
- **Kept:** the numbering (Topic 1, Lesson 1.1, Chapter 1.1.1), the lanterns (word and pictures), nickname and age, the
  rating, best results.

## Design
- **Font:** a standard one with very clear numbers, as small as still reads well on small devices.
- **Fractions:** stacked vertically; if one cannot be, the fraction of a mixed number stays smaller than its whole number.
- **Colors:** neutral blue, a background gradient from lightest at the top to darkest at the bottom; bars and buttons in blues.
- **Feedback:** very rewarding celebrations for right answers, encouraging and supportive for wrong ones, built on sound
  psychology and pedagogy. Biggest at the end of a quiz, shorter per answer; effort is praised, too. Can be reduced.
- **Sounds:** dgm's effects, no music.

## Screens
- **Header, row 1:** a circle on the left (choose a pet: dog, cat or panda; then the pet's picture, the ring from red to green
  for its happiness), the nickname on the right. **Row 2:** the age.
- **Tab 1, profiles:** as dgm's Math Quizzes page. Per nickname: grade, rating, lanterns, points, "Math Lessons", "Pet", and the
  latest lesson (the one left in the middle; if it was finished, the next one). "Math Lessons" opens the profile page: Back, the rating
  box, the grade and under it the Topic, each with left and right and a name that opens the list of all (a Topic says how many
  chapters are done), the big chapter cards of that one Topic, "Next Topic". All open.
- **The age is asked** (owner, 31 Dec 2026), not the grade: grades differ from country to country.
- **Tab 2, pet:** its needs bars and the shop.
- **Tab 3, settings:** transfer, sound, alerts, reduced motion, delete profile, copyright, privacy.

## Pet
- 5 or 6 needs. Some need only time (petting), others things bought with points (food).
- Pictures (photos made with AI, from the owner) and the ring by happiness: 0-24% sad, red; 25-69% normal, blue;
  70-100% happy, green. Still pictures, no GIFs. Always happy and green until step 8.
- It never dies and never blames the child; basic food is always free.
- About 60 items (food, toys, decorations), unlocked as points grow. dgm's gift pictures (`src/render/gifts/`) are reused where they fit.
- Total points only grow and unlock items; a separate balance is spent in the shop.
- **Android alert** when a need falls under 25%: off until a grown-up turns it on, at most one a day, none at night, kind words.

## Transfer to a new device
A link and a QR code that opens the same link. The progress is in the part of the link after `#`, which is not sent to a server.
A very full profile may need two codes. dgm's first design: `docs/prompts/MathMode.md` section 7.

## Steps
| Step | What | State |
|---|---|---|
| 1 | Import the math part of dgm and run its tests | done |
| 2 | New look: font, blues, stacked fractions, quiz screen | done, design approved by the owner (31 Dec 2026) |
| 3 | Header, three tabs, profiles, everything open, latest lesson | done, approved by the owner (31 Dec 2026) |
| 4 | The 10-question system (9 now, the extra hard one per grade in step 6); unfinished quizzes are saved | done, approved 31 Dec 2026: `docs/STEP4.md` |
| 5 | Celebrations and encouragement | done, approved 31 Dec 2026 |
| 6 | Content, Grades 5 to 8 and Algebra 1, grade by grade: 4 more questions per chapter (a 3rd one per level and the extra hard one), new types where the 3rd question repeats, every text rechecked and every introduction rewritten long, in one pass | done: Grades 5 to 8 and Algebra 1 audited and merged (1 Jan 2027); next step 7; `docs/STEP6.md` |
| 7 | Algebra 2 and Geometry, with 10 questions per chapter, too, and the audit (the owner sends the Topic lists); Topic by Topic, each with plan and OK; no long checks | Algebra 2: Topics 1 to 11 written, awaiting the owner’s next step; `docs/STEP7.md` |
| 7b | Kindergarten to Grade 4: new introductions and the audit; 9 questions, no extra hard one. Order: Grade 4, 3, 2, 1, Kindergarten | |
| 8 | Pet | |
| 9 | Settings and transfer | |
| 10 | Android and Windows apps, final Teacher Approved check | |

## Notes from step 1
- dgm's screens, legal pages and store documents are in `docs/dgm/` to read; its `README.md` says which file belongs to which
  step, and what was not copied.
- dgm's memory notes named in `docs/prompts/` are not in this repository.

## Notes from step 2
- Font: Source Sans 3 (free, OFL), packed with the app: narrow, clear digits, and it has every math sign the texts use.
  Text is 17 px on phones, 18.5 px on tablets, 20 px on big screens. Colors and font: `src/ui/theme.css`.
- `src/ui/math-text.ts` turns the texts into HTML (fractions, roots, exponents). In the texts a fraction stays `3/4`, a group
  `(x + 1)/2`; words and units with a slash (km/h, input/output) stay on the line. An exponent's fraction stays on one line.
- `src/ui/quiz.ts`: pages scroll, so a text can be as long as it needs; "Read introduction" is on the board, on every question
  and on every correction. The number of questions comes from the chapter (step 4 adds the extra hard level).
- Full check of every grade (`MATH_ALL=1 npm test`): about 90 minutes. Last run 1 Jan 2027, after Grade 7. Next only when **all** grades are done (Algebra 2,
  Geometry and Kindergarten to Grade 4 included), never in between (owner, 1 Jan 2027); until then each
  new grade is tested alone (`CLAUDE.md`, "Checks"). The run of 31 Dec 2026:
  no wrong question; 8 grades ran past the old 20-minute limit (now 2 hours).
- Layout check of step 2: every question of every chapter opened at 4 screen sizes with Playwright on the dev server (`import()` of
  `/src/ui/quiz.ts` in the page, about 2 minutes per size). Nothing cut; about 3% of the questions scroll at 360 x 700.

## Notes from step 3
- `src/ui/app.ts`: header and tabs; `profiles.ts`: the nicknames, "Math Lessons", `takeLesson` (opens a quiz and keeps its result); `who.ts`:
  the dialogs (nickname, age, pet, delete) and the pets' pictures; `app.css`. Saved data: `aam.people.v1`, `aam.current.v1`, `aam.units.v1`.
- `src/math/play.ts` `nextLesson`: "first", "continue" or "next". It follows the latest chapter, also one taken again from an older Topic.
- 14 or older starts at Grade 8 (dgm: Grade 8 and Algebra 1 side by side); everything is open, so Algebra 1 is one tap away.
- Pets' pictures: 3 per pet (`cat-happy`, `cat-normal`, `cat-sad`, 1024 x 1024, transparent) in `tools/pets/originals/`; after a change run
  `python3 tools/pets/make-pets.py`. A pet without pictures is not offered.
- dgm's 55 gifts (`src/math/gifts.ts`, `src/render/gifts/`) are kept for the shop; the app does not use them yet.

## Notes from step 4
- **Never the word "quiz" for the player** (owner, 31 Dec 2026): "lesson" or "test"; `test/math-ten.test.ts` checks every screen and chapter.
- **`test/math-sane.test.ts`** (owner, 31 Dec 2026: "check all generators for repeated answers and other wrong or inappropriate behavior"):
  with a calculator of its own, the answer is right and no other option is right too, no two options look the same, no unsuitable
  word, no broken number or text. New question makers, also the extra hard ones of step 6, go through it by themselves;
  `SANE_GRADE=g5 SANE_RUNS=60 npx vitest run test/math-sane.test.ts` looks harder at one grade.
- Names of angles use no vowels (Grade 4, Topic 15): three random letters once gave "angle GUN".
- `quizFor(ch, seed)` in `course.ts` makes the whole quiz from the maker's 6 (`questionsFor`, unchanged). The makers of Kindergarten
  sometimes repeat a question at another level: `quizFor` leaves it out and takes a new one. Checked in 435,030 quizzes: none twice.
- **Step 6 writes its questions here:** `extra` (the extra hard one; the chapter also gets `"extra": true` in `data/math/course.json`)
  and `third` (a level's own 3rd question) of a `GkChapter`, both also in `us`. Kindergarten's are in `src/math/gk/third.ts` (21
  chapters whose maker has too few), Grade 1's in `g1/t03.ts` (3.3.2, 3.3.3). All use voice clips that exist. Sample of the extra hard: `evExtra`, `g5/t01.ts`.
- A result is 9 or 10 digits. A chapter that gets its extra hard question later keeps an old result of 30 until it is taken again.
- Saved per nickname: `open[chapter] = { seed, units, picks, marks, key }`; saved when the first question is opened and after every
  answer. `marks` (right or wrong) lets the card show them without making the quiz. When `key` no longer fits, the quiz starts again.
- The units can be changed on the introduction until the first answer.

## Notes from step 5
- Words: `src/math/praise.ts`, by age (up to 7, 8 to 12, 13 or older). Praise is for effort and must be true for the result;
  `test/math-praise.test.ts` checks it for every possible result. A row of right answers counts from when the lesson was opened.
- Drawing: `src/ui/celebrate.ts` (one canvas; sparks, fireworks, rising lanterns when all is right). No flashing: bursts at least
  0.4 s apart, nothing fills the screen. A tap skips the end.
- Sounds: `src/ui/sound.ts` (good, six, jump-up, tap, win; never `bad.mp3`, no music), silent while a question is read aloud.
- Settings (`src/ui/settings.ts`, key `aam.settings.v1`): "Sounds" and "Celebrations: Full or Small". Small, or a device that asks
  for less motion: no sparks, no fireworks, no counting; the words and sounds stay. Step 9 adds the rest.
- Pet reactions are for step 8.
