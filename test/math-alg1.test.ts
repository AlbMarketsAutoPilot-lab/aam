// Math mode M9, Algebra 1 (docs/prompts/MathMode.md, Step M9; session card docs/prompts/MathMode_M9_ALG1.md): every Algebra 1
// chapter has its file, set 1 is its generator with seed 1, and thousands of quizzes per chapter have 4 different
// options with one right answer, worked out again here from the question's words and picture (one check file per
// Topic in test/g8/).
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COURSE, loadChapter, questionsFor, type Question } from "../src/math/course";
import { seeded } from "../src/math/gk";
import { G7 } from "../src/math/g7";
import { G8 } from "../src/math/g8";
import { ALG1 } from "../src/math/alg1";
import { sumsOf } from "../src/math/intro";
import { climbs, kindOf, kindsOfGrade, LEVELS, questionKind, repeatsBelow } from "./math-check";
import type { Checks } from "./g5/kit";
import { sumsRight as sums6 } from "./g6/sums";
import { checkT1 } from "./alg1/check01";
import { checkT2 } from "./alg1/check02";
import { checkT3 } from "./alg1/check03";
import { checkT4 } from "./alg1/check04";
import { checkT5 } from "./alg1/check05";
import { checkT6 } from "./alg1/check06";
import { checkT7 } from "./alg1/check07";
import { checkT8 } from "./alg1/check08";
import { checkT9 } from "./alg1/check09";
import { checkT10 } from "./alg1/check10";
import { checkT11 } from "./alg1/check11";

