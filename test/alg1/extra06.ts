// Algebra 1 Topic 6: the extra hard questions (src/math/alg1/extra06.ts), worked out again from their text and picture.
import type { Question } from "../../src/math/course";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, pairs, type Pt, SV } from "../g6/num";
import { clean, val } from "./check06";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b)), SUB = "₀₁₂₃₄₅₆₇₈₉";
const ints = (t: string) => [...clean(t).matchAll(/\d+(?:\.\d+)?/g)].map((m) => Number(m[0])), sub = (t: string) => Number([...t].map((c) => SUB.indexOf(c)).join(""));
const rows = (q: Question) => { const [x, y] = (q.pic as unknown as { rows: (string | number)[][] }).rows; return x.map((v, i) => [String(v), String(y[i])] as [string, string]); };
/** both sides of an equation are equal for the letters of `v`, at three values of the free letter */
const holds = (e: string, v: Record<string, number>, free = "") => { const [l, r] = clean(e).split(" = "); return (free ? [1.3, 2, 3.7] : [1]).every((x) => near(val(l, { ...v, ...(free ? { [free]: x } : {}) }), val(r, { ...v, ...(free ? { [free]: x } : {}) }))); };
/** a × b^x through two points, b > 0 */
const exp2 = ([x, y]: Pt, [u, w]: Pt) => { const b = (w / y) ** (1 / (u - x)), a = y / b ** x; return (t: number) => a * b ** t; };
const free = (t: string) => ["x", "a", "y"].find((v) => new RegExp(`(^|[^a-z])${v}([^a-z]|$)`).test(t.split("What")[0]))!;
const R = (n: number) => Math.round(n * 1e6) / 1e6;

