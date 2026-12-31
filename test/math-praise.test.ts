// Step 5: the words after an answer and at the end are always true, about the effort, and never the word "quiz".
import { describe, expect, it } from "vitest";
import type { Level } from "../src/math/course";
import { endWords, rightWords, wrongWords } from "../src/math/praise";
import { chapterPoints } from "../src/math/records";

const AGES = [5, 7, 8, 12, 13, 14], NEVER = /quiz|smart|clever|genius|talent|gifted|easy|undefined|NaN/i;
const marks = (n: number) => Array.from({ length: 2 ** n }, (_, k) => k.toString(2).padStart(n, "0"));

describe("the words of praise", () => {
  it("a right answer: a row, a right one after a wrong one, a hard one; the words change", () => {
    const line = (h: string, level: Level = "easy", age = 9) => rightWords(age, level, [...h].map((c) => c === "1"), 0).line;
    expect(["1", "11", "111", "1111", "111111", "0111", "111111111"].map((h) => line(h))).toEqual(["", "", "3 right answers in a row!", "", "6 right answers in a row!", "3 right answers in a row!", "9 right answers in a row!"]);
    expect(line("01")).toMatch(/kept going/);
    expect(line("01", "hard")).toMatch(/kept going/);
    expect(line("1", "hard")).toMatch(/hard question/);
    expect(line("0111", "extra")).toMatch(/extra hard/);
    for (const age of AGES) for (let n = 0; n < 12; n++) {
      const a = rightWords(age, "easy", [true], n), b = rightWords(age, "easy", [true], n + 1);
      expect(a.lead).not.toBe(b.lead);
      expect(wrongWords(age, n)).not.toBe(wrongWords(age, n + 1));
      expect(`${a.lead} ${wrongWords(age, n)}`).not.toMatch(NEVER);
    }
  });
  it("the end: true for every result, with and without a result before", () => {
    const olds = [undefined, "000000000", "111000000", "110110100", "111111110", "111111111", "1111111110"];
    for (const m of [...marks(9), ...marks(10)]) for (const before of olds) for (const age of [6, 10, 14]) {
      const w = endWords(age, m, before), right = [...m].filter((c) => c === "1").length, hard = (s: string) => [...s.slice(6, 9)].filter((c) => c === "1").length, all = `${w.title} ${w.line}`;
      if (NEVER.test(all) || !w.line) throw new Error(all);
      const ok = [
        (w.size === 4) === (right === m.length), /^All/.test(w.title) === (right === m.length),
        !/new best/.test(all) || (!!before && chapterPoints(m) > chapterPoints(before)),
        !/more hard/.test(all) || hard(m) > hard(before!), !/best result again/.test(all) || chapterPoints(m) === chapterPoints(before!),
        !/all 3 hard/.test(all) || hard(m) === 3, !/most answers/.test(all) || right * 2 > m.length,
      ];
      if (ok.includes(false)) throw new Error(`${m} after ${before}: ${all} ${ok}`);
    }
  });
});
