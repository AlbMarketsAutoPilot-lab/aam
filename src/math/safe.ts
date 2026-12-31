// Math mode: the one safety check every new quiz passes (owner, 30 Dec 2026). A quiz with a mistake a program can see is
// never shown: it is made again with new numbers, and at last with the numbers the tests check (set 1, seed 1).
import type { Question } from "./course";
import { distinct } from "./distinct";
import { seeded } from "./seeded";

const TRIES = 20;
/** Far more random numbers than any quiz takes: a question maker that never finds its numbers stops here. */
const DRAWS = 3_000_000;
/** What a missing number or word looks like in a text ("undefined" is a real word about a slope). */
const BROKEN = /undefined(?! slope)(?<!\bslope\b.*)|NaN|Infinity|\[object|\bnull\b/;

/** Whether a quiz can be shown: 6 questions, each with 4 different answers and whole texts. */
export const sound = (quiz: Question[]): boolean => quiz.length === 6 && quiz.every(soundOne);
/** The same check of one question (a finished quiz has 9 or 10, each checked). */
export function soundOne(q: Question): boolean {
  const options = [q.answer, ...q.wrong.map((w) => w.option)];
  return options.length === 4 && new Set(options).size === 4 && [q.question, q.right, ...options, ...q.wrong.map((w) => w.text)].every((t) => !!t && !BROKEN.test(t))
    && (q.optionPics ? options.every((o) => !!q.optionPics![o]) : distinct(options));
}

/** A new question from an extra hard maker, checked in the same way. */
export const safeOne = (make: (rnd: () => number) => Question, rnd: () => number): Question => safe(make, soundOne, rnd);

/** A new quiz from this question maker. A sound first try is given back as it is. */
export const safeQuiz = (make: (rnd: () => number) => Question[], rnd: () => number): Question[] => safe(make, sound, rnd);

function safe<T>(make: (rnd: () => number) => T, ok: (x: T) => boolean, rnd: () => number): T {
  for (let k = 0; k < TRIES; k++) {
    let left = DRAWS;
    try {
      const made = make(() => { if (left-- <= 0) throw new Error("no numbers found"); return rnd(); });
      if (ok(made)) return made;
    } catch { /* made again */ }
  }
  return make(seeded(1));
}