export const X: Checks = {
  "6.1.1": (q, t) => { const m = /number, and (.+) = (\S+)\. What is (.+)\?/.exec(t)!, V = SV(m[2]); let n = 0; for (let k = 2; k < 100001 && !n; k++) if (near(val(m[1], { n: k }), V)) n = k; return only(q, R(val(m[3], { n }))); },
  "6.1.2": (q, t) => { const e = /^Solve (.+)\. What/.exec(t)![1]; const [l, r] = clean(e).split(" = "); return pred(q, (o) => near(val(l, { x: SV(o) }) / val(r, { x: SV(o) }), 1)); },
  "6.1.3": (q, t) => { const e = t.split(". What")[0]; return pred(q, (o) => holds(e, { k: val(o) }, free(t))); },
  "6.1.4": (q, t) => { const e = t.split(". What")[0]; return pred(q, (o) => holds(e, { k: val(o) })); },
  "6.1.5": (q, t) => { const e = /positive, and (.+)\. What/.exec(t)![1], v = ["x", "a", "y"].find((c) => e.includes(`k${c}`))!, [l, r] = clean(e).split(" = "), at = (k: number, m: number, x: number) => val(l.replace("^(m)", `^(${String(m).replace("-", "−")})`), { k, [v]: x }); let k = 0, m = 0; for (let i = 1; i <= 2000 && !k; i++) if (near(at(i, 0, 1), val(r, { [v]: 1 }))) k = i; for (let i = -9; i <= 9 && !m; i++) if (i && near(at(k, i, 2), val(r, { [v]: 2 })) && near(at(k, i, 3), val(r, { [v]: 3 }))) m = i; return onlyS(q, k + m); },
  "6.1.6": (q, t) => { const e = t.split(". What")[0]; return pred(q, (o) => holds(e, { k: val(o) }, free(t))); },
  "6.2.1": (q, t) => { const [p, s] = pairs(t); return onlyS(q, R(exp2(p, s)(SV(/What is f\((.+?)\)/.exec(t)![1])))); },
  "6.2.2": (q) => { const [a, b, c] = rows(q), f = exp2([SV(a[0]), SV(a[1])], [SV(b[0]), SV(b[1])]); return only(q, R(f(SV(c[0])))); },
  "6.2.3": (q, t) => { const [p, s] = (q.pic as unknown as { pts: Pt[] }).pts, f = exp2(p, s), [, x, y] = /f\((\d+)\) − f\((\d+)\)/.exec(t)!; return only(q, R(f(+x) - f(+y))); },
  "6.2.4": (q, t) => { const n = ints(t), a = n[2], x = n[3], E = n[5], k = n[6]; return only(q, R(exp2([0, a], [x, E])(k) - (a + ((E - a) / x) * k))); },
  "6.2.5": (q) => { const [a, , c] = rows(q).map((r) => r[1]), A = SV(a), C = SV(c); return only(q, R(Math.abs((A + C) / 2 - Math.sqrt(A * C)))); },
  "6.2.6": (q, t) => { const [s, p, b, k] = ints(t); return pred(q, (o) => near(s * 2 ** (SV(o) / p), b * 2 ** (SV(o) / k))); },
  "6.3.1": (q, t) => { const [h, T, e, m] = ints(t), S = e * 2 ** (T / h); return only(q, R(S - S * 0.5 ** (m / h))); },
  "6.3.2": (q, t) => { const [, A, , B] = ints(t); return only(q, R((A * A) / B)); },
  "6.3.3": (q, t) => { let v = 100; for (const m of t.matchAll(/(rises|falls) by (\d+)%/g)) v *= 1 + ((m[1] === "rises" ? 1 : -1) * +m[2]) / 100; if (t.includes("greater") !== v > 100) throw new Error(t); return only(q, R(Math.abs(v - 100))); },
  "6.3.4": (q, t) => { const [A, p, B, d, n] = ints(t), s = / A has .*? (gains|loses)/.exec(t)![1] === "gains" ? 1 : -1, e = / B has .*? (gains|loses)/.exec(t)![1] === "gains" ? 1 : -1; let a = A, b = B; for (let i = 0; i < n; i++) { a *= 1 + (s * p) / 100; b += e * d; } return only(q, R(a - b)); },
  "6.3.5": (q, t) => { const [S, E, n] = ints(t); return only(q, R(S * (E / S) ** n - (S + (E - S) * n))); },
  "6.4.1": (q, t) => { const l = clean(t).split(" are the")[0].split(", "); return pred(q, (o) => { const [a, b, c] = l.map((e) => val(e, { k: SV(o) })); return near(b * b, a * c) && a !== 0; }); },
  "6.4.2": (q, t) => { const m = /a(.) = (\S+) and a(.) = (\S+)\. .*greater than (\S+)\?/.exec(t)!, f = exp2([sub(m[1]), SV(m[2])], [sub(m[3]), SV(m[4])]); let n = 1; while (f(n) <= SV(m[5]) + 1e-6) n++; return only(q, n); },
  "6.4.3": (q, t) => { const m = /aₙ₋₁ ([+−]) (\d+)\. .*a₁ = (\S+) and a₂ = (\S+)\. /.exec(t)!, c = (m[1] === "+" ? 1 : -1) * +m[2], a = SV(m[3]), b = SV(m[4]), k = (b - c) / a; return onlyS(q, k * (k * b + c) + c); },
  "6.4.4": (q, t) => { const m = /a₁ = (\S+) and aₙ = (\S+) × aₙ₋₁\. .*bₙ = (.+)\. For/.exec(t)!; return pred(q, (o) => { let a = SV(m[1]); for (let i = 1; i < SV(o); i++) a *= SV(m[2]); return near(a, val(m[3], { n: SV(o) })); }); },
  "6.4.5": (q, t) => { const m = /sequence is (\S+), and the .* is (\S+)\. What is a(.)\?/.exec(t)!, r = SV(m[1]), a = SV(m[2]) / (1 + r + r * r); return onlyS(q, R(a * r ** (sub(m[3]) - 1))); },
  "6.5.1": (q, t) => { const k = SV(/close to y = (\S+) on/.exec(t)![1]), [p, s] = pairs(t), f = exp2([p[0], p[1] - k], [s[0], s[1] - k]); return onlyS(q, R(f(SV(/What is f\((.+?)\)/.exec(t)![1])) + k)); },
};
