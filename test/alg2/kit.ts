// What the checkers of Algebra 2 share. Everything is read from the words, the matrix or the picture of a question, never from the generators:
//   val       the value of an expression, also with |…|            core      a root, a V or a parabola: a, h and k
//   S, sets   a set in interval notation; the same set             steps     "move 2 right, then reflect …" as a map of points
//   comp      "−2f(x − 1) + 3" for a given f                       ineq      an inequality with x and y, also from a picture
//   lin, sol  a linear equation as a row of numbers; the solution of a system            mat, sigma   a matrix, a sum with ∑
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import type { CountPic } from "../../src/render/art-count";
import { clean, val as val0, worked } from "../alg1/check06";

export type F = (x: number) => number;
export type P = [number, number];
export type Win = Extract<CountPic, { kind: "win" }>;
export type Hp = { p: [P, P]; s: 1 | -1; d?: 1; v?: [number, number, number] };
/** one kind of question: its words, and which answers are right */
export type Row = [RegExp, (m: RegExpExecArray, q: Question, t: string) => (o: string) => boolean];

export const abs = Math.abs, INF = Infinity, eq = (a: number, b: number) => a === b || abs(a - b) <= 1e-7 * Math.max(1, abs(a), abs(b));
/** a number: "−3", "2.5", "−7/3" */
export const N = "(−?\\d+(?:\\.\\d+)?(?:/\\d+)?)";
export const re = (t: string) => new RegExp(t.replace(/#/g, N));
export const val = (e: string, v: Record<string, number> = {}): number => val0(e.replace(/\|([^|]+)\|/g, "(√(($1)²))").trim(), v);
/** an expression with a value; anything else is a mistake of the question */
export const must = (e: string, v: Record<string, number> = {}): number => { const x = val(e, v); expect(Number.isFinite(x), `a value: ${e}`).toBe(true); return x; };
const body = (t: string) => t.replace(/^[a-zA-Z]\([a-z]\) = /, "");
export const fun = (t: string): F => { const e = body(t); expect([0, 1, 3, 9, 30, -4, -30].some((x) => Number.isFinite(val(e, { x }))), `a rule: ${t}`).toBe(true); return (x) => val(e, { x }); };
const XS = [0, 1, 2, 3, 4.5, 9, 17, 40, -1, -2, -3.5, -8, -20, -45];
export const sameF = (f: F, g: F) => XS.every((x) => { const a = f(x), b = g(x); return Number.isFinite(a) === Number.isFinite(b) && (!Number.isFinite(a) || eq(a, b)); });
export const nums = (t: string) => [...t.matchAll(/−?\d+(?:\.\d+)?(?:\/\d+)?/g)].map((m) => must(m[0]));
export const pairs = (t: string): P[] => [...t.matchAll(new RegExp(`\\(${N}, ${N}\\)`, "g"))].map((m) => [must(m[1]), must(m[2])]);
/** the one number of an answer, with or without its unit */
export const num = (o: string) => { const l = nums(o.replace(/(\d) ?[a-z$°%¢][a-z ]*$/i, "$1").replace(/^(−?)\$/, "$1")); expect(l.length, `one number: ${o}`).toBe(1); return l[0]; };
export const is = (v: number) => { expect(Number.isFinite(v), "a number to compare with").toBe(true); return (o: string) => eq(num(o), v); };
export const isP = (p: P) => (o: string) => { const l = pairs(o); expect(l.length, o).toBe(1); return eq(l[0][0], p[0]) && eq(l[0][1], p[1]); };
export const words = (q: Question, t: string, ok: (o: string) => boolean): boolean => {
  expect(ok(q.answer), `${t}: ${q.answer}`).toBe(true); for (const w of q.wrong) expect(ok(w.option), `${t}: ${w.option} fits, too`).toBe(false); return true;
};
/** the whole question with simple spaces and numbers without commas */
export const plain = (q: Question): Question => { const c = (t: string) => clean(t); return { ...q, question: c(q.question), answer: c(q.answer), right: c(q.right), wrong: q.wrong.map((w) => ({ ...w, option: c(w.option), text: c(w.text) })), ...(q.optionPics ? { optionPics: Object.fromEntries(Object.entries(q.optionPics).map(([k, p]) => [c(k), p])) } : {}) }; };
/** finds the kind of a question in the table of its chapter, and works it out; null: no such question */
export const run = (rows: Row[] | undefined, q0: Question): boolean | null => {
  const q = plain(q0), t = q.question, r = rows?.map(([x, f]) => [x.exec(t), f] as const).find(([m]) => m); if (!r) return null;
  words(q, t, r[1](r[0]!, q, t)); worked(q.right); return true;
};

// Sets
/** a set as a list of pieces [from, with its end, to, with its end] */
export type Set1 = [number, boolean, number, boolean][];
const end = (t: string) => (t === "−∞" ? -INF : t === "∞" ? INF : must(t));
export const S = (o: string): Set1 => o.split(" or ").map((p) => { const m = /^([[(])(−?[\d./]+|−∞), (−?[\d./]+|∞)([\])])$/.exec(p); expect(m, `an interval: ${o}`).not.toBeNull(); const r: Set1[0] = [end(m![2]), m![1] === "[", end(m![3]), m![4] === "]"]; expect(r[0] < r[2] && !(r[0] === -INF && r[1]) && !(r[2] === INF && r[3]), `an interval: ${p}`).toBe(true); return r; });
export const sets = (a: Set1, b: Set1) => a.length === b.length && a.every((p, i) => eq(p[0], b[i][0]) && eq(p[2], b[i][2]) && p[1] === b[i][1] && p[3] === b[i][3]);
export const isS = (s: Set1) => (o: string) => sets(S(o), s);
/** the set of an interval after x → ax + b */
export const mapS = ([p]: Set1, a: number, b: number): Set1 => [a > 0 ? [a * p[0] + b, p[1], a * p[2] + b, p[3]] : [a * p[2] + b, p[3], a * p[0] + b, p[1]]];
/** the numbers between −∞ and ∞ where `ok` is true; it changes only at `cuts` */
export const where = (ok: (x: number) => boolean, cuts: number[]): Set1 => {
  const c = [...new Set(cuts)].sort((a, b) => a - b), out: Set1 = [], mid = (i: number) => (!c.length ? 0 : i === 0 ? c[0] - 1 : i === c.length ? c[c.length - 1] + 1 : (c[i - 1] + c[i]) / 2);
  for (let i = 0; i <= c.length; i++) { const lo = i ? c[i - 1] : -INF, hi = i < c.length ? c[i] : INF; if (!ok(mid(i))) continue; const last = out[out.length - 1]; if (last && last[2] === lo && last[3]) { last[2] = hi; last[3] = hi < INF && ok(hi); } else out.push([lo, i > 0 && ok(lo), hi, hi < INF && ok(hi)]); }
  return out;
};

// Functions
/** a|…| + k, a√(…) + k or a(…)² + k: the number in front, and the corner, start or vertex */
export const core = (t: string) => {
  const m = /^(−?(?:\d+(?:\.\d+)?|\(−?\d+\/\d+\))?)(?:(√)(x|\([^)]*\))|\|([^|]+)\||(x|\([^)]*\))²)(?: ([+−]) (\d+))?$/.exec(body(t)); if (!m) return undefined;
  const e = m[3] ?? m[4] ?? m[5], b = must(e, { x: 0 }), s = must(e, { x: 1 }) - b, a = m[1] === "" ? 1 : m[1] === "−" ? -1 : must(m[1]), ty = m[2] ? "√" : m[4] ? "|" : "²";
  if (ty === "√") expect(s, `a root of x: ${t}`).toBe(1); return { ty, a: a * (ty === "|" ? abs(s) : ty === "²" ? s * s : 1), h: -b / s, k: m[7] ? (m[6] === "−" ? -1 : 1) * +m[7] : 0 };
};
/** c/(mx + n) + d: the number that x cannot be, and the one that the function cannot be */
export const frac = (t: string): P | undefined => { const m = /^−?\d+\/(x|\([^)]*\))(?: ([+−]) (\d+))?$/.exec(body(t)); if (!m) return undefined; const b = must(m[1], { x: 0 }); return [-b / (must(m[1], { x: 1 }) - b), m[3] ? (m[2] === "−" ? -1 : 1) * +m[3] : 0]; };
/** "g(x) = −2f(x − 1) + 3" or "5f(2x)" with a given f */
export const comp = (rule: string, f: F): F => {
  const m = /^(?:[a-z]\(x\) = )?(.*?)f\(((?:[^()]|\([^()]*\))*)\)(.*)$/.exec(rule); expect(m, `a rule with f: ${rule}`).not.toBeNull();
  return (x) => { const u = f(must(m![2], { x })); return Number.isFinite(u) ? must(`${m![1]}u${m![3]}`, { u, x }) : NaN; };
};
/** a function without any symmetry: two rules with f that agree on it are the same */
export const ODD: F = (x) => x ** 3 + 2 * x * x - 5 * x + 11;
/** moves, reflections and stretches in the order of the words */
export const steps = (t: string) => {
  const l: ((p: P) => P)[] = [];
  for (const m of t.matchAll(/over the ([xy])-axis|(stretch|compress)\w* (vertically|horizontally) by the factor (\d+(?:\/\d+)?)|(\d+)(?: units?)?(?: to the)? (left|right|up|down)/gi)) {
    if (m[1]) { const y = m[1] === "x"; l.push(([a, b]) => (y ? [a, -b] : [-a, b])); }
    else if (m[2]) { const c = must(m[4]), v = m[3] === "vertically"; l.push(([a, b]) => (v ? [a, b * c] : [a * c, b])); }
    else { const n = +m[5], d = { left: [-n, 0], right: [n, 0], up: [0, n], down: [0, -n] }[m[6]]!; l.push(([a, b]) => [a + d[0], b + d[1]]); }
  }
  expect(l.length, `steps: ${t}`).toBeGreaterThan(0); return (p: P) => l.reduce((q, f) => f(q), p);
};
/** a rule (x, y) → (…, …) */
export const arrow = (t: string) => { const m = /\(x, y\) → \(([^,]+), (.+)\)$/.exec(t); expect(m, `a rule: ${t}`).not.toBeNull(); return ([x, y]: P): P => [must(m![1], { x }), must(m![2], { y })]; };
/** does this map of points take the graph of f to the graph of g? */
export const takes = (T: (p: P) => P, f: F, g: F) => { let n = 0; for (const x of XS) { const y = f(x); if (!Number.isFinite(y)) continue; n++; const [a, b] = T([x, y]); if (!eq(g(a), b)) return false; } expect(n, "points to compare").toBeGreaterThan(2); return true; };

