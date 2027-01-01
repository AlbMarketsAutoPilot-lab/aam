// Algebra 1: how a chapter is put together and the questions of the extra makers, both as in Grades 6 to 8 (src/math/g6/build.ts).
import { builder as b5 } from "../g5/build";
import type { Question } from "../course";
import { xt } from "../g6/build";
import type { Rnd } from "../gk";
import { setUS } from "../g6/shared";
import { tidy } from "../g7/shared";
import { C } from "./shared";

export * from "../g6/build";
const after = (q: Question): Question => ({ ...q, question: tidy(q.question), answer: tidy(q.answer), right: tidy(q.right), wrong: q.wrong.map((w) => ({ ...w, option: tidy(w.option), text: tidy(w.text) })), ...(q.optionPics ? { optionPics: Object.fromEntries(Object.entries(q.optionPics).map(([k, p]) => [tidy(k), p])) } : {}) });
export const builder = <K extends string>(p: Omit<Parameters<typeof b5<K>>[0], "C" | "setUS" | "after">) => b5<K>({ ...p, C, setUS, after });

// ---- terms with letters for the extra makers ----
const MI = "−", fx = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
/** −5 → "−5", with commas */
export const sZ = (n: number) => (n < 0 ? MI : "") + fx(Math.abs(n));
/** a number that follows a sign: −5 → "(−5)" */
export const pZ = (n: number) => (n < 0 ? `(${sZ(n)})` : sZ(n));
/** the second part of a sum: "+ 5", "− 5" */
export const pm = (n: number, v = "") => `${n < 0 ? MI : "+"} ${v && Math.abs(n) === 1 ? "" : fx(Math.abs(n))}${v}`;
/** [[3, "x²"], [−1, "x"], [4, ""]] → "3x² − x + 4"; terms with 0 are left out */
export const pol = (...l: [number, string][]): string => {
  const t = l.filter(([c]) => c); if (!t.length) return "0";
  return t.map(([c, v], i) => (i ? ` ${pm(c, v)}` : (c < 0 ? MI : "") + (v && Math.abs(c) === 1 ? "" : fx(Math.abs(c))) + v)).join("").replace(/ /g, "\u00a0");
};
/** mx + b */
export const lin = (m: number, b: number, v = "x") => pol([m, v], [b, ""]);
/** ax² + bx + c */
export const quad = (a: number, b: number, c: number, v = "x") => pol([a, `${v}²`], [b, v], [c, ""]);
/** signed numbers that may be written in parentheses in a product */
export const abs = Math.abs, whole = (v: number) => Math.abs(v - Math.round(v)) < 1e-9;
/** numbers of this text stay on one line */
export const nb2 = (t: string) => t.replace(/ /g, "\u00a0");
/** the extra hard question with a text; undefined if fewer than three different wrong texts are left (then `re` tries again) */
export const xq = (r: Rnd, q: string, answer: string, cands: [string, string][], why: string, extra: Partial<Question> = {}): Question | undefined => {
  const seen = new Set([answer]), c = cands.filter(([t]) => t && !seen.has(t) && !!seen.add(t)); return c.length < 3 ? undefined : xt(r, q, answer, c, why, extra);
};
/** a fraction [n, d] as a text: "−3/2", "4" */
export const fT = ([n, d]: [number, number]): string => { const g = (a: number, b: number): number => (b ? g(b, a % b) : a), k = (Math.abs(g(n, d)) || 1) * (d < 0 ? -1 : 1); return d / k === 1 ? sZ(n / k) : `${sZ(n / k)}/${fx(d / k)}`; };
/** the extra hard question with a fraction as its answer */
export const xr = (r: Rnd, q: string, a: [number, number], cands: [[number, number], string][], why: string, extra: Partial<Question> = {}) => xq(r, q, fT(a), cands.filter(([[n, d]]) => d && Number.isFinite(n / d)).map(([v, t]) => [fT(v), t]), why, extra);
