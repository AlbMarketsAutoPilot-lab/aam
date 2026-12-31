// Grade 5 Topic 1: the extra hard questions and the levels' own third ones (src/math/g5/extra01.ts), every answer worked out
// again from the words and the picture, every other option checked to be wrong. Values are whole numbers of thousandths where a
// question has decimals; nothing of the generators is used here.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** the powers of ten, commas and names of numbers in a text become plain digits */
const plain = (t: string) => t.replace(/10([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, e: string) => String(10 ** Number([...e].map((c) => SUP.indexOf(c)).join("")))).replace(/(\d),(?=\d{3})/g, "$1");
const nums = (t: string) => [...plain(t).matchAll(/\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));
const S: Record<string, number> = Object.fromEntries("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ").map((w, i) => [w, i]));
"twenty thirty forty fifty sixty seventy eighty ninety".split(" ").forEach((w, i) => { S[w] = 20 + 10 * i; });
/** a whole number in words */
const read = (t: string): number => {
  let all = 0, part = 0;
  for (const w of t.trim().split(/[ ,-]+/)) {
    if (w in S) part += S[w];
    else if (w === "hundred") part *= 100;
    else { const u = { thousand: 1e3, million: 1e6, billion: 1e9 }[w]; if (!u) throw new Error(`word ${w} in ${t}`); all += part * u; part = 0; }
  }
  return all + part;
};
const val = (o: string) => { const p = plain(o), f = /^(\d+)\/(\d+)$/.exec(p); return f ? Number(f[1]) / Number(f[2]) : Number(p); };
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9 + 1e-12 * Math.abs(a);
/** The right answer has the value n and no other option has it. */
const only = (q: Question, n: number, f = val) => { expect(near(f(q.answer), n), `${q.question}: ${q.answer}, not ${n}`).toBe(true); for (const w of q.wrong) expect(near(f(w.option), n) || Number.isNaN(f(w.option)), `${q.question}: ${w.option}`).toBe(false); return true; };
const simplest = (o: string) => { const [a, b] = o.split("/").map(Number); for (let d = 2; d <= a; d++) if (a % d === 0 && b % d === 0) return false; return true; };
const round = (v: number, u: number) => Math.floor((v + u / 2) / u) * u;
const th = (x: number) => Math.round(x * 1000);