// Graphs
export const win = (q: Question): Win => { const p = q.pic as Win | undefined; expect(p?.kind, q.question).toBe("win"); return p!; };
export const opic = (q: Question, o: string): CountPic => { const p = q.optionPics?.[o]; expect(p, `a picture for ${o}`).toBeDefined(); return p!; };
/** the height of a curve between two of its points; NaN outside of it */
export const at = (c: P[]): F => (x) => { for (let i = 0; i < c.length; i++) { if (abs(c[i][0] - x) < 1e-6) return c[i][1]; if (i && c[i - 1][0] < x && x < c[i][0] && c[i][0] - c[i - 1][0] < 0.11) return c[i - 1][1] + ((c[i][1] - c[i - 1][1]) * (x - c[i - 1][0])) / (c[i][0] - c[i - 1][0]); } return NaN; };
const dot = (l: P[] | undefined, x: number, y: number) => (l ?? []).some((p) => abs(p[0] - x) < 1e-6 && abs(p[1] - y) < 0.002);
/** the domain and the range of a graph with two ends, from its circles */
export const both = (p: Win): [Set1, Set1] => {
  const c = p.crv[0], a = c[0], b = c[c.length - 1], own = (e: P) => { const o = dot(p.opn, ...e), d = dot(p.pts, ...e); expect(o !== d, `one circle at (${e})`).toBe(true); return d; };
  const A = own(a), B = own(b), ys = c.map((e) => e[1]), lo = Math.min(...ys), hi = Math.max(...ys), has = (y: number) => c.some((e, i) => abs(e[1] - y) < 1e-6 && (i === 0 ? A : i === c.length - 1 ? B : true));
  return [[[a[0], A, b[0], B]], [[lo, has(lo), hi, has(hi)]]];
};
/** the corner of a V without ends, and if it opens up */
export const vee = (p: Win): { x: number; y: number; up: boolean } => {
  const c = p.crv[0], m = c.slice(1, -1).find((e, i) => (e[1] - c[i][1]) * (c[i + 2][1] - e[1]) < 0); expect(m, "a corner").toBeDefined(); const ed = [c[0], c[c.length - 1]]; expect(ed.every((e) => abs(abs(e[0]) - 5) < 0.02 || abs(abs(e[1]) - 5) < 0.06), "a graph without ends").toBe(true);
  return { x: m![0], y: m![1], up: ed[0][1] > m![1] };
};
/** the curve c is the graph of g: the same heights, and it ends where g ends */
export const draws = (c: P[], g: F) => { let n = 0; for (let x = -5; x <= 5; x += 0.5) { const a = at(c)(x), b = g(x), out = Number.isFinite(b) && abs(b) > 5; if (Number.isFinite(a) !== (Number.isFinite(b) && !out)) return false; if (Number.isFinite(a)) { n++; if (abs(a - b) > 0.01) return false; } } return n > 2; };

