// The Records (M6, owner 29 Nov 2026): points per nickname and the lantern rating (5 lanterns, 20% each, half = 10%,
// rounded to the nearest half lantern).
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { COURSE } from "../src/math/course";
import { GRADE_NAMES, chapterPoints, chapterState, chapterTotal, countOf, gradeOf, halvesLit, levelsOf, scoreOf } from "../src/math/records";
import { GRADES } from "../src/math/progress";
import type { MathPerson } from "../src/math/progress";
import { lanternLabel } from "../src/ui/lantern-row";

const person = (done: Record<string, string>): MathPerson => ({ nick: "Tiger", age: 10, done, block: {}, open: {}, pet: null, last: null });

describe("the Records", () => {
  it("a chapter's points: easy 1, medium 3, hard 6: 30 in all, 40 with the extra hard one", () => {
    expect([chapterTotal("000000000"), chapterTotal("0000000000")]).toEqual([30, 40]);
    expect(levelsOf(10)).toEqual(["easy", "easy", "easy", "medium", "medium", "medium", "hard", "hard", "hard", "extra"]);
    expect([countOf(COURSE.find((e) => e.id === "g5-1.1.1")!), countOf(COURSE.find((e) => e.id === "g1-1.1.1")!)]).toEqual([10, 9]);
    expect(chapterPoints("111111111")).toBe(30);
    expect(chapterPoints("1111111111")).toBe(40);
    expect(chapterPoints("101101110")).toBe(20);
    expect(chapterPoints("0000000000")).toBe(0);
  });
  it("every chapter file keeps its questions in the order 2 easy, 2 medium, 2 hard", () => {
    for (const e of COURSE.filter((c) => c.file)) {
      const ch = JSON.parse(fs.readFileSync(new URL(`../data/math/${e.file}`, import.meta.url), "utf8"));
      for (const s of ch.sets) expect(s.questions.map((q: { level: string }) => q.level)).toEqual(["easy", "easy", "medium", "medium", "hard", "hard"]);
    }
  });
  it("lanterns: 20% each, a half lantern 10%, rounded to the nearest half", () => {
    expect([0, 1, 2, 6, 13, 14, 19, 20].map((p) => halvesLit(p, 20))).toEqual([0, 1, 1, 3, 7, 7, 10, 10]);
    expect(halvesLit(0, 0)).toBe(0);
    expect(halvesLit(42, 60)).toBe(7); // 70% = 3½
  });
  it("the label for screen readers", () => {
    expect([0, 1, 7, 10].map(lanternLabel)).toEqual(["0 of 5 lanterns lit", "½ of 5 lanterns lit", "3½ of 5 lanterns lit", "5 of 5 lanterns lit"]);
  });
  it("a nickname's score: the chapters done in course order; none done, no lantern", () => {
    const s = scoreOf(person({ "g5-1.1.3": "101101110", "g5-1.1.1": "1111111111", "g9-9.9.9": "111111111" }));
    expect(s.chapters.map((c) => c.entry.id)).toEqual(["g5-1.1.1", "g5-1.1.3"]);
    expect([s.points, s.total, s.percent, s.halves]).toEqual([60, 70, 86, 9]);
    expect(scoreOf(person({ "g5-1.1.1": "1111110000", "g5-1.1.2": "111111111", "g5-1.1.3": "111000000" }))).toMatchObject({ points: 45, total: 100, percent: 45, halves: 5 });
    expect(scoreOf(person({}))).toMatchObject({ points: 0, total: 0, percent: 0, halves: 0, chapters: [] });
  });
  it("the grade shown first: the latest lesson's, else the one the age suggests", () => {
    expect([5, 10, 14].map((age) => gradeOf({ ...person({}), age }))).toEqual(["gk", "g5", "g8"]);
    expect(gradeOf({ ...person({}), last: { chapter: "g2-1.1.1", done: false } })).toBe("g2");
    expect(gradeOf({ ...person({}), last: { chapter: COURSE.filter((e) => e.grade.id === "g5").pop()!.id, done: true } })).toBe("g6");
    expect(GRADES.every((g) => GRADE_NAMES[g])).toBe(true);
  });
  it("every chapter of every grade is open to every age", () => {
    for (const age of [5, 10, 14]) expect(COURSE.every((e) => chapterState({ ...person({}), age }, e) === "open")).toBe(true);
    expect(chapterState(person({ "g5-1.1.1": "0000000000" }), COURSE.find((e) => e.id === "g5-1.1.1")!)).toBe("done");
  });
});
