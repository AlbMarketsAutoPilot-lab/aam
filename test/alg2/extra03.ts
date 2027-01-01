// The check of the extra hard questions of Algebra 2 Topic 3: each one is worked out again from its own words or its graph.
import { expect } from "vitest";
import type { Checks } from "../g5/kit";
import { curve, deg, divide, ev, from, full, isPol, lead, letter, linear, type Pol, plus, poly, real, rel, times, zer } from "./check03";
import { abs, is, isV, must, nums, type Row, run, win, type Z, zval } from "./kit";

const INTS = Array.from({ length: 401 }, (_, i) => i - 200);
const one = <T>(l: T[], t: string): T => { expect(l.length, `one answer: ${t}`).toBe(1); return l[0]; };
const C = (n: number, k: number) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
/** the row of Pascal's triangle with this third number */
const row3 = (v: string) => one(INTS.filter((n) => n > 1 && C(n, 2) === +v), v);
const UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", near = (a: number, b: number) => abs(a - b) <= 1e-7 * Math.max(1, abs(a), abs(b));
/** the other zero of a pair with a root or with i */
const twin = (t: string) => zval(t.replace(/ ([+−]) (?=\d*(?:i|√))/, (_, s: string) => (s === "+" ? " − " : " + ")));
/** the one value of k (or the pair) for which x = c gives the height y: two linear conditions */
const two = (f: (a: number, b: number) => [number, number], t: string): [number, number] => {
  const [p, q] = f(0, 0), [a1, a2] = f(1, 0), [b1, b2] = f(0, 1), a = a1 - p, c = a2 - q, b = b1 - p, d = b2 - q, D = a * d - b * c; expect(abs(D) > 1e-9, t).toBe(true);
  const A = (b * q - d * p) / D, B = (c * p - a * q) / D, r = f(A, B); expect(abs(r[0]) + abs(r[1]) < 1e-5, t).toBe(true); return [A, B];
};
/** the value of a polynomial at a number with i */
const at = (p: Pol, z: Z): Z => p.reduceRight<Z>(([a, b], c) => [a * z[0] - b * z[1] + c, a * z[1] + b * z[0]], [0, 0]);

