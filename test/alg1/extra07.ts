// Algebra 1 Topic 7: the extra hard questions (src/math/alg1/extra07.ts), worked out again from their text and picture.
import type { Question } from "../../src/math/course";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, SV } from "../g6/num";
import { clean, same, val } from "./check06";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b)), P = [0.7, 1.9, -2.3, 3.1], UP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const span = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i), gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
/** the one integer that makes f true */
const one = (f: (k: number) => boolean, lo = -300, hi = 300) => { const l = span(lo, hi).filter(f); if (l.length !== 1) throw new Error(`${l.length} solutions: ${l.slice(0, 5)}`); return l[0]; };
/** the polynomial of a function, its coefficients from x⁰ up (degree at most 6) */
const coef = (f: (x: number) => number, n = 3) => { const A = span(0, n).map((i) => [...span(0, n).map((k) => (i - 1) ** k), f(i - 1)]); for (let i = 0; i <= n; i++) { const p = A.findIndex((w, j) => j >= i && Math.abs(w[i]) > 1e-9); [A[i], A[p]] = [A[p], A[i]]; for (let j = 0; j <= n; j++) if (j !== i) { const q = A[j][i] / A[i][i]; A[j] = A[j].map((v, c) => v - q * A[i][c]); } } return A.map((w, i) => Math.round((w[n + 1] / w[i]) * 1e6) / 1e6 + 0); };
const ltr = (e: string) => /(?<![a-z])([xnaty])(?![a-z])/.exec(e.replace(/k/g, ""))![1];
const sets = (q: Question) => (q.pic as unknown as { sets: number[][] }).sets.map((s) => (x: number) => (s[0] - s[1]) * x * x + (s[2] - s[3]) * x + s[4] - s[5]);
const isP = (q: Question, f: (x: number) => number) => pred(q, (o) => P.every((x) => near(val(o, { x }), f(x))));

