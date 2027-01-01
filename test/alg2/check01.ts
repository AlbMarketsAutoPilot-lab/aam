// The check of Algebra 2 Topic 1 (Linear Functions and Systems): every question is worked out again from its words, its matrix or its picture; the right
// answer fits, and the three wrong ones do not. One table per chapter: [the words of a question, which answers are right]. Nothing is taken from the generators.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import {
  abc, abs, all, arith, arrow, at, both, comp, core, draws, eq, type F, frac, fun, hpQ, hps, INF, ineq, is, isP, isS, isT, known, lin, mapS, mat, must, num, nums, ODD, one, opic, type P, pairs, plus, prop, re, type Row, run, S,
  sameF, sameQ, series, type Set1, sets, shows, sigma, sol, steps, sub, sum, takes, terms, vee, where, type Win, win,
} from "./kit";

const ALL: Set1 = [[-INF, false, INF, false]], up = (k: number, c = true): Set1 => [[k, c, INF, false]], down = (k: number, c = true): Set1 => [[-INF, false, k, c]], but = (k: number): Set1 => [[-INF, false, k, false], [k, false, INF, false]];
const last = (t: string) => t.split("\n").pop()!.split(/(?<=[.?]) /).pop()!;
const same = (a: number[], b: number[]) => a.length === b.length && a.every((x, i) => eq(x, b[i]));
const TIMES: Record<string, number> = { twice: 2, "two times": 2, "three times": 3, "four times": 4 };
/** "−2 < x ≤ 5", "x > 3" as a set */
const cond = (t: string): Set1 => {
  const m = re("^# ([<≤]) x ([<≤]) #$").exec(t); if (m) return [[must(m[1]), m[2] === "≤", must(m[4]), m[3] === "≤"]];
  const o = re("^x ([<>≤≥]) #$").exec(t); expect(o, `a condition: ${t}`).not.toBeNull(); const v = must(o![2]), c = /[≤≥]/.test(o![1]); return /[<≤]/.test(o![1]) ? down(v, c) : up(v, c);
};
const inS = (s: Set1, x: number) => s.some(([a, ac, b, bc]) => (x > a || (ac && eq(x, a))) && (x < b || (bc && eq(x, b))));
/** the heights of f over an interval: its ends and the turning point */
const heights = (f: F, [d]: Set1, turn?: number): Set1 => { const l: [number, boolean][] = [[f(d[0]), d[1]], [f(d[2]), d[3]]]; if (turn !== undefined && turn > d[0] && turn < d[2]) l.push([f(turn), true]); const ys = l.map((e) => e[0]), lo = Math.min(...ys), hi = Math.max(...ys), c = (y: number) => l.some((e) => e[1] && eq(e[0], y)); return [[lo, c(lo), hi, c(hi)]]; };
/** the line through two points */
const thru = (a: P, b: P): F => arith([a, b]);
const point = (t: string): P => { const l = pairs(t); expect(l.length, t).toBeGreaterThan(0); return l[0]; };
const slope = (f: F) => f(1) - f(0), rate = (f: F, a: number, b: number) => (f(b) - f(a)) / (b - a);
/** the domain or the range of g, from that of f */
const moved = (t: string): Set1 => {
  const m = /^The (domain|range) of f is (\S+ \S+)\..*?g\(x\) = (.+?)(?:\.|\?)(?: |$)/.exec(t); expect(m, t).not.toBeNull(); const inn = /f\(((?:[^()]|\([^()]*\))*)\)/.exec(m![3])![1], n = must(inn, { x: 0 }), a = must(inn, { x: 1 }) - n, out = (u: number) => comp(m![3], () => u)(0);
  expect(last(t)).toContain(m![1]); return m![1] === "domain" ? mapS(S(m![2]), 1 / a, -n / a) : mapS(S(m![2]), out(1) - out(0), out(0));
};
/** the pictures of the answers show this function */
const pics = (q: Question, g: F) => (o: string) => { const p = opic(q, o) as Win; return p.crv.length === 1 && draws(p.crv[0], g); };
const curve = (q: Question, i = 0) => win(q).crv[i];
/** x-values where a|…| + k (or another core) meets a line */
const meet = (v: string, line: string): number[] => {
  const c = core(v)!, l = fun(line), m = slope(l), b = l(0); expect(c.ty, v).toBe("|"); const r = [1, -1].map((e) => [(b - c.k + e * c.a * c.h) / (e * c.a - m), e]).filter(([x, e]) => (x - c.h) * e >= -1e-9).map(([x]) => x).sort((p, s) => p - s); return [...new Set(r.map((x) => Math.round(x * 1e9) / 1e9))];
};
const xs = (o: string) => nums(o.replace(/ [a-z]+$/, "")).sort((a, b) => a - b);
/** two graphs in one picture: where they meet */
const crossings = (w: Win): number[] => { const f = at(w.crv[0]), g = at(w.crv[1]); return Array.from({ length: 101 }, (_, i) => i / 10 - 5).filter((x) => abs(f(x) - g(x)) < 0.004).map((x) => Math.round(x * 10) / 10); };
/** the pieces of a function in the lines "… for x < 2" */
const pieces = (t: string) => t.split("\n").slice(1).flatMap((l) => { const m = /^(.+) for (.*x.*[\d])$/.exec(l); return m ? [{ e: m[1], f: ((x: number) => must(m[1], { x })) as F, c: cond(m[2]) }] : []; });
const pw = (t: string): F => { const l = pieces(t); expect(l.length, t).toBeGreaterThan(1); return (x) => { const p = l.filter((e) => inS(e.c, x)); expect(p.length, `one piece for ${x}: ${t}`).toBe(1); return p[0].f(x); }; };
const sys = (t: string) => abc(t).map((l) => lin(l, abc(t).some((e) => /z/.test(e)) ? "xyz" : "xy"));
const xyz = (t: string) => { const m = /(?:What is|Find) ([xyz])[?.]/.exec(last(t)); expect(m, t).not.toBeNull(); return "xyz".indexOf(m![1]); };
const triple = (s: number[]) => (o: string) => same(nums(o.replace(/[()]/g, "")), s);
const verts = (t: string) => { const [a, b] = abc(t).map((l) => /^y [<>≤≥] (.+)$/.exec(l)!); return [fun(a[1]), fun(b[1])]; };
/** the things x, y and z stand for, and which ones the last sentence asks for */
const NAMES = /x, y and z are the (?:lengths|numbers|prices|weights) of (?:three ropes )?(.+?), (.+?) and (.+?)(?: in | boats)/;
const which = (t: string) => { const m = NAMES.exec(t); expect(m, t).not.toBeNull(); const l = last(t), w = m!.slice(1, 4).map((x) => new RegExp(`\\b${x.replace(/^an? /, "")}\\b`).test(l)); if (/all three/.test(l)) return [1, 1, 1]; expect(w.filter((x) => x).length, l).toBe(1); return w.map(Number); };
const dotp = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);
const rowsEq = (A: number[][], B: number[][]) => A.length === B.length && A.every((r, i) => r.length === B[i].length && same(r, B[i]));
/** "R₂ − 3R₁", "R₂ ÷ 4", "R₂ ↔ R₁": the new row, and which one starts it */
export const rowStep = (o: string, A: number[][]): { r: number; row: number[] } => {
  const d = /^R([₁₂₃]) ÷ \(?(−?\d+)\)?$/.exec(o); if (d) { const r = sub(d[1]) - 1; return { r, row: A[r].map((x) => x / must(d[2])) }; }
  const m = /^R([₁₂₃]) ([+−]) (\d*)R([₁₂₃])$/.exec(o); expect(m, `a row step: ${o}`).not.toBeNull(); const r = sub(m![1]) - 1, k = (m![2] === "−" ? -1 : 1) * (m![3] ? +m![3] : 1); return { r, row: A[r].map((x, i) => x + k * A[sub(m![4]) - 1][i]) };
};

