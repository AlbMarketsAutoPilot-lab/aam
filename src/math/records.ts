// Per nickname, the math points and the lantern rating, worked out from what is kept (right or wrong per question of each
// chapter done). No DOM.
import { COURSE, type ChapterEntry, type Level } from "./course";
import { gradeForAge, type MathPerson } from "./progress";
import { nextLesson } from "./play";

/** The levels of a chapter's questions, always in this order: 3 easy, 3 medium, 3 hard, then the extra hard one where the
 * chapter has it (a quiz or result of 10). */
const ORDER: Level[] = ["easy", "easy", "easy", "medium", "medium", "medium", "hard", "hard", "hard", "extra"];
export const levelsOf = (questions: number): Level[] => ORDER.slice(0, questions);
/** How many questions a chapter has now. */
export const countOf = (e: ChapterEntry): number => (e.extra ? 10 : 9);
export const LEVEL_NAMES: Record<Level, string> = { easy: "Easy", medium: "Medium", hard: "Hard", extra: "Extra hard" };
export const POINTS: Record<Level, number> = { easy: 1, medium: 3, hard: 6, extra: 10 };
/** The points in all of a chapter done, from its right/wrong string: 30, or 40 with the extra hard question. */
export const chapterTotal = (done: string): number => levelsOf(done.length).reduce((a, l) => a + POINTS[l], 0);

/** The points of a chapter done, from its right/wrong string ("101101110" = 20). */
export const chapterPoints = (done: string): number => levelsOf(done.length).reduce((a, l, i) => a + (done[i] === "1" ? POINTS[l] : 0), 0);

/**
 * The lanterns lit, in half lanterns (0–10), from the share of all points won (owner, 29 Nov 2026): each lantern is 20%,
 * a half lantern 10%, rounded to the nearest half lantern (65% = 3½, 95% = 5).
 */
export const halvesLit = (points: number, total: number): number => (total > 0 ? Math.round((points * 10) / total) : 0);

export interface Score {
  points: number;
  total: number;
  /** The share of all points won, in whole % ("Rating: 73%"; owner, 29 Nov 2026). */
  percent: number;
  /** Half lanterns lit (0–10). */
  halves: number;
  /** The chapters done, in course order, with their right/wrong string. */
  chapters: { entry: ChapterEntry; done: string; points: number }[];
}

/** A nickname's points and lanterns. Chapters no longer in the course are left out. */
export function scoreOf(p: MathPerson, course: ChapterEntry[] = COURSE): Score {
  const chapters = course.filter((e) => e.id in p.done).map((entry) => ({ entry, done: p.done[entry.id], points: chapterPoints(p.done[entry.id]) }));
  const points = chapters.reduce((a, c) => a + c.points, 0), total = chapters.reduce((a, c) => a + chapterTotal(c.done), 0);
  return { points, total, percent: total > 0 ? Math.round((points * 100) / total) : 0, halves: halvesLit(points, total), chapters };
}

/** The grades' names as the game shows them (owner, 30 Nov 2026: as in the course). */
export const GRADE_NAMES: Record<string, string> = {
  gk: "Kindergarten", g1: "Grade 1", g2: "Grade 2", g3: "Grade 3", g4: "Grade 4", g5: "Grade 5", g6: "Grade 6", g7: "Grade 7",
  g8: "Grade 8", alg1: "Algebra 1", alg2: "Algebra 2",
};

/** The grade to show first: the one of the next lesson, else the one the age suggests. */
export const gradeOf = (p: MathPerson, course: ChapterEntry[] = COURSE): string => nextLesson(p, course)?.entry.grade.id ?? gradeForAge(p.age);

/** Every chapter is open; a chapter done can be taken again (the best result is kept). */
export const chapterState = (p: MathPerson, e: ChapterEntry): "done" | "open" => (e.id in p.done ? "done" : "open");