// Inequalities
export type Q2 = (x: number, y: number) => boolean;
/** "y ≤ 2x − 1", "x > −3", "x + y ≤ 11" */
export const ineq = (t: string): Q2 => {
  const m = /^(.+?) ([<>≤≥]) (.+)$/.exec(t.trim()); expect(m, `an inequality: ${t}`).not.toBeNull(); must(m![1], { x: 1, y: 1 }); must(m![3], { x: 1, y: 1 });
  return (x, y) => { const d = val(m![1], { x, y }) - val(m![3], { x, y }), z = abs(d) < 1e-9; return m![2] === "<" ? d < 0 && !z : m![2] === ">" ? d > 0 && !z : m![2] === "≤" ? d < 0 || z : d > 0 || z; };
};
/** the lines "A: …", "B: …" of a question */
export const abc = (t: string) => t.split("\n").filter((l) => /^[ABC]: /.test(l)).map((l) => l.slice(3));
export const all = (l: Q2[]): Q2 => (x, y) => l.every((f) => f(x, y));
export const hpQ = (h: Hp): Q2 => (x, y) => {
  const [[a, b], [c, d]] = h.p, v = h.v, e = (v ? y - (v[2] * abs(x - v[0]) + v[1]) : a === c ? x - a : y - (b + ((d - b) * (x - a)) / (c - a))) * h.s; return abs(e) < 1e-9 ? !h.d : e > 0;
};
export const hps = (p: CountPic): Hp[] => { const l = (p as unknown as { hp?: Hp[] }).hp; expect(l?.length, "a picture with regions").toBeGreaterThan(0); return l!; };
const GR = Array.from({ length: 41 }, (_, i) => i / 4 - 5);
export const sameQ = (f: Q2, g: Q2) => GR.every((x) => GR.every((y) => f(x, y) === g(x, y)));
/** a picture shows exactly these inequalities */
export const shows = (p: CountPic, l: string[]) => { const h = hps(p).map(hpQ), r = l.map(ineq); return h.length === r.length && r.every((f) => h.some((g) => sameQ(f, g))) && h.every((g) => r.some((f) => sameQ(f, g))); };

