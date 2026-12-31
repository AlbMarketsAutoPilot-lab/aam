// The lessons: which one comes next, and what is kept after a quiz. No DOM.
import { COURSE, type ChapterEntry } from "./course";
import { gradeForAge, nextBlock, type MathPerson } from "./progress";
import { chapterPoints } from "./records";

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

/** A quiz's result: its chapter, whether all 6 were answered, right or wrong per question in the chapter's order. */
export interface Played {
  chapter: string;
  done: boolean;
  right: (boolean | null)[];
}

/** The person after a quiz: a finished quiz keeps right or wrong per question (a chapter's best result), is the latest
 * lesson, and a word or idea chapter moves on to its next block; a quiz not finished keeps nothing. */
export function afterQuiz(p: MathPerson, r: Played, kind: "number" | "words"): MathPerson {
  if (!r.done || r.right.length !== 6 || r.right.some((x) => x === null)) return p;
  // the best result counts (owner, 30 Nov 2026): a chapter taken again keeps the better of its two results (a tie keeps
  // the earlier one), so a retry can raise a chapter up to 20 points but never adds more
  const now = r.right.map((x) => (x ? "1" : "0")).join(""), before = p.done[r.chapter];
  const done = before !== undefined && chapterPoints(now) <= chapterPoints(before) ? p.done : { ...p.done, [r.chapter]: now };
  const block = kind === "words" ? { ...p.block, [r.chapter]: nextBlock(p, r.chapter) } : p.block;
  return { ...p, done, block, last: { chapter: r.chapter, done: true } };
}
