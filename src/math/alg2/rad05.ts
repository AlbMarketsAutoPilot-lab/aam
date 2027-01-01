// Algebra 2 Topic 5: what its chapters share: roots of any index as texts and in simplest form, questions whose options are compared by
// their value (also for negative letters, because of |x|), functions through points for the graphs, and the table of two functions.
import type { CountPic } from "../../render/art-count";
import type { Level, Question } from "../course";
import { shuffled, type Rnd } from "../gk";
import { eqW, W } from "../alg1/shared";
import { li, up0 } from "./poly03";
import { P as P0 } from "./quad02";
import { abs, gcd, graph, M, nb, path, sZ, type TC, type XY } from "./shared";

// ---- roots ----
/** the sign of the nth root: √, ∛, ⁴√ … */
export const RS = (n: number) => (n === 2 ? "√" : n === 3 ? "∛" : `${"⁴⁵⁶⁷⁸⁹"[n - 4]}√`);
export const rt = (n: number, m: number | string) => RS(n) + (typeof m === "number" ? (m < 0 ? `(${sZ(m)})` : sZ(m)) : /^(?:\d+|[a-z])$/.test(m) ? m : `(${m})`);
/** the greatest factor that comes out of the nth root of m, and what stays under it: pull(3, 54) is [3, 2] */
export const pull = (n: number, m: number): [number, number] => { for (let s = Math.floor(m ** (1 / n) + 1e-9); s > 1; s--) if (m % s ** n === 0) return [s, m / s ** n]; return [1, m]; };
/** a whole nth root, or 0 */
export const whole = (n: number, m: number) => { const s = Math.round(Math.abs(m) ** (1 / n)); return s ** n === Math.abs(m) ? (m < 0 ? (n % 2 ? -s : 0) : s) : 0; };
/** c · ⁿ√m / d in simplest form: "(3∛2)/4", "−√5", "7" */
export const rad = (c: number, n: number, m: number, d = 1): string => {
  const [s, q] = pull(n, m), g = gcd(abs(c * s), d), C = (c * s) / g, D = d / g, a = abs(C), t = q === 1 ? sZ(a) : `${a === 1 ? "" : sZ(a)}${rt(n, q)}`;
  return nb(`${C < 0 ? M : ""}${D === 1 ? t : `${/^\d+$/.test(t) ? t : `(${t})`}/${sZ(D)}`}`);
};
/** c · ⁿ√m as it is written in a question: nothing is simplified */
export const raw = (c: number, n: number, m: number) => `${abs(c) === 1 ? (c < 0 ? M : "") : sZ(c)}${rt(n, m)}`;
/** a sum of square roots over d, in simplest form: [[5, 1], [−2, 3]] over 4 is "(5 − 2√3)/4" */
export const rs = (l: XY[], d = 1): string => {
  const t = new Map<number, number>(); for (const [c, m] of l) { const [s, q] = pull(2, m); t.set(q, (t.get(q) ?? 0) + c * s); }
  const e = [...t].filter(([, c]) => c); if (!e.length) return "0"; const g = e.reduce((a, [, c]) => gcd(a, abs(c)), abs(d)) * (d < 0 ? -1 : 1), D = d / g;
  const s = e.map(([m, c], i) => { const C = c / g, a = abs(C), b = m === 1 ? sZ(a) : `${a === 1 ? "" : sZ(a)}√${m}`; return (i ? ` ${C < 0 ? M : "+"} ` : C < 0 ? M : "") + b; }).join("");
  return nb(D === 1 ? s : /^\d+$/.test(s) ? `${s}/${D}` : `(${s})/${D}`);
};
/** the same term with one number wrong by a little: only to fill up */
export const nearR = (c: number, n: number, m: number, d = 1): TC => { const [s, q] = pull(n, m), C = c * s; return [[rad(C + d, n, q, d), "Work out the number in front of the root once more."], [C > d ? rad(C - d, n, q, d) : "", "Work out the number in front of the root once more."], [q > 1 ? rad(C, n, q + 1, d) : "", "Work out the number under the root once more."]]; };

// ---- questions ----
const NEG = Object.fromEntries([..."abcdefghijklmnopqrstuvwxyz"].map((c, i) => [c, -1.23 - ((i * 11) % 17) * 0.137]));
const plain = (t: string) => t.replace(/ · /g, " × ").replace(/\u00a0·\u00a0/g, " × ");
/** the same value for positive letters and, where both have one, for negative letters */
export const same5 = (a0: string, b0: string) => { const a = plain(a0), b = plain(b0); if (a === b) return true; if (!eqW(a, b)) return false; const x = W(a, 0, NEG), y = W(b, 0, NEG); return !(Number.isFinite(x) && Number.isFinite(y)) || abs(x - y) < 1e-9 * Math.max(1, abs(x)); };
/** a question with texts: real mistakes first, `more` only fills up, and no two options have the same value */
export const V = (r: Rnd, l: Level, q: string, a: string, c: TC, why: string, more: TC = [], x: Partial<Question> = {}): Question | undefined => {
  const out: TC = []; for (const o of [...shuffled(r, c), ...more]) if (out.length < 3 && o[0] && !/NaN|Infinity|undefined/.test(o[0]) && ![a, ...out.map(([t]) => t)].some((t) => same5(t, o[0]))) out.push(o);
  return out.length < 3 ? undefined : P0(r, l, q, a, out, why, x);
};
/** the solutions of an equation as a text */
export const sol = (...v: number[]) => (v.length ? (v.length === 1 ? `Only ${sZ(v[0])}` : li(up0(v))) : "No solution");

// ---- graphs and tables ----
/** a function through points with whole numbers from x = −4 to 4 that always grows or always falls: straight lines between some of them */
export const mono = (r: Rnd, s: 1 | -1, n = 4): { p: XY[]; f: (x: number) => number; at: XY[] } => {
  const pickN = (k: number) => shuffled(r, [-4, -3, -2, -1, 0, 1, 2, 3, 4]).slice(0, k).sort((a, b) => a - b), x = pickN(n), y = pickN(n), p = x.map((v, i): XY => [v, s > 0 ? y[i] : y[n - 1 - i]]), f = path(p);
  return { p, f, at: Array.from({ length: 9 }, (_, i) => i - 4).map((v): XY => [v, f(v)]).filter(([, v]) => Number.isInteger(Math.round(v * 1e9) / 1e9)).map(([a, b]): XY => [a, Math.round(b) + 0]) };
};
export const two = (f: (x: number) => number, g: (x: number) => number, pts: XY[], pt2: XY[]): CountPic => graph([f, g], { pts, pt2, n: ["f", "g"] });
/** the table of f and g */
export const tab2 = (xs: number[], f: number[], g: number[]): CountPic => ({ kind: "rtab", heads: ["x", "f(x)", "g(x)"], rows: [xs, f, g].map((l) => l.map((v) => sZ(v))), xy: true }) as CountPic;
