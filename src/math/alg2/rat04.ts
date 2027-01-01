// Algebra 2 Topic 4: what its chapters share: rational expressions as lists of factors, their texts (factored or multiplied out), and the
// graphs in two or three branches with their dashed asymptotes.
import type { CountPic } from "../../render/art-count";
import type { Level, Question } from "../course";
import { type Rnd, shuffled } from "../gk";
import { B, cont, ev, mu, type Pl, pw, Q, same, sc, T, trim } from "./poly03";
import { abs, gcd, graph, M, nb, sZ, type TC, type XY } from "./shared";

/** k[0]/k[1] times the factors n over the factors d */
export type Ra = { k: [number, number]; n: Pl[]; d: Pl[] };
export const ra = (n: Pl[], d: Pl[], k = 1, m = 1): Ra => ({ k: [k, m], n, d });
/** the factor for the zero z */
export const L = (z: number): Pl => [1, -z];
export const X1: Pl = [1, 0];

/** in simplest form: common numbers go in front, equal and opposite factors cancel */
export const cut = (f: Ra): Ra => {
  let [a, b] = f.k; const n: Pl[] = [], d: Pl[] = [], own = (p0: Pl, up: boolean) => { const p = trim(p0), c = cont(p) * (p[0] < 0 ? -1 : 1); if (up) a *= c; else b *= c; if (p.length > 1) (up ? n : d).push(p.map((v) => v / c)); };
  f.n.forEach((p) => own(p, true)); f.d.forEach((p) => own(p, false));
  for (const p of [...n]) { const i = d.findIndex((q) => same(p, q)); if (i >= 0) { d.splice(i, 1); n.splice(n.indexOf(p), 1); } }
  const g = gcd(abs(a), abs(b)) * (b < 0 ? -1 : 1); return { k: [a / g, b / g], n, d };
};
export const times = (f: Ra, g: Ra): Ra => ({ k: [f.k[0] * g.k[0], f.k[1] * g.k[1]], n: [...f.n, ...g.n], d: [...f.d, ...g.d] });
export const turn = (f: Ra): Ra => ({ k: [f.k[1], f.k[0]], n: f.d, d: f.n });
const one = (fs: Pl[]): Pl => (fs.length ? mu(...fs) : [1]);
export const top = (f: Ra) => sc(f.k[0], one(f.n)), bot = (f: Ra) => sc(f.k[1], one(f.d));
export const at = (f: Ra, x: number) => ev(top(f), x) / ev(bot(f), x);
/** the same value for every x */
export const like = (f: Ra, g: Ra) => same(mu(top(f), bot(g)), mu(top(g), bot(f)));

// ---- texts ----
const wrapped = (t: string) => { if (t[0] !== "(") return false; let d = 0; for (let i = 0; i < t.length; i++) { if (t[i] === "(") d++; else if (t[i] === ")" && !--d) return i === t.length - 1; } return false; };
const par = (t: string, re: RegExp) => (re.test(t) || wrapped(t) ? t : `(${t})`);
/** one fraction; a group gets its parentheses, which the bar replaces on the screen */
export const fr = (n: string, d: string) => nb(d === "1" ? n : `${par(n, /^−?(?:[\d,]+|[\d,]*[a-z][²³]?)$/)}/${par(d, /^(?:[\d,]+|[a-z][²³]?)$/)}`);
/** a number and factors: "3(x + 1)²(x − 4)"; equal factors become a power */
export const pf = (k: number, fs: Pl[]): string => {
  if (!fs.length) return sZ(k); if (fs.length === 1 && k === 1) return T(fs[0]);
  const l: [string, number][] = []; for (const f of [...fs].sort((a, b) => Number(!same(a, X1)) - Number(!same(b, X1)))) { const t = same(f, X1) ? "x" : B(f), h = l.find((e) => e[0] === t); if (h) h[1]++; else l.push([t, 1]); } return nb(pw(k, l));
};
/** factored */
export const fT = (f: Ra) => { const [a, b] = f.k, s = a < 0 ? M : "", n = pf(abs(a), f.n), d = pf(b, f.d); return d === "1" ? nb(s + (s && f.n.length === 1 && abs(a) === 1 ? `(${n})` : n)) : nb(s + fr(n, d)); };
/** multiplied out */
export const mT = (f: Ra) => fr(T(top(f)), T(bot(f)));
/** " + 5", " − 5", "" */
export const plusT = (k: number) => (k ? ` ${k < 0 ? M : "+"} ${sZ(abs(k))}` : "");

// ---- questions ----
/** a question whose options are rational expressions: no two have the same value. `a` is shown factored in simplest form */
export const RQ = (r: Rnd, l: Level, q: string, a: Ra, c: [Ra | undefined, string][], why: string, more: [Ra | undefined, string][] = [], x: Partial<Question> = {}): Question | undefined => {
  const A = cut(a), out: [Ra, string][] = [];
  for (const [f, t] of [...shuffled(r, c), ...shuffled(r, more)]) { if (!f || out.length > 2 || !t) continue; const g = cut(f); if (!g.k[0] || !Number.isFinite(g.k[0]) || !g.k[1] || like(g, A) || out.some(([o]) => like(o, g))) continue; out.push([g, t]); }
  return out.length < 3 ? undefined : Q(r, l, q, fT(A), out.map(([f, t]): [string, string] => [fT(f), t]) as TC, why, [], x);
};
/** slips: one sign wrong in a factor */
export const slips = (f: Ra): [Ra, string][] => { const g = cut(f), s = (p: Pl) => p.map((c, i) => (i === p.length - 1 ? -c : c)), on = (l: Pl[], i: number) => l.map((p, j) => (i === j ? s(p) : p)), W = "Check the sign in the factor"; return [...g.n.map((p, i): [Ra, string] => [{ ...g, n: on(g.n, i) }, p[p.length - 1] ? `${W} ${B(s(p))}.` : ""]), ...g.d.map((p, i): [Ra, string] => [{ ...g, d: on(g.d, i) }, p[p.length - 1] ? `${W} ${B(s(p))}.` : ""])]; };

// ---- graphs ----
/** the branches of f between its vertical asymptotes `v`, with the dashed asymptotes (h: the horizontal one; without h none is drawn, as for k/x, where they are the axes) */
export const rg = (f: (x: number) => number, v: number[], h?: number, o: { pts?: XY[]; opn?: XY[]; sm?: true } = {}): CountPic => {
  const e = [-Infinity, ...[...v].sort((a, b) => a - b), Infinity];
  const p = graph(e.slice(1).map((b, i) => (x: number) => (x > e[i] + 1e-9 && x < b - 1e-9 ? f(x) : NaN)), o) as Extract<CountPic, { kind: "win" }>;
  return { ...p, crv: p.crv.filter((c) => c.length > 1), one: true, ...(h === undefined ? {} : { asy: { x: v, y: h } }) } as CountPic;
};
/** points with whole numbers on the graph, inside of the picture */
export const marks = (f: (x: number) => number, n = 2, no: number[] = []): XY[] => { const l: XY[] = []; for (const x of [-4, -3, -2, -1, 0, 1, 2, 3, 4]) { const y = f(x); if (!no.includes(x) && Number.isInteger(y) && abs(y) <= 4) l.push([x, y]); } return l.length <= n ? l : [l[0], l[l.length - 1]]; };
