// The check of Algebra 2 Topic 3 (Polynomial Functions): every question is worked out again from its words or its picture; the right answer
// fits, and the three wrong ones do not. One table per chapter: [the words of a question, which answers are right]. Nothing is taken from the generators.
//   poly   the numbers in front of 1, x, x², … of any product or sum        zer   all zeros, real or not, each with its multiplicity
//   full   a product that is equal to a polynomial and cannot be factored again with whole numbers
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import type { CountPic } from "../../src/render/art-count";
import { abs, at, type F, INF, is, isS, isV, must, nums, opic, type P, type Row, run, S, sets, val, values, where, win, type Z, zeq, zval } from "./kit";

export type Pol = number[];
const UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", near = (a: number, b: number) => abs(a - b) <= 1e-7 * Math.max(1, abs(a), abs(b));
const cut = (p: Pol): Pol => { const q = p.map((c) => (abs(c) < 1e-9 ? 0 : c)); while (q.length > 1 && q[q.length - 1] === 0) q.pop(); return q; };
export const plus = (a: Pol, b: Pol, k = 1): Pol => cut(Array.from({ length: Math.max(a.length, b.length) }, (_, i) => (a[i] ?? 0) + k * (b[i] ?? 0)));
export const times = (a: Pol, b: Pol): Pol => { const r = Array<number>(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return cut(r); };
export const eqP = (a: Pol, b: Pol) => { const x = cut(a), y = cut(b); return x.length === y.length && x.every((c, i) => near(c, y[i])); };
export const ev = (p: Pol, x: number) => p.reduceRight((s, c) => s * x + c, 0), deg = (p: Pol) => cut(p).length - 1, lead = (p: Pol) => cut(p)[deg(p)];
const body = (t: string) => t.replace(/^(?:[a-z]\([a-z]\)|y) = /, "");
/** the polynomial in the letter v; other letters have the values of `k` */
export const poly = (t: string, v = "x", k: Record<string, number> = {}): Pol => {
  const e = body(t), T = e.match(/\d+(?:\.\d+)?|[⁰¹²³⁴-⁹]+|[a-z()+−×÷/]/g) ?? []; expect(T.join(""), `a polynomial: ${t}`).toBe(e.replace(/ /g, "")); let i = 0;
  const atom = (): Pol => { const x = T[i++]; expect(x, `a polynomial: ${t}`).toBeDefined(); if (x === "(") { const s = sum(); expect(T[i++], t).toBe(")"); return s; } if (x === v) return [0, 1]; if (k[x] !== undefined) return [k[x]]; expect(x, `a number in ${t}`).toMatch(/^\d/); return [+x]; };
  const pw = (): Pol => { let x = atom(); while (T[i] && UP.includes(T[i][0])) { const n = Number([...T[i++]].map((c) => UP.indexOf(c)).join("")); let y: Pol = [1]; for (let j = 0; j < n; j++) y = times(y, x); x = y; } return x; };
  const by = (x: Pol, y: Pol): Pol => { expect(y.length === 1 && y[0] !== 0, `a number below the line: ${t}`).toBe(true); return x.map((c) => c / y[0]); };
  const fac = (): Pol => { let x = pw(); while (T[i] && !/^[)+−×÷]$/.test(T[i])) { if (T[i] === "/") { i++; x = by(x, pw()); } else x = times(x, pw()); } return x; };
  const sg = (): Pol => { if (T[i] === "−") { i++; return fac().map((c) => -c); } return fac(); };
  const prod = (): Pol => { let x = sg(); while (T[i] === "×" || T[i] === "÷") { const o = T[i++], y = sg(); x = o === "×" ? times(x, y) : by(x, y); } return x; };
  const sum = (): Pol => { let x = prod(); while (T[i] === "+" || T[i] === "−") { const o = T[i++], y = prod(); x = plus(x, y, o === "+" ? 1 : -1); } return x; };
  const x = sum(); expect(i, `the whole polynomial: ${t}`).toBe(T.length); return cut(x);
};
/** the letter of a polynomial with one letter */
export const letter = (t: string) => { const l = new Set(body(t).match(/[a-z]/g)); expect(l.size, `one letter: ${t}`).toBe(1); return [...l][0]; };
/** quotient and remainder */
export const divide = (p: Pol, d: Pol): [Pol, Pol] => { let r = cut(p); const q = Array<number>(Math.max(1, p.length - d.length + 1)).fill(0), D = cut(d); while (r.length >= D.length && !(r.length === 1 && r[0] === 0)) { const k = r.length - D.length, c = r[r.length - 1] / D[D.length - 1]; q[k] = c; r = plus(r.slice(0, -1), D.slice(0, -1).map((x) => x * c).reduce<Pol>((l, x, j) => { l[j + k] = x; return l; }, Array<number>(k).fill(0)), -1); } return [cut(q), cut(r)]; };
/** is the answer this polynomial, in standard form? */
export const isPol = (p: Pol, std = true) => (o: string) => { if (std) expect(body(o), "standard form").not.toMatch(/\)\(|\)[⁰¹²³⁴-⁹]/); const l = body(o).match(/[a-z]/); return eqP(poly(o, l?.[0] ?? "x"), p); };

