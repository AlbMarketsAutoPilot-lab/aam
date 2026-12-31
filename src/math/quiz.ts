// Math mode, one quiz (docs/prompts/MathMode.md §4, owner 29 Nov 2026): 9 or 10 questions picked in any order, 4 options each;
// an answer is taken at once and a correction closes at once (owner, 16 Dec 2026: the 15-second wait is removed, math
// is never forced; no timer, no time limit: only the person closes anything). Valid = all answered, right or wrong; unanswered
// questions count as wrong. No DOM, no game engine: the quiz screen (src/ui/quiz.ts) drives it.
import { quizFor, type Chapter, type Question } from "./course";
import type { OpenQuiz } from "./progress";
import { seeded } from "./seeded";

export type Outcome = "right" | "wrong";

export interface Slot {
  q: Question;
  /** The 4 options, in the order shown (shuffled once). */
  options: string[];
  /** null while not answered. */
  right: boolean | null;
  picked?: string;
}

export class Quiz {
  readonly slots: Slot[];
  private open = -1;

  /** `questions`: the quiz's questions (`quizFor` in course.ts). */
  constructor(readonly chapter: Chapter, questions: Question[], rnd: () => number = Math.random) {
    // small whole numbers (Kindergarten, M9) are shown in counting order, like a number line; everything else shuffled
    this.slots = questions.map((q) => {
      const opts = [q.answer, ...q.wrong.map((w) => w.option)];
      return { q, options: !q.shuffle && opts.every((o) => /^\d{1,2}$/.test(o)) ? opts.sort((a, b) => Number(a) - Number(b)) : shuffle(opts, rnd), right: null };
    });
  }

  get total(): number { return this.slots.reduce((a, s) => a + s.q.points, 0); }
  get points(): number { return this.slots.reduce((a, s) => a + (s.right ? s.q.points : 0), 0); }
  get rightCount(): number { return this.slots.filter((s) => s.right).length; }
  get answered(): number { return this.slots.filter((s) => s.right !== null).length; }
  /** All answered: the quiz counts. */
  get done(): boolean { return this.answered === this.slots.length; }

  /** The option picked per question, by its place ("-": not answered), and right or wrong per question. */
  get picks(): string { return this.slots.map((s) => (s.right === null ? "-" : s.options.indexOf(s.picked!))).join(""); }
  get marks(): string { return this.slots.map((s) => (s.right === null ? "-" : Number(s.right))).join(""); }
  /** A short hash (FNV-1a) of what the questions show and ask: another one means other questions. */
  get key(): string {
    let h = 0x811c9dc5;
    for (const c of JSON.stringify(this.slots.map(({ q, options }) => [q.level, q.question, q.answer, options, q.pic, q.optionPics]))) h = Math.imul(h ^ c.codePointAt(0)!, 0x01000193);
    return (h >>> 0).toString(36);
  }

  /** The person opens a question (not one already answered). */
  ask(i: number): void {
    if (this.slots[i].right !== null) throw new Error("already answered");
    this.open = i;
  }

  /** A tap on an option of the open question. */
  answer(option: string): Outcome {
    const s = this.slots[this.open];
    if (!s || s.right !== null) throw new Error("no open question");
    s.picked = option;
    s.right = option === s.q.answer;
    this.open = -1;
    return s.right ? "right" : "wrong";
  }
}

/** A quiz made from its seed: the same seed, the same questions with the same order of options. */
export const seededQuiz = (ch: Chapter, seed: number, block?: number): Quiz => new Quiz(ch, quizFor(ch, seed, block), seeded(~seed));
export const newSeed = (): number => Math.floor(Math.random() * 2 ** 31);

/** The saved quiz with its answers given again; null when its questions are no longer the same. `ch`: in the saved units. */
export function restoreQuiz(ch: Chapter, o: OpenQuiz): Quiz | null {
  const quiz = seededQuiz(ch, o.seed);
  if (quiz.key !== o.key || quiz.slots.length !== o.picks.length) return null;
  [...o.picks].forEach((c, i) => { if (c !== "-") { quiz.ask(i); quiz.answer(quiz.slots[i].options[Number(c)]); } });
  return quiz;
}

function shuffle<T>(a: T[], rnd: () => number): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
