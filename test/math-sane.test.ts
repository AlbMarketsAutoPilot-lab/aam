// Every grade: the kinds of faults the owner asked to look for in all question makers (31 Dec 2026), checked with a calculator and
// a list of words, apart from the makers themselves: the answer is right, no other option is right too, no two options look the
// same, no unsuitable word, no broken number or text. `SANE_RUNS=60` looks at more quizzes per chapter.
import { describe, expect, it } from "vitest";
import { COURSE, inUnits, loadChapter, loadGrades, quizFor, type Question } from "../src/math/course";

const RUNS = Number(process.env.SANE_RUNS ?? (process.env.MATH_ALL ? 20 : 4)), FROM = Number(process.env.SANE_FROM ?? 1);
const GRADES = (process.env.SANE_GRADE ?? "gk,g1,g2,g3,g4,g5,g6,g7,g8,alg1,alg2").split(",");
const E1 = "[-−(√]?(?:___|[(]|\\d)[\\d.,/ +−×÷()⁰¹²³⁴⁵⁶⁷⁸⁹⁻_]*";
const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const calc = (t0: string): number => {
  let t = t0.trim().replace(/[.,]$/, "").replace(/(\d),(?=\d{3})/g, "$1").replace(/\s+/g, " ");
  if (!/^[\d. /+\-−×÷()⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+$/.test(t) || /,/.test(t)) return NaN;
  t = t.replace(/(\d+) (\d+)\/(\d+)/g, "($1+$2/$3)").replace(/(?<![\d.])(\d+)\/(\d+)/g, "($1/$2)").replace(/([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m) => `**(${[...m].map((c) => (c === "⁻" ? "-" : SUPS.indexOf(c))).join("")})`)
    .replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/([\d)])\s*\(/g, "$1*(").replace(/\)\s*(?=\d)/g, ")*");
  if (/\d \d/.test(t)) return NaN;
  try { const v = Function(`"use strict"; return (${t})`)(); return typeof v === "number" ? v : NaN; } catch { return NaN; }
};
const close = (a: number, b: number) => isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-12 * Math.max(1, Math.abs(a), Math.abs(b));
// "fat" and "die" stay out of the list: milk has fat, and a die is rolled
const BADWORD = /\b(quiz\w*|kill\w*|dead|died|dies|gun\w*|knife|beer|wine|alcohol|cigar\w*|smok(e|ing|es)|drug\w*|bet|bets|betting|gambl\w*|casino|lottery|blood\w*|war|weapon\w*|hate\w*|stupid|dumb|ugly|bomb\w*|poison\w*|steal\w*|thie(f|ves)|idiot|loser|wager\w*|poker)\b/i;

