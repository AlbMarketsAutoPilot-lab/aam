// Algebra 2 Topic 2: what its chapters share: quadratic functions with fractions as texts, solutions with i, complex numbers.
import type { Rnd } from "../gk";
import type { Level, Question } from "../course";
import { distinct } from "../distinct";
import { qd, gB } from "../alg1/t08";
import { red, su } from "../alg1/t09";
import { abs, gcd, half, imp, isI, M, N as N0, nb, P as P0, sZ, type TC, type XY } from "./shared";

/** as `P`, and made again when two options have the same value */
export const P = (r: Rnd, l: Level, q: string, a: string, c: TC, why: string, x: Partial<Question> = {}) => {
  const o = P0(r, l, q, a, c.filter(([t]) => t && !/NaN|Infinity/.test(t)), why, x); return o && distinct([o.answer, ...o.wrong.map((w) => w.option)]) ? o : undefined;
};
/** as `N`; a near miss at 0 is "0" */
export const N = (r: Rnd, l: Level, q: string, a: number, c: [number, string][], why: string, o: Parameters<typeof N0>[6] = {}) => N0(r, l, q, a, c, why, { f: (v) => imp(abs(v) < 1e-9 ? 0 : v), ...o });
export const sg = (r: Rnd) => (half(r) ? 1 : -1);

// ---- quadratic functions as texts, also with fractions ----
/** the number in front: "", "−", "3", "(1/2)" */
export const ld = (a: number) => (a === 1 ? "" : a === -1 ? M : isI(a) ? sZ(a) : `(${imp(a)})`);
/** " + 3/2", " − 5", "" */
export const tl = (n: number) => (n ? ` ${n < 0 ? M : "+"} ${imp(abs(n))}` : "");
export const xh = (h: number, v = "x") => (h ? `(${v}${tl(-h)})` : v);
/** a(x − h)² + k */
export const VT = (a: number, h: number, k: number) => nb(`${ld(a)}${xh(h)}²${tl(k)}`);
/** ax² + bx + c */
export const ST = (a: number, b: number, c: number, v = "x") => {
  const t: string[] = []; for (const [n, s] of [[a, `${v}²`], [b, v], [c, ""]] as [number, string][]) if (n) t.push(t.length ? ` ${n < 0 ? M : "+"} ${s ? ld(abs(n)) + s : imp(abs(n))}` : s ? ld(n) + s : imp(n)); return nb(t.join("") || "0");
};
/** a(x − p)(x − q)… */
export const FT = (a: number, ...z: number[]) => { const c = new Map<number, number>(); for (const p of [...z].sort((x, y) => Number(y === 0) - Number(x === 0))) c.set(p, (c.get(p) ?? 0) + 1); return nb(ld(a) + [...c].map(([p, n]) => xh(p) + (n > 1 ? "²" : "")).join("")); };
/** (ax + b) as a factor */
export const br = (a: number, b: number, v = "x") => (b ? `(${ld(a)}${v}${tl(b)})` : `${ld(a)}${v}`);
export const E0 = (a: number, b: number, c: number) => nb(`${ST(a, b, c)} = 0`);
/** the graph of a(x − h)² + k beside a question */
export const pic = (a: number, h: number, k: number, pts?: XY[], d = 3) => gB(qd(a, h, k), pts, d) as Partial<Question>;
export const qv = (a: number, h: number, k: number, x: number) => a * (x - h) ** 2 + k;

// ---- complex numbers ----
/** a + bi */
export const cx = (a: number, b: number) => nb(!b ? sZ(a + 0) : `${a ? `${sZ(a)} ${b < 0 ? M : "+"} ` : b < 0 ? M : ""}${abs(b) === 1 ? "" : sZ(abs(b))}i`);
export const pc = (a: number, b: number) => `(${cx(a, b)})`;
/** (a + bi)/n in simplest form */
export const cq = (a: number, b: number, n: number) => { const g = gcd(gcd(abs(a), abs(b)), abs(n)) * (n < 0 ? -1 : 1), [A, B, N] = [a / g, b / g, n / g]; return N === 1 ? cx(A, B) : !B || !A ? nb(`${(A || B) < 0 ? M : ""}${B ? `${abs(B) === 1 ? "" : abs(B)}i` : abs(A)}/${N}`) : nb(`(${cx(A, B)})/${N}`); };
export type C2 = [number, number];
export const mul = ([a, b]: C2, [c, d]: C2): C2 => [a * c - b * d, a * d + b * c];
/** k√m with i: "3i√5", "7i", "i√3" */
export const iR = (n: number) => { const [k, m] = red(n); return `${k === 1 ? "" : k}i${m === 1 ? "" : `√${m}`}`; };
/** the solutions (p ± √n)/q, also for n below 0 */
export const cs = (p: number, n: number, q = 1): string => {
  if (n >= 0) return su(p, n, q).t; if (q < 0) { p = -p; q = -q; } const [k, m] = red(-n), g = gcd(gcd(abs(p), k), q), [A, K, Q] = [p / g, k / g, q / g], R = iR(K * K * m), top = A ? `${sZ(A)} ± ${R}` : `±${R}`;
  return nb(Q === 1 ? top : A ? `(${top})/${Q}` : `${top}/${Q}`);
};
/** the solutions of ax² + bx + c = 0 */
export const qf = (a: number, b: number, c: number) => cs(-b, b * b - 4 * a * c, 2 * a);
