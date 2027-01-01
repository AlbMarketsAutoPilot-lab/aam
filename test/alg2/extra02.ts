// Algebra 2 Topic 2: the extra hard questions (src/math/alg2/extra02.ts), worked out again from their words and pictures.
import { expect } from "vitest";
import type { Checks } from "../g5/kit";
import { rule } from "./check02";
import { abcOf, abs, comp, eq, fit, is, isP, isZ, must, num, one, para, re, roots, type Row, run, sameF, win, type Z, zd, zeq, zs, zval, zx } from "./kit";

const ASK = "(?:What is|Find) ", RANGE = Array.from({ length: 401 }, (_, i) => i - 200);
/** the one whole number of a list */
const only = (l: number[], t: string) => { expect(l.length, `one answer: ${t}`).toBe(1); return l[0]; };
const real = (e: string) => roots(e).map((z) => { expect(z[1], e).toBe(0); return z[0]; });
const T: Record<string, Row[]> = {
  "2.1.1": [[re(`^The graph of f\\(x\\) = (.+?) is reflected over the line y = #\\. The new graph belongs to g\\. ${ASK}g\\(#\\)`), (m) => is(2 * must(m[2]) - rule(m[1])(must(m[3])))]],
  "2.1.2": [[/f\(x\) = c has two solutions that are (\d+) apart\. /, (m, q) => { const p = fit(win(q).crv[0]); return is(p.f(p.h + +m[1] / 2)); }]],
  "2.1.3": [[/The opening is a parabola: (\d+) (?:meters|feet) wide at the bottom and (\d+) (?:meters|feet) high in the middle\. .* has the shape of a box and is (\d+) (?:meters|feet) wide\. /, (m, q) => { const [w, h, b] = m.slice(1).map(Number), p = q.pic as unknown as { kind: string; w: string; h: string; load: string }; expect([p.kind, ...[p.w, p.h, p.load].map((t) => parseInt(t, 10))]).toEqual(["arch", w, h, b]); return is(h * (1 - (b / w) ** 2)); }]],
  "2.2.1": [[/sells (\d+) .+? a week at a price of \$(\d+)\. For every \$1 that the price goes up, it sells (\d+) fewer\. /, (m) => { const [n, p, d] = m.slice(1).map(Number); return is(Math.max(...RANGE.filter((x) => x >= 0 && n - d * x >= 0).map((x) => (p + x) * (n - d * x)))); }]],
  "2.2.2": [[re("^A line goes through the vertex of the graph of f\\(x\\) = (.+?) and through its point with x = #\\. "), (m) => { const p = para(rule(m[1])), x = must(m[2]), s = (p.f(x) - p.k) / (x - p.h); return is(p.k - s * p.h); }]],
  "2.2.3": [[re(`^f is a quadratic function\\. f\\(#\\) = #, f\\(#\\) = # and f\\(#\\) = #\\. ${ASK}the (least|greatest) value`), (m) => { const v = m.slice(1, 7).map((x) => must(x)), [a, b, c] = one([0, 2, 4].map((i) => [v[i] ** 2, v[i], 1, v[i + 1]])), p = para((x) => a * x * x + b * x + c); expect(p.a > 0, m[0]).toBe(m[7] === "least"); return is(p.k); }]],
  "2.2.4": [[/^The vertex of the graph of y = (.+?) lies on the line y = (.+?), and b is positive\. /, (m) => is(only(RANGE.filter((b) => { if (b <= 0) return false; const p = para((x) => must(m[1], { x, b })); return eq(p.k, must(m[2], { x: p.h })); }), m[0]))]],
  "2.3.1": [[/^(.+?) is the product of four factors: .*the (least|greatest) of the numbers/, (m) => { const z = RANGE.filter((x) => abs(must(m[1], { x })) < 1e-9).map((x) => -x); expect(z.length, m[1]).toBe(4); return is(m[2] === "least" ? Math.min(...z) : Math.max(...z)); }]],
  "2.3.2": [[/solve (.+?) ≤ 0\?$/, (m) => is(RANGE.filter((x) => must(m[1], { x }) <= 1e-9).length)]],
  "2.3.3": [[/^The positive solution of (.+? = 0) is also a solution of (.+?) = 0\. /, (m) => { const p = only(real(m[1]).filter((x) => x > 0), m[1]), k = -must(m[2], { x: p, k: 0 }); return is(only(RANGE.filter((x) => !eq(x, p) && abs(must(m[2], { x, k })) < 1e-9), m[2])); }]],
  "2.3.4": [[/^f\(x\) = (.+?) has two zeros\. The function g also starts with x²\. Each of its zeros is (\d+) (greater|less) than a zero of f\. /, (m) => { const d = +m[2] * (m[3] === "greater" ? 1 : -1), f = rule(m[1]); return (o) => sameF(rule(o), (x) => f(x - d)); }]],
  "2.3.5": [[/^The graph shows f\. g\(x\) = (.+?)\. /, (m, q) => { const g = comp(m[1], fit(win(q).crv[0]).f); return (o) => { expect(o, "standard form").toMatch(/^−?\d*x²/); return sameF(rule(o), g); }; }]],
  "2.4.1": [[re(`One solution of f\\(x\\) = 0 is (.+?), and f\\(0\\) = #\\. ${ASK}the (least|greatest) value`), (m) => { const [p, q] = zval(m[1]), a = must(m[2]) / (p * p + q * q); expect(a > 0, m[0]).toBe(m[3] === "least"); return is(a * q * q); }]],
  "2.4.2": [[new RegExp(`z \\+ w = (.+?) and z − w = (.+?)\\. ${ASK}(.+?)[.?]$`), (m) => { const s = zval(m[1]), d = zval(m[2]), H: Z = [0.5, 0], z = zx(zs(s, d), H), w = zx(zs(s, [-d[0], -d[1]]), H); return isZ(zval(m[3], { z, w })); }]],
  "2.4.3": [[/a is positive\. \(a \+ bi\)² = (.+?)\. /, (m) => { const z = zval(m[1]), l: number[] = []; for (let a = 1; a < 40; a++) for (let b = -40; b < 40; b++) if (zeq(zx([a, b], [a, b]), z)) l.push(a + b); return is(only(l, m[1])); }]],
  "2.4.4": [[/^(?:Which complex number z solves (.+)\?|(.+)\. What is z\?)$/, (m) => { const [l, r] = (m[1] ?? m[2]).split(" = "), f = (z: Z): Z => { const a = zval(l, { z }), b = zval(r, { z }); return [a[0] - b[0], a[1] - b[1]]; }, c = f([0, 0]), d = f([1, 0]); return isZ(zd([-c[0], -c[1]], [d[0] - c[0], d[1] - c[1]])); }]],
  "2.4.5": [[re(`has the zero (.+?), and f\\(0\\) = #\\. ${ASK}f\\(#\\)`), (m) => { const [p, q] = zval(m[1]), x = must(m[3]); return is((must(m[2]) / (p * p + q * q)) * ((x - p) ** 2 + q * q)); }]],
  "2.5.1": [[/the least value of (.+?)[.?]$/, (m) => { const f = (x: number, y: number) => must(m[1], { x, y }), a = para((x) => f(x, 0)), b = para((y) => f(0, y)); return is(f(a.h, b.h)); }]],
  "2.5.2": [[/^The solutions of x² \+ bx \+ (\d+) = 0 are p ± (\d+)i with a real number p, and b is (positive|negative)\. /, (m) => (o) => { const b = num(o); return b > 0 === (m[3] === "positive") && eq(+m[1] - (b * b) / 4, (+m[2]) ** 2); }]],
  "2.6.1": [[/^Square both solutions of (.+?) and add the two squares\. /, (m) => { const r = roots(m[1]); expect(r.length, m[1]).toBe(2); const s = zs(zx(r[0], r[0]), zx(r[1], r[1])); expect(abs(s[1]) < 1e-7).toBe(true); return is(s[0]); }]],
  "2.6.2": [[/^For how many whole numbers k, .* does (.+? = 0) have no real solution\?$/, (m) => { const l = RANGE.filter((k) => { const [a, b, c] = abcOf((x) => must(m[1].split(" = ")[0], { x, k })); return b * b - 4 * a * c < -1e-9; }); expect(l.length > 0 && l[0] > -200 && l[l.length - 1] < 200, m[1]).toBe(true); return is(l.length); }]],
  "2.7.1": [[/^The line y = (.+?) only touches the parabola y = (.+?), and m is positive\. /, (m) => {
    const t = only(RANGE.filter((s) => { if (s <= 0) return false; const [a, b, c] = abcOf((x) => must(m[2], { x }) - must(m[1], { x, m: s })); return abs(b * b - 4 * a * c) < 1e-9; }), m[0]), h = para((x) => must(m[2], { x }) - must(m[1], { x, m: t })).h; return isP([h, must(m[2], { x: h })]); }]],
};
export const X: Checks = Object.fromEntries(Object.entries(T).map(([id, rows]) => [id, (q) => { const r = run(rows, q); expect(r, `an extra question this test does not know: ${q.question}`).not.toBeNull(); return r!; }]));
