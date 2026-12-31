// The lessons: which one comes next, and what a quiz keeps.
import { describe, expect, it } from "vitest";
import { COURSE, questionsFor, type Chapter } from "../src/math/course";
import { afterQuiz, keepOpen, nextLesson, startLesson } from "../src/math/play";
import type { MathPerson } from "../src/math/progress";

const person = (age: number, done: Record<string, string> = {}): MathPerson => ({ nick: "Tiger", age, done, block: {}, open: {}, pet: null, last: null });
const SAMPLE = "g5-1.1.3";

describe("the latest lesson", () => {
  const next = (p: MathPerson) => { const n = nextLesson(p); return n && [n.entry.id, n.how]; };
  it("a new nickname: the first chapter of the grade its age suggests", () => {
    expect([5, 10, 13, 14].map((age) => next(person(age)))).toEqual([["gk-1.1.1", "first"], ["g5-1.1.1", "first"], ["g8-1.1.1", "first"], ["g8-1.1.1", "first"]]);
  });
  it("a lesson left in the middle is offered again, whatever the age", () => {
    expect(next(startLesson(person(10), "alg1-1.1.2"))).toEqual(["alg1-1.1.2", "continue"]);
  });
  it("a finished one: the next in course order, into the next Lesson, Topic and grade; after the last, none", () => {
    const i = COURSE.findIndex((e) => e.grade.id === "g6"), after = (id: string) => next({ ...person(10), last: { chapter: id, done: true } });
    expect(after(SAMPLE)).toEqual(["g5-1.1.4", "next"]);
    expect(after("g5-1.1.4")).toEqual(["g5-1.2.1", "next"]);
    expect(after(COURSE[i - 1].id)).toEqual(["g6-1.1.1", "next"]);
    expect(after(COURSE[COURSE.length - 1].id)).toBeNull();
  });
  it("a chapter no longer in the course: as for a new nickname", () => {
    expect(next({ ...person(10), last: { chapter: "g5-99.9.9", done: true } })).toEqual(["g5-1.1.1", "first"]);
  });
  it("a finished quiz makes its chapter the finished one; a stopped quiz leaves it to continue", () => {
    const p = startLesson(person(10), SAMPLE), r = Array(9).fill(true);
    expect(afterQuiz(p, { chapter: SAMPLE, done: true, right: r }, "number").last).toEqual({ chapter: SAMPLE, done: true });
    expect(afterQuiz(p, { chapter: SAMPLE, done: false, right: r }, "number").last).toEqual({ chapter: SAMPLE, done: false });
  });
});

describe("what a quiz keeps", () => {
  const played = (done: boolean, right: (boolean | null)[]) => ({ chapter: SAMPLE, done, right });
  it("a finished quiz: right or wrong per question, in the chapter's order", () => {
    const p = afterQuiz(person(10), played(true, [true, false, true, true, false, true, true, true, false]), "number");
    expect(p.done).toEqual({ [SAMPLE]: "101101110" });
    expect(p.block).toEqual({});
  });
  it("the best result counts (owner, 30 Nov 2026): a better retry replaces it, a worse or equal one does not", () => {
    const was = person(10, { [SAMPLE]: "101101110" }); // 20 points
    expect(afterQuiz(was, played(true, Array(9).fill(true)), "number").done).toEqual({ [SAMPLE]: "111111111" });
    expect(afterQuiz(was, played(true, [true, ...Array(8).fill(false)]), "number").done).toEqual({ [SAMPLE]: "101101110" });
    expect(afterQuiz(was, played(true, [false, true, true, true, false, true, true, false, true]), "number").done).toEqual({ [SAMPLE]: "101101110" }); // 20 too
  });
  it("a quiz dismissed before its last answer keeps nothing", () => {
    const p = person(10);
    expect(afterQuiz(p, played(false, [true, false, true, null, null, null, null, null, null]), "number")).toBe(p);
    expect(afterQuiz(p, played(true, [true, false, true, null, true, true, true, true, true]), "number")).toBe(p);
  });
  it("10 questions where the chapter has the extra hard one; no other number counts", () => {
    expect(afterQuiz(person(10), played(true, Array(10).fill(true)), "number").done).toEqual({ [SAMPLE]: "1111111111" });
    expect(afterQuiz(person(10), played(true, Array(6).fill(true)), "number").done).toEqual({});
  });
  it("several unfinished quizzes are kept; a finished one leaves them", () => {
    const o = { seed: 7, units: "metric" as const, picks: "0--------", marks: "1--------", key: "abc" };
    const p = keepOpen(keepOpen(person(10), SAMPLE, o), "g5-1.1.4", o);
    expect(Object.keys(p.open)).toEqual([SAMPLE, "g5-1.1.4"]);
    expect(p.done).toEqual({});
    expect(Object.keys(afterQuiz(p, played(true, Array(9).fill(true)), "number").open)).toEqual(["g5-1.1.4"]);
  });
  it("a word or idea chapter moves on to its next block (after 5, block 1)", () => {
    const nine = Array(9).fill(true);
    const a = afterQuiz(person(10), { chapter: "g5-99.1.1", done: true, right: nine }, "words");
    expect(a.block).toEqual({ "g5-99.1.1": 2 });
    const b = afterQuiz({ ...person(10), block: { "g5-99.1.1": 5 } }, { chapter: "g5-99.1.1", done: true, right: nine }, "words");
    expect(b.block).toEqual({ "g5-99.1.1": 1 });
  });
  it("a word or idea chapter gives the questions of the nickname's block", () => {
    const q = (n: number) => [{ level: "easy" as const, points: 1, question: `block ${n}`, answer: "a", wrong: [], right: "" }];
    const ch: Chapter = { id: "g5-99.1.1", number: "99.1.1", name: "", kind: "words", intro: [], sets: [1, 2, 3, 4, 5].map((n) => ({ questions: q(n) })) };
    expect(questionsFor(ch, Math.random, 3)[0].question).toBe("block 3");
    expect(questionsFor(ch, Math.random, 5)[0].question).toBe("block 5");
  });
});