/** the extra hard questions, by Topic: test/alg1/extraNN.ts */
const EXTRA = Object.fromEntries(Object.entries(import.meta.glob<{ X: Checks }>("./alg1/extra*.ts", { eager: true })).map(([f, m]) => [String(Number(/extra(\d+)/.exec(f)![1])), m.X])) as Record<string, Checks | undefined>;
const nums = (t: string) => [...t.matchAll(/\d+(?:,\d{3})*(?:\.\d+)?/g)].map((m) => Number(m[0].replace(/,/g, "")));
/** no-break spaces are only for the eye: the checkers read simple ones */
const checkX = (q0: Question, id: string) => { const q = JSON.parse(JSON.stringify(q0).replace(/\u00a0/g, " ")) as Question, t = q.question, k = id.slice(5).replace("/us", ""), f = EXTRA[k.split(".")[0]]?.[k]; if (!f) throw new Error(`no checker for ${id}`); return f(q, t, nums(t)); };
/** Calculations with roots, exponents and letters are worked out again by the checkers of each Topic. */
const sumsRight = (t: string) => { if (!/[√∛^⁻ⁿˣ\u0305|a-zA-Z]\(|[√∛^⁻ⁿˣ\u0305|]/.test(t)) sums6(t.replace(/\u00a0/g, " ").replace(/−\(−(?=\d)/g, "(").replace(/([\d,]+) ÷ ([\d,]+) = (?=\d+(?:\.\d+)?%)/g, "100 × $1 ÷ $2 = ")); /* 28 ÷ 70 = 40% */ };

/** numbers compared without commas, no-break spaces as spaces */
const dc = (t: string) => t.replace(/\u00a0/g, " ").replace(/(\d),(?=\d{3})/g, "$1");
const plain = (q: Question): Question => ({ ...q, question: dc(q.question), answer: dc(q.answer), right: dc(q.right), wrong: q.wrong.map((w) => ({ ...w, option: dc(w.option) })) });

function checkA1(q: Question, id: string): boolean {
  if (id.startsWith("alg1-1.")) { const t1 = checkT1(q, id); expect(t1, `a Topic 1 question this test does not know: ${q.question}`).not.toBeNull(); return t1!; }
  if (id.startsWith("alg1-2.")) { const t2 = checkT2(q, id); expect(t2, `a Topic 2 question this test does not know: ${q.question}`).not.toBeNull(); return t2!; }
  if (id.startsWith("alg1-3.")) { const t3 = checkT3(q, id); expect(t3, `a Topic 3 question this test does not know: ${q.question}`).not.toBeNull(); return t3!; }
  if (id.startsWith("alg1-4.")) { const t4 = checkT4(q, id); expect(t4, `a Topic 4 question this test does not know: ${q.question}`).not.toBeNull(); return t4!; }
  if (id.startsWith("alg1-5.")) { const t5 = checkT5(q, id); expect(t5, `a Topic 5 question this test does not know: ${q.question}`).not.toBeNull(); return t5!; }
  if (id.startsWith("alg1-6.")) { const t6 = checkT6(q, id); expect(t6, `a Topic 6 question this test does not know: ${q.question}`).not.toBeNull(); return t6!; }
  if (id.startsWith("alg1-7.")) { const t7 = checkT7(q, id); expect(t7, `a Topic 7 question this test does not know: ${q.question}`).not.toBeNull(); return t7!; }
  if (id.startsWith("alg1-8.")) { const t8 = checkT8(q, id); expect(t8, `a Topic 8 question this test does not know: ${q.question}`).not.toBeNull(); return t8!; }
  if (id.startsWith("alg1-9.")) { const t9 = checkT9(q, id); expect(t9, `a Topic 9 question this test does not know: ${q.question}`).not.toBeNull(); return t9!; }
  if (id.startsWith("alg1-10.")) { const t10 = checkT10(q, id); expect(t10, `a Topic 10 question this test does not know: ${q.question}`).not.toBeNull(); return t10!; }
  if (id.startsWith("alg1-11.")) { const t11 = checkT11(q, id); expect(t11, `a Topic 11 question this test does not know: ${q.question}`).not.toBeNull(); return t11!; }
  return false;
}

/** The heavy check runs on the newest Algebra 1 Topic only; ALG1_TOPIC=<n> another, or several Topics or
 * Lessons at once ("5.1,5.2": the comparison with Grades 7 and 8, over a minute, is built once), MATH_ALL=1 every chapter. */
const NEWEST = String(Math.max(...ALG1.map((c) => Number(c.id.split("-")[1].split(".")[0]))));
const TOPIC = process.env.MATH_ALL ? "" : (process.env.ALG1_TOPIC ?? NEWEST);
// a chapter with Metric and US units is checked in both systems: its US version as "<id>/us"
const PARTS = TOPIC.split(",").map((t) => `alg1-${t.trim()}${t.trim() ? "." : ""}`);
// a part that matches no chapter would pass without checking anything
for (const p of PARTS) if (!ALG1.some((c) => c.id.startsWith(p))) throw new Error(`ALG1_TOPIC: no chapter starts with ${p}`);
const CHECKED = ALG1.filter((c) => PARTS.some((p) => c.id.startsWith(p)))
  .flatMap((c) => (c.us ? [c, { ...c, id: `${c.id}/us`, intro: c.us.intro, quiz: c.us.quiz }] : [c]));
/** The units of each system: a question (with its options, corrections and picture) uses one system only. */
const METRIC_U = /\b(\d+ (mm|cm|m|km|mL|L|g|kg)|(square |sq )?(millimeters?|centimeters?|meters?|kilometers?|milliliters?|liters?|grams?|kilograms?))\b/;
const US_U = /\b(\d+ (in\.|ft|yd|mi|oz|lb|qt|gal|cups?|yards?|miles?|ounces?|pounds?|quarts?|gallons?)|(square |sq )?(inch|inches|foot|feet|yards|miles|ounces|pounds|quarts|gallons))\b/;
const RUNS = Number(process.env.ALG1_RUNS ?? 2000);

const kinds = (g: typeof G7) => kindsOfGrade(g.map((c) => ({ quiz: (r: () => number) => c.quiz(r).map(plain) })), seeded);

/** The questions of Grades 7 and 8. Building them takes over a minute and never depends on Algebra 1, so KINDS_CACHE=<folder> keeps
 * them in a file named after the code they come from (every file of src/math but Algebra 1's, and the helpers of the tests). */
const belowKinds = (): Map<string, Set<string>> => {
  const build = () => { const m = kinds(G8); for (const [k, v] of kinds(G7)) { if (!m.has(k)) m.set(k, new Set()); for (const x of v) m.get(k)!.add(x); } return m; };
  const dir = process.env.KINDS_CACHE; if (!dir) return build();
  const h = createHash("sha1");
  for (const d of ["src/math", "test"]) for (const f of (readdirSync(d, { recursive: true }) as string[]).sort()) if (f.endsWith(".ts") && !/alg1|^zz-/.test(f)) h.update(f).update(readFileSync(`${d}/${f}`));
  const file = `${dir}/kinds-${h.digest("hex")}.json`;
  if (existsSync(file)) return new Map((JSON.parse(readFileSync(file, "utf8")) as [string, string[]][]).map(([k, v]) => [k, new Set(v)]));
  const m = build(); writeFileSync(file, JSON.stringify([...m].map(([k, v]) => [k, [...v]]))); return m;
};

describe("Algebra 1 chapters", () => {
  it("every chapter has its file, set 1 is its generator with seed 1", () => {
    const a1 = COURSE.filter((e) => e.grade.id === "alg1");
    expect(a1.map((e) => e.id)).toEqual(ALG1.map((c) => c.id));
    for (const c of ALG1) {
      const e = a1.find((x) => x.id === c.id)!, ch = loadChapter(e)!;
      expect(ch.sets[0].questions, c.id).toEqual(c.quiz(seeded(1)));
      expect(ch.intro).toEqual(c.intro);
      expect(!!ch.us, c.id).toBe(!!c.us);
      if (c.us) { expect(ch.us!.sets[0].questions, c.id).toEqual(c.us.quiz(seeded(1))); expect(ch.us!.intro).toEqual(c.us.intro); }
      if (c.us) { expect(US_U.exec(JSON.stringify(c.intro))?.[0], c.id).toBeUndefined(); expect(METRIC_U.exec(JSON.stringify(c.us.intro))?.[0], `${c.id}/us`).toBeUndefined(); }
      expect(questionsFor(ch, seeded(9))).toEqual(c.quiz(seeded(9)));
    }
  }, 60_000);

  it("thousands of quizzes per chapter: 4 different answers, one right (worked out again), no voice", () => {
    const below = belowKinds(), repeats = new Set<string>(), rules = new Set<string>();
    for (const c of CHECKED) {
      const all: Question[][] = [];
      const rnd = seeded(2026);
      // the introduction never answers a question: no worked sum, difference, product or quotient written in it is in a
      // question or an answer, and no worked result in bold is an answer (numbers compared without commas)
      const text = dc(c.intro.map((p) => p.text).join(" "));
      // calculations are compared whole
      const exprs = new Set(sumsOf(text));
      const bolds = [...text.matchAll(/\*\*(.+?)\*\*/g)].map((x) => x[1]);
      for (let k = 0; k < RUNS; k++) {
        const qs = c.quiz(rnd), pq = qs.map(plain);
        expect(qs.map((q) => `${q.level}:${q.points}`), c.id).toEqual(LEVELS);
        expect(new Set(qs.map((q) => JSON.stringify([q.question, q.answer]))).size, c.id).toBe(6);
        // pedagogical rules: mixed practice (two kinds at least), nothing Grade 8 or Grade 7 asks with the same numbers
        if (new Set(pq.map(questionKind)).size < 2) rules.add(`${c.id}: one kind of question only`);
        if (all.length < 300) all.push(pq);
        for (const q of pq) if (repeatsBelow(q, below, 10)) repeats.add(`${c.id}: ${kindOf(q.question)}`);
        for (const q of qs) {
          expect([q.say, q.speak], q.question).toEqual([undefined, undefined]);
          expect(new Set([q.answer, ...q.wrong.map((w) => w.option)]).size, q.question).toBe(4);
          expect(q.right.startsWith(q.answer), q.right).toBe(true);
          for (const w of q.wrong) { expect(w.text.length, q.question).toBeGreaterThan(15); expect(w.text[0], w.text).toBe(w.text[0].toUpperCase()); }
          for (const o of [q.answer, ...q.wrong.map((w) => w.option)]) expect(/(^|[^\d])-\d/.test(o), `${q.question}: ${o}`).toBe(false);
          // every whole number past 999 in a question, an option or a correction is written with commas
          for (const t of [q.question, q.right, ...q.wrong.flatMap((w) => [w.option, w.text])]) expect(/(^|[^\d.])\d{4}/.test(t), `no comma: ${t}`).toBe(false);
          expect(checkA1(q, c.id), `an Algebra 1 question this test does not know: ${q.question}`).toBe(true);
          if (c.id.endsWith("/us") || ALG1.find((x) => x.id === c.id)?.us) {
            const all = JSON.stringify(q), other = c.id.endsWith("/us") ? METRIC_U : US_U;
            expect(other.exec(all)?.[0], `${c.id}: the other system's unit in ${q.question}`).toBeUndefined();
          }
          for (const e of [...sumsOf(q.question), ...sumsOf(q.answer)]) expect(exprs.has(e), `${c.id}: the introduction's ${e} in ${q.question}`).toBe(false);
          for (const b of bolds) expect(dc(q.answer), `${c.id}: the introduction's result ${b} is an answer`).not.toBe(b);
        }
      }
      if (!climbs(all)) rules.add(`${c.id}: the hard questions do not climb above the easy ones`);
    }
    const found = [...repeats];
    if (process.env.RULES_LOG && (rules.size || found.length)) appendFileSync(process.env.RULES_LOG, [...rules, ...found].join("\n") + "\n");
    expect([...rules, ...found].slice(0, 80), "pedagogical rules broken").toEqual([]);
  }, 7_200_000); // the full check (MATH_ALL=1) takes 25 to 45 minutes per grade

  it("the extra hard question and the levels' own third ones: 4 different answers, one right (worked out again)", () => {
    const bad: string[] = []; // the first mistake of every chapter
    for (const c of CHECKED) try {
      const check = EXTRA[c.id.slice(5).split(".")[0]], src = c.id.endsWith("/us") ? c.us! : c, made = [src.extra, ...Object.values(src.third ?? {})].filter((f) => !!f);
      if (check) expect(src.extra, `${c.id}: no extra hard question`).toBeDefined();
      const rank = [0, 0, 0, 0];
      const text = dc(src.intro.map((p) => p.text).join(" ")), bolds = new Set([...text.matchAll(/\*\*(.+?)\*\*/g)].map((x) => x[1])), exprs = new Set(sumsOf(text));
      for (const f of made) {
        const rnd = seeded(2027), seen = new Set<string>();
        for (let k = 0; k < RUNS; k++) {
          const q = f!(rnd), opts = [q.answer, ...q.wrong.map((w) => w.option)];
          if (seen.size < 60) seen.add(q.question + q.answer + JSON.stringify(q.pic ?? ""));
          expect([q.say, q.speak], q.question).toEqual([undefined, undefined]);
          expect([opts.length, new Set(opts).size], `${q.question}: ${opts}`).toEqual([4, 4]);
          expect(q.right.startsWith(q.answer), q.right).toBe(true);
          for (const w of q.wrong) { expect(w.text.length, q.question).toBeGreaterThan(15); expect(w.text[0], w.text).toBe(w.text[0].toUpperCase()); }
          for (const t of [q.question, q.right, ...q.wrong.flatMap((w) => [w.option, w.text])]) expect(/(^|[^\d.])\d{4}|undefined|NaN|\.\d{13}|(^|[^\d])-\d/.test(t), t).toBe(false);
          expect(bolds.has(dc(q.answer)) || [...sumsOf(q.question), ...sumsOf(q.answer)].some((e) => exprs.has(e)), `${c.id}: the introduction answers ${q.question}`).toBe(false);
          expect(checkX(q, c.id), q.question).toBe(true);
          if (src === c.us || c.us) expect((src === c.us ? METRIC_U : US_U).exec(JSON.stringify(q))?.[0], `${c.id}: the other system's unit in ${q.question}`).toBeUndefined();
          sumsRight(q.right); for (const w of q.wrong) sumsRight(w.text);
          const n = opts.map((o) => Number(dc(o)));
          if (n.every((x) => !Number.isNaN(x))) rank[n.filter((x) => x < n[0]).length]++;
        }
        expect(seen.size, `${c.id}: too few different questions`).toBeGreaterThanOrEqual(30);
      }
      if (process.env.RANK_LOG) appendFileSync(process.env.RANK_LOG, `${c.id} ${rank.map((x) => Math.round((x * 100) / RUNS)).join(" ")}\n`);
    } catch (e) { bad.push(`${c.id}: ${(e as Error).message.split("\n")[0]}`); }
    expect(bad).toEqual([]);
  }, 600_000);
});
