// Grade 5 Topic 5: what its questions (t05.ts) and its extra ones (extra05.ts) share: divisions by two-digit numbers with their
// mistakes and worked answers, basic facts with zeros, estimates and the area model of a division.
import { int, pick, type Rnd, shuffled } from "../gk";
import type { Level, Question } from "../course";
import type { CountPic } from "../../render/art-count";
import { type Cand, cm, D, re, type TCand, vq, who, X } from "./shared";

export type Dv = { N: number; d: number; q: number; r: number };
export const R = (q: number, r: number) => (r ? `${cm(q)} R ${r}` : cm(q));
export const dv = (a: number | string, d: number | string) => `${typeof a === "number" ? cm(a) : a} ${D} ${typeof d === "number" ? cm(d) : d}`;
export const tm = (a: number, b: number) => `${cm(a)} ${X} ${cm(b)}`;
export const R10 = (n: number) => Math.round(n / 10) * 10;
/** a two-digit divisor that does not end in 0 */
export const dd = (rnd: Rnd, lo = 12, hi = 98) => re(() => { const d = int(rnd, lo, hi); return d % 10 ? d : undefined; });
/** a division: quotient from q0 to q1, dividend from n0 to n1, a remainder that is at least 4
 * and at least 4 less than the divisor (so no mistake is 0), or none */
export const mk = (rnd: Rnd, q0: number, q1: number, n0: number, n1: number, rem: boolean, d0 = 12, d1 = 98): Dv => re(() => {
  const d = dd(rnd, d0, d1), q = int(rnd, q0, q1), r = rem ? int(rnd, 4, d - 4) : 0, N = d * q + r;
  return N >= n0 && N <= n1 && q !== d && q !== r && r !== d - r ? { N, d, q, r } : undefined;
});
export const two = (rnd: Rnd): [string, string] => re(() => { const a = who(rnd), b = who(rnd); return a !== b ? [a, b] : undefined; });
/** the worked division */
export const how = ({ N, d, q, r }: Dv) => (r ? `${tm(d, q)} = ${cm(d * q)}, and ${cm(N)} − ${cm(d * q)} = ${r}, so ${dv(N, d)} = ${R(q, r)}.` : `${tm(d, q)} = ${cm(N)}, so ${dv(N, d)} = ${cm(q)}.`);
/** the mistakes of a whole quotient: a group or ten groups too many or too few, a digit in the wrong place */
export const sQ = ({ N, d, q }: Dv): Cand[] => [
  [q * 10, "The digits are one place too far to the left."],
  [q - 10, `${tm(d, q - 10)} = ${cm(d * (q - 10))}: ten more groups of ${d} fit.`],
  [q + 10, `${tm(d, q + 10)} = ${cm(d * (q + 10))}, which is more than ${cm(N)}.`],
  [q - 1, `${tm(d, q - 1)} = ${cm(d * (q - 1))}: one more group of ${d} fits.`],
  [q + 1, `${tm(d, q + 1)} = ${cm(d * (q + 1))}, which is more than ${cm(N)}.`],
];
/** a quotient with its remainder */
export const rq = (rnd: Rnd, level: Level, question: string, x: Dv, first: TCand[] = [], extra: Partial<Question> = {}) => {
  const { N, d, q, r } = x, c: TCand[] = [
    [R(q - 1, r + d), `The remainder ${r + d} is not less than ${d}: one more group fits.`],
    [R(q + 1, d - r), `${tm(d, q + 1)} = ${cm(d * (q + 1))}, which is more than ${cm(N)}.`],
    [R(r, q), "The quotient and the remainder are switched."],
    [R(q * 10, r), "The digits of the quotient are one place too far to the left."],
  ];
  return vq(level, question, R(q, r), [...first, ...shuffled(rnd, c)], how(x), extra);
};
export const money = (q: Question): Question => ({ ...q, answer: `$${q.answer}`, right: `$${q.right}`, wrong: q.wrong.map((w) => ({ ...w, option: `$${w.option}` })) });

/** a basic fact: a × f, both 3 to 9 */
export const fact = (rnd: Rnd) => ({ a: int(rnd, 3, 9), f: int(rnd, 3, 9) });
export type Es = { N: number; d: number; N0: number; d0: number; e: number; f: number; k: number };
/** a division near a basic fact: d rounds to d0 tens, N is close to N0 = d0 × e, e = f × 10^k */
export const es = (rnd: Rnd, ks = [1, 2], sg = 0): Es => re(() => {
  const d0 = int(rnd, 2, 9) * 10, f = int(rnd, 3, 9), k = pick(rnd, ks), e = f * 10 ** k, N0 = d0 * e;
  const s1 = sg || pick(rnd, [1, -1]), s2 = sg ? -sg : pick(rnd, [1, -1]), d = d0 + s2 * int(rnd, 1, d0 < 40 ? 2 : 3), N = N0 + s1 * int(rnd, 3, Math.max(4, Math.round(N0 * 0.03)));
  return N0 >= 1000 && N0 <= 65000 && N % 10 && N % d ? { N, d, N0, d0, e, f, k } : undefined;
});
export const eHow = (x: Es) => `${x.d} is close to ${x.d0}, and ${cm(x.N)} is close to ${cm(x.N0)}: ${dv(x.N0, x.d0)} = ${cm(x.e)}.`;
export const parts = (n: number) => String(n).split("").map((c, i, s) => Number(c) * 10 ** (s.length - 1 - i)).filter((x) => x > 0);
export const am = (q: number, d: number, o: Partial<CountPic & { kind: "amodel" }> = {}): CountPic => ({ kind: "amodel", top: parts(q), side: d, show: parts(q).map((p) => p * d), wide: true, ...o });