const cm = (a: Z, b: Z): Z => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], cd = (a: Z, b: Z): Z => { const n = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; };
const deriv = (p: Pol): Pol => (p.length < 2 ? [0] : cut(p.slice(1).map((c, i) => c * (i + 1))));
const monic = (p: Pol) => { const q = p.map((c) => (abs(c) < 1e-6 * Math.max(...p.map(abs)) ? 0 : c)); while (q.length > 1 && q[q.length - 1] === 0) q.pop(); const a = q[q.length - 1]; return q.map((c) => c / a); };
export const gcdP = (a: Pol, b: Pol): Pol => { let x = monic(a), y = b; for (let i = 0; i < 20 && Math.max(...y.map(abs)) > 1e-6 * Math.max(...x.map(abs)); i++) { const r = divide(x, monic(y))[1]; x = monic(y); y = r; } return x; };
/** the different zeros of a polynomial without double zeros (Durand and Kerner) */
const simple = (p0: Pol): Z[] => {
  const p = monic(p0), n = deg(p); if (n < 1) return []; const big = 1 + Math.max(...p.slice(0, -1).map((c, i) => abs(c) ** (1 / (n - i))));
  let w: Z[] = Array.from({ length: n }, (_, k) => [big * 0.7 * Math.cos(0.4 + (2 * Math.PI * k) / n), big * 0.7 * Math.sin(0.4 + (2 * Math.PI * k) / n)]); const f = (x: Z) => p.reduceRight<Z>((s, c) => { const y = cm(s, x); return [y[0] + c, y[1]]; }, [0, 0]);
  for (let t = 0; t < 300; t++) { let move = 0; w = w.map((x, k) => { const d = cd(f(x), w.reduce<Z>((s, y, j) => (j === k ? s : cm(s, [x[0] - y[0], x[1] - y[1]])), [1, 0])); move = Math.max(move, Math.hypot(...d)); return [x[0] - d[0], x[1] - d[1]]; }); if (move < 1e-13 * big) break; }
  return w.map(([a, b]) => [abs(a) < 1e-9 ? 0 : a, abs(b) < 1e-7 ? 0 : b]);
};
/** all zeros, real or not, with their multiplicity */
export const zer = (p: Pol): { z: Z; m: number }[] => {
  let m0 = 0; while (p[m0] === 0 && m0 < p.length - 1) m0++; const q = p.slice(m0), out: { z: Z; m: number }[] = m0 ? [{ z: [0, 0], m: m0 }] : []; if (deg(q) < 1) return out;
  const snap = (x: number) => { const r = Math.round(x * 60) / 60; return abs(r - x) < 1e-6 ? r : x; }, one = simple(q), apart = one.every((a, i) => one.slice(0, i).every((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.01));
  if (apart) return [...out, ...one.map(([a, b]) => ({ z: [snap(a), snap(b)] as Z, m: 1 }))];
  const g = gcdP(q, deriv(q)), s = deg(g) ? divide(monic(q), g)[0] : q;
  for (const z of simple(s)) { let m = 1, d = deriv(q); while (deg(d) >= 0 && m < q.length) { const v = d.reduceRight<Z>((a, c) => { const y = cm(a, z); return [y[0] + c, y[1]]; }, [0, 0]), sz = d.reduce((a, c, i) => a + abs(c) * Math.hypot(...z) ** i, 0); if (Math.hypot(...v) > 1e-6 * Math.max(1, sz)) break; m++; d = deriv(d); } out.push({ z: [snap(z[0]), snap(z[1])], m }); }
  expect(out.reduce((a, x) => a + x.m, 0), `all zeros of ${p}`).toBe(deg(p)); return out;
};
/** the zeros of a product, factor by factor */
export const zerT = (t: string) => { const out: { z: Z; m: number }[] = []; for (const f of parts(body(t))) if (/[a-z]/.test(f)) for (const { z, m } of zer(poly(f))) { const o = out.find((x) => Math.hypot(x.z[0] - z[0], x.z[1] - z[1]) < 1e-6); if (o) o.m += m; else out.push({ z, m }); } expect(out.reduce((a, x) => a + x.m, 0), `all zeros of ${t}`).toBe(deg(poly(t))); return out; };
/** the different real zeros, from left to right */
export const real = (p: Pol) => zer(p).filter((x) => x.z[1] === 0).map((x) => x.z[0]).sort((a, b) => a - b), notReal = (l: { z: Z; m: number }[]) => l.filter((x) => x.z[1] !== 0).reduce((a, x) => a + x.m, 0);
const allZ = (p: Pol) => zer(p).map((x) => x.z);
/** the polynomial without one zero */
const less = (p: Pol, ...c: number[]) => c.reduce((q, x) => { const [a, r] = divide(q, [-x, 1]); expect(near(r[0], 0) || abs(r[0]) < 1e-6, `${x} is a zero of ${p}`).toBe(true); return a; }, p);

const isSq = (n: number) => n >= 0 && near(Math.round(Math.sqrt(n)) ** 2, n), divs = (n: number) => { const l: number[] = []; for (let d = 1; d <= abs(n); d++) if (near(abs(n) % d, 0)) l.push(d); return l; };
/** the possible rational zeros, positive ones only */
const cands = (p: Pol) => [...new Set(divs(p[0]).flatMap((a) => divs(lead(p)).map((b) => a / b)))];
/** the factors of a product: "2x(x − 3)²(x + 1)" → 2x, x − 3, x − 3, x + 1 */
const parts = (o: string): string[] => { const l: string[] = []; for (const m of o.matchAll(/\(([^()]+)\)([⁰¹²³⁴-⁹]+)?|([^()]+)/g)) { if (m[3]) l.push(m[3].trim()); else for (let i = 0; i < (m[2] ? Number([...m[2]].map((c) => UP.indexOf(c)).join("")) : 1); i++) l.push(m[1]); } return l; };
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : abs(a));
/** no factor with a letter can be factored again with whole numbers, and none has a common number */
const done = (o: string, v: string, k: Record<string, number> = {}) => { for (const t of parts(o)) { if (t === "−" || !/[a-z]/.test(t) || !/ /.test(t)) continue; const p = poly(t, v, k), n = deg(p); expect(p.reduce(gcd, 0), `no common factor: ${t} in ${o}`).toBe(1); if (n === 2) expect(isSq(p[1] ** 2 - 4 * p[0] * p[2]), `factored completely: ${o}`).toBe(false); if (n > 2) { expect(n, `factored completely: ${o}`).toBe(3); expect(cands(p).some((c) => near(ev(p, c), 0) || near(ev(p, -c), 0)), `factored completely: ${o}`).toBe(false); } } };
/** the product is this polynomial; the right answer is also factored completely */
export const full = (e: string, q: Question) => { const v = letter(e), p = poly(e, v); done(body(q.answer), v); return (o: string) => eqP(poly(o, v), p); };
/** the same for two letters: compared at many points */
const PT: P[] = [[1, 2], [2, 1], [3, -1], [-2, 5], [1, -3], [4, 3], [-1, -2], [5, 2], [7, -4]];
const same2 = (e: string, q?: Question) => { const [a, b] = [...new Set(e.match(/[a-z]/g))].sort(); expect(b, `two letters: ${e}`).toBeDefined(); if (q) done(q.answer, a, { [b]: 1 }); return (o: string) => PT.every(([x, y]) => near(must(o, { [a]: x, [b]: y }), must(e, { [a]: x, [b]: y }))); };

const C = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); }, rowN = (n: number) => Array.from({ length: n + 1 }, (_, k) => C(n, k));
const up = (t: string) => Number([...t].map((c) => UP.indexOf(c)).join("")), SUP = "([⁰¹²³⁴-⁹]+)", ORD: Record<string, number> = { second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6 };
const list = (o: string) => o.split(", ").map(Number);