export const X: Checks = {
  "7.1.1": (q, t) => { const m = /a\^\(k\)b([⁰¹²³⁴-⁹]*) .*?a([⁰¹²³⁴-⁹]*)b\^\(k \+ (\d+)\) have the degree (\d+)/.exec(t)!, e = (s: string) => (s ? [...s].reduce((a, c) => 10 * a + UP.indexOf(c), 0) : 1); return pred(q, (o) => Math.max(SV(o) + e(m[1]), e(m[2]) + SV(o) + +m[3]) === +m[4]); },
  "7.1.2": (q, t) => { const m = /polynomials is (.+?)\. The first one minus the second one is (.+?)\. Which polynomial is the (first|second)/.exec(t)!, s = m[3] === "first" ? 1 : -1; return isP(q, (x) => (val(m[1], { x }) + s * val(m[2], { x })) / 2); },
  "7.1.3": (q, t) => { const [A, B] = sets(q), two = t.includes("first row two times"); return isP(q, (x) => (two ? 2 * A(x) - B(x) : A(x) - 2 * B(x))); },
  "7.1.4": (q, t) => { const m = /is \((.+?)\) \S+ long and \((.+?)\)/.exec(t)!, n = t.includes("square has") ? 4 : 3; return isP(q, (x) => (2 * (val(m[1], { x }) + val(m[2], { x }))) / n); },
  "7.2.1": (q) => { const [[a, b], [c]] = (q.pic as unknown as { parts: string[][] }).parts.map((r) => r.map((e) => (e === "k" ? 0 : val(e, { x: 1 })))); return pred(q, (o) => near(a * SV(o), b * c)); },
  "7.2.2": (q, t) => { const m = /product (.+), the coefficient of x is (\S+)\. /.exec(t)!, C = (k: number) => coef((x) => val(m[1], { x, k })), k = one((i) => near(C(i)[1], SV(m[2])), -40, 40); return onlyS(q, C(k)[2]); },
  "7.2.3": (q, t) => { const m = /for \((.+?)\)\((.+?)\) with/.exec(t)!, [a, c] = m.slice(1).map((e) => coef((x) => val(e, { x }), 1).map(Math.abs)); return only(q, a[1] * c[0] + a[0] * c[1]); },
  "7.2.4": (q, t) => { const [l, r] = clean(/For every x, (.+)\. What/.exec(t)![1]).split(" = "); const k = one((i) => near(val(l, { x: 0, k: i }), val(r, { x: 0, m: 0 }))); return pred(q, (o) => P.every((x) => near(val(l, { x, k }), val(r, { x, m: SV(o) })))); },
  "7.3.1": (q, t) => { const m = /= (\S+) and x ([+−]) y = (\S+)\. What/.exec(t)!, E = SV(m[1]), s = SV(m[3]); return pred(q, (o) => { const x = SV(o), y = m[2] === "+" ? s - x : x - s; return near(x * x - y * y, E); }); },
  "7.3.2": (q, t) => { const m = /gets (\d+) \S+ longer, and the other one (\d+) \S+ shorter\. The area (?:stays|gets (\d+) .*? (larger|smaller))/.exec(t)!, e = m[3] ? (m[4] === "larger" ? 1 : -1) * +m[3] : 0; return pred(q, (o) => near((SV(o) + +m[1]) * (SV(o) - +m[2]), SV(o) ** 2 + e)); },
  "7.4.1": (q, t) => { const m = /of (\d+)n.* and kn.* is (\d+)n.* from (\d+) to (\d+)\./.exec(t)!.slice(1).map(Number); return only(q, one((k) => gcd(k, m[0]) === m[1], m[2], m[3])); },
  "7.4.2": (q, t) => { const [l, r] = clean(/For every x, (.+)\. What/.exec(t)![1]).split(" = "), ok: number[] = []; for (const m of span(1, 90)) for (const k of span(-90, 90)) if (P.every((x) => near(val(l, { x, k }), val(r, { x, m })))) ok.push(k + m); if (ok.length !== 1) throw new Error(t); return onlyS(q, ok[0]); },
  "7.5.1": fac, "7.6.1": fac,
  "7.6.2": (q, t) => { const e = /polynomial (.+?) can be/.exec(t)![1], v = ltr(e); return onlyS(q, one((k) => { const c = coef((x) => val(e, { [v]: x, k })); return near(c[3] * c[0], c[2] * c[1]); })); },
  "7.6.3": (q) => { const s = (q.pic as unknown as { sets: number[][] }).sets[0], [A, B, C] = [s[0], s[2], s[4]], ok = new Set<string>(); for (const a of span(1, A)) for (const p of span(1, C)) if (A % a === 0 && C % p === 0 && a * (C / p) + p * (A / a) === B) ok.add(`${a + A / a},${p + C / p}`); if (ok.size !== 1) throw new Error("rectangles"); const [m, n] = [...ok][0].split(",").map(Number); return isP(q, (x) => 2 * (m * x + n)); },
  "7.7.1": (q, t) => { const e = clean(t.split(" is the square")[0]), v = ltr(e); return pred(q, (o) => { const c = coef((x) => val(e, { [v]: x, k: SV(o) }), 2); return near(c[1] ** 2, 4 * c[2] * c[0]); }); },
  "7.7.2": (q, t) => { const m = /^(.+?) is the same as (.+?), and m/.exec(t)!, ok: number[] = []; for (const a of span(-9, 9)) for (const b of span(-9, a)) if (P.every((x) => near(val(m[1], { x }), val(m[2], { x, m: a, n: b })))) ok.push(a - b); if (ok.length !== 1) throw new Error(t); return onlyS(q, ok[0]); },
};
/** the zero of the factor is a zero of the polynomial */
function fac(q: Question, t: string) { const m = /^\((.+?)\) is a factor of (.+?)\. What/.exec(t)!, v = ltr(m[2]), z = -val(m[1], { [v]: 0 }) / (val(m[1], { [v]: 1 }) - val(m[1], { [v]: 0 })); return pred(q, (o) => near(val(m[2], { [v]: z, k: SV(o) }), 0)); }
export { same };
