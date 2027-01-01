// Grade 5 Topics 8, 9, 10, 12 and 17: what their questions share about products with fractions: a number is [numerator,
// denominator] ([k, 1] is k), the worked way, the usual mistakes, the numbers to choose from and the pictures.
import { int, pick, type Rnd, shuffled } from "../gk";
import { type Level, type Question } from "../course";
import { type CountPic } from "../../render/art-count";
import { type FBar, type FGrid, type FLine } from "../../render/art-frac";
import { type Cand, cm, form, nq, re, type TCand, tq, vq, who, X } from "./shared";

export type R = [number, number];
export type RC = [R, string];
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
export const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
export const red = ([t, n]: R): R => { const g = gcd(Math.abs(t), n) || 1; return [t / g, n / g]; };
export const v = (r: R) => r[0] / r[1];
export const fr = (t: number, n: number) => `${cm(t)}/${cm(n)}`;
/** as it is: 3/4, 5/4, 6 */
export const raw = ([t, n]: R) => (n === 1 ? cm(t) : fr(t, n));
/** in simplest form: 6/4 → "1 1/2" */
export const S = (r: R) => { const [t, n] = red(r), w = Math.floor(t / n), p = t % n; return p ? (w ? `${cm(w)} ${fr(p, n)}` : fr(p, n)) : cm(w); };
export const K = (k: number): R => [k, 1];
export const mk = (w: number, [t, n]: R): R => [w * n + t, n];
export const mul = (...rs: R[]): R => rs.reduce((x, y): R => [x[0] * y[0], x[1] * y[1]], [1, 1]);
export const add = (a: R, b: R): R => [a[0] * b[1] + b[0] * a[1], a[1] * b[1]];
export const sub = (a: R, b: R): R => [a[0] * b[1] - b[0] * a[1], a[1] * b[1]];
export const same = (a: R, b: R) => a[0] * b[1] === b[0] * a[1];
export const isK = (r: R) => r[1] === 1, isM = (r: R) => r[1] > 1 && r[0] > r[1], whole = (r: R) => r[0] % r[1] === 0;
export const wp = (r: R) => Math.floor(r[0] / r[1]), fp = (r: R): R => [r[0] % r[1], r[1]];
export const ex = (rs: R[], f: (r: R) => string = S) => rs.map(f).join(` ${X} `);
export const chain = (st: string[]) => `${st.filter((x, i) => x !== st[i - 1]).join(" = ")}.`;
/** the work: 1 1/2 × 2 2/3 = 3/2 × 8/3 = 24/6 = 4. */
export const how = (l: R[], f: (r: R) => string = S) => { const rs = l.map(red); return chain([ex(rs, f), ex(rs, raw), raw(mul(...rs)), S(mul(...rs))]); };
export const SF = (rnd: Rnd) => form(rnd, " Write the answer in simplest form.", " Give the answer in simplest form.");

/** the slips of a product, the usual ones first */
export function slips(rnd: Rnd, rs: R[]): RC[] {
  const out: RC[] = [], p = mul(...rs), put = (r: R, t: string) => { if (r[0] > 0 && r[1] > 0) out.push([r, t]); };
  if (rs.length > 2) {
    rs.forEach((r, i) => put(mul(...rs.filter((_, j) => j !== i)), `${S(r)} was left out.`));
    const nk = rs.filter((r) => !isK(r)); if (nk.length > 1) put([p[0], nk.reduce((x, r) => x + r[1], 0)], "That adds the denominators.");
    return shuffled(rnd, out);
  }
  const [x, y] = rs;
  if (isK(x) || isK(y)) {
    const k = isK(x) ? x[0] : y[0], r = isK(x) ? y : x, [t, n] = r, w = wp(r), q = fp(r);
    if (isK(r)) { put(K(k + t), "That adds."); return out; }
    if (w) {
      put(add(K(k * w), q), `The fraction was not multiplied by ${k}.`);
      put(add(K(w), mul(K(k), q)), `The whole number ${w} was not multiplied by ${k}.`);
      put(K(k * w), "That leaves out the fraction.");
    } else {
      put([t, n * k], `That multiplies the denominator by ${k}.`);
      if (t > 1) put([k, n], `That is only 1/${n} of ${k}.`);
      if (t < n - 1 || t > 1) put([k * (n - t), n], `That is ${S([n - t, n])} of ${k}, the other part.`);
      put([k * n, t], "That turns the fraction around.");
      if (whole(p) && t > 1) put(K(k * t), `That multiplies by ${t} but does not divide by ${n}.`);
    }
    put(add(K(k), r), "That adds instead of multiplying.");
  } else if (isM(x) && isM(y)) {
    const [a, b, f, g] = [wp(x), wp(y), fp(x), fp(y)];
    put(add(K(a * b), mul(f, g)), "That multiplies only the wholes together and the fractions together.");
    put(K(a * b), "That leaves out the fractions.");
    put(sub(p, mul(f, K(b))), `One part is missing: ${S(f)} ${X} ${b}.`); put(sub(p, mul(K(a), g)), `One part is missing: ${a} ${X} ${S(g)}.`);
    put(add(x, y), "That adds instead of multiplying.");
  } else if (isM(x) || isM(y)) {
    const m = isM(x) ? x : y, f = isM(x) ? y : x;
    put(mul(f, K(wp(m))), `That multiplies only the whole number ${wp(m)}.`);
    put(add(K(wp(m)), mul(f, fp(m))), `The whole number ${wp(m)} was not multiplied.`);
    put(mul(f, fp(m)), `That multiplies only the fraction ${S(fp(m))}.`); put(add(x, y), "That adds instead of multiplying.");
    put(mul(m, [f[1], f[0]]), `That turns ${raw(f)} around.`);
  } else {
    put([x[0] + y[0], x[1] + y[1]], "That adds the numerators and the denominators."); put(add(x, y), "That adds instead of multiplying.");
    put([x[0] * y[0], x[1] + y[1]], "That adds the denominators."); put([x[0] + y[0], x[1] * y[1]], "That adds the numerators.");
    put([x[0] * y[0], lcm(x[1], y[1])], "The denominators were not multiplied."); put(mul(x, [y[1], y[0]]), "That turns the second fraction around.");
  }
  return shuffled(rnd, out);
}
/** an answer that is a number: a whole number (the mistakes whole too) or a fraction in simplest form */
export function ans(level: Level, q: string, a: R, cands: RC[], why: string, extra: Partial<Question> = {}): Question {
  const cs = cands.filter(([r]) => r[0] > 0 && r[1] > 0 && !same(r, a) && red(r)[1] < 1000);
  if (whole(a)) return nq(level, q, a[0] / a[1], cs.filter(([r]) => whole(r)).map(([r, t]): Cand => [r[0] / r[1], t]), why, 1, extra);
  const d = red(a)[1], near = [1, -1, 2, -2, 3].map((k): TCand => [red(a)[0] + k > 0 ? S([red(a)[0] + k, d]) : "0", `That is ${S([Math.abs(k), d])} too ${k > 0 ? "much" : "little"}.`]);
  return vq(level, q, S(a), [...cs.map(([r, t]): TCand => [S(r), t]), ...near], why, extra);
}
export type Opt = { pre?: string; first?: RC[]; f?: (r: R) => string; extra?: Partial<Question> };
/** a question answered by one product */
export const calc = (rnd: Rnd, level: Level, q: string, rs: R[], o: Opt = {}) => ans(level, q, mul(...rs), [...(o.first ?? []), ...slips(rnd, rs)], (o.pre ?? "") + how(rs, o.f), o.extra);
/** a whole-number answer with its own mistakes */
export const num = (level: Level, q: string, n: number, cands: Cand[], why: string, extra: Partial<Question> = {}) => nq(level, q, n, cands, why, 1, extra);
/** which multiplication? the mistakes whose value is right (`ok`) are left out */
export const xq = (level: Level, q: string, A: R[], cands: [R[], string][], ok: (r: R) => boolean, why: string, extra: Partial<Question> = {}, f: (r: R) => string = S) =>
  tq(level, q, ex(A, f), cands.filter(([rs]) => rs.every((r) => r[0] > 0 && r[1] > 0 && (f === raw || r[1] === 1 || r[0] % r[1])) && !ok(mul(...rs))).map(([rs, t]): TCand => [ex(rs, f), t]), why, extra);