// Equations
/** a linear equation L = R as [the numbers of the letters, the number on the right] */
export const lin = (t: string, L = "xyz", v: Record<string, number> = {}): number[] => {
  const [l, r, ...x] = t.split(" = "); expect(r !== undefined && !x.length, `an equation: ${t}`).toBe(true); const zero = Object.fromEntries([...L].map((c) => [c, 0])), d = (w: Record<string, number>) => must(l, { ...zero, ...v, ...w }) - must(r, { ...zero, ...v, ...w }), c = d({});
  return [...[...L].map((k) => d({ [k]: 1 }) - c), -c].map((n) => Math.round(n * 1e9) / 1e9);
};
/** the same equation, perhaps times a number */
export const prop = (a: number[], b: number[]) => { const i = a.findIndex((x) => x !== 0); return i >= 0 && b[i] !== 0 && a.every((x, j) => eq(x * b[i], b[j] * a[i])); };
/** rows → "one" with the solution, "none" or "many" */
export const sol = (rows: number[][]): { n: "one" | "none" | "many"; x: number[] } => {
  const A = rows.map((r) => [...r]), k = A[0].length - 1; let r = 0; const piv: number[] = [];
  for (let c = 0; c < k && r < A.length; c++) { let b = r; for (let i = r; i < A.length; i++) if (abs(A[i][c]) > abs(A[b][c])) b = i; if (abs(A[b][c]) < 1e-9) continue; [A[r], A[b]] = [A[b], A[r]]; A[r] = A[r].map((x) => x / A[r][c]); for (let i = 0; i < A.length; i++) if (i !== r) { const f = A[i][c]; A[i] = A[i].map((x, j) => x - f * A[r][j]); } piv.push(c); r++; }
  if (A.slice(r).some((w) => abs(w[k]) > 1e-7)) return { n: "none", x: [] }; return r < k ? { n: "many", x: [] } : { n: "one", x: A.slice(0, k).map((w) => w[k]) };
};
/** the one solution */
export const one = (rows: number[][]) => { const s = sol(rows); expect(s.n, "one solution").toBe("one"); return s.x; };
/** "⟦1, 2 | 5; 3, 4 | 6⟧" as rows; k: the value of a letter in it */
export const mat = (t: string, k = NaN): number[][] => { const m = /⟦([^⟧]+)⟧/.exec(t); expect(m, `a matrix: ${t}`).not.toBeNull(); const R = m![1].split("; ").map((r) => r.split(/, | \| /).map((x) => (x === "k" ? k : must(x)))); expect(new Set(R.map((r) => r.length)).size, t).toBe(1); return R; };
/** the terms of ∑[k=2;5](3k + 1) */
export const sigma = (t: string): number[] => { const m = /∑\[k=(−?\d+);(\d+)\]\(([^)]+)\)/.exec(t); expect(m, `a sum: ${t}`).not.toBeNull(); const a = must(m![1]), b = +m![2]; return Array.from({ length: b - a + 1 }, (_, i) => must(m![3], { k: a + i })); };
export const sum = (l: number[]) => l.reduce((a, b) => a + b, 0);
/** "−3 − 7 − 11 − … − 43": the numbers; the dots are NaN */
export const plus = (t: string): number[] => [...t.matchAll(/(^−?|[+−] )(\d+|…)/g)].map((m) => (m[2] === "…" ? NaN : (m[1].startsWith("−") ? -1 : 1) * +m[2]));
/** all terms of an arithmetic sum with dots */
export const series = (t: string): number[] => { const l = plus(t), d = l[1] - l[0], z = l[l.length - 1]; expect(Number.isNaN(l[3]) && eq(l[2] - l[1], d), `a sum with dots: ${t}`).toBe(true); const n = (z - l[0]) / d + 1; expect(Number.isInteger(n) && n > 4, `the last term: ${t}`).toBe(true); return Array.from({ length: n }, (_, i) => l[0] + i * d); };
const SUB = "₀₁₂₃₄₅₆₇₈₉";
/** the terms "a₅ = 12" of a text */
export const known = (t: string): P[] => [...t.matchAll(new RegExp(`(?<!\\+ )a([₀-₉]+) = ${N}`, "g"))].map((m) => [sub(m[1]), must(m[2])]);
export const sub = (t: string) => Number([...t].map((c) => SUB.indexOf(c)).join(""));
/** the arithmetic sequence through two terms */
export const arith = ([[n, a], [m, b]]: P[]): F => (x) => a + ((b - a) / (m - n)) * (x - n);
/** the first 9 terms of a formula, explicit or recursive */
export const terms = (o: string): number[] => {
  const m = re("^a₁ = #, aₙ = (.+)$").exec(o); if (m) { const l = [must(m[1])], e = m[2].replace("aₙ₋₁", "p"); for (let i = 0; i < 8; i++) l.push(must(e, { p: l[i] })); return l; }
  const e = /^[ab]ₙ = (.+)$/.exec(o); expect(e, `a formula: ${o}`).not.toBeNull(); return Array.from({ length: 9 }, (_, i) => must(e![1], { n: i + 1 }));
};
export const isT = (f: F) => (o: string) => terms(o).every((x, i) => eq(x, f(i + 1)));

