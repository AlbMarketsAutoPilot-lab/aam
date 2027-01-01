// The extra hard questions of Algebra 2 Topic 5, worked out again from their words (the helpers are in check05.ts).
import { expect } from "vitest";
import type { Checks } from "../g5/kit";
import { ap, ctx, domain, EQF, fits, idx, INV, isDR, part, R, rules, scan, simple, SOLVE } from "./check05";
import { poly } from "./check03";
import { abs, eq, fun, is, isP, isS, isV, must, num, re, type Row, run, val } from "./kit";

const TEST = [0, 1, 2, 3, 5, -1, -2, -4, 2.5];
const T: Record<string, Row[]> = {
  "5.1.1": [[/^(∛|⁵√)n = (−\d+)\. (?:What is|Find) (.+\(n² [×÷] \d+\))[?.]$/, (m) => is(R(m[3], { n: must(m[2]) ** idx(m[1]) }))]],
  "5.1.2": [[/^(√|∛|[⁴-⁹]√)\(n\/(\d+)\) = (\d+\/\d+)\. (?:What is|Find) (.+\(\d+\/n\))[?.]$/, (m) => is(R(m[4], { n: Math.round(must(m[3]) ** idx(m[1]) * +m[2]) }))]],
  "5.1.3": [[/^a is positive, and a\^\((\d+)\/(\d+)\) = (\d+)\. (?:What is|Find) (a\^\(−\d+\/\d+\))[?.]$/, (m) => is(R(m[4], { a: Math.round(must(m[3]) ** (+m[2] / +m[1])) }))]],
  "5.2.1": [[/^(?:Which single root is equal to (.+)\?|Write (.+) as one root\.)$/, (m, q) => { const v = R(m[1] ?? m[2]); expect(part(q.answer)[0], "simplest form").toBe(1); return (o) => eq(R(o), v); }]],
  "5.2.2": [[/^n is a whole number, and (.+)\. (?:What is n\?|Find n\.)$/, (m) => (o) => fits(m[1], { n: num(o) })]],
  "5.2.3": [[/^A rectangle has the area (\d+), and one side has the length (√\d+)\. /, (m, q) => { const a = R(m[2]), v = 2 * (a + +m[1] / a); simple(q.answer); return (o) => eq(R(o), v); }]],
  "5.2.4": [[/sum[?.] 1\/\(√(\d+) \+ √(\d+)\) \+ 1\/\(√(\d+) \+ √(\d+)\) \+ … \+ 1\/\(√(\d+) \+ √(\d+)\)$/, (m) => { const [a, b, c, d, y, z] = m.slice(1, 7).map(Number), s = b - a; expect(b === c && d - c === s && z - y === s && (z - a) % s === 0, m[0]).toBe(true); let v = 0; for (let x = a; x < z; x += s) v += 1 / (Math.sqrt(x) + Math.sqrt(x + s)); return is(v); }]],
  "5.2.5": [[/\(x(.+?)y\^\(b\)\)\^\(1\/n\) = x(.+?)y(.+?)\(x(.*?)y(.*?)\)\^\(1\/n\)\. /, (m) => { const e = (t: string) => (t ? Number([...t].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join("")) : 1), [a, p, q, c, d] = m.slice(1, 6).map(e), n = (a - c) / p; expect(Number.isInteger(n) && c < n && d < n, m[0]).toBe(true); return is(q * n + d); }]],
  "5.3.1": [[/^f\(x\) = (−?)√\((.+)\)(?: ([+−]) (\d+))?\. /, (m, q) => {
    const [c, b, a] = poly(m[2]), h = -b / (2 * a), g = Math.sqrt(c - a * h * h), k = m[4] ? (m[3] === "−" ? -1 : 1) * +m[4] : 0, d = domain((x) => val(`√(${m[2]})`, { x }), { ...q, answer: "0", wrong: [] }); expect(a < 0 && Number.isInteger(g), m[0]).toBe(true);
    return isDR(d, [m[1] ? [k - g, true, k, true] : [k, true, k + g, true]]);
  }]],
  "5.4.1": [SOLVE],
  "5.4.2": [SOLVE],
  "5.5.1": [[/ (?:What is|Find) the domain of f\/g[?.]$/, (_, q) => { const { f, g } = ctx(q); return isS(domain((x) => (abs(g(x)) < 1e-9 ? NaN : f(x) / g(x)), q)); }]],
  "5.5.2": [[/^g\(x\) = (.+) and f\(g\(x\)\) = (.+)\. (?:What is f\(x\)|Which function is f)\?$/, (m) => (o) => { const f = fun(o); return TEST.every((x) => eq(f(val(m[1], { x })), val(m[2], { x }))); }]],
  "5.5.3": [[/^f is a linear function with a positive slope, and f\(f\(x\)\) = (.+)\. (?:What is f\(x\)\?|Find f\(x\)\.)$/, (m) => (o) => { const f = fun(o); return f(1) > f(0) && TEST.every((x) => eq(f(f(x)), val(m[1], { x }))); }]],
  "5.5.4": [[re("^f\\(x\\) = ax ([+−] \\d+), g\\(x\\) = (.+), and f\\(g\\(#\\)\\) = #\\. (?:What is|Find) (.+?)[?.]$"), (m) => { const b = must(`0 ${m[1]}`), g = (x: number) => val(m[2], { x }), a = (must(m[4]) - b) / g(must(m[3])); return is(ap(m[5], { f: (x) => a * x + b, g })); }]],
  "5.5.5": [[/ (?:For which x is f\(g\(x\)\) = g\(f\(x\)\)\?|Find every x with f\(g\(x\)\) = g\(f\(x\)\)\.)$/, (_, q) => { const { f, g } = rules(q.question), l = scan((x) => eq(f(g(x)), g(f(x))), 200); expect(l.length > 0 && l.length < 3, q.question).toBe(true); return (o) => o !== "Every x" && isV(l)(o); }]],
  "5.6.1": [[/^f\(x\) = (.+) is its own inverse: f\(f\(x\)\) = x\. /, (m) => (o) => { const a = num(o), f = (x: number) => val(m[1], { x, a }); return [0.3, 1.7, 2.9, -3.1, 11.3].every((x) => eq(f(f(x)), x)); }]],
  "5.6.2": [EQF],
  "5.6.3": [INV],
  "5.6.4": [[/^f\(x\) = (√\(.+\))\. (?:At which point|Where) do the graphs of f and f⁻¹ meet\?$/, (m) => (o) => { const l = /^\((−?\d+), (−?\d+)\)$/.exec(o); expect(l, o).not.toBeNull(); const a = must(l![1]), b = must(l![2]); return isP([a, b])(o) && eq(val(m[1], { x: a }), b) && eq(val(m[1], { x: b }), a); }]],
  "5.6.5": [[/h\(x\) = (f\(g\(x\)\))\. (?:What is|Find) h⁻¹\((−?\d+)\)[?.]$/, (m, q) => { const fs = ctx(q), v = must(m[2]); return (o) => eq(ap(m[1], fs, num(o)), v); }]],
};
export const X: Checks = Object.fromEntries(Object.entries(T).map(([id, rows]) => [id, (q) => { const r = run(rows, q); expect(r, `an extra question this test does not know: ${q.question}`).not.toBeNull(); return r!; }]));
