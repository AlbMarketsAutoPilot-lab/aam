// Algebra 2: what several Topics share. The helpers of Algebra 1 (and through it of Grades 5 to 8) are used from their own files. New here:
//   iv, two2, inq  a set of numbers in interval notation, "[−2, 5)", "(−∞, 3) or (3, ∞)", or as an inequality, "−2 ≤ x < 5"
//   sub, an        a place below the line: a₁₂
//   sig, mat       a sum with its sign ∑ and its limits, and a matrix (src/ui/math-text.ts draws both)
//   N, P, G        a question with a number, with a text and with graphs as its options
//   path, graph    a function through points, joined by straight lines; the graph of functions in a window
import type { GkChapter } from "../gk";
import type { IntroPart, Level, Question } from "../course";
import type { Rnd } from "../gk";
import type { CountPic } from "../../render/art-count";
import { C as C6, makers as makers6 } from "../g6/shared";
import { nb, pickQ } from "../alg1/shared";
import { imp, qn, sZ } from "../alg1/build";
import { curves } from "../alg1/pics";
import { picQ } from "../g7/t02";

export { type Gen, half, M, nb, re, retry, form, some, X, D, z, gcd, u } from "../alg1/shared";
export { imp, lin, pm, pol, pZ, quad, sZ, usd, dec } from "../alg1/build";

export const C = (id: string, intro: GkChapter["intro"], quiz: GkChapter["quiz"]): GkChapter => ({ ...C6(id, intro, quiz), id: `alg2-${id}` });
export const makers = <K extends string>(quiz: Record<K, GkChapter["quiz"]>, intro: Record<K, IntroPart[]>) => makers6(quiz, intro, C);

export type XY = [number, number];
export type NC = [number, string][];
export type TC = [string, string][];
export const INF = Infinity, abs = Math.abs, isI = Number.isInteger;
/** numbers from a to b */
export const run = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
export const pt = ([x, y]: XY) => nb(`(${imp(x)}, ${imp(y)})`);

// ---- sets of numbers ----
/** the interval from a to b; `ao`, `bo`: the end does not belong to it */
export const iv = (a: number, ao: boolean, b: number, bo: boolean) => nb(`${a === -INF ? "(−∞" : `${ao ? "(" : "["}${sZ(a)}`}, ${b === INF ? "∞)" : `${sZ(b)}${bo ? ")" : "]"}`}`);
/** everything but one number, or everything outside two numbers */
export const two2 = (a: number, ao: boolean, b: number, bo: boolean) => `${iv(-INF, true, a, ao)} or ${iv(b, bo, INF, true)}`;
export const REAL = nb("(−∞, ∞)");
export const inq = (v: string, a: number, ao: boolean, b: number, bo: boolean) => nb(a === -INF ? `${v} ${bo ? "<" : "≤"} ${sZ(b)}` : b === INF ? `${v} ${ao ? ">" : "≥"} ${sZ(a)}` : `${sZ(a)} ${ao ? "<" : "≤"} ${v} ${bo ? "<" : "≤"} ${sZ(b)}`);
export const BR = "A square bracket takes the number in, and a parenthesis leaves it out.";

// ---- signs ----
export const sub = (n: number) => [...String(n)].map((d) => "₀₁₂₃₄₅₆₇₈₉"[+d]).join("");
export const an = (n: number, a = "a") => a + sub(n);
/** ∑ of an expression with k, from a to b */
export const sig = (a: number, b: number, e: string) => nb(`∑[k=${a};${b}](${e})`);
/** rows of numbers; the last one of a row stands behind the bar */
export const mat = (rows: number[][]) => nb(`⟦${rows.map((w) => `${w.slice(0, -1).map(sZ).join(", ")} | ${sZ(w[w.length - 1])}`).join("; ")}⟧`);

// ---- questions ----
export const N = (r: Rnd, l: Level, q: string, a: number, c: NC, why: string, o: Parameters<typeof qn>[6] = {}): Question | undefined =>
  Number.isFinite(a) ? qn(r, l, q, a + 0, c, why, { below: true, f: imp, ...(isI(a) ? { int: true } : {}), ...o }) : undefined;
export const P = (r: Rnd, l: Level, q: string, a: string, c: TC, why: string, x: Partial<Question> = {}) => pickQ(r, l, q, a, c, why, x);
export type Gr = { t: string; pic: CountPic };
export const G = (r: Rnd, l: Level, q: string, a: Gr, c: [Gr, string][], why: string, x: Partial<Question> = {}) => picQ(r, l, q, a, c, why, x);

// ---- graphs ----
/** straight lines from point to point; no value outside */
export const path = (p: XY[]) => (x: number) => { for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [c, d] = p[i]; if (x >= a - 1e-9 && x <= c + 1e-9) return b + ((d - b) * (x - a)) / (c - a); } return NaN; };
export const W5: XY = [-5, 5];
/** functions in a window, the closed and open ends and marked points; `sm`: an answer */
export const graph = (fs: ((x: number) => number)[], o: { x?: XY; y?: XY; pts?: XY[]; pt2?: XY[]; opn?: XY[]; n?: string[]; sm?: true; sy?: number } = {}): CountPic => {
  const { x = W5, y = W5, pts, pt2, opn, n, sm, sy } = o;
  return { ...curves(fs, x, y, { ...(sy ? { sy } : {}), ...(pts ? { pts } : {}), ...(n ? { n } : {}), ...(sm ? { sm } : {}) }), ...(pt2 ? { pt2 } : {}), ...(opn?.length ? { opn } : {}) } as CountPic;
};
