// Algebra 2 Topic 1: the extra hard questions (src/math/alg2/extra01.ts), worked out again from their words and matrices.
import { expect } from "vitest";
import type { Checks } from "../g5/kit";
import { abc, all, arith, arrow, comp, core, eq, type F, fun, ineq, is, isS, isT, known, lin, mat, must, num, one, pairs, re, type Row, run, S, sol, steps, sub, where } from "./kit";

const slope = (f: F) => f(1) - f(0), last = (t: string) => t.split("\n").pop()!.split(/(?<=[.?]) /).pop()!;
/** the whole numbers from −300 to 300 where this is true */
const count = (ok: (k: number) => boolean) => { const l: number[] = []; for (let k = -300; k <= 300; k++) if (ok(k)) l.push(k); expect(l.length > 0 && l[0] > -300 && l[l.length - 1] < 300, "numbers with two ends").toBe(true); return l; };
/** p(kx) = m × p(x) for the k with f(kx) = c × f(x): f(x) = …x², p(x) = …x³ */
const pow = (t: string) => { const m = /x([²³])$/.exec(t); expect(m, t).not.toBeNull(); return m![1] === "²" ? 2 : 3; };

const T: Record<string, Row[]> = {
  "1.1.1": [[/^f\(x\) = √\((.+?)\) \+ 1\/√\((.+?)\)\. How many whole numbers/, (m) => is(count((x) => must(m[1], { x }) >= 0 && must(m[2], { x }) > 0).length)]],
  "1.1.2": [[re("f\\(#\\) \\+ f\\(#\\) = #, and f\\(#\\) = #\\. (?:What is|Find) f\\(#\\)"), (m) => { const [a, b, s, c, v, n] = m.slice(1).map((x) => must(x)); return is(arith([[(a + b) / 2, s / 2], [c, v]])(n)); }]],
  "1.1.3": [[/^f\(x\) = a\|(.+?)\| \+ k, and a is (positive|negative)\. f has the domain (\S+ \S+) and the range (\S+ \S+)\. (?:What is|Find) f\((\S+)\)/, (m) => {
    const c = core(`|${m[1]}|`)!, [d] = S(m[3]), [r] = S(m[4]), up = m[2] === "positive", far = Math.max(Math.abs(d[0] - c.h), Math.abs(d[2] - c.h)); expect(c.h >= d[0] && c.h <= d[2] && d[1] && d[3] && r[1] && r[3], m[0]).toBe(true);
    const k = up ? r[0] : r[2], a = ((up ? r[2] : r[0]) - k) / far; return is(a * Math.abs(must(m[5]) - c.h) + k); }]],
  "1.1.4": [[/with a (negative|positive) slope, and f\(f\(x\)\) = (.+?) for every x\. (?:What is|Find) f\((\S+)\)/, (m) => { const g = fun(m[2]), s = Math.sqrt(slope(g)) * (m[1] === "negative" ? -1 : 1), b = g(0) / (s + 1); return is(s * must(m[3]) + b); }]],
  "1.1.5": [[/h\(t\) = (.+?) (?:meters|feet)\. From t = (\d+) to t = k, the average rate of change is (−?\d+) (?:meters|feet) per second\. /, (m) => (o) => { const h = (t: number) => must(m[1], { t }), k = num(o); return k !== +m[2] && eq((h(k) - h(+m[2])) / (k - +m[2]), must(m[3])); }]],
  "1.2.1": [[/^g\(x\) = (.+?), and g\(x\) = (.+?)\. (?:What is|Find) f\((\S+)\)/, (m) => { const n = must(m[3]), g = fun(m[2]), x = n - must(/f\((.+?)\)/.exec(m[1])![1], { x: 0 }); return (o) => eq(comp(m[1], (u) => (eq(u, n) ? num(o) : NaN))(x), g(x)); }]],
  "1.2.2": [[/^The graph of f is first (.+?)\. (?:Which|What) .*?(\(−?\d+, −?\d+\))/, (m) => { const T = steps(m[1].replace("over both axes", "over the x-axis and over the y-axis")), e = pairs(m[2])[0]; return (o) => { const r = T(pairs(o)[0]); return eq(r[0], e[0]) && eq(r[1], e[1]); }; }]],
  "1.2.3": [[/^f\(x\) = (.+?), and p\(x\) = (.+?)\. .* graph of \(?([\d/]+)\)?f\(x\)\./, (m) => is(must(m[3]) ** (pow(m[2]) / pow(m[1])))]],
  "1.2.4": [[/goes through (\(.+?\)) and (\(.+?\))\. Its corner has the height (\S+)\. (?:What is|Find) f\((\S+)\)/, (m) => { const [p] = pairs(m[1]), [q] = pairs(m[2]), k = must(m[3]), h = (p[0] + q[0]) / 2; expect(p[1], m[0]).toBe(q[1]); return is(((p[1] - k) / Math.abs(p[0] - h)) * Math.abs(must(m[4]) - h) + k); }]],
  "1.2.5": [[/^The rule (.+?\)) is used twice\..*?(\(−?\d+, −?\d+\))/, (m) => { const a = arrow(m[1]), e = pairs(m[2])[0]; return (o) => { const r = a(a(pairs(o)[0])); return eq(r[0], e[0]) && eq(r[1], e[1]); }; }]],
  "1.2.6": [[/factor (\d+) and then moved up by k.* second graph is (\d+) higher.* f\(0\) = (\S+)\. /, (m) => { const a = +m[1], k = +m[2] / (a - 1); return is(a * (must(m[3]) + k)); }]],
  "1.2.7": [[/^g\(x\) = (.+?), and h\(x\) = (.+?)\. h\(x\) = a × g\(x\) \+ k/, (m) => { const g = (u: number) => comp(m[1], () => u)(0), h = (u: number) => comp(m[2], () => u)(0), a = (h(1) - h(0)) / (g(1) - g(0)); return is(h(0) - a * g(0)); }]],
  "1.3.1": [[/^f\(x\) is\n(.+) for x < (\S+)\nax \+ b for .*\n(.+) for x > (\S+)\n.*no jump\. (?:What is|Find) f\((\S+)\)/, (m) => { const a = must(m[2]), b = must(m[4]); return is(arith([[a, must(m[1], { x: a })], [b, must(m[3], { x: b })]])(must(m[5]))); }]],
  "1.4.1": [[/first one that is (less|greater) than (\S+?)\? /, (m, _q, t) => { const f = arith(known(t) as [[number, number], [number, number]]), v = must(m[2]); let n = 1; while (!(m[1] === "less" ? f(n) < v : f(n) > v) && n < 2000) n++; expect(n > 1 && n < 2000, t).toBe(true); return is(n); }]],
  "1.4.2": [[/^aₙ = (.+?)\. Take only the (\d+)\w\w, (\d+)\w\w, (\d+)\w\w, (\d+)\w\w term/, (m) => { const a = (n: number) => must(m[1], { n }), l = m.slice(2, 6).map(Number), d = l[1] - l[0]; expect([l[2] - l[1], l[3] - l[2]], m[0]).toEqual([d, d]); return isT((n) => a(l[0] + (n - 1) * d)); }]],
  "1.4.3": [[/first term (\S+), the last term (\S+) and the sum (\S+?)\. /, (m) => { const [a, z, s] = m.slice(1, 4).map((x) => must(x)), n = (2 * s) / (a + z); expect(Number.isInteger(n) && n > 1, m[0]).toBe(true); return is((z - a) / (n - 1)); }]],
  "1.5.1": [[/^f\(x\) = (.+?) \+ k and g\(x\) = (.+?)\. /, (m, _q, t) => { const c = core(m[1])!, g = fun(m[2]); expect(/exactly one|only one/.test(t) && Math.abs(c.a) > Math.abs(slope(g)), t).toBe(true); return is(g(c.h)); }]],
  "1.5.2": [[/area/, (_, _q, t) => { const [a, b, c] = abc(t), f = fun(/^y ≥ (.+)$/.exec(a)![1]), g = fun(/^y ≤ (.+)$/.exec(b)![1]), x0 = must(/^x ≥ (.+)$/.exec(c)![1]), x = (g(0) - f(0)) / (slope(f) - slope(g)); expect(x, t).toBeGreaterThan(x0); return is(((g(x0) - f(x0)) * (x - x0)) / 2); }]],
  "1.5.3": [[/How many points/, (_, _q, t) => { const f = all(abc(t).map(ineq)); let n = 0; for (let x = -60; x <= 60; x++) for (let y = -80; y <= 80; y++) if (f(x, y)) { expect(Math.abs(x) < 60 && Math.abs(y) < 80, t).toBe(true); n++; } return is(n); }]],
  "1.6.1": [[/which k does this system have no solution/, (_, _q, t) => (o) => sol(abc(t).map((l) => lin(l, "xy", { k: num(o) }))).n === "none"]],
  "1.6.2": [[/x \+ y \+ z[?.]$/, (_, _q, t) => is(one(abc(t).map((l) => lin(l))).reduce((a, b) => a + b, 0))]],
  "1.6.3": [[/goes through (.+)\. (?:What is|Find) f\((\S+)\)/, (m) => { const [a, b, c] = one(pairs(m[1]).map(([x, y]) => [x * x, x, 1, y])), x = must(m[2]); return is(a * x * x + b * x + c); }]],
  "1.6.4": [[/mean weight of three \w+ A, B and C is (\d+) \w+\. ([ABC]) and ([ABC]) together weigh (\d+) \w+\. ([ABC]) weighs (\d+) \w+ (more|less) than ([ABC])\. .*weight of ([ABC])|mean weight of three \w+ A, B and C is (\d+) \w+\. ([ABC]) and ([ABC]) together weigh (\d+) \w+\. ([ABC]) weighs (\d+) \w+ (more|less) than ([ABC])\. .*does ([ABC]) weigh/, (m) => {
    const g = m[1] ? m.slice(1, 10) : m.slice(10, 19), e = (...l: string[]) => [..."ABC"].map((c) => l.filter((x) => x === c).length), d = [..."ABC"].map((c) => (c === g[4] ? 1 : c === g[7] ? -1 : 0)), s = one([[1, 1, 1, 3 * +g[0]], [...e(g[1], g[2]), +g[3]], [...d, +g[5] * (g[6] === "more" ? 1 : -1)]]); return is(s["ABC".indexOf(g[8])]); }]],
  "1.6.5": [[re("\\(k, #\\)"), (m, _q, t) => {
    const y = must(m[1]), l = abc(t), f = all(l.map(ineq)), cuts = l.flatMap((e) => { const r = /^y [<>≤≥] (.+)$/.exec(e)![1], c = core(r); if (c?.ty === "|") { const d = (y - c.k) / c.a; return d < 0 ? [] : [c.h - d, c.h + d]; } const g = fun(r); return slope(g) ? [(y - g(0)) / slope(g)] : []; }); return isS(where((x) => f(x, y), cuts)); }]],
  "1.7.1": [[/Which step is the first wrong one/, (_, _q, t) => {
    const l = t.split("\n").filter((x) => x.includes("⟦")); expect(l.length, t).toBe(4); let w = 0;
    for (let i = 1; i < 4 && !w; i++) { const A = mat(l[i - 1]), B = mat(l[i]), o = /^Step \d, (.+?): /.exec(l[i])![1], d = /^R([₁₂₃]) ÷ \(?(−?\d+)\)?$/.exec(o), m = /^R([₁₂₃]) ([+−]) (\d*)R([₁₂₃])$/.exec(o); expect(d ?? m, o).not.toBeNull(); const r = sub((d ?? m)![1]) - 1, row = d ? A[r].map((x) => x / must(d[2])) : A[r].map((x, j) => x + (m![2] === "−" ? -1 : 1) * (m![3] ? +m![3] : 1) * A[sub(m![4]) - 1][j]); if (!B.every((b, j) => b.every((x, n) => eq(x, (j === r ? row : A[j])[n])))) w = i; }
    return (o) => o === (w ? `Step ${w}` : "Every step is right"); }]],
  "1.7.2": [[/x, y and z are the \w+ of (.+?), (.+?) and (.+?) in /, (m, _q, t) => {
    const s = one(mat(t)), l = last(t), w = m.slice(1, 4).map((x) => x.replace(/^an? /, "")), n = [...l.matchAll(/(\d+) (\w+(?: \w+)?)/g)].map((x): [number, number] => { const i = w.findIndex((e) => x[2].startsWith(e)); expect(i, l).toBeGreaterThanOrEqual(0); return [+x[1], i]; }); expect(n.length, l).toBe(2); return is(n.reduce((a, [c, i]) => a + c * s[i], 0)); }]],
};
export const X: Checks = Object.fromEntries(Object.entries(T).map(([id, rows]) => [id, (q) => { const r = run(rows, q); expect(r, `an extra question this test does not know: ${q.question}`).not.toBeNull(); return r!; }]));