// Quadratic functions
/** ax² + bx + c as [a, b, c], from any form */
export const abcOf = (f: F): [number, number, number] => { const c = f(0), a = (f(1) + f(-1)) / 2 - c, b = (f(1) - f(-1)) / 2; for (const x of [3, -4]) expect(eq(f(x), a * x * x + b * x + c), "a quadratic function").toBe(true); return [a, b, c]; };
export type Par = { a: number; b: number; c: number; h: number; k: number; f: F };
/** a parabola with its vertex */
export const para = (f: F): Par => { const [a, b, c] = abcOf(f); expect(abs(a) > 1e-9, "a parabola").toBe(true); const h = -b / (2 * a); return { a, b, c, h, k: c - a * h * h, f }; };
/** the parabola that a curve of a picture draws */
export const fit = (c: P[]): Par => {
  const [p, q, r] = [c[0], c[Math.floor(c.length / 2)], c[c.length - 1]], a = ((r[1] - p[1]) / (r[0] - p[0]) - (q[1] - p[1]) / (q[0] - p[0])) / (r[0] - q[0]), b = (q[1] - p[1]) / (q[0] - p[0]) - a * (p[0] + q[0]), R = (x: number) => Math.round(x * 24) / 24;
  const g = para((x) => R(a) * x * x + R(b) * x + R(p[1] - a * p[0] ** 2 - b * p[0])); for (const [x, y] of c) expect(abs(g.f(x) - y) < 0.05, `a parabola through (${x}, ${y})`).toBe(true); return g;
};