const X1: Record<string, (q: Question, t: string, n: number[]) => boolean> = {
  "1.1.1": (q, _, [a, b, c]) => only(q, a * b - c),
  "1.1.2": (q, t) => { const w = /(?:holds|has) ((?:one|ten) (?:hundred|thousand)) (?:beads|letters)/.exec(t)!, [a, b] = nums(t); expect(/^10[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.test(q.answer)).toBe(true); return only(q, a * b * read(w[1])); },
  "1.1.3": (q, t, n) => {
    if (/^Each/.test(t)) return only(q, n[0] * n[1]);
    if (/standard form/.test(t)) return only(q, n[0] * n[1]);
    if (/___ ×/.test(t)) return only(q, n[1] / n[0]);
    const [groups, each, gone] = /^A farm/.test(t) ? [n[1], n[0], n[2]] : [n[0], n[1], n[2]];
    return only(q, (groups - gone) * each);
  },
  "1.1.4": (q, _, [a, T, b]) => only(q, (b / a) * T),
  "1.2.1": (q, t) => { const [n, sum] = plain(t).replace(/^Find the missing number: |\. Which.*$/g, "").split(" = "); let rest = Number(n), unit = 0; for (const p of sum.split(" + ")) { const [d, v] = p.split(" × "); if (d === "___") unit = Number(v); else rest -= Number(d) * Number(v); } return only(q, rest / unit); },
  "1.2.2": (q, t) => { const m = /(?:two (\d)s in|digit (\d) appears)/.exec(t)!, d = m[1] ?? m[2], s = /\d[\d,]{6,}/.exec(t)![0].replace(/,/g, ""), at = [...s].flatMap((c, i) => (c === d ? [s.length - 1 - i] : [])); expect(at.length).toBe(2); return only(q, Number(d) * (10 ** at[0] - 10 ** at[1])); },
  "1.2.3": (q, t) => { const w = / had (.+) (?:people|views)\./.exec(t)!, [add] = nums(t); return only(q, read(w[1]) + add, read); },
  "1.3.1": (q, t, n) => { const [h1, a1, h2, a2] = n; expect(/\.\d{3}$/.test(q.answer), t).toBe(true); return only(q, (h1 + h2) / (/^In spring/.test(t) ? a1 + a2 : a1 + a2)); },
  "1.3.2": (q, t) => { const up = /1\/10 of a number/.test(t), v = nums(t.replace("1/10 of a number", "").replace("10 times a number", ""))[0]; return only(q, up ? v * 1000 : v / 100); },
  "1.3.3": (q) => { const p = Object.fromEntries((q.pic as unknown as { pts: [number, string][] }).pts.map(([v, l]) => [l, v])); return only(q, (2 * p.B - p.A) / 1000); },
  "1.3.4": (q, t) => { const k = (q.pic as unknown as { ks: number[] }).ks[0], g = /(\d+)\/(\d+)/.exec(t), goal = g ? Number(g[1]) / Number(g[2]) : 1; expect(simplest(q.answer), q.answer).toBe(true); return only(q, goal - k / 100); },
  "1.3.5": (q, t) => {
    const m = /(?:writes "|number is )(.+?) and (.+?) thousandths.*?(?:writes "|number is )(.+?) thousandths/.exec(t)!;
    return only(q, read(m[1]) + read(m[2]) / 1000 - read(m[3]) / 1000);
  },
  "1.4.1": (q, t) => { const [n, sum] = t.replace(/,/g, "").replace(/^Find the missing number: |\. Which.*$/g, "").split(" = "); let rest = th(Number(n)), unit = 0; for (const p of sum.split(" + ")) { const [d, u] = p.split(" × "), v = u === "1" ? 1000 : 1000 / Number(/\(1\/(\d+)\)/.exec(u)![1]); if (d === "___") unit = v; else rest -= Number(d) * v; } return only(q, rest / unit); },
  "1.4.2": (q, t, [a, b, c]) => only(q, (a * 100 + b * 10 + c) / (/many hundredths|___ hundredths/.test(t) ? 10 : 1)),
  "1.4.3": (q, t) => { const [T, p, m] = nums(t), o = T + p; return only(q, Number(`${T}${o}.${o - m}0${2 * T}`)); },
  "1.5.1": (q, t) => { const [a, b, c] = nums(t); return only(q, ((a + b) / 2 + c) / 2); },
  "1.5.2": (q, t) => { const box = /(\d+)\.□(\d)/.exec(t)!, lo = /greater than ([\d.]+\d)/.exec(t)!, hi = /less than ([\d.]*\d)/.exec(t)!; let n = 0; for (let d = 0; d <= 9; d++) { const v = th(Number(`${box[1]}.${d}${box[2]}`)); if (v > th(Number(lo[1])) && v < th(Number(hi[1]))) n++; } return only(q, n); },
  "1.5.3": (q, t) => { const l = /(?:order: |show )(.+?)\. /.exec(t)![1].split(", "); expect(l.length).toBe(5); const s = [...l].sort((a, b) => val(a) - val(b)); expect(new Set(l.map(val)).size).toBe(5); expect(q.wrong.every((w) => l.includes(w.option))).toBe(true); return only(q, val(s[2])); },
  "1.5.4": (q) => { const [a, b] = (q.pic as unknown as { ks: number[] }).ks; return only(q, (a + b) / 200); },
  "1.6.1": (q, t) => { const [T, H] = [...t.matchAll(/\d+\.\d+/g)].map((m) => th(Number(m[0]))), fit: number[] = []; for (let v = T - 200; v <= T + 200; v++) if (round(v, 100) === T && round(v, 10) === H) fit.push(v); expect(fit.length).toBeGreaterThan(1); return only(q, (/greatest/.test(t) ? Math.max(...fit) : Math.min(...fit)) / 1000); },
  "1.6.2": (q) => { const [a, b, r] = [...q.question.matchAll(/\d+\.\d+/g)].map((m) => th(Number(m[0]))), ok = (o: string) => { const v = th(Number(o)); return v > a && v < b && round(v, 100) === r; }; expect(ok(q.answer), q.question).toBe(true); expect(q.wrong.some((w) => ok(w.option)), q.question).toBe(false); return true; },
  "1.7.1": (q, t) => { const [a, b] = [/2nd number is ([\d.]*\d)/, /4th number is ([\d.]*\d)/].map((r) => Number(r.exec(t)![1])), d = (b - a) / 2; return only(q, /the 1st/.test(t) ? a - d : b + d); },
};
export const checkExtra1 = (q: Question, id: string): boolean => X1[id.slice(3)](q, q.question, nums(q.question));
