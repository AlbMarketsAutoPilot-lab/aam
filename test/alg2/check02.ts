// The check of Algebra 2 Topic 2 (Quadratic Functions and Equations): every question is worked out again from its words or its picture; the right
// answer fits, and the three wrong ones do not. One table per chapter: [the words of a question, which answers are right]. Nothing is taken from the generators.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import {
  abc, abcOf, abs, arrow, at, both, comp, eq, type F, fit, fun, INF, is, isS, isV, isZ, lin, must, num, nums, one, opic, type P, pairs, type Par, para, prop, re, roots, type Row, run, S, sameF, type Set1, sets, steps, takes, where, win, type Z, zeq, zs,
  zval, zx,
} from "./kit";

/** a rule, also "y = …" and with another letter than x */
export const rule = (o: string): F => fun(o.replace(/^y = /, "").replace(/^([a-z]\([a-z]\) = )?(.*)$/, (_, _a: string, e: string) => e.replace(/[tnmu](?![a-z(])/g, "x")));
const isR = (f: F) => (o: string) => sameF(rule(o), f);
/** only the vertex form */
const isVF = (f: F) => (o: string) => { expect(o, "vertex form").toMatch(/(^|[−)\d])(\(x [+−] [\d/]+\)|x)²( [+−] [\d/]+)?$/); return sameF(rule(o), f); };
const pr = (e: string) => para(rule(e)), pic = (q: Question) => fit(win(q).crv[0]), same = (a: Par, b: Par) => eq(a.a, b.a) && eq(a.b, b.b) && eq(a.c, b.c);
const shows = (q: Question, f: F) => (o: string) => { const w = opic(q, o) as ReturnType<typeof win>; return w.crv.length === 1 && same(fit(w.crv[0]), para(f)); };
const turn = (p: Par, up: boolean): Set1 => ((p.a > 0) === up ? [[p.h, false, INF, false]] : [[-INF, false, p.h, false]]), ints = (f: F, n = 80) => Array.from({ length: 2 * n + 1 }, (_, i) => i - n).filter((x) => abs(f(x)) < 1e-9);
const rel = (s: string): ((d: number) => boolean) => (d) => { const z = abs(d) < 1e-9; return s === "<" ? d < 0 && !z : s === ">" ? d > 0 && !z : s === "≤" ? d < 0 || z : d > 0 || z; };
const sides = (e: string) => { const [l, r, ...x] = e.split(" = "); expect(r !== undefined && !x.length, `an equation: ${e}`).toBe(true); return [l, r]; };
const diff = (e: string): F => { const [l, r] = sides(e); return (x) => must(l, { x }) - must(r, { x }); };
/** the discriminant as a function of k: d2·k² + d1·k + d0 */
const disc = (e: string): F => { const [l, r] = sides(e), D = (k: number) => { const [a, b, c] = abcOf((x) => must(l, { x, k }) - must(r, { x, k })); return b * b - 4 * a * c; }, [a, b, c] = abcOf(D); return (k) => a * k * k + b * k + c; };
/** which k an answer allows: "k < 9", "0 < k < 4", "k < 4, but not k = 0", "(−6, 6)" */
const kset = (o: string): ((k: number) => boolean) => {
  const m = re("^(?:# < )?k ([<>≤≥]) #(, but not k = 0)?$").exec(o); if (m) return (k) => rel(m[2])(k - must(m[3])) && (m[1] === undefined || k > must(m[1])) && !(m[4] && k === 0);
  const s = S(o); return (k) => s.some(([a, ac, b, bc]) => (k > a || (ac && k === a)) && (k < b || (bc && k === b)));
};
const isK = (q: Question, ok: (k: number) => boolean) => { const c = [0, ...[q.answer, ...q.wrong.map((w) => w.option)].flatMap((o) => nums(o.replace(/[()[\]∞,]/g, " ").replace(/− /g, " ")))].flatMap((n) => [n - 0.5, n, n + 0.5]).concat(-5000, 5000); return (o: string) => { const s = kset(o); return c.every((k) => s(k) === ok(k)); }; };
/** how many different real solutions, from the discriminant */
const sgn = (d: number) => (abs(d) < 1e-7 ? 0 : Math.sign(d));
/** rows that several chapters use */
const SOL: Row = [/(?:^|\. )(?:What are the solutions of|Solve) ([^?]+ = [^?]+?)[.?]$/, (m) => isV(roots(m[1]))];
const INE: Row = [/^(?:For which x is|What is the solution of) (.+?) ([<>≤≥]) 0\?$/, (m) => { const f = rule(m[1]), z = ints(f); expect(z.length, `zeros of ${m[1]}`).toBeGreaterThan(1); return isS(where((x) => rel(m[2])(f(x)), z)); }];
const CV: Row = [/^(?:What is|Write|Which number is equal to|Work out) (.+?)(?:\?| in the form a \+ bi\. What do you get\?|\. Which real number is it\?)$/, (m) => isZ(zval(m[1]))];
const ZEQ: Row = [/^(?:Which (?:complex )?number z solves (.+)\?|(.+)\. What is z\?)$/, (m) => { const [l, r] = sides(m[1] ?? m[2]); return (o) => { const z = zval(o); return zeq(zval(l, { z }), zval(r, { z })); }; }];
const GR: Row = [/^(?:Which graph (?:shows f\(x\)|matches y|belongs to y) = (.+)\?|You graph f\(x\) = (.+)\. Which graph is right\?)$/, (m, q) => shows(q, rule(m[1] ?? m[2]))];
const PIC: Row = [/^(?:Which rule (?:matches|belongs to) this graph|Which rule fits this parabola|Which rule does this parabola have|Which function belongs to this graph|The vertex and another point are marked|Three points are marked|Look at the vertex|The rules stand)/, (_, q) => { const p = pic(q); return (o) => same(pr(o), p); }];
/** a product equal to this sum; `full`: no factor can be factored again with whole numbers */
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : abs(a));
const isF = (e: string, full: boolean) => (o: string) => {
  const L = [...new Set(e.match(/[a-z]/g))], V = [[2, 3], [-1, 5], [7, -2], [4, 1], [-6, -5], [0, 2], [11, 3], [-9, 4]]; expect(L.length > 0 && L.length < 3, e).toBe(true);
  if (!V.every((v) => { const w = Object.fromEntries(L.map((l, i) => [l, v[i]])); return eq(must(o, w), must(e, w)); })) return false; if (!full) return true;
  const g = (t: string) => abcOf((x) => must(t, { [L[0]]: x, ...(L[1] ? { [L[1]]: 1 } : {}) })); expect(o.replace(/\([^()]*\)²?/g, ""), `a product: ${o}`).toMatch(/^[−\d]*$/);
  return [...o.matchAll(/\(([^()]*)\)/g)].every((m) => { const [a, b, c] = g(m[1]), s = Math.sqrt(b * b - 4 * a * c); return gcd(gcd(a, b), c) === 1 && (a === 0 || !Number.isInteger(s)); });
};
const arch = (w: number, h: number): F => (x) => h - (h * (x - w / 2) ** 2) / (w / 2) ** 2;
const quad3 = (l: P[]) => one(l.map(([x, y]) => [x * x, x, 1, y]));
const on = (f: F, [x, y]: P) => eq(f(x), y);