function look(q: Question, flag: (rule: string, id: string, text: string) => void, id: string) {
  const opts = [q.answer, ...q.wrong.map((w) => w.option)], ex = `${q.question} → ${opts.join(" ; ")}`;
  if (new Set(opts.map((o) => o.toLowerCase().replace(/\s+/g, " ").replace(/[.\s]+$/, ""))).size < 4) flag("two options are the same", id, ex);
  if (q.optionPics && new Set(opts.map((o) => JSON.stringify(q.optionPics![o]))).size < 4) flag("two pictures are the same", id, ex);
  // a real calculator: a question that is a calculation or an equation with one blank fits exactly one option
  const qe = q.question.replace(/___\s*%/g, "§");
  const eq = qe.match(new RegExp(`(${E1}) = (${E1})`)), ask = qe.match(new RegExp(`^(?:What is |Find |What is the value of |Evaluate:? |Multiply:? |Divide:? |Add:? |Subtract:? |What number is )(${E1})(?: in simplest form)?[?.](?!\\d)`)) ?? qe.match(new RegExp(`^(${E1}) = ___\\W*$`));
  if (!/about|estimate|round|closest|remainder|R |digit|hundreds|tens|ones/i.test(q.question) && !q.optionPics && !opts.some((o) => /^[+−×÷] /.test(o)) && !/\d___|___\d/.test(q.question)) {
    if (eq && (eq[0].match(/___/g) ?? []).length === 1 && (q.question.match(/___/g) ?? []).length === 1) {
      const t = opts.map((o) => { const x = calc(o); if (isNaN(x)) return NaN; const l = calc(eq[1].replace("___", `(${x})`)), r = calc(eq[2].replace("___", `(${x})`)); return isNaN(l) || isNaN(r) ? NaN : close(l, r) ? 1 : 0; });
      if (!t.some(isNaN)) { if (!t[0]) flag("the answer does not fit", id, ex); if (t.slice(1).some(Boolean)) flag("two options fit", id, ex); }
    } else if (ask) {
      const v = calc(ask[1]), t = opts.map(calc);
      if (!isNaN(v) && !t.some(isNaN)) { if (!close(v, t[0])) flag("the answer is not the result", id, ex); if (t.slice(1).some((x) => close(x, v))) flag("a wrong option is right", id, ex); }
    }
  }
  for (const s of [q.question, q.right, ...opts, ...q.wrong.map((w) => w.text)]) {
    if (/\.\d*,\d{3}/.test(s) && !/\.\d+, \d/.test(s)) flag("a comma after the decimal point", id, s);
    if (/\d\.\d*[1-9]\d{9,}/.test(s)) flag("a number too long", id, s);
    if (/undefined(?! slope)|\bNaN\b|Infinity|\bnull\b|\[object|\$\{/.test(s) && !/slope is undefined|is undefined/.test(s)) flag("a broken text", id, s);
    if (/\b(is|are|the|to|of|in|and|for|it|has|than|one) \1\b/i.test(s) && !/\bone one\b/.test(s)) flag("a word twice", id, s);
    if (/[a-z]\?\. /.test(s)) flag("a question mark and a period", id, s);
    const w = s.match(BADWORD); if (w) flag(`the word "${w[0]}"`, id, s);
  }
}

describe("every question is right and fit for a child", () => {
  it("finds the faults it looks for", () => {
    const found = (question: string, answer: string, wrong: string[], text = "Add.") => {
      const l: string[] = [];
      look({ level: "easy", question, answer, right: text, wrong: wrong.map((option) => ({ option, text: "Add." })) } as Question, (rule) => l.push(rule), "x");
      return l;
    };
    expect(found("What is 2 + 2?", "4", ["3", "5", "6"])).toEqual([]);
    expect(found("What is 2 + 2?", "4", ["4", "4", "5"])).toEqual(["two options are the same", "a wrong option is right"]);
    expect(found("What is 2 + 2?", "4", ["8/2", "3", "5"])).toEqual(["a wrong option is right"]);
    expect(found("What is 2 + 2?", "5", ["3", "6", "7"])).toEqual(["the answer is not the result"]);
    expect(found("___ × 3 = 12", "4", ["12/3", "3", "5"])).toEqual(["two options fit"]);
    expect(found("Which number is it?", "4", ["1", "2", "3"], "4.6 × 380 = 1,747.9,999,999,999,998.")).toEqual(["a comma after the decimal point"]);
    expect(found("Which number is it?", "4", ["1", "2", "3"], "Angle GUN.")).toEqual(['the word "GUN"']);
  });
  it.each(GRADES)("%s", async (g) => {
    const es = COURSE.filter((e) => e.grade.id === g), bad = new Map<string, string>();
    await loadGrades(es);
    for (const e of es) {
      const raw = loadChapter(e)!;
      for (const c of raw.us ? [inUnits(raw, "metric"), inUnits(raw, "us")] : [raw])
        for (let k = FROM; k < FROM + RUNS; k++) for (const q of quizFor(c, k * 7919)) look(q, (rule, id, text) => { bad.set(`${id}: ${rule}`, text); }, e.id);
    }
    expect([...bad].map(([k, t]) => `${k}: ${t}`)).toEqual([]);
  }, 1_800_000);
});
