// Grade 8 Topic 1: the extra hard questions (src/math/g8/extra01.ts), worked out again from their text and their picture. Missing
// numbers are found by trying, powers and roots with the calculator of check01.ts.
import type { CountPic } from "../../src/render/art-count";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, SV } from "../g6/num";
import { ev, worked } from "./check01";

const near = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(Math.abs(a), Math.abs(b));
const all = (lo: number, hi: number, f: (n: number) => boolean) => { const l: number[] = []; for (let n = lo; n <= hi; n++) if (f(n)) l.push(n); return l; };
const find = (lo: number, hi: number, f: (n: number) => boolean) => { const l = all(lo, hi, f); if (l.length !== 1) throw new Error(`${l.length} numbers fit: ${l.slice(0, 4)}`); return l[0]; };
const plain = (t: string) => t.replace(/\u00a0/g, " ").replace(/(\d),(?=\d{3}(?!\d))/g, "$1");
const val = (e: string, x: Record<string, number> = {}) => ev(plain(e), x);
/** only the answer has this value; the corrections' calculations are right */
const is = (q: Parameters<typeof pred>[0], v: number, f = (o: string) => val(o)) => pred(q, (o) => near(f(o), v));
const both = (e: string, x: Record<string, number>) => { const [l, r] = e.split(" = "); return near(val(l, x), val(r, x)); };
/** the exponent n that makes "… = …" true, n written small or large */
const expo = (e: string, lo = -40, hi = 40) => find(lo, hi, (n) => both(e.replace(/ⁿ/g, `^${n}^`).replace(/\^(-?)(\d+)\^/g, (_, s: string, d: string) => (s ? "⁻" : "") + [...d].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("")), {}));
const sciF = (o: string) => { const m = /^(\d(?:\.\d+)?) × 10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+$/.exec(o.replace(/\u00a0/g, " ")); if (!m || Number(m[1]) < 1) throw new Error(`not scientific: ${o}`); return val(o); };
const sq = (n: number) => Number.isInteger(Math.sqrt(n));
/** in the parentheses of a text: "(3 × 10⁵)" */
const X0: Checks = {
  "1.1.1": (q, t) => { const [a, b] = [...t.matchAll(/0\.(?:\d\u0305)+/g)].map((m) => val(m[0])); return is(q, a / b); },
  "1.1.2": (q, t) => { const m = /reads (\S+) of a book .* and (\S+) of the book .* Then (\d+) pages/.exec(t)!; return only(q, find(10, 900, (n) => near(n - n * val(m[1]) - n * val(m[2]), Number(m[3])))); },
  "1.2.1": (q, t) => {
    const [, a, b, w] = /^x = √(\d+) and y = √(\d+)\. Which result is (ir)?rational\?/.exec(t)!, x = Math.sqrt(Number(a)), y = Math.sqrt(Number(b));
    return pred(q, (o) => { const v = val(o, { x, y }); let r = false; for (let d = 1; d <= 60; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) r = true; return r === !w; });
  },
  "1.2.2": (q, t) => { const [, N, z] = /from 1 to (\d+)\. .* √\((\d+)n\)/.exec(t)!.map(Number); return only(q, all(1, N, (n) => sq(z * n)).length); },
  "1.3.1": (q, t) => { const [a, b] = [...t.matchAll(/√(\d+)/g)].map((m) => Math.sqrt(Number(m[1]))); return pred(q, (o) => { const [l, h] = o.split(" and ").map(Number); return h === l + 1 && l < a + b && a + b < h; }); },
  "1.3.2": (q) => { const { pts } = q.pic as Extract<CountPic, { kind: "iline" }>, [p, r] = pts!.map(([v]) => v / 10); return only(q, all(1, 200, (n) => Math.sqrt(n) > p && Math.sqrt(n) < r).length); },
  "1.3.3": (q, t) => { const [, a, b, c] = /−√(\d+) and (\d+)√(\d+)\?/.exec(t)!.map(Number); return only(q, all(-50, 90, (n) => n > -Math.sqrt(a) && n < b * Math.sqrt(c)).length); },
  "1.4.1": (q, _t, [A, w]) => { const s = find(1, 60, (n) => n * n === A); return only(q, w * (2 * s - w)); },
  "1.4.2": (q, _t, [V, d]) => { const a = find(1, 30, (n) => n ** 3 === V); return only(q, (a + d) ** 3); },
  "1.4.3": (q, t) => { const [, e, f] = /^(√x .+)\. What is the value of (.+)\?/.exec(t)!, x = find(1, 400, (n) => both(e, { x: n })); return only(q, Math.round(val(f, { x }))); },
  "1.5.1": (q, t) => { const e = /equation (.+) has two/.exec(t)![1], [a, b] = all(-40, 40, (x) => both(e, { x })); return onlyS(q, a * b); },
  "1.5.2": (q, t) => { const e = /(\d+\(x [+−] \d+\)³ − \d+ = [\d,]+)/.exec(t)![1]; return only(q, find(-60, 60, (x) => both(e, { x }))); },
  "1.5.3": (q, t) => { const [, A, B, w, e] = /^x² = (\d+) and y² = (\d+)\. What is the (\w+) possible value of (x [+−] y)\?/.exec(t)!, v = all(-40, 40, (n) => n * n === Number(A)).flatMap((x) => all(-40, 40, (n) => n * n === Number(B)).map((y) => (e.includes("+") ? x + y : x - y))); return onlyS(q, w === "greatest" ? Math.max(...v) : Math.min(...v)); },
  "1.5.4": (q, t) => { const [, k, s, c, m] = /^∛\((\d)x ([+−]) (\d+)\) = (−\d)\./.exec(t)!; return onlyS(q, find(-500, 300, (x) => Number(k) * x + (s === "+" ? 1 : -1) * Number(c) === SV(m) ** 3)); },
  "1.6.1": (q, t) => only(q, expo(/(?:Find n: |^)(.+?)\./.exec(t)![1])),
  "1.6.2": (q, t) => only(q, expo(/(?:Find n: |^)(.+?)\./.exec(t)![1])),
  "1.6.3": (q, t) => only(q, expo(/(?:Find n: |^)(.+?)\./.exec(t)![1].replace(/\((\d+)ⁿ\)/, "($1ⁿ)"), 0, 12)),
  "1.7.1": (q, t) => onlyS(q, expo(/(\(\d\/\d+\)ⁿ = [\d,/]+)/.exec(t)![1])),
  "1.7.2": (q, t) => is(q, val(/value of (.+)\?/.exec(t)![1])),
  "1.7.3": (q, t) => is(q, val(/value of (.+)\?/.exec(t)![1])),
  "1.7.4": (q, t) => onlyS(q, expo(/(?:Find n: |^)(.+?)\./.exec(t)![1])),
  "1.7.5": (q, t) => { const e = /equivalent to (.+)\? \(/.exec(t)![1], pts = [[1.3, 0.7], [0.6, 2.1], [1.9, 1.1]]; const L = [...new Set(e.match(/[a-z]/g)!)]; return pred(q, (o) => pts.every(([a, b]) => near(val(o, { [L[0]]: a, [L[1]]: b }), val(e, { [L[0]]: a, [L[1]]: b })))); },
  "1.8.1": (q, _t, [T, N, B]) => {
    const r1 = (n: number) => { const p = 10 ** Math.floor(Math.log10(n) + 1e-12); return Math.round(n / p) * p; };
    const v = r1(T) / (r1(N) * r1(B)); if (Math.abs(T / (N * B) / v - 1) > 0.16) throw new Error("the estimate is too far off"); return pred(q, (o) => near(sciF(o), v));
  },
  "1.9.1": (q, t) => onlyS(q, expo(/(?:^|makes )(\d.+ 10ⁿ)/.exec(t)![1])),
  "1.9.2": (q) => { const d = (q.pic as { t: string }).t, E = (o: string) => Number(o.replace("E−", "e-").replace("E", "e")); return pred(q, (o) => { if (!/^\d(\.\d+)?E/.test(o) || /^0/.test(o)) throw new Error(o); return near(E(o), E(d) ** 2); }); },
  "1.9.3": (q, t) => { const o = [q.answer, ...q.wrong.map((w) => w.option)].sort((a, b) => val(a) - val(b)); return pred(q, (x) => x === o[/second least/.test(t) ? 1 : 2]); },
  "1.10.1": (q, t) => { const [a, b, c] = [...t.matchAll(/\(([^()]+)\)/g)].map((m) => val(m[1])); return is(q, b + c - a, sciF); },
  "1.10.2": (q, t) => is(q, val(/What is (.+) in scientific/.exec(t)![1]), sciF),
  "1.10.3": (q, t) => { const [, a, b, c] = /product of (.+) and (.+) is divided by (.+)\. What/.exec(t)!; return is(q, (val(a) * val(b)) / val(c), sciF); },
  "1.10.4": (q, t) => { const [, p, g, ton, d] = /region, (\S+ × \S+) people each (?:use|throw away) about ([\d.]+) .* A ton is ([\d,]+) .* in (\d+) (?:days|years)/.exec(t)!; return is(q, (val(p) * Number(g) * Number(d)) / Number(plain(ton)), sciF); },
};
/** the calculations of the corrections, with powers, roots and repeating decimals, are right */
export const X: Checks = Object.fromEntries(Object.entries(X0).map(([k, f]) => [k, (q, t, n) => { worked(plain(q.right.slice(q.answer.length + 2).replace(/\u00a0/g, " "))); return f(q, t, n); }]));