// ---- the graph of a polynomial function ----
/** the points of a curve with x = 0, 0.1, 0.2, …: the ones at the border of the window are less exact */
const grid = (c: P[]) => { const l = c.filter(([x]) => abs(x * 10 - Math.round(x * 10)) < 1e-6 && Number.isFinite(x)); expect(l.length, "points of a curve").toBeGreaterThan(8); return l; };
/** the curve of a picture as a polynomial of this degree, through points far from each other */
export const curve = (c0: P[], n: number): Pol => {
  const c = grid(c0).slice(1, -1), k = Array.from({ length: n + 1 }, (_, i) => c[Math.round((i * (c.length - 1)) / n)]); let p: Pol = [0];
  k.forEach(([x, y], i) => { let b: Pol = [y]; k.forEach(([u], j) => { if (j !== i) b = times(b, [-u / (x - u), 1 / (x - u)]); }); p = Array.from({ length: Math.max(p.length, b.length) }, (_, j) => (p[j] ?? 0) + (b[j] ?? 0)); });
  p = p.map((v) => { const r = Math.round(v * 24) / 24; return r; }); for (const [x, y] of c) expect(abs(ev(p, x) - y) < 0.05, `a curve of degree ${n} through (${x}, ${y})`).toBe(true); return cut(p);
};
const drawn = (q: Question, n: number) => curve(win(q).crv[0], n);
/** the picture shows this polynomial where it is inside the window */
const shows = (w: CountPic, p: Pol) => { const c = (w as ReturnType<typeof win>).crv[0]; return grid(c).slice(1, -1).every(([x, y]) => abs(ev(p, x) - y) < 0.02); };
/** the ends of a curve: does it go up on the left, on the right? */
const tips = (c: P[]): [boolean, boolean] => [c[0][1] > c[1][1], c[c.length - 1][1] > c[c.length - 2][1]];
/** which x make this true, cut at the real zeros */
const signs = (p: Pol, ok: (y: number) => boolean) => where((x) => ok(abs(ev(p, x)) < 1e-7 ? 0 : ev(p, x)), real(p));
export const rel = (s: string) => (d: number) => { const z = abs(d) < 1e-9; return s === "<" ? d < 0 && !z : s === ">" ? d > 0 && !z : s === "≤" ? d < 0 || z : d > 0 || z; };
/** the lowest or the highest height of a polynomial function with an even degree */
const range = (p: Pol) => { if (deg(p) % 2) return [[-INF, false, INF, false]] as ReturnType<typeof S>; const y = real(deriv(p)).map((x) => ev(p, x)), up1 = lead(p) > 0, m = up1 ? Math.min(...y) : Math.max(...y); return (up1 ? [[m, true, INF, false]] : [[-INF, false, m, true]]) as ReturnType<typeof S>; };
/** the set of an answer whose ends may have roots: "(−∞, 1 − √7] or [1 + √7, ∞)" */
const setR = (o: string) => S(o.replace(/(−?\d+) ([+−]) (√?)(\d+)/g, (_, a: string, s: string, w: string, n: string) => String(Number(a.replace("−", "-")) + (s === "+" ? 1 : -1) * (w ? Math.sqrt(+n) : +n)).replace("-", "−")));
const nearS = (a: ReturnType<typeof S>, b: ReturnType<typeof S>) => a.length === b.length && a.every((p, i) => (p[0] === b[i][0] || abs(p[0] - b[i][0]) < 1e-6) && (p[2] === b[i][2] || abs(p[2] - b[i][2]) < 1e-6) && p[1] === b[i][1] && p[3] === b[i][3]);

// ---- the pictures of a division and of the triangle ----
type Synd = { kind: string; c: string; rows: string[][] }; type LDiv = { kind: string; p: string[]; rows: { c: string[] }[] }; type Pasc = { kind: string; rows: string[][] };
const pict = <T extends { kind: string }>(q: Question, kind: string): T => { const p = q.pic as unknown as T | undefined; expect(p?.kind, q.question).toBe(kind); return p!; };
const num = (t: string) => (t === "?" || t === "" ? NaN : must(t.replace(/(\d),(?=\d{3})/g, "$1")));
/** a synthetic division: the number on the left, the polynomial and the last row, all that is missing worked out */
const synd = (q: Question) => {
  const p = pict<Synd>(q, "synd"), a = p.rows[0].map(num), last = p.rows[2].map(num), c = p.c === "?" ? NaN : num(p.c); expect(a.every(Number.isFinite), "the first row").toBe(true); const r: number[] = [];
  if (Number.isFinite(c)) { a.forEach((v, i) => r.push(i ? r[i - 1] * c + v : v)); last.forEach((v, i) => { if (Number.isFinite(v)) expect(near(v, r[i]), `the last row: ${last}`).toBe(true); }); p.rows[1].map(num).forEach((v, i) => { if (Number.isFinite(v)) expect(near(v, r[i - 1] * c), "the second row").toBe(true); }); }
  return { p, a, last, c, r, pol: [...a].reverse() };
};

// ---- words with parameters ----
const one = (l: number[], t: string) => { expect(l.length, `one answer: ${t}`).toBe(1); return l[0]; };
const INTS = Array.from({ length: 401 }, (_, i) => i - 200);
/** the value of k that makes a linear condition true */
export const linear = (f: (k: number) => number, t: string) => { const b = f(0), a = f(1) - b; expect(abs(a) > 1e-9, `a condition for k: ${t}`).toBe(true); const k = -b / a; expect(abs(f(k)) < 1e-6, t).toBe(true); return k; };
const ENDS = (p: Pol) => { const r = lead(p) > 0, l = deg(p) % 2 ? !r : r; return `Left ${l ? "up" : "down"}, right ${r ? "up" : "down"}`; };
const vals = (t: string): Z[] => t.split(/, | and /).flatMap((x) => values(x));
/** the partners of zeros with a root or with i */
const conj = (t: string): string => t.replace(/( [+−] )(?=\d*(?:i|√))/, (s) => (s === " + " ? " − " : " + ")).replace(/^(−?)(\d*(?:i|√\d+))$/, (_, s: string, b: string) => (s ? b : `−${b}`));
const pairUp = (t: string): Z[] => t.split(/, | and /).flatMap((x) => (/[i√]/.test(x) ? [zval(x), zval(conj(x))] : [zval(x)]));
/** the polynomial with these zeros */
export const from = (l: Z[], a = 1): Pol => { const r = l.reduce<Z[]>((p, z) => { const q: Z[] = Array.from({ length: p.length + 1 }, () => [0, 0]); p.forEach((c, i) => { const s = cm(c, z); q[i + 1] = [q[i + 1][0] + c[0], q[i + 1][1] + c[1]]; q[i] = [q[i][0] - s[0], q[i][1] - s[1]]; }); return q; }, [[a, 0]]); return r.map((c) => { expect(abs(c[1]) < 1e-7, "real coefficients").toBe(true); return Math.round(c[0] * 1e7) / 1e7; }); };
export const build = (t: string, a = 1) => from(pairUp(t), a);
const without = (p: Pol, known: Z[]) => { const l = allZ(p); for (const k of known) expect(l.some((z) => Math.hypot(z[0] - k[0], z[1] - k[1]) < 1e-5), `${k} is a zero of ${p}`).toBe(true); return l.filter((z) => !known.some((k) => Math.hypot(z[0] - k[0], z[1] - k[1]) < 1e-5)); };
/** even: 1, odd: −1, neither: 0 */
const parity = (f: F) => { const X = [0.7, 1.3, 2.1, 3.4], e = X.every((x) => near(f(x), f(-x))), o = X.every((x) => near(f(x), -f(-x))); return e && o ? 2 : e ? 1 : o ? -1 : 0; };
const isPar = (k: number) => (o: string) => parity((x) => ev(poly(o), x)) === k;

