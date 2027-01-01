// The check of Algebra 2 Topic 5 (Rational Exponents and Radical Functions): every question is worked out again from its words, its table or
// its graphs; the right answer fits, and the three wrong ones do not. One table per chapter, as in check03.ts. Nothing is taken from the generators.
//   R      the value of an expression with roots and powers        fits, scan   x in an equation, and all whole solutions of it
//   ctx    f, g, h of a question, from its rules, its table or its graphs; F, G, H are their inverse functions        ap   "g(f⁻¹(3)) + 1"
//   dr     "Domain …, range …"                                      inv     an inverse function, with its domain
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import type { CountPic } from "../../src/render/art-count";
import { abs, eq, type F, fit, fun, INF, is, isS, isV, must, num, nums, opic, type P, pairs, run, type Row, S, sameF, type Set1, sets, val, where, win, type Z } from "./kit";

type V = Record<string, number>;
const body = (t: string) => t.replace(/^[a-z]\([a-z]\) = /, "");
const dots = (e: string) => e.replace(/ · /g, " × ");
export const R = (e: string, v: V = {}): number => must(dots(e), v);
const L = "[√∛⁴-⁹]", ROOT = "(√|∛|[⁴-⁹]√)";
/** the index of a root sign */
export const idx = (s: string) => (s === "√" ? 2 : s === "∛" ? 3 : "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(s[0]));
/** c · ⁿ√m as [c, n, m], and nothing can be taken out of m */
export const part = (t: string): [number, number, number] => { const m = new RegExp(`^(−?\\d*)${ROOT}(\\d+)$`).exec(t); expect(m, `one root: ${t}`).not.toBeNull(); const n = idx(m![2]); let c = m![1] === "" ? 1 : m![1] === "−" ? -1 : must(m![1]), q = +m![3]; for (let s = Math.ceil(q ** (1 / n)) + 1; s > 1; s--) if (q % s ** n === 0) { c *= s; q /= s ** n; } return [c, n, q]; };
/** simplest form: no root below the line, no fraction under a root, and nothing can be taken out */
export const simple = (o: string) => {
  expect(o, "no root below the line").not.toMatch(new RegExp(`/(?:${L}|\\([^()]*${L})`)); expect(o, "no fraction under a root").not.toMatch(new RegExp(`${L}\\([^()]*/`));
  for (const m of o.matchAll(new RegExp(`${ROOT}\\(?(\\d+)`, "g"))) expect(part(m[1] + m[2])[0], `nothing to take out: ${o}`).toBe(1);
  const f = /^\((.+)\)\/(\d+)$/.exec(o); if (f) { const g = (a: number, b: number): number => (b ? g(b, a % b) : abs(a)), c = f[1].split(/ [+−] /).map((t) => +(/^−?(\d+)/.exec(t)?.[1] ?? 1)); expect([...c, +f[2]].reduce(g, 0), `no common number: ${o}`).toBe(1); }
};
const PLUS: V[] = [{ x: 0.7, y: 1.9 }, { x: 2.3, y: 0.6 }, { x: 1.4, y: 3.1 }], ALL: V[] = [...PLUS, { x: -0.7, y: 1.9 }, { x: 2.3, y: -0.6 }, { x: -1.4, y: -3.1 }];
const sameE = (e: string, v: V[]) => { const l = v.map((k) => R(e, k)); return (o: string) => v.every((k, i) => eq(R(o, k), l[i])); };
const VAL: Row = [/^(?:What is the value of|Work out|Find the value of) (.+?)[.?]$/, (m) => is(R(m[1]))];
const SIMP: Row = [/^(?:(x(?: and y)? (?:is|are) positive|x(?: and y)? can be any real numbers?)\. )?(?:Simplify (.+)\.|Which expression is equal to (.+) in simplest form\?|What is (?!the )(.+)\?)$/, (m, q) => { simple(q.answer); return sameE(m[2] ?? m[3] ?? m[4], /any/.test(m[1] ?? "") ? ALL : PLUS); }];

// ---- equations ----
const sides = (e: string) => { const l = e.split(" = "); expect(l.length, `an equation: ${e}`).toBe(2); return l.map(dots); };
export const fits = (e: string, v: V) => { const [a, b] = sides(e); return eq(val(a, v), val(b, v)); };
/** every whole number that solves the equation */
export const scan = (ok: (x: number) => boolean, n = 1100): Z[] => { const l: Z[] = []; for (let x = -n; x <= n; x++) if (ok(x)) l.push([x, 0]); return l; };
const none = (l: Z[]) => (o: string) => isV(l)(o.replace(/^There are none$/, "No solution"));
export const SOLVE: Row = [/^(?:x is positive\. )?(?:(?:For which x is|What are the solutions of|Which number solves) (.+ = .+)\?|Solve (.+ = .+)\.|(.+ = .+?)\. (?:What is x\?|Find x\.))$/, (m, q) => {
  const e = m[1] ?? m[2] ?? m[3]; if (/^Only|^No solution| and /.test(q.answer)) return none(scan((x) => fits(e, { x }))); return (o) => fits(e, { x: num(o) });
}];

// ---- domain and range ----
const ends = (q: Question) => [q.answer, ...q.wrong.map((w) => w.option)].flatMap((o) => nums(o));
export const domain = (f: F, q: Question) => where((x) => Number.isFinite(f(x)), [...Array.from({ length: 81 }, (_, i) => i - 40), ...ends(q)]);
const real: Set1 = [[-INF, false, INF, false]];
/** the range of c · ⁿ√(ax + b) + k */
const range = (e: string): Set1 => { const m = new RegExp(`^(−?\\d*)${ROOT}(?:x|\\([^()]*x[^()]*\\))(?: ([+−]) (\\d+))?$`).exec(body(e)); expect(m, `a radical function: ${e}`).not.toBeNull(); if (idx(m![2]) % 2) return real; const k = m![4] ? (m![3] === "−" ? -1 : 1) * +m![4] : 0; return m![1].startsWith("−") ? [[-INF, false, k, true]] : [[k, true, INF, false]]; };
export const dr = (o: string): [Set1, Set1] => { const m = /^Domain (.+), range (.+)$/.exec(o); expect(m, `a domain and a range: ${o}`).not.toBeNull(); return [S(m![1]), S(m![2])]; };
export const isDR = (d: Set1, r: Set1) => (o: string) => { const [a, b] = dr(o); return sets(a, d) && sets(b, r); };
/** "x ≥ 3", "−2 ≤ x ≤ 5" as a set */
const cond = (t: string): Set1 => { const a = /^x ([≥≤]) (−?\d+)$/.exec(t), b = /^(−?\d+) ≤ x ≤ (−?\d+)$/.exec(t); expect(a ?? b, `a condition: ${t}`).not.toBeNull(); return a ? (a[1] === "≥" ? [[must(a[2]), true, INF, false]] : [[-INF, false, must(a[2]), true]]) : [[must(b![1]), true, must(b![2]), true]]; };
const inS = (s: Set1, x: number) => s.some(([a, , b]) => x >= a - 1e-9 && x <= b + 1e-9);

// ---- functions ----
type Fs = Record<string, F>;
/** the rules "f(x) = …" of a question */
export const rules = (t: string): Fs => Object.fromEntries([...t.matchAll(/(?<![a-z⁻¹(])([fgh])\(x\) = (.+?)(?=,? and [fgh]\(|, [fgh]\(|, and |\. |\.$| and f\(g)/g)].map((m) => [m[1], m[2]] as const).filter(([, e]) => !/[a-wyz]/.test(e)).map(([n, e]) => [n, (x: number) => val(e, { x })]));
/** a curve as a function, also the other way */
const along = (c: P[], i: 0 | 1): F => (v) => { for (let k = 0; k < c.length; k++) { if (abs(c[k][i] - v) < 1e-6) return c[k][1 - i]; if (k && (c[k - 1][i] - v) * (c[k][i] - v) < 0) return c[k - 1][1 - i] + ((c[k][1 - i] - c[k - 1][1 - i]) * (v - c[k - 1][i])) / (c[k][i] - c[k - 1][i]); } return NaN; };
export const ctx = (q: Question): Fs => {
  const t = q.question, o = rules(t), p = q.pic as CountPic | undefined; if (!p) return o;
  if (p.kind === "rtab") { const r = p.rows.map((w) => w.map((c) => must(String(c)))); expect(r.length, t).toBe(3); [["f", "F"], ["g", "G"]].forEach(([n, N], i) => { expect(new Set(r[i + 1]).size === r[0].length || !/⁻¹/.test(t), "every value once").toBe(true); o[n] = (x) => r[i + 1][r[0].indexOf(x)] ?? NaN; o[N] = (y) => r[0][r[i + 1].indexOf(y)] ?? NaN; }); return o; }
  const c = win(q).crv, snap = (f: F): F => (x) => { const y = f(x), z = Math.round(y * 2) / 2; return abs(y - z) < 0.03 ? z : y; }; expect(c.length, t).toBeLessThan(3); [["f", "F"], ["g", "G"]].slice(0, c.length).forEach(([n, N], i) => { o[n] = snap(along(c[i], 0)); o[N] = snap(along(c[i], 1)); }); return o;
};
const big = (e: string) => e.replace(/([fgh])⁻¹/g, (_, n: string) => n.toUpperCase());
/** the value of an expression with functions inside of functions */
export const ap = (e0: string, fs: Fs, x = NaN): number => {
  const env: V = Number.isNaN(x) ? {} : { x }, N1 = "bcdemnpqrstuvw"; let e = dots(big(e0)), i = 0;
  for (;;) { const m = /([fghFGH])\(([^()]*)\)/.exec(e); if (!m) return val(e, env); const f = fs[m[1]]; expect(f, `the function ${m[1]} in ${e0}`).toBeDefined(); const k = N1[i++]; env[k] = f(val(m[2], env)); e = e.slice(0, m.index) + k + e.slice(m.index + m[0].length); }
};
const TEST = [0, 1, 2, 3, 5, 8, -1, -2, -4, -7, 2.5];
/** "What is f(g(3))?" */
export const VALF: Row = [/(?:^|[.,] )(?:What is|Find) ([^?=]*[fgh](?:⁻¹)?\([^?=]*?)[?.]$/, (m, q) => { const v = ap(m[1], ctx(q)); return is(v); }];
/** "For which x is f⁻¹(x) + 1 = 3?" and "f⁻¹(x) + 1 = 3. What is x?" */
export const EQF: Row = [/(?:For which x is ([^?]+) = ([^?]+)\?|Find all x with (.+) = (.+)\.|(?:^|\. )([^.?]+) = ([^.?]+)\. What is x\?)$/, (m, q) => {
  const fs = ctx(q), a = m[1] ?? m[3] ?? m[5], b = m[2] ?? m[4] ?? m[6], ok = (x: number) => { const l = ap(a, fs, x), r = ap(b, fs, x); return Number.isFinite(l) && eq(l, r); };
  return /^Only|^No solution| and /.test(q.answer) ? none(scan(ok, 300)) : (o) => ok(num(o));
}];
/** the answer is the rule of f(g(x)) */
const RULE: Row = [/(?:^|\. )(?:What is|Find) ([^?=]*\(x\)[^?=]*?)[?.]$/, (m, q) => { const fs = ctx(q), l = TEST.map((x) => ap(m[1], fs, x)); expect(l.every(Number.isFinite), q.question).toBe(true); return (o) => { const f = fun(o); return TEST.every((x, i) => eq(f(x), l[i])); }; }];

// ---- inverse functions ----
const GRID = Array.from({ length: 121 }, (_, i) => i - 60);
/** g is the inverse function of f, where f has the domain D */
export const inv = (fe: string, D: Set1 = real) => { const f: F = (x) => (inS(D, x) ? val(body(fe), { x }) : NaN); return (o: string) => {
  const m = /^(.+?)(?:, (x [≥≤] −?\d+))?$/.exec(body(o))!, d = m[2] ? cond(m[2]) : real, g: F = (x) => (inS(d, x) ? val(m[1], { x }) : NaN); let n = 0;
  for (const x of GRID) { const y = f(x); if (Number.isFinite(y)) { n++; if (!eq(g(y), x)) return false; } const z = g(x); if (Number.isFinite(z) && !eq(f(z), x)) return false; } expect(n, `points of ${fe}`).toBeGreaterThan(5); return true;
}; };
export const INV: Row = [/^f\(x\) = (.+?)(?: for (x [≥≤] −?\d+))?\. (?:What is|Find) f⁻¹\(x\)[?.]$/, (m) => inv(m[1], m[2] ? cond(m[2]) : real)];
const ident = (f: F, g: F) => { const l = TEST.map((x) => f(g(x))); return l.filter(Number.isFinite).length > 4 && l.every((y, i) => !Number.isFinite(y) || eq(y, TEST[i])); };
/** "Subtract 3, then take the cube root" as a function */
const chain = (t: string): F => { const l = t.replace(/^f /, "").split(", then ").map((s): F => { const n = nums(s)[0]; return /cube root/i.test(s) ? Math.cbrt : /cube/i.test(s) ? (x) => x ** 3 : /multipl/i.test(s) ? (x) => x * n : /divide/i.test(s) ? (x) => x / n : /subtract/i.test(s) ? (x) => x - n : /add/i.test(s) ? (x) => x + n : () => NaN; }); expect(l.length, t).toBe(3); return (x) => l.reduce((v, f) => f(v), x); };
/** the curves of a picture hold this point */
const holds = (p: Win1, [a, b]: P, d = 0.08) => p.crv.some((c) => { for (let k = 1; k < c.length; k++) { const [u, v] = [c[k - 1], c[k]]; if (Math.min(u[0], v[0]) - d <= a && a <= Math.max(u[0], v[0]) + d && Math.min(u[1], v[1]) - d <= b && b <= Math.max(u[1], v[1]) + d) return true; } return false; });
type Win1 = { crv: P[][]; pts?: P[] };
const ow = (q: Question, o: string): Win1 => opic(q, o) as unknown as Win1;

// ---- stories ----
const SQ = "(?:centimeters|meters|inches|feet)";
const area = (t: string): [F, string, boolean] => { const r = /(?:r|s)\(t\) = ([^.,]+?) (\w+)(?: long)?[.,]/.exec(t); expect(r, t).not.toBeNull(); const c = /A\(r\) = πr²/.test(t); expect(c || /A\(s\) = s²/.test(t), t).toBe(true); return [(x) => val(r![1], { t: x }) ** 2, r![2], c]; };

const T: Record<string, Row[]> = {
  "5.1.1": [
    [/^(?:Which real numbers x make|Find all real numbers x with) (x[⁰¹²³⁴-⁹] = −?\d+)(?: true\?|\.)$/, (m) => none(scan((x) => fits(m[1], { x }), 60))],
    [new RegExp(`(?:Between which two whole numbers does (${L}+\\d+) lie\\?|^(${L}+\\d+) is not a whole number\\. Where does it lie\\?)$`), (m) => { const v = R(m[1] ?? m[2]); return (o) => { const [a, b] = nums(o); expect(b, o).toBe(a + 1); return a < v && v < b; }; }],
    [/^(?:Which of these is not a real number|Which root does not exist in the real numbers)\?$/, () => (o) => !Number.isFinite(val(o))], VAL,
  ],
  "5.1.2": [[/^(?:Which root is equal to (\d+\/\d+)\?|(\d+\/\d+) is the value of one of these roots\. Which one\?)$/, (m) => { const v = must(m[1] ?? m[2]); return (o) => eq(R(o), v); }], VAL, SOLVE],
  "5.1.3": [VAL],
  "5.2.1": [SIMP, SOLVE],
  "5.2.2": [[/(?:stands in the denominator of|no root in the denominator of) \d+\/(.+?)(?:\?|\. By which root do you multiply above and below the line\?)$/, (m) => { const d = R(m[1]); return (o) => { const v = R(o) * d; return eq(v, Math.round(v)); }; }], SIMP],
  "5.2.3": [[/^(?:Which root can you add to (.+) so that the sum is one single root term|The sum of (.+) and one of these roots can be written as one root term\. Which root is it)\?$/, (m) => { const [, n, k] = part(m[1] ?? m[2]); return (o) => { const [, a, b] = part(o); return a === n && b === k; }; }], SIMP, SOLVE],
  "5.2.4": [
    [/^(?:What is the conjugate of (.+)|By which expression do you multiply above and below the line, so that no root stands in the denominator of \d+\/\((.+)\))\?$/, (m) => { const t = m[1] ?? m[2], e = / [+−] /.exec(t); expect(e, t).not.toBeNull(); const v = R(t.slice(0, e!.index) + (e![0] === " + " ? " − " : " + ") + t.slice(e!.index + 3)); return (o) => eq(R(o), v); }],
    [/^x = (.+)\. (?:What is|Find) the value of (.+?)[?.]$/, (m) => { const v = R(m[2], { x: R(m[1]) }); return (o) => eq(R(o), v); }], VAL, SIMP,
  ],
  "5.2.5": [SIMP],
  "5.3.1": [
    [/^(?:Which x can you put into|What is the domain of|For which x does) f\(x\) = (.+?)(?: have a real value)?\?$/, (m, q) => isS(domain((x) => val(m[1], { x }), q))],
    [/^(?:Which values does f\(x\) = (.+) have|What is the range of f\(x\) = (.+))\?$/, (m) => isS(range(m[1] ?? m[2]))],
    [/^(?:The|This) graph goes on without an end\. /, (_, q) => { const c = win(q).crv[0], ed = (p: P) => abs(p[0]) > 4.98 || abs(p[1]) > 4.94, l = !ed(c[0]), a = l ? c[0] : c[c.length - 1], b = l ? c[c.length - 1] : c[0]; expect(!ed(a) && ed(b), q.question).toBe(true); const r = (n: number) => Math.round(n * 100) / 100, h = (i: 0 | 1): Set1 => (b[i] > a[i] ? [[r(a[i]), true, INF, false]] : [[-INF, false, r(a[i]), true]]); return isDR(h(0), h(1)); }],
    [/^(?:f has the domain (.+) and the range (.+)\. What can f\(x\) be|Which function has the domain (.+) and the range (.+))\?$/, (m, q) => { const d = S(m[1] ?? m[3]), r = S(m[2] ?? m[4]), c = { ...q, answer: m[1] ?? m[3], wrong: [] } as Question; return (o) => sets(domain(fun(o), c), d) && sets(range(o), r); }],
  ],
  "5.4.1": [
    [/^(?:A ball|A stone|An acorn) falls h (meters|feet) in about t = (√\(h\/5\)|√h\/4) seconds\. .*?(\d+) (meters|feet|seconds)/, (m, q) => { const h = m[3] !== undefined && m[4] !== "seconds", v = +m[3]; expect((m[1] === "feet") === (m[2] === "√h/4"), m[0]).toBe(true); return (o) => { expect(/second/.test(o), o).toBe(h); if (!h) expect(o.endsWith(m[1]), q.question).toBe(true); return h ? eq(num(o), val(m[2], { h: v })) : eq(val(m[2], { h: num(o) }), v); }; }],
    [/^From a height of h (meters|feet) above the sea, you can see about (√\([\d.]+h\)) (kilometers|miles) far\. .*?(\d+) (kilometers|miles) far/, (m) => (o) => { expect(o.endsWith(m[1]) && m[3] === m[5], o).toBe(true); return eq(val(m[2], { h: num(o) }), +m[4]); }], SOLVE,
  ],
  "5.4.2": [SOLVE],
  "5.5.1": [
    [/ (?:What is the domain of f\/g|Which x can you put into \(f\/g\)\(x\))\?$| Find the domain of f\/g\.$/, (_, q) => { const { f, g } = ctx(q); return isS(domain((x) => (abs(g(x)) < 1e-9 ? NaN : f(x) / g(x)), q)); }],
    [/ (?:What is|Find) \(f\/g\)\(x\)[?.] (?:Which number can x not be\?|Also say which number x cannot be\.)$/, (_, q) => { const { f, g } = ctx(q); return (o) => { const m = /^(.+), x ≠ (−?\d+)$/.exec(o); expect(m, o).not.toBeNull(); return abs(g(must(m![2]))) < 1e-9 && TEST.every((x) => abs(g(x)) < 1e-9 || eq(val(m![1], { x }), f(x) / g(x))); }; }],
    [/ (?:What is|Find) \((f|m|R) ([+−·]) (g|p)\)\(x\)[?.]$/, (m, q) => { const { f, g } = ctx(q), h = (x: number) => (m[2] === "+" ? f(x) + g(x) : m[2] === "−" ? f(x) - g(x) : f(x) * g(x)); return (o) => [0.5, 1, 2, 3.7, 9].every((x) => eq(R(o, { x }), h(x))); }],
    [/ (?:What is|Find) \(f\/g\)\((−?\d+)\)[?.]$/, (m, q) => { const { f, g } = ctx(q), x = must(m[1]); return is(f(x) / g(x)); }],
    [/^x weeks after its opening, .*m\(x\) = (.+?) (?:members|students)(?: and takes in R\(x\) = (.+?) dollars in this week|\. Each one pays p\(x\) = (.+?) dollars in this week)\. .*\((?:R\/m|m · p)\)\((\d+)\)/, (m) => { const x = +m[4], a = R(m[1], { x }); return is(m[2] ? R(m[2], { x }) / a : a * R(m[3], { x })); }],
  ],
  "5.5.2": [
    [/^h\(x\) = (.+) is the same as f\(g\(x\)\) with g\(x\) = (.+?)\. (?:What is f\(x\)|Which function is f)\?$/, (m) => (o) => { const f = fun(o); return TEST.every((x) => eq(f(val(m[2], { x })), val(m[1], { x }))); }],
    [/the income is I\(p\) = (.+?) dollars\. After x price cuts, the price is p\(x\) = (.+?) dollars\. /, (m) => { const h = (x: number) => R(m[1], { p: R(m[2], { x }) }); return (o) => sameF(fun(o), h); }], RULE,
  ],
  "5.5.3": [
    [/ costs x dollars\. (First you use a coupon|First its price falls) .*Which expression gives|What do you pay at the end/, (_, q) => { const c = must(/coupon for \$(\d+) off/.exec(q.question)![1]), p = 1 - must(/falls by (\d+)%/.exec(q.question)![1]) / 100, a = q.question.includes("First you use a coupon"); return (o) => [100, 260, 1000].every((x) => eq(R(o, { x }), a ? p * (x - c) : p * x - c)); }],
    [/^f\(x\) = (.+) and f\(g\(x\)\) = (.+)\. (?:What is g\(x\)|Which function is g)\?$/, (m) => (o) => { const g = fun(o); return TEST.every((x) => eq(val(m[1], { x: g(x) }), val(m[2], { x }))); }], RULE,
  ],
  "5.5.4": [VALF, EQF],
  "5.5.5": [
    [/(?:What is A\((?:r|s)\((\d+)\)\), the area after|How large is the area after) (\d+) seconds?/, (m, q) => { const [A, un, c] = area(q.question), v = A(+m[2]); return (o) => { const e = new RegExp(`^(\\d+)(π?) square (${SQ})$`).exec(o); expect(e && (e[2] === "π") === c && e[3] === un, o).toBe(true); return eq(+e![1], v); }; }],
    [/(?:After how many seconds is the area|When is the area) (\d+)(π?) square (\w+)\?$/, (m, q) => { const [A, un, c] = area(q.question); expect(un === m[3] && c === (m[2] === "π"), q.question).toBe(true); return (o) => { expect(o, "a time").toMatch(/ seconds?$/); return eq(A(num(o)), +m[1]); }; }], EQF, VALF,
  ],
  "5.6.1": [
    [/^f\(x\) = .* (?:Are f and g inverse functions|Is g the inverse function of f)\?$/, (_, q) => { const { f, g } = ctx(q), ok = ident(f, g) && ident(g, f); return (o) => { const m = /^(Yes|No), because f\(g\(x\)\) is (.+)$/.exec(o); expect(m, o).not.toBeNull(); return (m![1] === "Yes") === ok && TEST.every((x) => eq(val(m![2], { x }), f(g(x)))); }; }],
    [/^(?:Which two functions are inverse functions|For which pair is f\(g\(x\)\) = x and g\(f\(x\)\) = x)\?$/, () => (o) => { const m = /^f\(x\) = (.+), g\(x\) = (.+)$/.exec(o); expect(m, o).not.toBeNull(); const f = fun(m![1]), g = fun(m![2]); return ident(f, g) && ident(g, f); }],
    [/^(f (?:multiplies|adds|subtracts|takes) .+)\. (?:What does the inverse function do|Which steps does the inverse function take)\?$/, (m) => { const f = chain(m[1]); return (o) => ident(chain(o), f) && ident(f, chain(o)); }],
    [/ For which x (?:is g\(f\(x\)\) = x|does g bring f\(x\) back to x)\?$/, (_, q) => { const { f, g } = ctx(q), s = where((x) => eq(g(f(x)), x), Array.from({ length: 41 }, (_, i) => i - 20)); return (o) => sets(o === "For every x" ? real : cond(o.replace("Only for ", "")), s); }],
    [/^f\(x\) = (.+?)\. (?:For which function g is f\(g\(x\)\) = x|Which function g takes every step of f back)\?$/, (m) => { const f = fun(m[1]); return (o) => { const g = fun(o); return ident(f, g) && ident(g, f); }; }],
    [/^f and g are inverse functions\. f\((−?\d+)\) = (−?\d+)\. (?:What is|Find) g\((−?\d+)\) ([+−] \d+)[?.]$/, (m) => { expect(m[3], m[0]).toBe(m[2]); return is(must(`${m[1]} ${m[4]}`)); }],
    [/^f and g are inverse functions, and g\((−?\d+)\) = (−?\d+)\. .*g\((x [+−] \d+)\) = (−?\d+)/, (m) => { expect(m[4], m[0]).toBe(m[2]); return (o) => eq(val(m[3], { x: num(o) }), must(m[1])); }],
  ],
  "5.6.2": [EQF, VALF],
  "5.6.3": [
    [/^The relation is \{(.+)\}\. /, (m) => { const p = pairs(m[1]), key = (l: P[]) => l.map((e) => e.join()).sort().join(";"), k = key(p.map(([a, b]) => [b, a])), f = new Set(p.map((e) => e[1])).size === p.length; expect(new Set(p.map((e) => e[0])).size, m[0]).toBe(p.length); return (o) => { const e = /^\{(.+)\}, (a function|not a function)$/.exec(o); expect(e, o).not.toBeNull(); return key(pairs(e![1])) === k && (e![2] === "a function") === f; }; }], INV,
  ],
  "5.6.4": [
    [/^(?:This is the graph of f\. Which graph shows f⁻¹|The picture shows f\. Which graph is the inverse of f)\?$/, (_, q) => { const c = win(q).crv[0]; return (o) => { const p = ow(q, o); return c.every(([a, b]) => holds(p, [b, a])) && p.crv[0].every(([a, b]) => holds({ crv: [c] }, [b, a])); }; }],
    [/^(?:The inverse of which function is a function, too|Which graph belongs to a function that has an inverse function)\?$/, (_, q) => (o) => { const c = ow(q, o).crv[0], s = Math.sign(c[c.length - 1][1] - c[0][1]); return s !== 0 && c.every((p, i) => !i || (p[1] - c[i - 1][1]) * s > -1e-9); }],
    [/(?:With which domain does f have one|Which part of the domain can you take, so that it has one)\?$/, (_, q) => { const { h } = fit(win(q).crv[0]); return (o) => { const [[a, , b]] = cond(o); return a >= h - 1e-6 || b <= h + 1e-6; }; }],
    [/^(?:The graph of )?f ends at its first and (?:at )?its last point\. /, (_, q) => { const w = win(q), c = w.crv[0], l = (i: 0 | 1): Set1 => { const v = c.map((p) => Math.round(p[i] * 100) / 100); return [[Math.min(...v), true, Math.max(...v), true]]; }; for (const e of [c[0], c[c.length - 1]]) expect((w.pts ?? []).some((p) => abs(p[0] - e[0]) < 1e-6), "a full circle").toBe(true); return isDR(l(1), l(0)); }],
    [/^(?:This is the graph of f⁻¹, not of f\. What is f\(x\)|The picture shows f⁻¹\. Which function is f)\?$/, (_, q) => { const c = win(q).crv[0]; return (o) => { const m = /^f\(x\) = (.+), (x [≥≤] −?\d+)$/.exec(o); expect(m, o).not.toBeNull(); const d = cond(m![2]), e = d[0][0] === -INF ? d[0][2] : d[0][0]; return c.every(([a, b]) => inS(d, b) && abs(val(m![1], { x: b }) - a) < 0.03) && c.some((p) => abs(p[1] - e) < 1e-6); }; }],
    [/^(?:Which function is its own inverse, so that f⁻¹ and f have the same graph|For which function are the graphs of f and f⁻¹ the same)\?$/, (_, q) => (o) => { const p = ow(q, o); return p.crv.flat().filter(([a, b]) => abs(a) < 4.5 && abs(b) < 4.5).every(([a, b]) => holds(p, [b, a])); }],
  ],
  "5.6.5": [
    [/h\(x\) = (.+?)\. (?:What is|Find) h⁻¹\((−?\d+)\)[?.]$/, (m, q) => { const fs = ctx(q), v = must(m[2]); return (o) => eq(ap(m[1], fs, num(o)), v); }], EQF, VALF,
  ],
};
export const checkT5 = (q: Question, id: string): boolean | null => run(T[id.slice(5).replace("/us", "")], q);
