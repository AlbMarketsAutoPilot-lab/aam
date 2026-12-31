// The words after an answer and at the end of a lesson (step 5, owner's OK 31 Dec 2026). Praise is for what the person did
// (tried, went on, got better), never for being clever, and it is always true: it is worked out from the answers. No DOM.
import type { Level } from "./course";
import { chapterPoints, levelsOf } from "./records";

/** Simpler words up to 7, calm ones from 13 on. */
type Tone = "young" | "middle" | "teen";
export const toneOf = (age: number): Tone => (age <= 7 ? "young" : age >= 13 ? "teen" : "middle");

const RIGHT: Record<Tone, string[]> = {
  young: ["Right!", "Yes!", "You found it!", "That's it!"],
  middle: ["Right!", "Yes, that's it!", "Correct!", "You worked it out!"],
  teen: ["Correct.", "That's right.", "Right.", "Yes, correct."],
};
const WRONG: Record<Tone, string[]> = {
  young: ["Let's look at it together.", "Trying helps you learn.", "Now you can see how it works."],
  middle: ["Let's see how it works.", "Mistakes show us what to learn next.", "Take your time and look at the steps."],
  teen: ["Here is how it works.", "It is worth a second look.", "Compare your answer with the steps."],
};
const WORDS: Record<Tone, { extra: string; again: string; row: (n: number) => string; hard: string }> = {
  young: { extra: "You solved the extra hard one!", again: "You kept going, and it worked!", row: (n) => `${n} right in a row!`, hard: "That was a hard one!" },
  middle: { extra: "You solved the extra hard question!", again: "You kept going, and it worked!", row: (n) => `${n} right answers in a row!`, hard: "That was a hard question, and you solved it." },
  teen: { extra: "You solved the extra hard question.", again: "You kept going, and it worked.", row: (n) => `${n} right answers in a row.`, hard: "That was a hard question. Solid work." },
};
const pick = (list: string[], n: number) => list[((n % list.length) + list.length) % list.length];

/** After a right answer. `history`: every answer given since the lesson was opened, this one last; `n` changes the words. */
export function rightWords(age: number, level: Level, history: boolean[], n: number): { lead: string; line: string } {
  const t = toneOf(age), w = WORDS[t], row = history.length - 1 - history.lastIndexOf(false);
  const line = level === "extra" ? w.extra : history.at(-2) === false ? w.again : row > 0 && row % 3 === 0 ? w.row(row) : level === "hard" ? w.hard : "";
  return { lead: pick(RIGHT[t], n), line };
}

/** After a wrong answer; the correction stands under it. */
export const wrongWords = (age: number, n: number): string => pick(WRONG[toneOf(age)], n);

export interface EndWords {
  title: string;
  line: string;
  /** How big the celebration is, 1 to 3; 4: all right. Every finished lesson has one. */
  size: 1 | 2 | 3 | 4;
}

/** At the end. `marks`: right or wrong per question ("110111010"); `before`: the best result until now. */
export function endWords(age: number, marks: string, before?: string): EndWords {
  const n = marks.length, right = [...marks].filter((c) => c === "1").length, t = toneOf(age), dot = t === "teen" ? "." : "!";
  const hard = (s: string) => levelsOf(s.length).filter((l, i) => l === "hard" && s[i] === "1").length;
  const now = chapterPoints(marks), old = before === undefined ? null : chapterPoints(before), title = `Lesson complete${dot}`;
  if (right === n) return { title: `All ${n} right${dot}`, line: t === "young" ? "Every lantern is lit!" : `Every question solved, the hard ones too${dot}`, size: 4 };
  const size = right * 3 >= n * 2 ? 3 : right * 3 >= n ? 2 : 1;
  const line = old !== null && now > old ? `A new best result${dot} It was ${old} before, and now it is ${now}.`
    : before !== undefined && hard(marks) > hard(before) ? `You solved more hard questions than in your best result${dot}`
    : old !== null && now === old && now > 0 ? `You reached your best result again${dot}`
    : hard(marks) === 3 ? `You solved all 3 hard questions${dot}`
    : size === 3 ? "You stayed with it, and most answers are right."
    : size === 2 ? `You worked through all ${n} questions. That takes patience.`
    : `You finished all ${n} questions. Practice makes the next time easier.`;
  return { title, line, size };
}