const T: Record<string, Row[]> = {
  "3.1.1": [
    [/^(f\(x\) = .+?)\. .*degree (?:of f|does f have)\?$/, (m) => is(deg(poly(m[1])))],
    [/^(f\(x\) = .+?)\. .*leading coefficient/, (m) => is(lead(poly(m[1])))],
    [/^(f\(x\) = .+?)\. (?:What do the two ends|Which end behavior)/, (m) => (o) => o === ENDS(poly(m[1]))],
    [/^(f\(x\) = .+?)\. .*turning points/, (m) => is(deg(poly(m[1])) - 1)],
    [/^(?:Which function has this end behavior|The ends of a graph do this): (left (?:up|down), right (?:up|down))[?.]/, (m) => (o) => ENDS(poly(o)).toLowerCase() === m[1]],
    [/has exactly (\d+) turning points?\. /, (m) => (o) => { const n = must(o), t = +m[1]; return n > t && (n - 1 - t) % 2 === 0; }],
  ],
  "3.1.2": [
    [/^The graph shows a polynomial function with the degree 4\. /, (_, q) => { const c = win(q).crv[0], [l, r] = tips(c), y = grid(c).map((e) => e[1]), m = Math.round(r ? Math.min(...y) : Math.max(...y)); expect(l, "both ends go the same way").toBe(r); expect(win(q).pts?.some((e) => e[1] === m), `a marked point at the height ${m}`).toBe(true); return isS(r ? [[m, true, INF, false]] : [[-INF, false, m, true]]); }],
    [/^A polynomial function has the degree (\d+) and the leading coefficient (−?\d+)\. Its turning points are (.+?)\. (?:What|Which)/, (m) => { expect(+m[1] % 2, m[0]).toBe(0); const y = [...m[3].matchAll(/\(−?\d+, (−?\d+)\)/g)].map((x) => must(x[1])); expect(y.length, m[3]).toBe(3); return isS(must(m[2]) > 0 ? [[Math.min(...y), true, INF, false]] : [[-INF, false, Math.max(...y), true]]); }],
    [/^(f\(x\) = .+?) has the domain \[(−?\d+), (−?\d+)\]\. /, (m) => { const p = poly(m[1]), a = must(m[2]), b = must(m[3]), y = [a, b, ...real(deriv(p)).filter((x) => x > a && x < b)].map((x) => ev(p, x)); return isS([[Math.min(...y), true, Math.max(...y), true]]); }],
    [/^f is a polynomial function with the range (.+?)\. (?:What is the range of )?(g\(x\) = .+?)(?:\?|\. )/, (m) => { const [r] = S(m[1]), g = (y: number) => must(body(m[2]).replace("f(x)", "y"), { y }), a = g(1) - g(0), e = [r[0], r[2]].map((y) => (abs(y) === INF ? y * Math.sign(a) : g(y))); return isS([a > 0 ? [e[0], r[1], e[1], r[3]] : [e[1], r[3], e[0], r[1]]]); }],
    [/range (?:of|does) (f\(x\) = .+?)(?: have)?\?$/, (m) => isS(range(poly(m[1])))],
  ],
  "3.2.1": [
    [/^f\(x\) = (.+?) and \(f \+ g\)\(x\) = (.+?)\. .*g\((−?\d+)\)[.?]$/, (m) => is(ev(plus(poly(m[2]), poly(m[1]), -1), must(m[3])))],
    [/^f\(x\) = (.+?) and g\(x\) = (.+?)\. (?:What is|Find) (?:\(f ([+−]) g\)\(x\)|(\d*)f\(x\) ([+−]) (\d*)g\(x\))[.?]$/, (m) => { const a = +(m[4] || 1), b = +(m[6] || 1), s = (m[3] ?? m[5]) === "+" ? 1 : -1; return isPol(plus(poly(m[1]).map((c) => a * c), poly(m[2]), s * b)); }],
    [/^You subtract (.+?) from a polynomial and get (.+?)\. /, (m) => isPol(plus(poly(m[1]), poly(m[2])))],
    [/^You add a polynomial to (.+?) and get (.+?)\. /, (m) => isPol(plus(poly(m[2]), poly(m[1]), -1))],
  ],
  "3.2.2": [
    [/coefficient of x([⁰¹²³⁴-⁹]*)/, (m, _q, t) => { const e = /You multiply (.+?)\. |in the product (.+?)\?$/.exec(t)!; return is(poly(e[1] ?? e[2])[m[1] ? up(m[1]) : 1]); }],
    [/^(.+?) = (.+?) is true for every x\. .*([ab])[.?]$/, (m) => { const R = poly(m[2]), f = (a: number, b: number) => poly(m[1], "x", { a, b }), L = INTS.flatMap((a) => { const z = f(a, 0), b = near(z[2] ?? 0, R[2]) ? linear((k) => (f(a, k)[0] ?? 0) - R[0], m[0]) : NaN; return Number.isFinite(b) && eqP(f(a, b), R) ? [[a, b]] : []; }); expect(L.length, m[0]).toBe(1); return is(L[0][m[3] === "a" ? 0 : 1]); }],
    [/^(?:Multiply|What is) (.+?)(?:\. Which polynomial do you get|\ in standard form)\?$/, (m) => isPol(poly(m[1], letter(m[1])))],
  ],
  "3.3.1": [
    [/a³ \+ b³ = (\d+) and a \+ b = (\d+)\. /, (m) => is(+m[1] / +m[2])],
    [/^(?:Factor|Which product is(?: equal to)?) (.+?)(?:, factored)?(?: completely)?[.?]$/, (m, q) => (new Set(m[1].match(/[a-z]/g)).size > 1 ? same2(m[1], q) : full(m[1], q))],
  ],
  "3.3.2": [
    [/^You want to write (.+?) as a quadratic expression in u\. /, (m) => { const e = poly(m[1]).flatMap((c, i) => (c && i ? [i] : [])); expect(e.length === 2 && e[1] === 2 * e[0], m[1]).toBe(true); return (o) => { const x = /^u = x([⁰¹²³⁴-⁹]*)$/.exec(o); expect(x, o).not.toBeNull(); return (x![1] ? up(x![1]) : 1) === e[0]; }; }],
    [/^(?:Factor|Which product is(?: equal to)?) (.+?)(?:, factored)?( completely)?(?: with whole numbers)?[.?]$/, (m, q) => (new Set(m[1].match(/[a-z]/g)).size > 1 ? same2(m[1], q) : m[2] ? full(m[1], q) : (o) => eqP(poly(o, letter(m[1])), poly(m[1], letter(m[1]))))],
  ],
  "3.3.3": [
    [new RegExp(`\\([a-z] [+−] [a-z]\\)${SUP}[^⁰¹²³⁴-⁹]*(?:How many terms|when it is multiplied out)`), (m) => is(up(m[1]) + 1)],
    [new RegExp(`^You expand \\(([a-z]) [+−] ([a-z])\\)${SUP}\\. One term has \\1${SUP}?\\. `), (m) => is(up(m[3]) - (m[4] ? up(m[4]) : 1))],
    [new RegExp(`^One term of \\([a-z] \\+ [a-z]\\)${SUP} is .+?\\. The next term has [a-z]${SUP}?[a-z]${SUP}?\\. `), (m) => { const n = up(m[1]), k = m[3] ? up(m[3]) : 1; expect((m[2] ? up(m[2]) : 1) + k, m[0]).toBe(n); return is(C(n, k)); }],
    [new RegExp(`coefficient (?:does|of) x${SUP}?`), (m, _q, t) => is(poly(new RegExp(`\\([^()]+\\)${SUP}`).exec(t)![0])[m[1] ? up(m[1]) : 1])],
    [/^(?:What is|Expand) (.+?)(?:, multiplied out\?|\. What do you get\?)$/, (m) => isPol(poly(m[1], letter(m[1])))],
  ],
  "3.3.4": [
    [/^This is Pascal's triangle\. /, (_, q) => { const R = pict<Pasc>(q, "pasc").rows; let a = NaN; R.forEach((r, n) => { expect(r.length).toBe(n + 1); r.forEach((v, k) => { if (v === "?") { expect(a).toBeNaN(); a = C(n, k); } else expect(+v, `row ${n}`).toBe(C(n, k)); }); }); return is(a); }],
    [/^A row of Pascal's triangle begins with 1, (\d+), .*?(third|fourth|fifth)/, (m) => is(C(+m[1] + 1, ORD[m[2]] - 1))],
    [/^Look at the row that begins with 1, (\d+)\. /, (m) => is(rowN(+m[1]).reduce((a, b) => a + b))],
    [/add up to (\d+)\. .*second/, (m) => is(one(INTS.filter((n) => n > 0 && n < 60 && 2 ** n === +m[1]), m[0]))],
    [/^In the row that begins with 1, (\d+), there are (\d+) numbers\. The (second|third|fourth|fifth) one is (\d+)\. /, (m) => { const r = rowN(+m[1]), k = ORD[m[3]]; expect([r.length, r[k - 1]]).toEqual([+m[2], +m[4]]); return is(one(r.flatMap((v, i) => (v === +m[4] && i !== k - 1 ? [i + 1] : [])), m[0])); }],
    [/^Three neighbors in a row of Pascal's triangle are (\d+), (\d+) and (\d+)\. /, (m) => is(+m[1] + 2 * +m[2] + +m[3])],
    [/^The third numbers of the rows are .*? up to (\d+), which stands in the row that begins with 1, (\d+)\. /, (m) => { expect(C(+m[2], 2)).toBe(+m[1]); let s = 0; for (let n = 2; n <= +m[2]; n++) s += C(n, 2); return is(s); }],
  ],
  "3.3.5": [
    [new RegExp(`^You expand \\([a-z] \\+ [a-z]\\)${SUP}\\. `), (m) => (o) => { const r = rowN(up(m[1])), l = list(o); return l.length === r.length && l.every((v, i) => v === r[i]); }],
    [new RegExp(`^A row of Pascal's triangle is (.+?)\\. .*coefficient of x${SUP}? in (\\(.+?\\)${SUP})`), (m) => { expect(list(m[1])).toEqual(rowN(up(m[4]))); return is(poly(m[3])[m[2] ? up(m[2]) : 1]); }],
    [/^Work out (.+?) with a row/, (m) => is(must(m[1]))],
    [/^(?:What is|Expand) (.+?)(?:, multiplied out\?|\. What do you get\?)$/, (m) => (new Set(m[1].match(/[a-z]/g)).size > 1 ? same2(m[1]) : isPol(poly(m[1], letter(m[1]))))],
  ],
  "3.3.6": [
    [/^(?:What is|Work out) C\((\d+), (\d+)\)/, (m) => is(C(+m[1], +m[2]))],
    [new RegExp(`^You expand \\(([a-z]) \\+ ([a-z])\\)${SUP}\\. Which .*?\\1${SUP}?\\2${SUP}?`), (m) => (o) => { const n = up(m[3]), k = m[5] ? up(m[5]) : 1, c = /^C\((\d+), (\d+)\)$/.exec(o); expect((m[4] ? up(m[4]) : 1) + k, m[0]).toBe(n); return near(c ? C(+c[1], +c[2]) : must(o), C(n, k)); }],
    [/^You expand (\(.+?\)[⁰¹²³⁴-⁹]+), with the highest power of x first\. .*?(third|fourth|fifth|sixth)/, (m) => { const p = poly(m[1]), i = deg(p) - (ORD[m[2]] - 1); return (o) => { const t = poly(o); return deg(t) === i && near(lead(t), p[i]); }; }],
    [new RegExp(`coefficient (?:does|of) x${SUP}?`), (m, _q, t) => is(poly(new RegExp(`\\([^()]+\\)${SUP}`).exec(t)![0])[m[1] ? up(m[1]) : 1])],
  ],
  "3.4.1": [
    [/^The picture shows the first step of a long division\. /, (_, q) => { const p = pict<LDiv>(q, "ldiv"), e = (l: string[]) => poly(l.join(" ").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim().replace(/(\d),(?=\d{3})/g, "$1")); expect([p.rows.length, p.rows[1].c[0]]).toEqual([2, "?"]); const top = e(p.p), low = e(p.rows[0].c), d = plus(top, low), n = deg(top), w = d.map((c, j) => (j >= n - 2 ? c : 0)); return (o) => eqP(poly(o), w); }],
    [/remainder/, (_, _q, t) => { const m = /\((.+?)\) ÷ \((.+?)\)/.exec(t)!; return isPol(divide(poly(m[1]), poly(m[2]))[1]); }],
    [/^(?:What is|Divide|What do you get for) \((.+?)\) ÷ \((.+?)\)/, (m) => { const [q, r] = divide(poly(m[1]), poly(m[2])); return (o) => { const e = /^(.+?)(?: ([+−]) (\d+)\/\((.+)\))?$/.exec(o)!; if (e[4]) expect(eqP(poly(e[4]), poly(m[2])), o).toBe(true); return eqP(poly(e[1]), q) && near(e[3] ? (e[2] === "+" ? 1 : -1) * +e[3] : 0, r[0]); }; }],
  ],
  "3.4.2": [
    [/^You divide \((.+?)\) ÷ \((.+?)\) with synthetic division\. /, (m) => { const a = [...poly(m[1])].reverse(), c = -poly(m[2])[0]; return (o) => { const [l, r] = o.split(" | "); return must(l) === c && r.split(", ").map((x) => must(x)).join() === a.join(); }; }],
    [/^In this synthetic division, the number on the left and the second row are missing\. /, (_, q) => { const { a, last } = synd(q); const c = (last[1] - a[1]) / last[0]; a.forEach((v, i) => { if (i) expect(near(last[i], last[i - 1] * c + v), "the last row").toBe(true); }); return is(c); }],
    [/^The picture shows a finished synthetic division\. /, (_, q) => { const { r, pol, c } = synd(q); return (o) => { const m = /^(.+), remainder (.+)$/.exec(o)!; return eqP(plus(times(poly(m[1]), [-c, 1]), [must(m[2])]), pol) && near(must(m[2]), r[r.length - 1]); }; }],
    [/^The picture shows a synthetic division\. /, (_, q) => { const { p, r, c } = synd(q), l = p.rows.flatMap((w, y) => w.flatMap((v, x) => (v === "?" ? [[y, x]] : []))); expect(l.length, "one question mark").toBe(1); const [y, x] = l[0]; return is(y === 2 ? r[x] : r[x - 1] * c); }],
    [/^Use synthetic division\. .*?\((.+?)\) ÷ \((.+?)\)(.*)$/, (m) => { const [q, r] = divide(poly(m[1]), poly(m[2])); expect(r[0] !== 0, m[0]).toBe(m[3].includes("without the remainder")); return isPol(q); }],
  ],
  "3.4.3": [
    [/^The picture shows a synthetic division of f\(x\)\. .*f\((−?\d+)\)[.?]$/, (m, q) => { const { pol, c } = synd(q); expect(c).toBe(must(m[1])); return is(ev(pol, c)); }],
    [/^You divide (.+?) by \((.+?)\)\. /, (m) => is(ev(poly(m[1]), -poly(m[2])[0]))],
    [/^When you divide (.+?) by \((.+?)\), the remainder is (−?\d+)\. /, (m) => { const c = -poly(m[2])[0]; return is(linear((k) => must(m[1], { x: c, k }) - must(m[3]), m[0])); }],
    [/^(f\(x\) = .+?)\. .*?f\((−?\d+(?:\/\d+)?)\)/, (m) => is(ev(poly(m[1]), must(m[2])))],
  ],
  "3.5.1": [
    [/^(?:Which function belongs to|Which rule matches) this graph\?$/, (_, q) => { const p = drawn(q, 3); return (o) => shows(win(q), poly(o)) && eqP(poly(o), p); }],
    [/^The graph shows a polynomial function\. /, (_, q) => { const [l, r] = tips(win(q).crv[0]); return (o) => o === `${l === r ? "Even" : "Odd"} degree, ${r ? "positive" : "negative"} leading coefficient`; }],
    [/^(f\(x\) = .+?)\. (?:At which x does the graph touch|At one zero, the graph touches)/, (m) => is(one(zerT(m[1]).filter((x) => x.z[1] === 0 && x.m % 2 === 0).map((x) => Math.round(x.z[0])), m[0]))],
    [/^(?:Which graph shows|You graph) (f\(x\) = .+?)(?:\?$|\. )/, (m, q) => (o) => shows(opic(q, o), poly(m[1]))],
    [/^The graph shows a polynomial function with the degree 3\. Its zeros and the point/, (_, q) => is(lead(drawn(q, 3)))],
    [/^The graph shows f\. .*?f\(x\) (?:is )?(>|<|greater than|less than) 0\?$/, (m, q) => isS(signs(drawn(q, 3), rel(m[1][0] === "g" ? ">" : m[1][0] === "l" ? "<" : m[1])))],
  ],
  "3.5.2": [
    [/^f is a polynomial function with f\(.*?certainly a factor of (?:f\(x\) ([+−]) (\d+)|g\(x\))\?$/, (m, _q, t) => { const g = m[2] ? m : /g\(x\) = f\(x\) ([+−]) (\d+)/.exec(t)!, d = (g[1] === "+" ? 1 : -1) * +g[2], x = one([...t.matchAll(/f\((−?\d+)\) = (−?\d+)/g)].filter((v) => must(v[2]) + d === 0).map((v) => must(v[1])), t); return isPol([-x, 1]); }],
    [/^(f\(x\) = .+?)\. Which .*factor of f\(x\)\?$/, (m) => (o) => abs(ev(poly(m[1]), -poly(o)[0])) < 1e-9],
    [/^For a polynomial function f, you know that f\((−?\d+)\) = 0\. /, (m) => (o) => { const x = /^(x [+−] \d+) is a factor of f\(x\)$/.exec(o); return !!x && -poly(x[1])[0] === must(m[1]); }],
    [/^(x [+−] \d+) is a factor of a polynomial f\(x\)\. /, (m) => (o) => o === `f(${String(-poly(m[1])[0]).replace("-", "−")}) = 0`],
    [/^(x [+−] \d+) is a factor of (.+?)\. .*k[.?]$/, (m) => is(linear((k) => must(m[2], { x: -poly(m[1])[0], k }), m[0]))],
    [/(?:factor of|divide) ([a-z][⁰¹²³⁴-⁹]+ [+−] \d+)(?: without a remainder)?\?$/, (m) => { const v = letter(m[1]), p = poly(m[1], v); return (o) => divide(p, poly(o, v))[1].every((c) => abs(c) < 1e-9); }],
    [/^f is a polynomial function with the degree 3 and the leading coefficient (−?\d+)\. (x [+−] \d+) and (x [+−] \d+) are factors of f\(x\), and f\(0\) = (−?\d+)\. /, (m) => { const n = must(m[4]) / (must(m[1]) * poly(m[2])[0] * poly(m[3])[0]); return isPol([n, 1]); }],
  ],
  "3.5.3": [
    [/^(−?\d+) is a zero of (f\(x\) = .+?)\. .*[Ff]actor/, (m, q) => { const p = poly(m[2]); less(p, must(m[1])); return full(m[2], q); }],
    [/^(−?\d+)(?: and (−?\d+))? (?:is a zero|are zeros) of (f\(x\) = .+?)\. .*other two zeros/, (m) => isV(allZ(less(poly(m[3]), ...[m[1], m[2]].filter(Boolean).map((x) => must(x)))))],
  ],
  "3.5.4": [
    [/^(f\(x\) = .+?)\. .*?multiplicity (?:does the zero|of the zero) (−?\d+)/, (m) => is(zerT(m[1]).find((x) => near(x.z[0], must(m[2])) && x.z[1] === 0)?.m ?? NaN)],
    [/^(f\(x\) = .+?)\. .*multiplicity 2/, (m) => is(one(zerT(m[1]).filter((x) => x.m === 2).map((x) => Math.round(x.z[0])), m[0]))],
    [/^(f\(x\) = .+?)\. .*cross the x-axis\?$/, (m) => isV(zerT(m[1]).filter((x) => x.z[1] === 0 && x.m % 2).map((x) => x.z))],
    [/^(f\(x\) = .+?)\. .*zeros of f/, (m) => isV(zerT(m[1]).map((x) => x.z))],
  ],
  "3.5.5": [
    [/Each side of the bottom is x (\w+) long, .*? is (\d+) \1 higher than that\. Its volume in cubic \1 is (\d+) times the number x\. /, (m) => { const x = one(real([0, -+m[3], +m[2], 1]).filter((v) => v > 1e-6), m[0]); return (o) => { expect(o.endsWith(` ${m[1]}`), o).toBe(true); return near(nums(o)[0], x); }; }],
    [/^(?:What are (?:the|all) solutions of|Solve) (.+?) = 0(?:, real or not)?[.?]/, (m) => { const l = allZ(poly(m[1])); return isV(/real or not|with i/.test(m.input) ? l : (expect(l.every((z) => z[1] === 0), m[0]).toBe(true), l)); }],
  ],
  "3.5.6": [
    [/^You want to factor (.+?)\. /, (m) => { const p = poly(m[1]), e = p.flatMap((c, i) => (c ? [i] : [])), g = p.reduce(gcd, 0); return (o) => { const k = /^Take out (\d+)x$/.exec(o); return k ? e[0] === 1 && g === +k[1] : g === 1 && e[0] === 0 && (o.startsWith("Use the pattern") ? e.join() === "0,3" && near(Math.round(Math.cbrt(p[0])) ** 3, p[0]) : o.startsWith("Factor by") ? e.length === 4 : e.join() === "0,2,4"); }; }],
    [/^(?:Factor|Which product is) (.+?)(?:, factored)? completely with whole numbers[.?]$/, (m, q) => full(m[1], q)],
  ],
  "3.5.7": [[/^(?:What is the solution of|For which x is) (.+?) ([<>≤≥]) (.+?)\?$/, (m) => {
    const p = plus(poly(m[1]), poly(m[3]), -1), s = signs(p, rel(m[2])), R = real(p); if (deg(p) === 2 && zer(p)[0].z[1] !== 0) expect(s.length < 2).toBe(true);
    return (o) => (o === "No solution" ? !s.length && !(R.length === 1 && rel(m[2])(0)) : o === "All real numbers" ? s.length === 1 && s[0][0] === -INF && s[0][2] === INF : /^Only/.test(o) ? !s.length && R.length === 1 && rel(m[2])(0) && near(nums(o)[0], R[0]) : /^All numbers except/.test(o) ? sets(s, [[-INF, false, R[0], false], [R[0], false, INF, false]]) && near(nums(o)[0], R[0]) : nearS(setR(o), s));
  }]],
  "3.6.1": [
    [/^(f\(x\) = .+?)\. (?:Which number is possible|By the rational root theorem)/, (m) => { const c = cands(poly(m[1])); return (o) => c.some((v) => near(v, abs(must(o)))); }],
    [/^(f\(x\) = .+?)\. How many (?:numbers does|possible zeros)/, (m) => is(2 * cands(poly(m[1])).length)],
    [/^(f\(x\) = .+?)\. .*(?:is a zero of f\?)$/, (m) => (o) => abs(ev(poly(m[1]), must(o))) < 1e-7],
    [/^(f\(x\) = .+?)\. .*all zeros of f[.?]$/, (m) => isV(allZ(poly(m[1])))],
  ],
  "3.6.2": [
    [/^(f\(x\) = .+?)\. .*each with its multiplicity/, (m) => is(deg(poly(m[1])))],
    [/^A polynomial function has the degree (\d+)\. Its zero .+? has the multiplicity (\d+), and its zero .+? has the multiplicity (\d+)\. /, (m) => is(+m[1] - +m[2] - +m[3])],
    [/^The graph shows a polynomial function with the degree (\d)\. (The graph .+?\.) /, (m, q) => { const p = drawn(q, +m[1]), R = zer(p).filter((x) => x.z[1] === 0); expect(m[2]).toMatch(R.length === 0 ? /does not meet/ : R[0].m === 2 ? /touches the x-axis at one point, and this zero has the multiplicity 2/ : [, /once, and/, /twice/, , /four times/][R.length]!); return is(+m[1] - R.reduce((a, x) => a + x.m, 0)); }],
    [/^A polynomial function with real coefficients has the degree (\d+)\. /, (m) => (o) => { const k = must(o); return k <= +m[1] && (+m[1] - k) % 2 === 0; }],
    [/^(f\(x\) = .+?)\. How many .*(?:not real)/, (m) => is(notReal(zerT(m[1])))],
    [/^(f\(x\) = .+?), and f\((−?\d+)\) = 0\. /, (m) => { less(poly(m[1]), must(m[2])); return isV(allZ(poly(m[1]))); }],
  ],
  "3.6.3": [
    [/with rational coefficients has the zero (.+?)\. Which/, (m) => { const z = zval(conj(m[1])); return (o) => zeq(zval(o), z); }],
    [/with rational coefficients has the zeros (.+?)\. (?:What is its least|Which degree)/, (m) => is(pairUp(m[1]).length)],
    [/^A quadratic function with rational coefficients starts with x² and has the zero (.+?)\. /, (m) => isPol(build(m[1]))],
    [/with real coefficients and the degree 3\. Its leading coefficient is (−?\d+), and two of its zeros are (.+?)\. .*f\(0\)[.?]$/, (m) => { const p = build(m[2], must(m[1])); expect(deg(p)).toBe(3); return is(p[0]); }],
    [/with rational coefficients and the degree 3\. It starts with x³ and has the zeros (.+?)\. /, (m) => { const p = build(m[1]); expect(deg(p)).toBe(3); return isPol(p); }],
    [/^(f\(x\) = .+?) has the zero (.+?)\. .*whole number/, (m) => { const l = without(poly(m[1]), [zval(m[2]), zval(conj(m[2]))]); expect(l.length).toBe(1); return is(Math.round(l[0][0])); }],
  ],
  "3.6.4": [
    [/^A polynomial function has the leading coefficient (−?\d+)\. Its zero (−?\d+) has the multiplicity (\d), and its zero (−?\d+) has the multiplicity (\d)\. /, (m) => { const z = (x: string, n: string): Z[] => Array.from({ length: +n }, () => [must(x), 0]), p = from([...z(m[2], m[3]), ...z(m[4], m[5])], must(m[1])); return (o) => eqP(poly(o), p); }],
    [/^A polynomial function with the degree 3 has the zeros (.+?)\. Its graph goes through \((−?\d+), (−?\d+)\)\. /, (m) => is(must(m[3]) / ev(from(vals(m[1])), must(m[2])))],
    [/It starts with x³ and has the zeros (.+?)\. /, (m) => { const p = from(vals(m[1])); expect(deg(p)).toBe(3); return isPol(p); }],
    [/with the degree 3 and the zeros (.+?)\. f\((−?\d+)\) = (−?\d+)\. .*f\((−?\d+)\)[.?]$/, (m) => { const p = from(vals(m[1])); return is((must(m[3]) * ev(p, must(m[4]))) / ev(p, must(m[2]))); }],
    [/with the degree 3\. Its zeros are (.+?), and its leading coefficient is (\d+)\. /, (m) => isPol(from(vals(m[1]), +m[2]))],
  ],
  "3.6.5": [
    [/^A polynomial function with real coefficients (?:and the degree 4 )?has the zeros? (.+?)\. Which|^A polynomial function with real coefficients (?:and the degree 4 )?has the zeros? (.+?)\. What/, (m) => { const z = (m[1] ?? m[2]).split(" and ").map((x) => zval(conj(x))); return (o) => { const l = o.split(" and ").map((x) => zval(x)); return l.length === z.length && z.every((a) => l.some((b) => zeq(a, b))); }; }],
    [/^f\(x\) has real coefficients, and (.+?) is a zero of f\. /, (m) => isPol(build(m[1]))],
    [/^(f\(x\) = .+?) has the zero (.+?)\. .*the real zero of f/, (m) => { const l = without(poly(m[1]), [zval(m[2])]).filter((z) => abs(z[1]) < 1e-6); expect(l.length).toBe(1); return is(Math.round(l[0][0])); }],
    [/^(f\(x\) = .+?) has the zero (.+?)\. .*other (?:two|three) zeros/, (m) => isV(without(poly(m[1]), [zval(m[2])]))],
  ],
  "3.7.1": [
    [/^(f\(x\) = .+?)\. (?:Is this function even|Which word fits)/, (m) => { const k = parity((x) => ev(poly(m[1]), x)); return (o) => o === (k === 2 ? "Both even and odd" : k === 1 ? "Even" : k ? "Odd" : "Neither even nor odd"); }],
    [/^f is an (even|odd) function\. f\((−?\d+)\) = (−?\d+)( and f\((−?\d+)\) = (−?\d+))?\. (?:What is|Find) f\((−?\d+)\)(?: \+ f\((−?\d+)\))?[.?]$/, (m) => { const s = m[1] === "even" ? 1 : -1, K = new Map<number, number>(); for (const [x, y] of [[m[2], m[3]], [m[5], m[6]]]) if (x) { K.set(must(x), must(y)); K.set(-must(x), s * must(y)); } const g = (x: string) => { const v = K.get(must(x)); expect(v, m[0]).toBeDefined(); return v!; }; return is(g(m[7]) + (m[8] ? g(m[8]) : 0)); }],
    [/^(?:Which of these functions is|Only one of these functions is) (even|odd)(?:\?|\. Which one\?)$/, (m) => isPar(m[1] === "even" ? 1 : -1)],
    [/^(?:Which graph belongs to an|One of these functions is) (even|odd)/, (m, q) => (o) => { const c = (opic(q, o) as ReturnType<typeof win>).crv[0], f = at(c), s = m[1] === "even" ? 1 : -1; let n = 0; for (let x = 0; x <= 4; x += 0.25) { const a = f(x), b = f(-x); if (!Number.isFinite(a) || !Number.isFinite(b)) continue; n++; if (abs(a - s * b) > 0.03) return false; } expect(n, "points to compare").toBeGreaterThan(3); return true; }],
    [/^f is an even function, and g is an odd function\. Neither is 0 everywhere\. .*(even|odd)\?$/, (m) => (o) => {
      const E: F[] = [(x) => x * x + 2, (x) => x ** 4 - 3 * x * x + 1], O: F[] = [(x) => x ** 3 - 2 * x, (x) => x ** 5 + x], w = m[1] === "even" ? 1 : -1;
      return E.every((f) => O.every((g) => { const h = (x: number) => { let e = o; for (let i = 0; i < 9 && /[fg]\(/.test(e); i++) e = e.replace(/([fg])\((\([^()]*\)|[^()]*)\)/, (_, n: string, u: string) => { const v = (n === "f" ? f : g)(val(u, { x })); return `(${v < 0 ? `0 − ${abs(v).toFixed(9)}` : v.toFixed(9)})`; }); return val(e, { x }); }; expect(Number.isFinite(h(1.3)), o).toBe(true); const X = [0.7, 1.3, 2.1]; return X.every((x) => abs(h(x) - w * h(-x)) < 1e-4 * Math.max(1, abs(h(x)))); }));
    }],
    [/^(f\(x\) = .+?) is an (even|odd) function\. /, (m) => is(one(INTS.filter((k) => parity((x) => must(body(m[1]), { x, k })) === (m[2] === "even" ? 1 : -1)), m[0]))],
  ],
};
/** true: right; null: no such question */
export const checkT3 = (q: Question, id: string): boolean | null => run(T[id.slice(5).replace("/us", "")], q);