const T: Record<string, Row[]> = {
  "3.1.1": [[/^(f\(x\) = .+?) has the degree 3\. .*k[.?]$/, (m) => is(one(INTS.filter((k) => deg(poly(m[1], "x", { k })) === 3), m[0]))]],
  "3.1.2": [[/^(f\(x\) = .+?) has the range \[(−?\d+), ∞\)\. .*k[.?]$/, (m) => is(linear((k) => { const p = poly(m[1], "x", { k }); return Math.min(...real(p.slice(1).map((c, i) => c * (i + 1))).map((x) => ev(p, x))) - must(m[2]); }, m[0]))]],
  "3.2.1": [[/^f\(x\) = (.+?) and g\(x\) = (.+?)\. The number k is chosen so that f\(x\) \+ k × g\(x\) has the degree 2\. /, (m) => { const f = poly(m[1]), g = poly(m[2]), s = plus(f, g, -(f[3] ?? 0) / g[3]); expect(deg(s), m[0]).toBe(2); return isPol(s); }]],
  "3.2.2": [[/^You multiply (\(.+?\)\(.+?\))\. In the product, the coefficient of x³ is (−?\d+), and the coefficient of x is (−?\d+)\. .*coefficient of x²[.?]$/, (m) => { const f = (a: number, b: number) => poly(m[1], "x", { a, b }), [a, b] = two((x, y) => { const p = f(x, y); return [(p[3] ?? 0) - must(m[2]), (p[1] ?? 0) - must(m[3])]; }, m[0]); return is(f(a, b)[2] ?? 0); }]],
  "3.3.1": [[/^For two numbers a and b, a \+ b = (−?\d+) and ab = (−?\d+)\. .*a³ \+ b³/, (m) => { const s = must(m[1]), p = must(m[2]), z = zer([p, -s, 1]); return is(z.reduce((t, x) => t + x.m * (x.z[0] ** 3 - 3 * x.z[0] * x.z[1] ** 2), 0)); }]],
  "3.3.2": [[/^Factor (.+?) completely with whole numbers\. /, (m, q) => full(m[1], q)]],
  "3.3.3": [[/^k is a positive number\. In \(x \+ k\)([³⁴-⁹]), multiplied out, the coefficient of x([²³⁴-⁹]?) is (\d+)\. .*(?:coefficient of x([²³⁴-⁹]?)|(number without x))[.?]$/, (m) => { const n = UP.indexOf(m[1]), e = (x?: string) => (x ? UP.indexOf(x) : 1), i = e(m[2]), j = m[5] ? 0 : e(m[4]), k = one(INTS.filter((v) => v > 0 && C(n, n - i) * v ** (n - i) === +m[3]), m[0]); return is(C(n, n - j) * k ** (n - j)); }]],
  "3.3.4": [[/^The third number of a row of Pascal's triangle is (\d+)\. .*?(fourth number of the (?:next row|row below it)|sum)/, (m) => { const n = row3(m[1]); return is(m[2] === "sum" ? 2 ** n : C(n + 1, 3)); }], [/^The third number of a row of Pascal's triangle is (\d+)\. All numbers of this row are added\. /, (m) => is(2 ** row3(m[1]))]],
  "3.3.5": [[/^(?:What is|Multiply out) (.+?)(?: in standard form\?|\. What do you get\?)$/, (m) => isPol(poly(m[1], letter(m[1])))]],
  "3.3.6": [[/^When you multiply out \((\d*)x([²³⁴]?) ([+−]) (\d+)\/x([²³⁴]?)\)([²³⁴-⁹]), one term has no x\. /, (m) => { const a = +(m[1] || 1), e = m[2] ? UP.indexOf(m[2]) : 1, b = (m[3] === "+" ? 1 : -1) * +m[4], d = m[5] ? UP.indexOf(m[5]) : 1, n = UP.indexOf(m[6]), k = one(INTS.filter((v) => v >= 0 && v <= n && e * (n - v) === d * v), m[0]); return is(C(n, k) * a ** (n - k) * b ** k); }]],
  "3.4.1": [[/^You divide (.+?) by a polynomial with the degree 2\. The quotient is (.+?), and the remainder is (.+?)\. /, (m) => { const [d, r] = divide(plus(poly(m[1]), poly(m[3]), -1), poly(m[2])); expect(deg(d) === 2 && r.every((c) => abs(c) < 1e-9), m[0]).toBe(true); return isPol(d); }]],
  "3.4.2": [[/^Use synthetic division to divide \((.+?)\) ÷ \((.+?)\)\. /, (m) => { const [d, r] = divide(poly(m[1]), poly(m[2])); expect(r.every((c) => abs(c) < 1e-9), m[0]).toBe(true); return isPol(d); }]],
  "3.4.3": [[/^When you divide f\(x\) by \((.+?)\), the remainder is (−?\d+)\. When you divide f\(x\) by \((.+?)\), the remainder is (−?\d+)\. .*by (\(.+?\)\(.+?\))/, (m) => { expect(m[5]).toBe(`(${m[1]})(${m[3]})`); const p = -poly(m[1])[0], q = -poly(m[3])[0], a = (must(m[2]) - must(m[4])) / (p - q); return isPol([must(m[2]) - a * p, a]); }]],
  "3.5.1": [[/^The graph shows a polynomial function with the degree 3\. .*f\((−?\d+)\)[.?]$/, (m, q) => is(ev(curve(win(q).crv[0], 3), must(m[1])))]],
  "3.5.2": [[/^(.+?) is a factor of (x³ .+?)\. .*a and b[.?]$/, (m) => { const [p, q] = real(poly(m[1])), [a, b] = two((u, v) => { const f = poly(m[2], "x", { a: u, b: v }); return [ev(f, p), ev(f, q)]; }, m[0]); return (o) => { const l = /^a = (−?\d+) and b = (−?\d+)$/.exec(o)!; return near(must(l[1]), a) && near(must(l[2]), b); }; }]],
  "3.5.3": [[/^(−?\d+) is a zero of (f\(x\) = .+?)\. .*greater one of the other two zeros/, (m) => { const c = must(m[1]), k = linear((v) => ev(poly(m[2], "x", { k: v }), c), m[0]), [q] = divide(poly(m[2], "x", { k }), [-c, 1]); return is(Math.max(...real(q))); }]],
  "3.5.4": [[/^(f\(x\) = .+?) and g\(x\) = f\((.+?)\)\. .*zeros of g[.?]$/, (m) => { const f = poly(m[1]), u = poly(m[2]); let g: Pol = [0]; for (const c of [...f].reverse()) g = plus(times(g, u), [c]); return isV(zer(g).map((x) => x.z)); }]],
  "3.5.5": [[/a cube with the side x (\w+)\. .* is (\d+) \1 high, x \1 wide and x \+ (\d+) \1 long\. Both have the same volume\. /, (m) => { const h = +m[2], b = +m[3], x = one(real([0, -h * b, -h, 1]).filter((v) => v > 1e-6), m[0]), d = 2 * (h * x + h * (x + b) + x * (x + b)) - 6 * x * x; return (o) => { expect(o.endsWith(` square ${m[1]}`), o).toBe(true); return near(nums(o)[0], d); }; }]],
  "3.5.6": [[/^Factor (.+?) completely with whole numbers\. /, (m, q) => full(m[1], q)]],
  "3.5.7": [[/^An integer x solves both (.+?) ([<>≤≥]) (−?\d+) and (.+?) ([<>≤≥]) (−?\d+)\. /, (m) => is(INTS.filter((x) => rel(m[2])(ev(poly(m[1]), x) - must(m[3])) && rel(m[5])(ev(poly(m[4]), x) - must(m[6]))).length)]],
  "3.6.1": [[/^(f\(x\) = .+?)\. .*greatest zero of f[.?]$/, (m) => is(Math.max(...real(poly(m[1]))))]],
  "3.6.2": [[/^(f\(x\) = .+?)\. How many .*not real/, (m) => is(zer(poly(m[1])).reduce((a, x) => a + (x.z[1] === 0 ? 0 : x.m), 0))]],
  "3.6.3": [[/with rational coefficients, the degree 4 and the leading coefficient (−?\d+)\. Two of its zeros are (.+?) and (.+?)\. .*number without x/, (m) => { const p = from([zval(m[2]), twin(m[2]), zval(m[3]), twin(m[3])], must(m[1])); return is(p[0]); }]],
  "3.6.4": [[/with real coefficients and the degree 3\. Two of its zeros are (.+?) and (.+?), and f\(0\) = (−?\d+)\. .*f\((−?\d+)\)[.?]$/, (m) => { const l = [m[1], m[2]].flatMap((x) => (x.includes("i") ? [zval(x), twin(x)] : [zval(x)])), p = from(l); expect(deg(p)).toBe(3); return is((must(m[3]) / p[0]) * ev(p, must(m[4]))); }]],
  "3.6.5": [[/^a and b are real numbers, and (.+?) is a zero of (f\(x\) = .+?)\. .*real zero of f/, (m) => { const z = zval(m[1]), [a, b] = two((u, v) => at(poly(m[2], "x", { a: u, b: v }), z), m[0]), p = poly(m[2], "x", { a, b }); expect(deg(p) === 3 && lead(p) !== 0).toBe(true); return is(one(real(p), m[0])); }]],
  "3.7.1": [[/h\((−?\d+)\) = (−?\d+) and h\((−?\d+)\) = (−?\d+)\. .*([fg])\((−?\d+)\)[.?]$/, (m) => { const H: Record<string, number> = { [must(m[1])]: must(m[2]), [must(m[3])]: must(m[4]) }, x = must(m[6]), a = H[x], b = H[-x]; expect(a !== undefined && b !== undefined, m[0]).toBe(true); return is((a + (m[5] === "f" ? b : -b)) / 2); }]],
};
export const X: Checks = Object.fromEntries(Object.entries(T).map(([id, rows]) => [id, (q) => { const r = run(rows, q); expect(r, `an extra question this test does not know: ${q.question}`).not.toBeNull(); return r!; }]));
