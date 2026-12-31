// The whole quiz of every chapter (docs/PLAN.md, step 4): 3 easy, 3 medium, 3 hard, no question twice, the extra hard one
// where the chapter has it; the same seed gives the same quiz; an unfinished quiz comes back with its answers.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COURSE, inUnits, loadChapter, quizFor, type Question } from "../src/math/course";
import { G5 } from "../src/math/g5";
import type { OpenQuiz } from "../src/math/progress";
import { restoreQuiz, seededQuiz } from "../src/math/quiz";
import { countOf, levelsOf, POINTS } from "../src/math/records";
import { soundOne } from "../src/math/safe";
import { seeded } from "../src/math/seeded";

const chapter = (id: string) => loadChapter(COURSE.find((e) => e.id === id)!)!;
const same = (q: Question) => JSON.stringify([q.question, q.answer, q.pic, q.optionPics]);

describe("the whole quiz", () => {
  it("every chapter, Metric and US: 9 or 10 different sound questions in order, their voice clips there", () => {
    const bad: string[] = [];
    for (const e of COURSE) {
      const raw = loadChapter(e)!, levels = levelsOf(countOf(e)).map((l) => `${l}:${POINTS[l]}`).join();
      for (const ch of raw.us ? [raw, inUnits(raw, "us")] : [raw]) for (const seed of [1, 2026, 987654321]) {
        const at = `${e.id} ${ch.sys ?? ""} ${seed}: `, q = quizFor(ch, seed);
        if (q.map((x) => `${x.level}:${x.points}`).join() !== levels) bad.push(`${at}levels`);
        if (new Set(q.map(same)).size !== q.length) bad.push(`${at}a question twice`);
        if (!q.every(soundOne)) bad.push(`${at}not sound`);
        for (const x of q) if (x.say && !existsSync(new URL(`../src/assets/voice/${x.say}.mp3`, import.meta.url))) bad.push(`${at}no clip ${x.say}`);
      }
    }
    expect(bad).toEqual([]);
  }, 600_000);
  it("no word \"quiz\" for the player (owner, 31 Dec 2026): screens, introductions, questions, answers, corrections", () => {
    const at = (p: string) => new URL(`../${p}`, import.meta.url), bad: string[] = [];
    if (/quiz/i.test(readFileSync(at("index.html"), "utf8"))) bad.push("index.html");
    for (const f of readdirSync(at("src/ui")).filter((x) => x.endsWith(".ts"))) {
      const code = readFileSync(at(`src/ui/${f}`), "utf8");
      // the texts of a screen stand in its `T`; elsewhere, a text is more than one word
      for (const t of [...(code.match(/^const T = \{[\s\S]*?^\};/m)?.[0].matchAll(/"[^"\n]*"|`[^`\n]*`/g) ?? []), ...code.matchAll(/"[A-Z][^"\n]* [^"\n]*"/g)]) if (/quiz/i.test(t[0].replace(/\$\{[^}]*\}/g, ""))) bad.push(`${f}: ${t[0]}`);
    }
    for (const e of COURSE) {
      const raw = loadChapter(e)!, shown = [e.name, e.short, e.lesson.name, e.topic.name, raw.intro, raw.us?.intro, quizFor(raw, 3)];
      if (/quiz/i.test(JSON.stringify(shown))) bad.push(e.id);
    }
    expect(bad).toEqual([]);
  }, 120_000);
  it("the same seed gives the same quiz, another seed another one", () => {
    for (const id of ["gk-1.7.1", "g5-1.1.1", "alg1-1.1.2"]) {
      const a = seededQuiz(chapter(id), 5);
      expect(seededQuiz(chapter(id), 5).slots).toEqual(a.slots);
      expect(seededQuiz(chapter(id), 6).key).not.toBe(a.key);
    }
  });
});

describe("an unfinished quiz", () => {
  const start = () => {
    const quiz = seededQuiz(chapter("g5-1.1.1"), 77);
    for (const [i, k] of [[9, 0], [0, 3], [4, 2]]) { quiz.ask(i); quiz.answer(quiz.slots[i].options[k]); }
    const o: OpenQuiz = { seed: 77, units: "metric", picks: quiz.picks, marks: quiz.marks, key: quiz.key };
    return { quiz, o };
  };
  it("comes back with the same questions, options and answers", () => {
    const { quiz, o } = start();
    expect(o.picks).toBe("3---2----0");
    const back = restoreQuiz(chapter("g5-1.1.1"), o)!;
    expect(back.slots).toEqual(quiz.slots);
    expect([back.answered, back.points, back.marks]).toEqual([3, quiz.points, o.marks]);
  });
  it("starts again when its questions are no longer the same", () => {
    const { o } = start();
    expect(restoreQuiz(chapter("g5-1.1.1"), { ...o, key: "0" })).toBeNull();
    expect(restoreQuiz(chapter("g5-1.1.1"), { ...o, picks: "3---2----" })).toBeNull();
    expect(restoreQuiz(chapter("g5-1.1.2"), o)).toBeNull();
  });
});

describe("the extra hard question of g5-1.1.1", () => {
  it("is right for many seeds: worked out again from its text", () => {
    const make = G5.find((c) => c.id === "g5-1.1.1")!.extra!, SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", num = (s: string) => Number(s.replaceAll(",", ""));
    for (let seed = 0; seed < 3000; seed++) {
      const q = make(seeded(seed)), [a, b, c] = [...q.question.matchAll(/10([⁰¹²³⁴⁵⁶⁷⁸⁹])/g)].map((m) => 10 ** SUP.indexOf(m[1])), n = a * b - c;
      expect([q.level, q.points, soundOne(q)]).toEqual(["extra", 10, true]);
      expect(num(q.answer), q.question).toBe(n);
      expect(n).toBeGreaterThan(0);
      expect(q.wrong.every((w) => num(w.option) !== n && w.text.length > 20)).toBe(true);
    }
  });
});