/** a missing fraction: near mistakes keep the denominator */
export const miss = (level: Level, q: string, a: R, cands: RC[], why: string, extra: Partial<Question> = {}) => ans(level, q, a, cands, why, extra);

// ---- numbers ----
export const top = (rnd: Rnd, n: number, lo = 1) => re(() => { const t = int(rnd, lo, n - 1); return gcd(t, n) === 1 ? t : undefined; });
export const N = [3, 4, 5, 6, 7, 8, 9, 10, 12];
/** a fraction less than 1 in simplest form, its numerator from `lo` */
export const F = (rnd: Rnd, dens = N, lo = 1): R => { const n = pick(rnd, dens.filter((n) => n > lo)); return [top(rnd, n, lo), n]; };
/** a mixed number */
export const M = (rnd: Rnd, lo: number, hi: number, dens = N): R => mk(int(rnd, lo, hi), F(rnd, dens));
/** several numbers that fit a test */
export const fit = <T extends R[]>(f: () => T, ok: (...r: T) => boolean): T => re(() => { const x = f(); return ok(...x) ? x : undefined; });
export const den = (r: R) => red(r)[1];
export const small = (lim: number) => (r: R) => !whole(r) && den(r) <= lim;
export const two = (rnd: Rnd): [string, string] => { const a = who(rnd); return [a, re(() => { const b = who(rnd); return b === a ? undefined : b; })]; };
export const nd = (k: number) => `${k}${k % 100 > 10 && k % 100 < 14 ? "th" : (["th", "st", "nd", "rd"][k % 10] ?? "th")}`;
export const FR: Record<number, string> = { 2: "halves", 3: "thirds", 4: "fourths", 5: "fifths", 6: "sixths", 7: "sevenths", 8: "eighths", 9: "ninths", 10: "tenths", 12: "twelfths" };

// ---- pictures ----
export const line = (n: number, to: number, o: Partial<FLine> = {}): { pic: CountPic } => ({ pic: { kind: "fline", n, to, ...o } });
/** t parts of 1/n on whole strips */
export const strips = (t: number, n: number): { pic: CountPic } => ({ pic: { kind: "fbar", bars: Array.from({ length: Math.ceil(t / n) }, (_, i): FBar => ({ n, k: Math.min(n, t - i * n) })) } });
export const rows = (k: number, a: number, n: number): { pic: CountPic } => ({ pic: { kind: "fbar", bars: Array.from({ length: k }, (): FBar => ({ n, k: a })) } });
/** k groups of a parts on one strip, each group in its own color */
export const groups = (k: number, a: number, n: number): CountPic => ({ kind: "fbar", bars: [{ n, k: a, ...(k > 1 ? { k2: a } : {}), ...(k > 2 ? { k3: a } : {}) }] });
export const grid = (x: R, y: R, o: Partial<FGrid> = {}): { pic: CountPic } => ({ pic: { kind: "fgrid", a: x[0], n: x[1], b: y[0], m: y[1], ...o } });
export const arr = (r: number, c: number, on: number): { pic: CountPic } => ({ pic: { kind: "farr", rows: r, cols: c, on } });