const T: Record<string, Row[]> = {
  "1.1.1": [
    [/^(?:Write|Which interval is) (.*x [<>≤≥] \S+?)(?: in interval notation\.|\?)$/, (m) => isS(cond(m[1]))],
    [/graph/, (_, q, t) => isS(both(win(q))[/range/.test(t) ? 1 : 0])],
    [/battery|tank|megabytes/, (_, _q, t) => { const [a, b] = nums(t); return isS([[0, true, /range/.test(t) ? a : a / b, true]]); }],
    [/f\(x\) = (.+?) has the domain (\S+ \S+)\./, (m) => isS(heights(fun(m[1]), S(m[2]), core(m[1])?.h))],
    [/f\(x\) = (.+?)(?:\?|\. Which)/, (m, _q, t) => { const d = /domain/.test(t), f = frac(m[1]); if (f) return isS(but(f[d ? 0 : 1])); const c = core(m[1])!; expect(c, t).toBeDefined(); return isS(d ? (c.ty === "√" ? up(c.h) : ALL) : c.a > 0 ? up(c.k) : down(c.k)); }],
  ],
  "1.1.2": [
    [/f\(x\) = (.+?)(?: change on the interval \[(\S+), (\S+)\]|\. By how much does f change from x = (\S+) to x = (\S+?)\?)/, (m) => { const f = fun(m[1]); return is(f(must(m[3] ?? m[5])) - f(must(m[2] ?? m[4]))); }],
    [/of a linear function/, () => (o) => { const l = nums(o); expect(l.length, o).toBe(5); return l.slice(2).every((x, i) => eq(x - l[i + 1], l[1] - l[0])); }],
    [re("f\\(#\\) = # and f\\(#\\) = #\\. (?:What is|Find) f\\(#\\)"), (m) => { const [a, b, c, d, e] = m.slice(1).map((x) => must(x)); return is(thru([a, b], [c, d])(e)); }],
    [re("From x = # to x = #, f (falls|grows) by #\\. f\\(#\\) = #\\. (?:What is|Find) f\\(#\\)"), (m) => { const s = ((m[3] === "falls" ? -1 : 1) * must(m[4])) / (must(m[2]) - must(m[1])); return is(must(m[6]) + s * (must(m[7]) - must(m[5]))); }],
    [re("f\\(x\\) = (.+?)\\. .*f\\(x \\+ #\\) − f\\(x\\)"), (m) => is(slope(fun(m[1])) * must(m[2]))],
    [re("interval of length #, the linear function f (falls|grows) by #\\. f\\(#\\) = #"), (m) => { const s = ((m[2] === "falls" ? -1 : 1) * must(m[3])) / must(m[1]); return (o) => { const f = fun(o); return eq(slope(f), s) && eq(f(must(m[4])), must(m[5])); }; }],
  ],
  "1.1.3": [
    [/no solution/, (_, q) => { const v = vee(win(q)); return isS(v.up ? down(v.y, false) : up(v.y, false)); }],
    [/without end\. What|never end/, (_, q, t) => { const v = vee(win(q)); return isS(/domain/.test(t) ? ALL : v.up ? up(v.y) : down(v.y)); }],
    [/\b(fall|rise|increase|decrease)\b/, (m, q) => { const v = vee(win(q)); return isS(/rise|increase/.test(m[1]) === v.up ? up(v.x, false) : down(v.x, false)); }],
    [/positive|negative|f\(x\) ([<>]) 0/, (_, q, t) => { const v = vee(win(q)), c = curve(q), z = c.filter((e) => abs(e[1]) < 1e-6).map((e) => e[0]), pos = /positive|>/.test(t), h = (x: number) => { const e = c[1][1] - c[0][1], s = e / (c[1][0] - c[0][0]); return v.y - abs(x - v.x) * s; }; expect(z.length, t).toBe(2); return isS(where((x) => !z.some((e) => eq(e, x)) && h(x) > 0 === pos, z)); }],
    [/the domain (\S+ \S+) and the range (\S+ \S+?)[.?]/, (m, q) => (o) => { const [d, r] = both(opic(q, o) as Win); return sets(d, S(m[1])) && sets(r, S(m[2])); }],
    [/whole graph|shows all/, (_, q, t) => isS(both(win(q))[/range/.test(t) ? 1 : 0])],
  ],
  "1.1.4": [
    [re("f\\(#\\) = # and f\\(#\\) = #\\."), (m) => { const [a, b, c, d] = m.slice(1).map((x) => must(x)); return is((d - b) / (c - a)); }],
    [/axes/, (_, q) => { const c = curve(q), a = c[0], b = c[c.length - 1]; const s = (b[1] - a[1]) / (b[0] - a[0]); return (o) => abs(num(o) - s) < 0.01 * Math.max(1, abs(s)); }],
    [re("f\\(x \\+ #\\) (?:− f\\(x\\) = #|= f\\(x\\) ([+−]) #)"), (m) => is((m[2] !== undefined ? must(m[2]) : (m[3] === "−" ? -1 : 1) * must(m[4])) / must(m[1]))],
    [re("has the slope #\\. f\\(#\\) = k and f\\(#\\) = (.+?)\\. (?:What is|Find) k"), (m) => (o) => eq(must(m[4], { k: num(o) }) - num(o), must(m[1]) * (must(m[3]) - must(m[2])))],
    [/slope.*?(−?\d+)\. .*g\(x\) = (.+?)(?:\?|\.$)/, (m) => is(slope(comp(m[2], (x) => must(m[1]) * x + 7)))],
    [/(?:line |^)(\S+ [+−] \S*y = −?\d+)/, (m) => { const [a, b] = lin(m[1], "xy"); return is(-a / b); }],
    [/f\(x\) = (.+?)(?:\?|\. )/, (m) => is(slope(fun(m[1])))],
  ],
  "1.1.5": [
    [/f\(x\) = (.+?)(?: on the interval \[(\S+), (\S+)\]| from x = (\S+) to x = (\S+?)\?|\. Find the average rate of change from x = (\S+) to x = (\S+)\.$)/, (m) => is(rate(fun(m[1]), must(m[2] ?? m[4] ?? m[6]), must(m[3] ?? m[5] ?? m[7])))],
    [/^(One|\d+) hours? after the start, a car has gone (\d+) (kilometers|miles)\. (\d+) hours after the start, it has gone (\d+) \3/, (m) => (o) => o.endsWith(` ${m[3]} per hour`) && eq(num(o), (+m[5] - +m[2]) / (+m[4] - (m[1] === "One" ? 1 : +m[1])))],
    [/height of a drone in (meters|feet).*\nTime: (.+)\nHeight: (.+)\n.*from second (\d+) to second (\d+)/, (m) => { const a = nums(m[2]), h = nums(m[3]), v = (x: string) => h[a.indexOf(+x)]; return (o) => o.endsWith(` ${m[1]} per second`) && eq(num(o), (v(m[5]) - v(m[4])) / (+m[5] - +m[4])); }],
    [/(greatest|least) average rate/, (m, q, t) => { const n = nums(/\[.+\]|From x = .+ to x = \S+,/.exec(t)![0].replace(/,$/, "")), r = [q.answer, ...q.wrong.map((w) => w.option)].map((o) => rate(fun(o), n[0], n[1])), b = m[1] === "least" ? Math.min(...r) : Math.max(...r); return (o) => eq(rate(fun(o), n[0], n[1]), b); }],
    [/drives (\d+) hours at (\d+) (kilometers|miles) per hour\. Then it drives (\d+) hours at (\d+) /, (m) => (o) => o.endsWith(` ${m[3]} per hour`) && eq(num(o), (+m[1] * +m[2] + +m[4] * +m[5]) / (+m[1] + +m[4]))],
  ],
  "1.2.1": [
    [/^The (domain|range) of f is/, (_, _q, t) => isS(moved(t))],
    [/dashed/, (_, q) => (o) => draws(curve(q, 1), comp(o, at(curve(q))))],
    [/^The graph of f moves/, (_, _q, t) => (o) => takes(steps(t), ODD, comp(o, ODD))],
    [/^The line f\(x\) = (.+?) moves (.+?)\. /, (m) => { const f = fun(m[1]), g = ([a, b]: P): F => (x) => f(x - a) + b; return (o) => { expect(steps(o)([0, 0]), o).not.toEqual(steps(m[2])([0, 0])); return sameF(g(steps(o)([0, 0])), g(steps(m[2])([0, 0]))); }; }],
    [/^f\(x\) = (.+?) and g\(x\) = (.+?)\. /, (m) => (o) => sameF(fun(o), comp(m[2], fun(m[1])))],
    [re("whole graph of f\\. g\\(x\\) = (.+?)\\. (?:What is|Find) g\\(#\\)"), (m, q) => (o) => abs(num(o) - comp(m[1], at(curve(q)))(must(m[2]))) < 0.002],
  ],
  "1.2.2": [
    [/^The (domain|range) of f is/, (_, _q, t) => isS(moved(t))],
    [/^f\(x\) = (.+?)\. .*?g\(x\) = (.+?)(?:\.|\?)/, (m) => (o) => sameF(fun(o), comp(m[2], fun(m[1])))],
    [/^(\(\S+ \S+\)) is on the graph of f\. The graph is (.+?)\./, (m) => isP(steps(m[2])(point(m[1])))],
    [/(\(−?\d+, −?\d+\)).*g\(x\) = (.+?)(?:\?| go\?)/, (m) => { const p = point(m[1]), f: F = (x) => (eq(x, p[0]) ? p[1] : NaN); return (o) => eq(comp(m[2], f)(point(o)[0]), point(o)[1]); }],
    [/Which function g do you get/, (_, _q, t) => (o) => takes(steps(t), ODD, comp(o, ODD))],
    [/Which graph does not change|f\(−x\) = (−?)f\(x\)/, (_, _q, t) => { const odd = /x-axis|= −f/.test(t); return (o) => { const f = fun(o); return sameF((x) => f(-x), (x) => (odd ? -1 : 1) * f(x)); }; }],
    [/g\(x\) = (.+?)\?/, (m, q) => pics(q, comp(m[1], at(curve(q))))],
  ],
  "1.2.3": [
    [/^The (domain|range) of f is/, (_, _q, t) => isS(moved(t))],
    [/(\(−?\d+, −?\d+\)) ?(?:is on|\. Through).*g\(x\) = (.+?)(?:\?| go\?)/, (m) => { const p = point(m[1]), f: F = (x) => (eq(x, p[0]) ? p[1] : NaN); return (o) => eq(comp(m[2], f)(point(o)[0]), point(o)[1]); }],
    [/^f\(x\) = (.+?)\. (?:What is|Which rule is g\(x\) =) (.+)\?$/, (m) => (o) => sameF(fun(o), comp(m[2], fun(m[1])))],
    [/dashed/, (_, q) => (o) => draws(curve(q, 1), comp(o, at(curve(q))))],
    [re("^f is 0 at x = # and x = #, and f\\(0\\) = #\\..*?g\\(x\\) = (.+?)(?:\\.|\\?| equal)"), (m, _q, t) => { const [a, b, c] = m.slice(1, 4).map((x) => must(x)), f: F = (x) => (eq(x, a) || eq(x, b) ? 0 : x === 0 ? c : NaN), g = comp(m[4], f); return /(?:Find|What is) g\(0\)/.test(t) ? is(g(0)) : (o) => { const l = xs(o); return l.length === 2 && l[0] !== l[1] && l.every((x) => eq(g(x), 0)); }; }],
    [/highest point of f is (\(.+?\))\. The highest point of .+? is (\(.+?\))\./, (m) => { const p = point(m[1]), s = point(m[2]); return (o) => { const l = nums(o); return eq(l[0] * p[1], s[1]) && eq(p[0] / l[1], s[0]); }; }],
  ],
  "1.2.4": [
    [/changed: (.+?)\. /, (m, _q, t) => (o) => takes(steps(m[1]), fun(/f\(x\) = (.+?) is changed/.exec(t)![1]), fun(o))],
    [/f\(x\) = (.+?) crosses the x-axis/, (m) => { const c = core(m[1])!; expect(-c.k / c.a, m[1]).toBeGreaterThan(0); return is((2 * -c.k) / c.a); }],
    [/f\(x\) = (a × .+?) goes through (\(.+?\))\./, (m) => { const [x, y] = point(m[2]); return (o) => eq(must(m[1], { a: num(o), x }), y); }],
    [/corner/, (_, _q, t) => { const c = core(/f\(x\) = (.+?)(?:\?|\. )/.exec(t)![1])!; return isP([c.h, c.k]); }],
    [/f\(x\) = (.+?)(?:\?|\. )/, (m) => (o) => sameF(fun(o), fun(m[1]))],
    [/graph/, (_, q) => (o) => draws(curve(q), fun(o))],
  ],
  "1.2.5": [
    [/^g\(x\) = (.+?)\. /, (m) => (o) => takes(arrow(o), ODD, comp(m[1], ODD))],
    [/^First use (.+?), then (.+?)\. /, (m) => { const a = arrow(m[1]), b = arrow(m[2]); return (o) => [[1, 2], [-3, 5], [0, 0], [7, -4]].every((p) => same(arrow(o)(p as P), b(a(p as P)))); }],
    [/^The (domain|range) of f is (\S+ \S+)\. The rule (.+?\)) takes/, (m) => { const a = arrow(m[3]), i = m[1] === "domain" ? 0 : 1, f = (v: number) => a([v, v])[i]; return isS(mapS(S(m[2]), f(1) - f(0), f(0))); }],
    [/^The rule (.+?\)) takes the graph of f/, (m) => (o) => takes(arrow(m[1]), ODD, comp(o, ODD))],
    [/^A rule takes (\(.+?\)) to (\(.+?\)) and (\(.+?\)) to (\(.+?\))\./, (m) => { const l = m.slice(1).map(point); return (o) => same(arrow(o)(l[0]), l[1]) && same(arrow(o)(l[2]), l[3]); }],
    [/rule (\(x, y\) → \(.+?\)) (?:for the point (\(\S+ \S+\))|changes a graph\. Where does (\(\S+ \S+\)))/, (m) => isP(arrow(m[1])(point(m[2] ?? m[3])))],
  ],
  "1.2.6": [
    [/^The graph of y = (\|x\||x²|√x) is (.+), in this order\./, (m) => (o) => takes(steps(m[2]), fun(m[1]), fun(o))],
    [re("^f\\(#\\) = # and g\\(x\\) = (.+?)\\. (?:What is|Find) g\\(#\\)"), (m) => is(comp(m[3], (x) => (eq(x, must(m[1])) ? must(m[2]) : NaN))(must(m[4])))],
    [/^The graph of f is first (.+?)\. /, (m) => (o) => takes(steps(m[1]), ODD, comp(o, ODD))],
    [/^The (domain|range) of f is/, (_, _q, t) => isS(moved(t))],
    [/^f\(x\) = (.+?) and g\(x\) = (.+?)\. /, (m) => (o) => sameF(fun(o), comp(m[2], fun(m[1])))],
    [/g\(x\) = (.+?)\?/, (m, q) => pics(q, comp(m[1], at(curve(q))))],
  ],
  "1.2.7": [
    [/dashed/, (_, q) => (o) => { const T = steps(o), c = curve(q), g = at(curve(q, 1)), l = c.filter((e) => abs(e[0] * 2 - Math.round(e[0] * 2)) < 1e-6).map(T), d = curve(q, 1), e = [T(c[0]), T(c[c.length - 1])].map((p) => p[0]).sort((a, b) => a - b); return l.every((p) => abs(g(p[0]) - p[1]) < 0.01) && eq(e[0], d[0][0]) && eq(e[1], d[d.length - 1][0]); }],
    [/^f\(x\) = (.+?) and g\(x\) = (.+?)\. /, (m) => (o) => takes(steps(o), fun(m[1]), fun(m[2]))],
    [/^g\(x\) = (.+?)\. /, (m) => (o) => takes(steps(o), ODD, comp(m[1], ODD))],
  ],
  "1.3.1": [
    [re("at x = #\\?$"), (m, _q, t) => { const c = must(m[1]), l = pieces(t).filter((p) => p.c.some((e) => eq(e[0], c) || eq(e[2], c))), w = new Set(l.map((p) => `${inS(p.c, c) ? "closed" : "open"} ${c} ${p.f(c)}`)); expect([l.length, w.size], t).toEqual([2, 2]); return (o) => { const g = new Set([...o.matchAll(/(closed|open) circle at \((\S+), (\S+)\)/gi)].map((x) => `${x[1].toLowerCase()} ${must(x[2])} ${must(x[3])}`)); expect(g.size, o).toBeGreaterThan(0); return g.size === 2 && [...w].every((x) => g.has(x)); }; }],
    [/(?:f\(x\) for|the piece) (.+?)(?: have)?\?$/, (m, q) => { const s = cond(m[1]), w = win(q), pts = w.crv.flatMap((c) => c.filter((e) => inS(s, e[0]) && e[0] > s[0][0] + 0.05 && e[0] < s[0][2] - 0.05)); expect(pts.length, m[1]).toBeGreaterThan(4); return (o) => pts.every(([x, y]) => abs(must(o, { x }) - y) < 0.01); }],
    [/Which graph (?:is|shows) f/, (_, q, t) => { const f = pw(t); return (o) => { const w = opic(q, o) as Win; for (let x = -5; x <= 5; x += 0.5) { const y = f(x), on = w.crv.map((c) => at(c)(x)).filter((v) => Number.isFinite(v) && !(w.opn ?? []).some((e) => eq(e[0], x) && abs(e[1] - v) < 0.01)), v = y >= w.y[0] - 1e-9 && y <= w.y[1] + 1e-9; if (v ? !on.length || on.some((e) => abs(e - y) > 0.01) : on.length) return false; } return true; }; }],
    [/f (increasing|decreasing|constant)\?/, (m, q) => { const c = curve(q), w = m[1] === "increasing" ? 1 : m[1] === "decreasing" ? -1 : 0, sg = (i: number) => Math.sign(Math.round((c[i][1] - c[i - 1][1]) * 1000)), k = c.map((_, i) => i).filter((i) => i && sg(i) === w); expect(k[k.length - 1] - k[0], "one piece").toBe(k.length - 1); const a = k[0] === 1 ? -INF : c[k[0] - 1][0], b = k[k.length - 1] === c.length - 1 ? INF : c[k[k.length - 1]][0]; return isS([[a, false, b, false]]); }],
    [/^f\(x\) is\n(.+) for .*?\n(.+) for .*?(−?\d+)\n.*number a|^f\(x\) is\n(.+) for .*?\n(.+) for .*?(−?\d+)\n.*which a/, (m) => { const [e, g, c] = [m[1] ?? m[4], m[2] ?? m[5], must(m[3] ?? m[6])]; return (o) => eq(must(e, { a: num(o), x: c }), must(g, { a: num(o), x: c })); }],
    [re("f\\(x\\) = #[.?]$"), (m, _q, t) => { const f = pw(t); return (o) => eq(f(num(o)), must(m[1])); }],
  ],
  "1.4.1": [
    [/^(−?\d+), (?:\?, )+(−?\d+) is|stand between (\S+) and (\S+), so that all (\d+)/, (m, _q, t) => { const a = must(m[1] ?? m[3]), b = must(m[2] ?? m[4]), n = m[5] ? +m[5] : (t.match(/\?, /g) ?? []).length + 2; return (o) => same(nums(o), Array.from({ length: n - 2 }, (_, i) => a + ((b - a) * (i + 1)) / (n - 1))); }],
    [/arithmetic/, (_, _q, t) => {
      const l = known(t), s = re("a([₀-₉]+) \\+ a([₀-₉]+) = #").exec(t), d = re("(?:common difference|d =) #").exec(t); if (s) l.push([(sub(s[1]) + sub(s[2])) / 2, must(s[3]) / 2]); if (d) l.push([l[0][0] + 1, l[0][1] + must(d[1])]); expect(l.length, t).toBe(2); const f = arith(l as P[]); if (/difference d\.$/.test(t)) return is(slope(f)); const w = /a([₀-₉]+)[.?]$/.exec(t); expect(w, t).not.toBeNull(); return is(f(sub(w![1]))); }],
  ],
  "1.4.2": [
    [/^(?:A sequence has the formula )?(aₙ = .+?)(?: and |\. Another one is )bₙ = (.+?aₙ.*?)\. /, (m) => { const a = terms(m[1]), b = (i: number) => must(m[2].replace("aₙ", "p"), { p: a[i - 1] }); return isT(b); }],
    [/\$/, (_, _q, t) => { const [a, b, c, d] = nums(t); return isT(thru([a, b], [c, d])); }],
    [/arithmetic/, (_, _q, t) => { const l = known(t), s = re("a([₀-₉]+) \\+ a([₀-₉]+) = #").exec(t), d = re("common difference #").exec(t); if (s) l.push([(sub(s[1]) + sub(s[2])) / 2, must(s[3]) / 2]); if (d) l.push([l[0][0] + 1, l[0][1] + must(d[1])]); expect(l.length, t).toBe(2); return isT(arith(l as P[])); }],
  ],
  "1.4.3": [
    [re("has # terms\\. The first term is #, and the last one is #\\."), (m) => is((must(m[1]) * (must(m[2]) + must(m[3]))) / 2)],
    [/without the sign|^Which sum is/, (_, _q, t) => { const l = sigma(t); return (o) => same(plus(o), l); }],
    [/∑\[/, (_, _q, t) => is(sum(sigma(t)))],
    [/^(.+… .+?)\. .*(?:with ∑|the same sum)/, (m) => { const l = series(m[1]); return (o) => same(sigma(o), l); }],
    [/\n(.+… .+)$/, (m) => is(sum(series(m[1])))],
    [/\$(\d+) in the first month\. Every month, it is \$(\d+) more.* (\d+) months/, (m) => (o) => o.startsWith("$") && eq(num(o), sum(Array.from({ length: +m[3] }, (_, i) => +m[1] + i * +m[2])))],
    [/has (\d+) rows\. The first row has (\d+) seats, and every row has (\d+) seats more/, (m) => is(sum(Array.from({ length: +m[1] }, (_, i) => +m[2] + i * +m[3])))],
  ],
  "1.5.1": [
    [/^f is the V.*(?:solutions of f\(x\) = g)|cross twice/, (_, q) => { const c = crossings(win(q)); expect(c.length).toBe(2); return (o) => same(xs(o), c); }],
    [/dashed.*?(?:f\(x\) ([<>]) g\(x\)|(above|below))|(above|below) the dashed/, (m, q) => { const w = win(q), c = crossings(w), f = at(w.crv[0]), g = at(w.crv[1]), lo = /<|below/.test(m[0]); expect(c.length).toBe(2); const mid = (c[0] + c[1]) / 2, inside = f(mid) < g(mid) === lo; return isS(inside ? [[c[0], false, c[1], false]] : [[-INF, false, c[0], false], [c[1], false, INF, false]]); }],
    [/^f\(x\) = (.+?) and g\(x\) = (.+?)\. /, (m) => { const l = meet(m[1], m[2]); return (o) => same(xs(o), l); }],
    [/x: (.+)\nf\(x\): (.+)\ng\(x\): (.+)\n/, (m) => { const [x, f, g] = m.slice(1).map(nums), d = f.map((v, i) => v - g[i]), k = d.map((_, i) => i).filter((i) => i && d[i] * d[i - 1] < 0); expect([k.length, d.every((v) => v !== 0)], m[0]).toEqual([1, true]); return (o) => same(nums(o), [x[k[0] - 1], x[k[0]]]); }],
    [/^(?:For which x is|Solve) (.+?) ([<>≤≥]) (.+?)(?:\?|\. )/, (m) => { const ok = ineq(`${m[1]} ${m[2]} ${m[3]}`); return isS(where((x) => ok(x, 0), meet(m[1], m[3]))); }],
    [/fee|to get in/, (_, _q, t) => { const [a, b, c, d] = nums(t), x = (c - a) / (b - d); expect(x > 0 && b > d, t).toBe(true); return is(/on is|least whole/.test(t) ? Math.floor(x + 1e-9) + 1 : x); }],
  ],
  "1.5.2": [
    [/(?:are|solves) (\S+ \S+ \S+) and (\S+ \S+ \S+?)(?:\.| and one more)/, (m, q) => { const g = [m[1], m[2]].map(ineq), h = hps(q.pic!).map(hpQ), r = h.filter((f) => !g.some((e) => sameQ(e, f))); expect([h.length, r.length], m[0]).toEqual([3, 1]); return (o) => sameQ(ineq(o), r[0]); }],
    [/picture/, (_, q, t) => (o) => shows(opic(q, o), abc(t))],
    [/corner of/, (_, _q, t) => { const l = abc(t), cl = all(l.map((e) => ineq(e.replace("<", "≤").replace(">", "≥")))), b = l.map((e) => ineq(e.replace(/[<>≤≥]/, "≤"))), c = l.map((e) => ineq(e.replace(/[<>≤≥]/, "≥"))); return (o) => { const [x, y] = point(o); return cl(x, y) && b.filter((f, i) => f(x, y) && c[i](x, y)).length >= 2; }; }],
    [/(greatest value of y|low can|least value of y|high can)/, (m, _q, t) => { const [f, g] = verts(t), x = (g(0) - f(0)) / (slope(f) - slope(g)), hi = /greatest|high/.test(m[1]); expect(slope(f) * slope(g), t).toBeLessThan(0); expect(abc(t).every((l) => (hi ? /[<≤]/ : /[>≥]/).test(l)), t).toBe(true); return is(f(x)); }],
    [/\$(\d+) and .+? for \$(\d+)\. .*at most (\d+) .*at least \$(\d+)\./, (m) => { const [a, b, n, w] = m.slice(1).map(Number); let k = 0; while ((n - k) * a + k * b < w) k++; expect(k <= n && k > 0).toBe(true); return is(k); }],
    [/x ≤ (\d+) and x \+ y ≤ (\d+)\. .*?(\d*x \+ \d*y)/, (m) => { const [a, b] = [+m[1], +m[2]], v = (x: number, y: number) => must(m[3], { x, y }); return is(Math.max(v(0, 0), v(a, 0), v(a, b - a), v(0, b))); }],
  ],
  "1.5.3": [
    [/this picture show|one inequality/, (_, q) => { const h = hps(q.pic!); expect(h.length).toBe(1); return (o) => sameQ(ineq(o), hpQ(h[0])); }],
    [/Green shows all|green region as/, (_, q) => (o) => shows(q.pic!, o.split(" and "))],
    [/[Pp]icture/, (_, q, t) => (o) => shows(opic(q, o), abc(t))],
    [/^A: y [≤≥] (.+)\nB: y [≤≥] (−?\d+)\n.*area/, (m) => { const c = core(m[1])!, w = (must(m[2]) - c.k) / c.a; expect(w, m[0]).toBeGreaterThan(0); return is(w * abs(must(m[2]) - c.k)); }],
    [/^A: y [≤≥] (.+)\nB: y [≤≥] (.+)\n.*(greatest|least) (?:value of )?x/, (m) => { const l = meet(m[1], m[2]); expect(l.length, m[0]).toBe(2); return is(l[m[3] === "least" ? 0 : 1]); }],
    [/Which point/, (_, _q, t) => { const f = all(abc(t).map(ineq)); return (o) => f(...point(o)); }],
  ],
  "1.6.1": [
    [/^Multiply (.+?) by (\d+)\. /, (m) => { const l = lin(m[1], "xy").map((x) => x * +m[2]); return (o) => same(lin(o, "xy"), l); }],
    [/^Which equation is the same as (.+?), without/, (m) => (o) => !o.includes("/") && prop(lin(o, "xy"), lin(m[1], "xy"))],
    [/(\(\S+ \S+\)).*(?:What is|Find) ([ab])[?.]$|(\(\S+ \S+\))\. (?:What is|Find) ([ab])[?.]$/, (m, _q, t) => { const [x, y] = point(m[1] ?? m[3]); return is(one(abc(t).map((l) => lin(l, "ab", { x, y })))["ab".indexOf(m[2] ?? m[4])]); }],
    [/infinitely many|every solution/, (_, _q, t) => (o) => { const [a, b] = abc(t).map((l) => lin(l, "xy", { k: num(o) })); return prop(a, b); }],
    [/x ([+−]) y[?.]$/, (m, _q, t) => { const [x, y] = one(sys(t)); return is(m[1] === "+" ? x + y : x - y); }],
    [/(?:What is|Find) [xy][?.]$/, (_, _q, t) => is(one(sys(t))[xyz(t)])],
  ],
  "1.6.2": [
    [/Which equation/, (_, _q, t) => { const [a, b] = abc(t), m = /^z = (.+)$/.exec(a)!, l = lin(b.replace(/(\d*)z/, (_x, n) => `${n}(${m[1]})`), "xy"); return (o) => !o.includes("z") && prop(lin(o, "xy"), l); }],
    [/\(x, y, z\)/, (_, _q, t) => triple(one(sys(t)))],
    [/(?:What is|Find) [xyz][?.]$/, (_, _q, t) => is(one(sys(t))[xyz(t)])],
  ],
  "1.6.3": [
    [/Subtract B from A|A − B|A \+ B/, (m, _q, t) => { const [a, b] = sys(t), s = m[0] === "A + B" ? 1 : -1, l = a.map((x, i) => x + s * b[i]); return (o) => same(lin(o), l); }],
    [/([xyz]) (?:to disappear|disappears)/, (m, _q, t) => { const [a, b] = sys(t), i = "xyz".indexOf(m[1]); return is(-b[i] / a[i]); }],
    [/How many solutions/, (_, _q, t) => { const n = sol(sys(t)).n; return (o) => o === { one: "Exactly one", none: "None", many: "Infinitely many" }[n]; }],
    [/\(x, y, z\)/, (_, _q, t) => triple(one(sys(t)))],
    [/(?:What is|Find) [xyz][?.]$/, (_, _q, t) => is(one(sys(t))[xyz(t)])],
  ],
  "1.6.4": [
    [/^(\d+) (\w+) and (\d+) (\w+) cost \$([\d.]+)\. (\d+) \w+ and (\d+) \w+ cost \$([\d.]+)\. .*one (\w+)/, (m) => { const s = one([[+m[1], +m[3], +m[5]], [+m[6], +m[7], +m[8]]]), i = [m[2], m[4]].findIndex((w) => w.startsWith(m[9])); expect(i, m[9]).toBeGreaterThanOrEqual(0); return (o) => o.startsWith("$") && eq(num(o), s[i]); }],
    [/goes (\d+) (kilometers|miles) with the current in (\d+) hours\. Against the current, it goes (\d+) \S+ in (\d+) hours\. (.+)$/, (m) => { const a = +m[1] / +m[3], b = +m[4] / +m[5], v = /of the current|is the current/.test(m[6]) ? (a - b) / 2 : (a + b) / 2; return (o) => o.endsWith(" per hour") && eq(num(o), v); }],
    [/sells (\d+) tickets for \$(\d+) .*?\$(\d+).*?\$(\d+).*?\$(\d+)\. There are (twice|three times) as many child tickets as adult tickets\. (.+)$/, (m) => { const s = one([[1, 1, 1, +m[1]], [+m[3], +m[4], +m[5], +m[2]], [1, -TIMES[m[6]], 0, 0]]), i = ["child", "adult", "senior"].findIndex((w) => m[7].includes(w)); expect(s.every((x) => x > 0 && eq(x, Math.round(x))), m[0]).toBe(true); return is(s[i]); }],
    [/holds (\d+) coins.*worth \$([\d.]+)\. There are (\d+) more dimes than quarters\. (.+)$/, (m) => { const s = one([[1, 1, 1, +m[1]], [5, 10, 25, Math.round(+m[2] * 100)], [0, 1, -1, +m[3]]]), i = ["nickels", "dimes", "quarters"].findIndex((w) => m[4].includes(w)); expect(s.every((x) => x > 0 && eq(x, Math.round(x))), m[0]).toBe(true); return is(s[i]); }],
    [/angle B is (?:(\d+)° (less|greater|more) than )?(.+?) angle A\. Angle C is (\d+)° (less|greater|more) than angle A\. .*angle ([ABC])/, (m) => { const k = TIMES[m[3].replace(/^as big as /, "")]; expect(k, m[3]).toBeDefined(); const b = (m[1] ? +m[1] : 0) * (m[2] === "less" ? -1 : 1), c = +m[4] * (m[5] === "less" ? -1 : 1), a = (180 - b - c) / (k + 2); return is([a, k * a + b, a + c]["ABC".indexOf(m[6])]); }],
    [/has (\d+)% .*has (\d+)%\. You mix them and get (\d+) (liters|gallons) with (\d+)% .*with (\d+)%/, (m) => { const [p, r, v, , s, w] = m.slice(1).map(Number), x = one([[1, 1, v], [p, r, s * v]]); expect(w === p || w === r, m[0]).toBe(true); return (o) => o.includes(m[4].slice(0, -1)) && eq(num(o), x[w === p ? 0 : 1]); }],
    [/^(.+)\n(.+)\n(.+)\n.*one (\w+)/, (m) => { const R = m.slice(1, 4).map((l) => nums(l)), w = /^\d+ (\w+), \d+ (\w+) and \d+ (\w+) cost/.exec(m[1])!.slice(1), i = w.findIndex((x) => x.startsWith(m[4])); expect(R.every((r) => r.length === 4) && i >= 0, m[0]).toBe(true); return is(one(R)[i]); }],
  ],
  "1.6.5": [
    [/Put (\(.+?\)) in|does (\(.+?\)) solve\?/, (m, _q, t) => { if (!/^A:/.test(t)) return (o) => all(o.split(" and ").map(ineq))(...point(m[2])); const p = point(m[1] ?? m[2]), ok = abc(t).map(ineq).map((f, i) => (f(...p) ? "ABC"[i] : "")).join(""); return (o) => (/^All/.test(o) ? "ABC" : /^None/.test(o) ? "" : (o.match(/\b[ABC]\b/g) ?? []).join("")) === ok; }],
    [/^(\(.+?\)) is a solution of one/, (m) => (o) => all(o.split(" and ").map(ineq))(...point(m[1]))],
    [/Which point/, (_, _q, t) => { const f = all(abc(t).map(ineq)); return (o) => f(...point(o)); }],
    [/for \$(\d+) each and \w+ for \$(\d+) each\. .*at most \$(\d+), it needs at least (\d+) .*at most (\d+) /, (m) => { const [a, b, w, k, n] = m.slice(1).map(Number); return (o) => { const [x, y] = nums(o); return a * x + b * y <= w && y >= k && x + y <= n; }; }],
    [re("(?:How many numbers|For how many).*?\\(#, k\\)|\\(#, k\\) solves both"), (m, _q, t) => { const x = must(m[1] ?? m[2]), f = all(abc(t).map(ineq)); let n = 0; for (let k = -400; k <= 400; k++) if (f(x, k)) n++; return is(n); }],
    [/(least|greatest).*?\(k, (−?\d*k)\)|\(k, (−?\d*k)\).*(least|greatest)/, (m, _q, t) => { const e = m[2] ?? m[3], f = all(abc(t).map(ineq)), l = []; for (let k = -400; k <= 400; k++) if (f(k, must(e, { k }))) l.push(k); expect(l.length, t).toBeGreaterThan(0); return is((m[1] ?? m[4]) === "least" ? l[0] : l[l.length - 1]); }],
  ],
  "1.7.1": [
    [/^A: /, (_, _q, t) => { const R = sys(t); return (o) => { const A = mat(o); return A.length === R.length && A.every((r, i) => prop(r, R[i])); }; }],
    [/Replace row (\d) by (.+?)\. |when row (\d) becomes (.+?)\?/, (m, _q, t) => { const A = mat(t), s = rowStep(m[2] ?? m[4], A), r = +(m[1] ?? m[3]) - 1; expect(s.r, t).toBe(r); return (o) => rowsEq(mat(o), A.map((w, i) => (i === r ? s.row : w))); }],
    [/first number of row (\d)/, (m, _q, t) => { const A = mat(t); return (o) => { const s = rowStep(o, A); return s.r === +m[1] - 1 && eq(s.row[0], 0); }; }],
    [/infinitely many|no solution/, (m, _q, t) => (o) => sol(mat(t, num(o))).n === (m[0] === "no solution" ? "none" : "many")],
    [/(?:What is|Find) [xyz][?.]$/, (_, _q, t) => is(one(mat(t))[xyz(t)])],
    [/solution/, (_, _q, t) => triple(one(mat(t)))],
  ],
  "1.7.2": [
    [NAMES, (_, _q, t) => is(dotp(which(t), one(mat(t))))],
    [/columns are/, (_, _q, t) => { const [n, w, a, b, c, d] = nums(t), R = [[1, 1, 1, n], [a, b, c, w], [-1, 1, 0, d]]; return (o) => mat(o).every((r, i) => prop(r, R[i])); }],
    [/x is the number of .*(?:Which augmented|How do you write)/, (_, _q, t) => { const [n, a, b, w] = nums(t); return (o) => { const A = mat(o); return prop(A[0], [1, 1, n]) && prop(A[1], [a, b, w]); }; }],
    [/^(\d+) (\w+) box(?:es)? and (\d+) (\w+) box(?:es)? weigh (\d+) \w+\. (\d+) \w+ box(?:es)? and (\d+) \w+ box(?:es)? weigh (\d+) .*\n.*\n.*one (\w+) box/, (m, _q, t) => { const R = [[+m[1], +m[3], +m[5]], [+m[6], +m[7], +m[8]]]; expect(rowsEq(mat(t), R), t).toBe(true); return is(one(R)[[m[2], m[4]].indexOf(m[9])]); }],
    [/small bag holds (\d+) .* a big one (\d+) /, (_, _q, t) => { const [n, w, a, b] = nums(t), R = [[1, 1, n], [a, b, w]]; expect(rowsEq(mat(t), R), t).toBe(true); return is(one(R)[/small/.test(last(t)) ? 0 : 1]); }],
    [/walks at/, (_, _q, t) => { const [a, b, n, w] = nums(t), R = [[1, 1, n], [a, b, w]]; expect(rowsEq(mat(t), R), t).toBe(true); return is(one(R)[/walk|foot/.test(last(t)) ? 0 : 1]); }],
  ],
};
/** true: right; null: no such question */
export const checkT1 = (q: Question, id: string): boolean | null => run(T[id.slice(5).replace("/us", "")], q);
