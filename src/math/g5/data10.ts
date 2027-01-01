// Grade 5 Topic 10: the data behind the line plots and frequency tables (used by t10.ts and extra10.ts).
import { int, pick, type Rnd, shuffled } from "../gk";
import type { Question } from "../course";
import type { CountPic } from "../../render/art-count";
import { sys } from "./build";
import { type Gen, re, who, X } from "./shared";
import { type R, S, v } from "./frac08";

export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
/** one of two or three question types in the same place of the quiz */
export const alt = (...f: Gen[]): Gen => (rnd, level) => pick(rnd, f)(rnd, level);
export type Cmp = "at least" | "at most" | "more than" | "less than" | "fewer than";
export const hits = (w: Cmp, x: number, t: number) => (w === "at least" ? x >= t : w === "at most" ? x <= t : w === "more than" ? x > t : x < t);
/** the same words with the number itself counted the other way */
export const flip = (w: Cmp): Cmp => (w === "at least" ? "more than" : w === "more than" ? "at least" : w === "at most" ? "less than" : "at most");
export const incl = (w: Cmp, t: string) => (w === "at least" || w === "at most" ? `"${w[0].toUpperCase()}${w.slice(1)} ${t}" counts ${t} too.` : `"${w[0].toUpperCase()}${w.slice(1)} ${t}" does not count ${t} itself.`);

// ======================= whole numbers: things in groups (line plots and frequency tables) =======================
export type G = { e: string; es: string; o: string; os: string; at: string; in: string; sell?: boolean; cut?: boolean };
export const GR: G[] = [
  { e: "bag", es: "bags", o: "marble", os: "marbles", at: "in each bag", in: "in", sell: true },
  { e: "tray", es: "trays", o: "muffin", os: "muffins", at: "on each tray", in: "on", sell: true, cut: true },
  { e: "box", es: "boxes", o: "book", os: "books", at: "in each box", in: "in", sell: true },
  { e: "plate", es: "plates", o: "pancake", os: "pancakes", at: "on each plate", in: "on", sell: true, cut: true },
  { e: "game", es: "games", o: "goal", os: "goals", at: "in each game", in: "in" },
  { e: "nest", es: "nests", o: "egg", os: "eggs", at: "in each nest", in: "in" },
  { e: "page", es: "pages", o: "photo", os: "photos", at: "on each page", in: "on" },
];
export const grp = (rnd: Rnd, ok: (g: G) => boolean = () => true) => pick(rnd, GR.filter(ok));
/** xs[i] groups have from + i things */
export type W = { from: number; xs: number[] };
export const N = (P: W) => sum(P.xs), T = (P: W) => sum(P.xs.map((k, i) => k * (P.from + i))), vals = (P: W) => P.xs.flatMap((k, i) => (k ? [P.from + i] : []));
export const at = (P: W, n: number) => P.xs[n - P.from] ?? 0;
export const cnt = (P: W, w: Cmp, t: number) => sum(P.xs.filter((_, i) => hits(w, P.from + i, t)));
export const plot = (rnd: Rnd, ok: (P: W) => boolean = () => true): W => re(() => {
  const P = { from: int(rnd, 0, 4), xs: Array.from({ length: int(rnd, 6, 8) }, () => (rnd() < 0.2 ? 0 : int(rnd, 1, 5))) };
  if (P.from === 0) P.xs[0] = 0;
  return vals(P).length >= 4 && P.xs[P.xs.length - 1] > 0 && N(P) >= 9 && N(P) <= 20 && ok(P) ? P : undefined;
});
export const tab = (rnd: Rnd, hi = 12, ok: (P: W) => boolean = () => true): W => re(() => {
  const P = { from: int(rnd, 1, 6), xs: Array.from({ length: int(rnd, 5, 6) }, () => int(rnd, 2, hi)) };
  return ok(P) ? P : undefined;
});
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export type Src = { g: G; P: W; head: string; ex: Partial<Question>; where: string };
export const wSrc = (g: G, P: W): Src => ({ g, P, head: `The line plot shows the ${g.os} ${g.at}.`, where: "line plot", ex: { pic: { kind: "flplot", q: 1, from: P.from, to: P.from + P.xs.length - 1, xs: P.xs, w: g.os, of: g.es, flat: true } } });
export const freqPic = (g: G, P: W, ask?: number): CountPic => ({ kind: "freq", head: [cap(g.os), "Frequency"], rows: P.xs.map((k, i): [string, number] => [String(P.from + i), k]), ...(ask !== undefined ? { ask } : {}) });
export const tSrc = (g: G, P: W, ask?: number): Src => ({ g, P, head: `The frequency table shows the ${g.os} ${g.at}.`, where: "table", ex: { pic: freqPic(g, P, ask) } });
export type Mk = (rnd: Rnd, g?: (g: G) => boolean, ok?: (P: W) => boolean) => Src;
export const LP: Mk = (rnd, g, ok) => wSrc(grp(rnd, g), plot(rnd, ok));
export const FT: Mk = (rnd, g, ok) => tSrc(grp(rnd, g), tab(rnd, 12, ok));
export const th = (g: G, n: number) => `${n} ${n === 1 ? g.o : g.os}`;
export const allHow = (P: W) => `${vals(P).map((x) => `${at(P, x)} ${X} ${x}`).join(" + ")} = ${T(P)}`;
/** a number of things with enough groups: for a column */
export const col = (rnd: Rnd, P: W, lo = 2) => pick(rnd, vals(P).filter((x) => x >= 2 && at(P, x) >= lo));
export const hasCol = (lo = 2, n = 1) => (P: W) => vals(P).filter((x) => x >= 2 && at(P, x) >= lo).length >= n;

