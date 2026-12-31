// The lessons: which one comes next, and what is kept after a quiz. No DOM.
import { COURSE, type ChapterEntry } from "./course";
import { gradeForAge, nextBlock, type MathPerson } from "./progress";
import { chapterPoints } from "./records";
import type { OpenQuiz } from "./progress";

/** The lesson to offer: the one left in the middle ("continue"); after a finished one, the next in course order ("next");
 * for a new nickname, the first of the grade its age suggests ("first"). Null after the last one of all. */
export function nextLesson(p: MathPerson, course: ChapterEntry[] = COURSE): { entry: ChapterEntry; how: "first" | "continue" | "next" } | null {
  const i = p.last ? course.findIndex((e) => e.id === p.last!.chapter) : -1;
  if (i >= 0 && !p.last!.done) return { entry: course[i], how: "continue" };
  if (i >= 0) return course[i + 1] ? { entry: course[i + 1], how: "next" } : null;
  const first = course.find((e) => e.grade.id === gradeForAge(p.age));
  return first ? { entry: first, how: "first" } : null;
}

/** The person when a chapter starts: it is the latest lesson, not finished yet. */
export const startLesson = (p: MathPerson, chapter: string): MathPerson => ({ ...p, last: { chapter, done: false } });

/** The person with an unfinished quiz as it stands now. */
export const keepOpen = (p: MathPerson, chapter: string, o: OpenQuiz): MathPerson => ({ ...p, open: { ...p.open, [chapter]: o } });

/** A quiz's result: its chapter, whether all were answered, right or wrong per question in the chapter's order. */
export interface Played {
  chapter: string;
  done: boolean;
  right: (boolean | null)[];
}

/** The person after a quiz: a finished quiz keeps right or wrong per question (a chapter's best result), is the latest
 * lesson and no longer open, and a word or idea chapter moves on to its next block; a quiz not finished
 * gives no points (`keepOpen` saves its answers). */
export function afterQuiz(p: MathPerson, r: Played, kind: "number" | "words"): MathPerson {
  if (!r.done || (r.right.length !== 9 && r.right.length !== 10) || r.right.some((x) => x === null)) return p;
  // the best result counts (owner, 30 Nov 2026): a chapter taken again keeps the better of its two results (a tie keeps
  // the earlier one), so a retry can raise a chapter up to its total but never adds more
  const now = r.right.map((x) => (x ? "1" : "0")).join(""), before = p.done[r.chapter];
  const done = before !== undefined && chapterPoints(now) <= chapterPoints(before) ? p.done : { ...p.done, [r.chapter]: now };
  const block = kind === "words" ? { ...p.block, [r.chapter]: nextBlock(p, r.chapter) } : p.block;
  const open = { ...p.open };
  delete open[r.chapter];
  return { ...p, done, block, open, last: { chapter: r.chapter, done: true } };
}