// Numbers with i
export type Z = [number, number];
const UP2 = "⁰¹²³⁴⁵⁶⁷⁸⁹", TOK2 = /\d+(?:\.\d+)?|[⁰¹²³⁴-⁹]+|[a-z√()+−×÷/]/g;
export const zx = (a: Z, b: Z): Z => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], zd = (a: Z, b: Z): Z => { const n = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; }, zs = (a: Z, b: Z): Z => [a[0] + b[0], a[1] + b[1]], zm = (a: Z, b: Z): Z => [a[0] - b[0], a[1] - b[1]];
export const zeq = (a: Z, b: Z) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= 1e-7 * Math.max(1, Math.hypot(...a), Math.hypot(...b));
/** the value of an expression with i; other letters get their values from `v` */
export const zval = (e: string, v: Record<string, Z> = {}): Z => {
  const T = e.match(TOK2) ?? []; expect(T.join(""), `an expression: ${e}`).toBe(e.replace(/ /g, "")); let i = 0;
  const atom = (): Z => {
    const t = T[i++]; expect(t, `an expression: ${e}`).toBeDefined(); if (t === "(") { const x = sum(); expect(T[i++], e).toBe(")"); return x; }
    if (t === "√") { const [x, y] = atom(); expect(y, `the root of a real number: ${e}`).toBe(0); return x < 0 ? [0, Math.sqrt(-x)] : [Math.sqrt(x), 0]; }
    if (v[t]) return v[t]; if (t === "i") return [0, 1]; expect(t, `a number in ${e}`).toMatch(/^\d/); return [+t, 0];
  };
  const pw = (): Z => { let x = atom(); while (T[i] && UP2.includes(T[i][0])) { const n = Number([...T[i++]].map((c) => UP2.indexOf(c)).join("")); let y: Z = [1, 0]; for (let k = 0; k < n; k++) y = zx(y, x); x = y; } return x; };
  const fac = (): Z => { let x = pw(); while (T[i] && !/^[)+−×÷]$/.test(T[i])) { if (T[i] === "/") { i++; x = zd(x, pw()); } else x = zx(x, pw()); } return x; };
  const sg = (): Z => { if (T[i] === "−") { i++; const [a, b] = fac(); return [-a, -b]; } return fac(); };
  const prod = (): Z => { let x = sg(); while (T[i] === "×" || T[i] === "÷") { const o = T[i++], y = sg(); x = o === "×" ? zx(x, y) : zd(x, y); } return x; };
  const sum = (): Z => { let x = prod(); while (T[i] === "+" || T[i] === "−") { const o = T[i++], y = prod(); x = o === "+" ? zs(x, y) : zm(x, y); } return x; };
  const x = sum(); expect(i, `the whole expression: ${e}`).toBe(T.length); return x;
};
export const isZ = (z: Z) => (o: string) => zeq(zval(o), z);
/** the values of "3 ± 2i", "−1, 0 and 4", "Only 5", "x = (−5 ± √(25 − 24))/2"; "No solution" is the empty set */
export const values = (o: string): Z[] => /^No solution/.test(o) ? [] : o.replace(/^Only /, "").replace(/^x = /, "").split(/, | and /).flatMap((t) => (t.includes("±") ? [t.replace(/(^|\()±/, "$1").replace(" ± ", " + "), t.replace("±", "−")] : [t])).map((t) => zval(t));
/** the two or more different solutions of a polynomial equation with x, up to x⁴ */
export const roots = (eqn: string): Z[] => {
  const [l, r, ...z] = eqn.split(" = "); expect(r !== undefined && !z.length, `an equation: ${eqn}`).toBe(true); const f = (x: number) => must(l, { x }) - must(r, { x }), D = [0, 1, 2, 3, 4, 5].map(f);
  // differences → the numbers in front, by Newton's form
  const nw = [...D]; for (let j = 1; j < 6; j++) for (let i = 5; i >= j; i--) nw[i] = (nw[i] - nw[i - 1]) / j; let p = [0]; for (let j = 5; j >= 0; j--) { const q = Array<number>(p.length + 1).fill(0); p.forEach((c, i) => { q[i + 1] += c; q[i] -= c * j; }); q[0] += nw[j]; p = q; }
  p = p.map((c) => (abs(c) < 1e-7 ? 0 : c)); while (p.length && p[p.length - 1] === 0) p.pop(); const n = p.length - 1; expect(n >= 1 && n <= 4, `an equation up to x⁴: ${eqn}`).toBe(true);
  if (n === 1) return [[-p[0] / p[1], 0]]; if (n === 2) { const [c, b, a] = p, d = b * b - 4 * a * c, s = Math.sqrt(abs(d)) / (2 * a), m = -b / (2 * a); return abs(d) < 1e-7 ? [[m, 0]] : d > 0 ? [[m - s, 0], [m + s, 0]] : [[m, -s], [m, s]]; }
  let w: Z[] = Array.from({ length: n }, (_, k) => { let y: Z = [1, 0]; for (let j = 0; j < k; j++) y = zx(y, [0.4, 0.9]); return y; }); const at0 = (x: Z) => p.reduceRight<Z>((s, c) => zs(zx(s, x), [c / p[n], 0]), [0, 0]);
  for (let t = 0; t < 400; t++) w = w.map((x, k) => zm(x, zd(at0(x), w.reduce<Z>((s, y, j) => (j === k ? s : zx(s, zm(x, y))), [1, 0]))));
  return w.filter((x, k) => !w.slice(0, k).some((y) => Math.hypot(x[0] - y[0], x[1] - y[1]) < 1e-3));
};
export const isV = (l: Z[]) => (o: string) => { const s = values(o), near = (a: Z, b: Z) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-3; return s.length === l.length && s.every((a) => l.some((b) => near(a, b))) && l.every((b) => s.some((a) => near(a, b))); };
