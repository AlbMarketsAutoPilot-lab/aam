// Grade 5, from Topic 6 on: what the checkers of the extra hard and third questions share. Nothing of the generators is used here.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";

const NUM = String.raw`\$?\d+(?:,\d{3})*(?:\.\d+)?(?: \d+\/\d+|\/\d+)?`;
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** the value of "1,204", "$3.50", "0.07", "3/4", "2 1/3" */
export const V = (s: string): number => {
  const m = /^\$?(\d+(?:\.\d+)?)(?: (\d+)\/(\d+)|\/(\d+))?$/.exec(s.replace(/(\d),(?=\d{3})/g, "$1")); expect(m, `a number: ${s}`).not.toBeNull();
  return m![4] ? Number(m![1]) / Number(m![4]) : Number(m![1]) + (m![2] ? Number(m![2]) / Number(m![3]) : 0);
};
export const nums = (t: string) => [...t.matchAll(new RegExp(NUM, "g"))].map((m) => V(m[0]));
export const opts = (q: Question) => [q.answer, ...q.wrong.map((w) => w.option)];
export const eq = (a: number, b: number) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
/** The right answer fits and no other option does. */
export const pred = (q: Question, f: (o: string) => boolean) => { expect(f(q.answer), `${q.question}: ${q.answer}`).toBe(true); for (const w of q.wrong) expect(f(w.option), `${q.question}: ${w.option} fits, too`).toBe(false); return true; };
/** The right answer has this value (a number, maybe with a word after it) and no other option has. */
export const only = (q: Question, v: number, unit = "") => pred(q, (o) => { if (unit) expect(o, q.question).toContain(unit); return eq(V(unit ? o.replace(unit, "").trim() : o), v); });
export const is = (q: Question, a: string) => pred(q, (o) => o === a);
/** a calculation, from its signs: fractions, mixed numbers, decimals, powers and parentheses */
export const ev = (e: string): number => {
  const s = e.replace(/(\d),(?=\d{3})/g, "$1").replace(/\$/g, "").replace(/(?<![\d/.])(\d+) (\d+\/\d+)/g, "($1+$2)").replace(/(?<![\d.(+])(\d+\/\d+)(?![\d)])/g, "($1)")
    .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m) => `**${[...m].map((c) => SUP.indexOf(c)).join("")}`).replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/\[/g, "(").replace(/\]/g, ")");
  expect(s, e).toMatch(/^[\d\s.+\-*/()]+$/); return Function(`return (${s});`)() as number;
};
/** both sides of the equation are equal with this in the blank */
export const fits = (e: string, o: string) => { const [l, r] = e.replaceAll("___", o).split(" = "); return eq(ev(l), ev(r)); };
const ATOM = String.raw`(?:___|\$?\d+(?:,\d{3})*(?:\.\d+)?(?: \d+\/\d+|\/\d+)?[⁰¹²³⁴⁵⁶⁷⁸⁹]*)`;
/** the calculations of a text with two numbers or more, parentheses too */
export const exprs = (t: string) => [...t.matchAll(new RegExp(String.raw`[([]*${ATOM}[)\]]*(?: [+−×÷] [([]*${ATOM}[)\]]*)+`, "g"))].map((m) => m[0]);
export const equations = (t: string) => [...t.matchAll(new RegExp(String.raw`[([]*${ATOM}[)\]]*(?: [+−×÷] [([]*${ATOM}[)\]]*)* = [([]*${ATOM}[)\]]*(?: [+−×÷] [([]*${ATOM}[)\]]*)*`, "g"))].map((m) => m[0]);
export type Checks = Record<string, (q: Question, t: string, n: number[]) => boolean>;
/** the chapter's checker by its number ("6.1.1"); the US version uses the same one */
export const checker = (X: Checks) => (q: Question, id: string): boolean => { expect(opts(q).length).toBe(4); const t = q.question.replace(/\u00a0/g, " "); return X[id.slice(3).replace("/us", "")](q, t, nums(t)); };
/** the prices of a text */
export const money = (t: string) => [...t.matchAll(/\$\d+(?:,\d{3})*(?:\.\d\d)?/g)].map((m) => V(m[0]));