export const small5 = (rnd: Rnd): W => re(() => { const P = { from: int(rnd, 2, 14), xs: Array.from({ length: 4 }, () => int(rnd, 1, 5)) }; return N(P) >= 10 && N(P) <= 14 && new Set(P.xs).size >= 3 ? P : undefined; });
export const listW = (rnd: Rnd, P: W) => shuffled(rnd, P.xs.flatMap((k, i) => Array.from({ length: k }, () => P.from + i)));
export const LH = (g: G, l: number[]) => `These are the numbers of ${g.os} ${g.at}: ${l.join(", ")}.`;

// ======================= line plots with fractions =======================
export type Fc = { e: string; es: string; p: string; u: string; us: string; st: string };
export const c_ = (e: string, p: string, m: string, y: string, st: string): Fc => ({ e, es: e === "box" ? "boxes" : `${e}s`, p, u: sys.us ? y : m, us: `${sys.us ? y : m}s`, st });
export const fc = (rnd: Rnd) => pick(rnd, [c_("piece", "of", "meter", "yard", "ribbon"), c_("piece", "of", "meter", "yard", "wire"), c_("jug", "with", "liter", "quart", "juice"), c_("can", "with", "liter", "quart", "paint"), c_("bag", "of", "kilogram", "pound", "rice"), c_("box", "of", "kilogram", "pound", "clay")]);
/** xs[i] X's over (from + i)/q, 9 marks from a whole number on */
export type Fp = { q: number; from: number; xs: number[] };
export const ts = (F: Fp) => F.xs.flatMap((k, i) => Array.from({ length: k }, () => F.from + i)), fN_ = (F: Fp) => sum(F.xs), fT = (F: Fp): R => [sum(ts(F)), F.q];
export const cols = (F: Fp) => F.xs.flatMap((k, i) => (k ? [F.from + i] : [])), kAt = (F: Fp, t: number) => F.xs[t - F.from] ?? 0;
export const fplot = (rnd: Rnd, lo: number, hi: number, ok: (F: Fp) => boolean = () => true, q0?: number): Fp => re(() => {
  const q = q0 ?? pick(rnd, [8, 6]), from = q * pick(rnd, sys.us ? [0, 2] : [0, 1]), xs = Array.from({ length: 9 }, (_, i) => (from + i === 0 || rnd() < 0.45 ? 0 : int(rnd, 1, 3))), F = { q, from, xs };
  return sum(xs) >= lo && sum(xs) <= hi && cols(F).length >= 3 && ok(F) ? F : undefined;
});
export const V = (F: Fp, t: number) => S([t, F.q]);
export const amt = (c: Fc, r: R) => `${S(r)} ${v(r) <= 1 ? c.u : c.us}`;
export const of = (c: Fc, F: Fp, t: number) => `${c.es} ${c.p} ${amt(c, [t, F.q])}`;
export const fpic = (c: Fc, F: Fp): Partial<Question> => ({ pic: { kind: "flplot", q: F.q, from: F.from, to: F.from + 8, xs: F.xs, w: c.us, of: "amounts", flat: true } });
/** a measurement as people write it down: 6/8 for 3/4 now and then */
export const rough = (rnd: Rnd, F: Fp, t: number, p = 0.5) => { const w = Math.floor(t / F.q), r = t % F.q, d = pick(rnd, F.q === 8 ? [8, 4] : [6]); return r && rnd() < p && (r * d) % F.q === 0 ? `${w ? `${w} ` : ""}${(r * d) / F.q}/${d}` : V(F, t); };
export const listF = (rnd: Rnd, F: Fp) => shuffled(rnd, ts(F)).map((t) => rough(rnd, F, t)).join(", ");
export const FH = (c: Fc) => `The line plot shows the ${c.us} of ${c.st} in each ${c.e}.`;
export const FL = (c: Fc, p: string, n: number, l: string) => `${p} measures ${n} ${c.es} of ${c.st}, in ${c.us}: ${l}.`;
/** the data as a picture or as a list to make a line plot from */
export const fsrc = (rnd: Rnd, c: Fc, F: Fp): [string, Partial<Question>] => (rnd() < 0.5 ? [FH(c), fpic(c, F)] : [`${FL(c, who(rnd), fN_(F), listF(rnd, F))} Make a line plot of the data.`, {}]);
export const fHow = (F: Fp, l = cols(F)) => { const tot: R = [sum(l.map((t) => t * kAt(F, t))), F.q]; return l.length === 1 && kAt(F, l[0]) === 1 ? S(tot) : `${l.map((t) => (kAt(F, t) === 1 ? V(F, t) : `${kAt(F, t)} ${X} ${V(F, t)}`)).join(" + ")} = ${S(tot)}`; };
export const big = (F: Fp) => cols(F).filter((t) => kAt(F, t) >= 2);
export const one = (F: Fp): R => [1, F.q];