const T: Record<string, Row[]> = {
  "2.1.1": [
    [/^The graph of f\(x\) = (.+?) is moved (.+?)\. (?:Which|What)/, (m) => { const f = rule(m[1]), s = steps(m[2]); return (o) => { isVF(f)(o); return takes(s, f, rule(o)); }; }],
    [/^f\(x\) = (.+?) and g\(x\) = (.+?)\. (?:Which move|How do)/, (m) => (o) => takes(steps(o), rule(m[1]), rule(m[2]))],
    [/^The graph of f\(x\) = (.+?) is reflected (over the [xy]-axis)\./, (m) => (o) => takes(steps(m[2]), rule(m[1]), rule(o))],
    [/^f\(x\) = (.+?)\. (?:What is f\((−?\d+)x\) in vertex form|Which rule does g\(x\) = f\((−?\d+)x\) have)/, (m) => { const f = rule(m[1]), c = must(m[2] ?? m[3]); return isVF((x) => f(c * x)); }],
    [/^f\(x\) = (.+?)\. Every point \(x, y\) of its graph goes to (\(.+\))\. (?:What|Which)/, (m) => (o) => takes(arrow(`(x, y) → ${m[2]}`), rule(m[1]), rule(o))],
    [/^The graph of f\(x\) = (.+?) is first (.+?)\. (?:What|Which)/, (m) => (o) => takes(steps(m[2]), rule(m[1]), rule(o))],
  ],
  "2.1.2": [
    [/^(?:Where does this function|The graph shows f\. On which interval does f) (rise|fall)\?$/, (m, q) => isS(turn(pic(q), m[1] === "rise"))],
    [/^(?:The graph shows f\. )?For which x is (?:this parabola (above|below) the x-axis|f\(x\) ([<>]) 0)\?$/, (m, q) => { const p = pic(q), z = ints(p.f); expect(z.length).toBe(2); return isS(where((x) => rel(m[2] ?? (m[1] === "above" ? ">" : "<"))(p.f(x)), z)); }],
    [/average rate of change/, (_, q, t) => { const p = pic(q), m = re("from x = # to x = #").exec(t), [a, b] = m ? [must(m[1]), must(m[2])] : win(q).pts!.map((e) => e[0]).sort((x, y) => x - y); if (!m) expect(win(q).pts!.length, t).toBe(2); return is((p.f(b) - p.f(a)) / (b - a)); }],
    [re("^The graph shows f\\. Far outside the picture, f\\(#\\) = #\\. .*(?:same height|= )\\s?#\\?$"), (m, q) => { const p = pic(q); expect([p.f(must(m[1])), must(m[3])]).toEqual([must(m[2]), must(m[2])]); return is(2 * p.h - must(m[1])); }],
    [/^The graph shows f, and g\(x\) = (.+?)\. (?:Where|On which) .*?(rise|fall)\?$/, (m, q) => { const u = m[2] === "rise", p = pic(q), g = pr(m[1]), d = (e: Par, x: number) => 2 * e.a * (x - e.h); return isS(where((x) => [p, g].every((e) => (u ? d(e, x) > 1e-9 : d(e, x) < -1e-9)), [p.h, g.h])); }],
    [re("^(?:The graph shows f|Find the rule of this parabola)\\. What is f\\(#\\)\\?$"), (m, q) => is(pic(q).f(must(m[1])))],
  ],
  "2.1.3": [
    [/^A parabola has the vertex (\(.+?\)) and goes through (\(.+?\))\. Its rule is y = (.+?)\. (?:What is|Find) a[.?]$/, (m) => { const [[h, k]] = pairs(m[1]), [[x, y]] = pairs(m[2]), a = (y - k) / (x - h) ** 2; expect(eq(must(m[3], { a, x }), y) && eq(must(m[3], { a, x: h }), k), m[0]).toBe(true); return is(a); }],
    [/^A parabola has the vertex .*(?:What is its rule|Which rule does it have)\?$/, (_, _q, t) => { const [v, p] = pairs(t); return (o) => { const r = pr(o); return eq(r.h, v[0]) && eq(r.k, v[1]) && on(r.f, p); }; }],
    PIC,
    [/has the vertex (\(.+?\)) and goes through (\(.+?\))\. (?:What is|Find) f\((\S+)\)[.?]$/, (m) => { const [[h, k]] = pairs(m[1]), [[x, y]] = pairs(m[2]); return is(((y - k) / (x - h) ** 2) * (must(m[3]) - h) ** 2 + k); }],
    [/It is (\d+) (?:meters|feet) wide at the ground and (\d+) (?:meters|feet) high in the middle\. x is the distance from its left end at the ground\. Which rule gives/, (m) => isR(arch(+m[1], +m[2]))],
    [/leaves the ground and comes down again (\d+) (?:meters|feet) away\. In the middle, it is (\d+) (?:meters|feet) high\. Its path is a parabola\. .*?(\d+) (?:meters|feet)/, (m) => is(arch(+m[1], +m[2])(+m[3]))],
  ],
  "2.2.1": [
    [/^f\(x\) = (.+?)\. (?:Its axis of symmetry is the line x = h|At which x is the vertex)/, (m) => is(pr(m[1]).h)],
    [/^f\(x\) = (.+?)\. (?:Where does this function|On which interval does f) (rise|fall)\?$/, (m) => isS(turn(pr(m[1]), m[2] === "rise"))],
    [/the range of f\(x\) = (.+)\?$/, (m) => { const p = pr(m[1]); return isS(p.a > 0 ? [[p.k, true, INF, false]] : [[-INF, false, p.k, true]]); }],
    [/^(?:What is the (least|greatest) value of f\(x\) = (.+)\?|f\(x\) = (.+)\. Find its (least|greatest) value\.)$/, (m) => { const p = pr(m[2] ?? m[3]); expect((m[1] ?? m[4]) === "least", m[0]).toBe(p.a > 0); return is(p.k); }],
    [/^The graph shows f, and g\(x\) = (.+?)\. .*(least|greatest)/, (m, q) => { const p = pic(q), g = pr(m[1]); expect([p.a > 0, g.a > 0]).toEqual([m[2] === "least", m[2] === "least"]); return is(abs(p.k - g.k)); }],
    [/it takes in f\(x\) = (.+?) dollars a day\. (.+)$/, (m) => { const p = pr(m[1]); expect(p.a < 0, m[0]).toBe(true); return is(/^(?:Which price|At which price)/.test(m[2]) ? p.h : p.k); }],
  ],
  "2.2.2": [
    GR,
    [/^(?:Which point lies on the graph of f\(x\) = (.+)\?|You graph f\(x\) = (.+)\. Which point can you mark\?)$/, (m) => { const f = rule(m[1] ?? m[2]); return (o) => on(f, pairs(o)[0]); }],
    [/^f\(x\) = (.+?)\. (?:Which graph shows g\(x\) = (.+)|Which is the graph of (.+))\?$/, (m, q) => shows(q, comp(m[2] ?? m[3], rule(m[1])))],
    PIC,
    [/^f\(x\) = (.+?) has the domain (\S+ \S+)\. /, (m, q) => { const p = pr(m[1]), d = S(m[2]); return (o) => { const w = opic(q, o) as ReturnType<typeof win>; return sets(both(w)[0], d) && same(fit(w.crv[0]), p) && eq(at(w.crv[0])(w.crv[0][0][0]), p.f(d[0][0])); }; }],
  ],
  "2.2.3": [
    [/^(\(.+?\)) lies on the graph of y = ax² \+ bx \+ c\. Which equation/, (m) => { const [[x, y]] = pairs(m[1]); return (o) => prop(lin(o, "abc"), [x * x, x, 1, y]); }],
    [/^The graph of y = ax² \+ bx \+ c goes through (.+)\. (?:What is|Find) ([ab])[.?]$/, (m) => is(quad3(pairs(m[1]))["ab".indexOf(m[2])])],
    [/no quadratic function/, () => (o) => { const [a, b, c] = pairs(o); expect(new Set([a[0], b[0], c[0]]).size, o).toBe(3); return eq((b[1] - a[1]) * (c[0] - a[0]), (c[1] - a[1]) * (b[0] - a[0])); }],
    [/^A parabola goes through (.+)\. (?:What is its rule|Which rule does it have)\?$/, (m) => (o) => { const f = pr(o).f, l = pairs(m[1]); expect(l.length).toBe(3); return l.every((p) => on(f, p)); }],
    [/goes through (.+)\?$/, (m) => (o) => { const f = pr(o).f, l = pairs(m[1]); expect(l.length).toBe(3); return l.every((p) => on(f, p)); }],
  ],
  "2.2.4": [
    GR,
    [/^(?:You want to graph f\(x\) = (.+?)\. What can you read|What does the rule f\(x\) = (.+?) show at once)/, (m) => { const p = pr(m[1] ?? m[2]); return (o) => {
      if (/^The vertex is/.test(o)) { const [v] = pairs(o); return eq(v[0], p.h) && eq(v[1], p.k); } if (/^The graph meets the y-axis at/.test(o)) { const [v] = pairs(o); return v[0] === 0 && eq(v[1], p.c); }
      const z = re("^The zeros are # and #$").exec(o); expect(z, o).not.toBeNull(); return eq(p.f(must(z![1])), 0) && eq(p.f(must(z![2])), 0); }; }],
    [/^(?:The graph shows f\(x\)|This is the graph of y) = ax² \+ bx \+ c\. (?:Which signs|What is true)/, (_, q) => { const p = pic(q); return (o) => { const l = [...o.matchAll(/([abc]) ([<>]) 0/g)]; expect(l.length, o).toBe(3); return l.every((e) => (p[e[1] as "a" | "b" | "c"] > 1e-9) === (e[2] === ">")); }; }],
    [re("^A parabola has the axis of symmetry x = #\\. One zero is #, and it meets the y-axis at #\\. "), (m) => (o) => { const p = pr(o); return eq(p.h, must(m[1])) && eq(p.f(must(m[2])), 0) && eq(p.c, must(m[3])); }],
    [/a is (positive|negative), b is (positive|negative) and c is (positive|negative)\./, (m, q) => (o) => { const p = fit((opic(q, o) as ReturnType<typeof win>).crv[0]); return [p.a, p.b, p.c].every((v, i) => (v > 1e-9) === (m[i + 1] === "positive")); }],
  ],
  "2.3.1": [[/^(?:Factor (.+?)(?: completely)?(?: with whole numbers)?\.|Which product is (?:equal to )?(.+?)(?:, factored completely(?: with whole numbers)?)?\?)$/, (m, _q, t) => isF(m[1] ?? m[2], /completely/.test(t))]],
  "2.3.2": [
    SOL, INE,
    [/different real solutions (?:does|of) (.+?) = 0/, (m) => is(ints(rule(m[1])).length)],
  ],
  "2.3.3": [
    SOL, INE,
    [/^Two positive numbers have the product (\d+)\. One of them is (\d+) (more|less) than (twice|three times) the other\. .*(greater|smaller)/, (m) => { const l = Array.from({ length: +m[1] }, (_, i) => i + 1).filter((x) => x * ((m[4] === "twice" ? 2 : 3) * x + (m[3] === "more" ? 1 : -1) * +m[2]) === +m[1]); expect(l.length, m[0]).toBe(1); const y = +m[1] / l[0]; return is(m[5] === "greater" ? Math.max(l[0], y) : Math.min(l[0], y)); }],
  ],
  "2.3.4": [
    [re("^The graph of a quadratic function only touches the x-axis, at x = #\\. It meets the y-axis at #\\. "), (m) => (o) => { const p = pr(o); return eq(p.h, must(m[1])) && eq(p.k, 0) && eq(p.c, must(m[2])); }],
    [/sum (?:of its zeros is )?(−?\d+),? and (?:their|the) product (?:is )?(−?\d+)\. /, (m) => isR((x) => x * x - must(m[1]) * x + must(m[2]))],
    [re("^f\\(x\\) = a\\(x − p\\)\\(x − q\\)\\(x − r\\) has the zeros #, # and #, and f\\(0\\) = #\\. "), (m) => { const z = m.slice(1, 4).map((x) => must(x)), a = must(m[4]) / -(z[0] * z[1] * z[2]); return isR((x) => a * (x - z[0]) * (x - z[1]) * (x - z[2])); }],
    [/^A quadratic function f has the zeros (.+?) and (.+?), and f\(0\) = (\S+)\. (?:What is|Find) f\((\S+)\)[.?]$/, (m) => { const p = must(m[1]), q = must(m[2]), x = must(m[4]); return is((must(m[3]) / (p * q)) * (x - p) * (x - q)); }],
    [/has the zeros (.+?) and (.+?)\?$/, (m, _q, t) => { const p = must(m[1]), q = must(m[2]); expect(eq(p, q)).toBe(false); return (o) => { const r = pr(o); if (/whole numbers/.test(t)) expect(nums(o).every(Number.isInteger), o).toBe(true); return eq(r.f(p), 0) && eq(r.f(q), 0); }; }],
  ],
  "2.3.5": [
    GR, PIC,
    [/^(?:The graph shows|This is the graph of) y = ax² \+ bx \+ c\. (?:What is true|Which statement fits)/, (_, q) => { const p = pic(q), D = sgn(p.b * p.b - 4 * p.a * p.c); return (o) => { const m = /^a ([<>]) 0 and b² − 4ac ([<>=]) 0$/.exec(o); expect(m, o).not.toBeNull(); return p.a > 0 === (m![1] === ">") && D === { "<": -1, "=": 0, ">": 1 }[m![2]]; }; }],
  ],
  "2.4.1": [
    SOL,
    [/^(?:What is|Write) (√\(−\d+\))/, (m) => isZ(zval(m[1]))],
  ],
  "2.4.2": [
    [/^x and y are real numbers\. (.+?) = (.+?)\. (?:What is|Find) ([xy])[.?]$/, (m) => { const f = (x: number, y: number) => zval(m[1], { x: [x, 0], y: [y, 0] }), i = m[3] === "x" ? 0 : 1, a = f(0, 0)[i], b = (i ? f(0, 1) : f(1, 0))[i]; return is((zval(m[2])[i] - a) / (b - a)); }],
    CV, ZEQ,
  ],
  "2.4.3": [
    [/^k is a real number, and (.+) has (no part with i|only a part with i)\. /, (m) => (o) => eq(zval(m[1], { k: [num(o), 0] })[m[2].startsWith("no") ? 1 : 0], 0)],
    CV,
  ],
  "2.4.4": [
    [/^k is a real number, and (.+) is a real number, too\. /, (m) => (o) => eq(zval(m[1], { k: [num(o), 0] })[1], 0)],
    CV, ZEQ,
  ],
  "2.4.5": [
    [/conjugate of (.+)\?$/, (m) => { const [a, b] = zval(m[1]); return isZ([a, -b]); }],
    [/^(?:Factor (.+?) with complex numbers\.|Which product is equal to (.+)\?)$/, (m) => (o) => { const e = m[1] ?? m[2], v = /[a-hj-z]/.exec(e)![0]; return ([[1, 0], [3, 1], [-2, 5]] as Z[]).every((z) => zeq(zval(o, { [v]: z }), zval(e, { [v]: z }))); }],
    [/has the solution (.+?)\. Which equation/, (m) => (o) => { const [l, r] = sides(o), x = zval(m[1]); return zeq(zval(l, { x }), zval(r, { x })); }],
    [re("have the sum # and the product #\\. .*(?:positive|greater than 0)\\."), (m) => (o) => { const z = zval(o), c: Z = [z[0], -z[1]]; return zeq(zs(z, c), [must(m[1]), 0]) && zeq(zx(z, c), [must(m[2]), 0]) && z[1] > 0; }],
    [/^(−?\d+)x² \+ bx \+ c = 0 has the solution (.+?), and b and c are real numbers\. (?:What is|Find) ([bc])[.?]$/, (m) => { const a = must(m[1]), [p, q] = zval(m[2]); return is(m[3] === "b" ? -2 * a * p : a * (p * p + q * q)); }],
    CV,
  ],
  "2.5.1": [
    [/^(.+) \+ c is a perfect square\. /, (m) => { const [a, b] = abcOf(rule(m[1])); return is((b * b) / (4 * a)); }],
    [/^(?:What is f\(x\) = (.+) in vertex form\?|Complete the square for f\(x\) = (.+?)\. )/, (m) => isVF(rule(m[1] ?? m[2]))],
    [/^(\d+)x² \+ bx \+ (\d+) is the square of a sum or a difference, and b is (positive|negative)\. /, (m) => is(2 * Math.sqrt(+m[1] * +m[2]) * (m[3] === "positive" ? 1 : -1))],
    [/^(?:Complete the square with \w in (.+?)\. |Which expression is equal to (.+)\?$)/, (m) => (o) => { expect(o).toMatch(/^\([^()]+\)² [+−] \d*[a-z]²$/); return isF(m[1] ?? m[2], false)(o); }],
  ],
  "2.5.2": [
    [/^(?:You solve (.+?) by completing the square\. |Which equation is (.+?) after completing the square\?)/, (m) => { const f = diff(m[1] ?? m[2]); return (o) => { expect(o).toMatch(/^\(x [+−] \d+\)² = −?\d+$/); return sameF(diff(o), f); }; }],
    SOL,
  ],
  "2.6.1": [
    [/^(?:Put a, b and c of (.+?) into the quadratic formula\. |(.+?)\. Which line is the quadratic formula)/, (m) => isV(roots(m[1] ?? m[2]))],
    [/^Do not solve the equation (.+?)\. .*(sum|product) of its two solutions/, (m) => { const [a, b, c] = abcOf(diff(m[1])); return is(m[2] === "sum" ? -b / a : c / a); }],
    [/^(?:Which equation has the solutions (.+)\?$|(.+) are the solutions of an equation)/, (m) => (o) => isV(roots(o))(m[1] ?? m[2])],
    SOL,
  ],
  "2.6.2": [
    [/^(?:What kind of solutions does (.+?) have\?|Use the discriminant of (.+?)\. What kind)/, (m) => { const [a, b, c] = abcOf(diff(m[1] ?? m[2])), d = b * b - 4 * a * c, k = d < 0 ? "Two solutions with i" : d === 0 ? "One real solution" : Number.isInteger(Math.sqrt(d)) ? "Two real solutions, both rational" : "Two real solutions, both irrational"; return (o) => o === k; }],
    [/^(?:What is the discriminant of (.+?)\?|Bring (.+?) to the form)/, (m) => { const [a, b, c] = abcOf(diff(m[1] ?? m[2])); return is(b * b - 4 * a * c); }],
    [/(?:For which (?:real )?k does )?(\S*x² .+? = 0) (?:have|has) (no real solution|two (?:different )?real solutions|two solutions with i)/, (m, q) => { const e = m[1], D = disc(e), no = /^no|with i/.test(m[2]), lead = /^kx²/.test(e); return isK(q, (k) => (lead && k === 0 ? false : sgn(D(k)) === (no ? -1 : 1))); }],
    [/height in (?:meters|feet) is h\(t\) = (.+?)\. (?:Which of these heights does it not reach|One of these heights is too high)/, (m) => { const p = pr(m[1]); expect(p.a < 0 && p.h > 0).toBe(true); return (o) => num(o) > p.k + 1e-9; }],
    [/height in (?:meters|feet) is h\(t\) = (.+?)\. For one height H, the equation h\(t\) = H has exactly one solution\. /, (m) => is(pr(m[1]).k)],
  ],
  "2.7.1": [
    [/At which points do they meet|Which points lie on both/, (_, _q, t) => { const [f, g] = abc(t).map(rule); return (o) => { const l = pairs(o); expect(l.length, o).toBe(2); return l.every((p) => on(f, p) && on(g, p)); }; }],
    [/At how many points do they meet|How many points do they have in common/, (_, _q, t) => { const [f, g] = abc(t).map(rule), [a, b, c] = abcOf((x) => f(x) - g(x)); return is(sgn(b * b - 4 * a * c) + 1); }],
    [/At which x do they meet|Which x-values do their common points have/, (_, _q, t) => isV(roots(abc(t).map((l) => l.replace(/^y = /, "")).join(" = ")))],
    [/(?:For which k do they|They) (have no point in common|never meet|meet at two points)/, (m, q, t) => { const D = disc(abc(t).map((l) => l.replace(/^y = /, "")).join(" = ")); return isK(q, (k) => sgn(D(k)) === (m[1] === "meet at two points" ? 1 : -1)); }],
    [/(?:is the parabola|graph of A lie) (above|below) the line\?$/, (m, _q, t) => { const [f, g] = abc(t).map(rule), d: F = (x) => f(x) - g(x), z = ints(d); expect(z.length, t).toBe(2); return isS(where((x) => rel(m[1] === "above" ? ">" : "<")(d(x)), z)); }],
  ],
};
/** true: right; null: no such question */
export const checkT2 = (q: Question, id: string): boolean | null => run(T[id.slice(5).replace("/us", "")], q);
