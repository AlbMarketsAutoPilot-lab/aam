// Grade 5 Topic 12: the units and their pairs, amounts with units, and parts of a unit as fractions or decimals (used by t12.ts and
// extra12.ts). `v` is a unit's size in the kind's smallest unit.
import { int, pick, type Rnd, shuffled } from "../gk";
import type { Level, Question } from "../course";
import { sys as units } from "./build";
import { type Cand, cm, D, form, type Gen, re, type TCand, tq, X } from "./shared";
import { gcd, type R, S, v } from "./frac08";

export type Kind = "L" | "V" | "W";
export type Un = { s: string; p: string; ab: string; v: number };
export const u_ = (s: string, ab: string, v: number, p = `${s}s`): Un => ({ s, p, ab, v });
export const MM = u_("millimeter", "mm", 1), CE = u_("centimeter", "cm", 10), ME = u_("meter", "m", 1000), KM = u_("kilometer", "km", 1_000_000);
export const ML = u_("milliliter", "mL", 1), LI = u_("liter", "L", 1000);
export const MG = u_("milligram", "mg", 1), GR = u_("gram", "g", 1000), KG = u_("kilogram", "kg", 1_000_000);
export const IN = u_("inch", "in.", 1, "inches"), FT = u_("foot", "ft", 12, "feet"), YD = u_("yard", "yd", 36), MI = u_("mile", "mi", 63360);
export const FO = u_("fluid ounce", "fl oz", 1), CU = u_("cup", "c", 8), PT = u_("pint", "pt", 16), QT = u_("quart", "qt", 32), GA = u_("gallon", "gal", 128);
export const OZ = u_("ounce", "oz", 1), LB = u_("pound", "lb", 16), TN = u_("ton", "T", 32000);
export const SE = u_("second", "s", 1), MN = u_("minute", "min", 60), HR = u_("hour", "h", 3600), DY = u_("day", "days", 86400), WK = u_("week", "weeks", 604800);
export const KW = (k: Kind) => (k === "L" ? "length" : k === "V" ? "volume" : units.us ? "weight" : "mass");
export const an = (u: Un) => (/^(inch|ounce|hour)/.test(u.s) ? `an ${u.s}` : `a ${u.s}`);
export const pl = (n: number, w: string, ws = `${w}s`) => `${cm(n)} ${n === 1 ? w : ws}`;
/** "1 foot", "1,250 meters" */
export const A = (n: number, u: Un) => pl(n, u.s, u.p);
/** "4 yards 2 feet", without the units there are none of */
export const AA = (...l: [number, Un][]) => l.filter(([n]) => n).map(([n, u]) => A(n, u)).join(" ");
/** short, for options with several amounts: "4 yd 2 ft" */
export const B = (n: number | string, u: Un) => `${typeof n === "number" ? cm(n) : n} ${u.ab}`;

export type Pr = { b: Un; s: Un; f: number; lo: number; hi: number };
export const P_ = (b: Un, s: Un, lo: number, hi: number): Pr => ({ b, s, f: b.v / s.v, lo, hi });
export const PAIRS: Record<"m" | "u", Record<Kind, Pr[]>> = {
  m: { L: [P_(ME, CE, 12, 95), P_(KM, ME, 12, 90), P_(CE, MM, 25, 99), P_(ME, MM, 11, 60)], V: [P_(LI, ML, 12, 95)], W: [P_(KG, GR, 12, 95), P_(GR, MG, 4, 60)] },
  u: {
    L: [P_(FT, IN, 12, 60), P_(YD, FT, 35, 200), P_(YD, IN, 6, 40), P_(MI, YD, 4, 12), P_(MI, FT, 4, 12)],
    V: [P_(GA, QT, 15, 90), P_(QT, PT, 25, 90), P_(PT, CU, 25, 90), P_(CU, FO, 12, 60), P_(QT, CU, 12, 60), P_(GA, CU, 6, 40), P_(GA, PT, 8, 60)],
    W: [P_(LB, OZ, 12, 60), P_(TN, LB, 4, 30)],
  },
};
/** three units, each a whole number of the next */
export const TRI: Record<"m" | "u", Record<Kind, [Un, Un, Un][]>> = {
  m: { L: [[ME, CE, MM], [KM, ME, CE]], V: [], W: [[KG, GR, MG]] },
  u: { L: [[YD, FT, IN]], V: [[GA, QT, CU], [GA, QT, PT], [QT, PT, CU]], W: [[TN, LB, OZ]] },
};
export const sys = () => (units.us ? "u" : "m");
export const pairs = (k: Kind) => PAIRS[sys()][k];
export const pr = (rnd: Rnd, k: Kind, ok: (p: Pr) => boolean = () => true) => pick(rnd, pairs(k).filter(ok));
/** the factor children mix up with the right one */
export const WF: Record<number, number> = { 10: 100, 100: 10, 1000: 100, 12: 10, 3: 12, 36: 12, 1760: 5280, 5280: 1760, 4: 2, 2: 4, 8: 16, 16: 8, 32: 16, 128: 64, 2000: 1000, 60: 100, 24: 60, 7: 5 };
export const wf = (p: Pr) => WF[p.f];
export const one = (p: { b: Un; s: Un; f: number }) => `1 ${p.b.s} is ${A(p.f, p.s)}`;
export const wfT = (p: Pr) => `There are ${cm(p.f)} ${p.s.p} in 1 ${p.b.s}, not ${cm(wf(p))}.`;
export const alt = (...f: Gen[]): Gen => (rnd, level) => pick(rnd, f)(rnd, level);
/** one maker for Metric, one for US */
export const sw = (m: Gen, u: Gen): Gen => (rnd, level) => (units.us ? u : m)(rnd, level);

/** a thing that long, that full or that heavy */
export const say = (rnd: Rnd, k: Kind, p: Pr, t: string) => {
  if (k === "L") return p.b.v >= 60000 ? form(rnd, `A trail is ${t} long.`, `A road is ${t} long.`, `A bike path is ${t} long.`) : p.b === CE ? form(rnd, `A strip of paper is ${t} long.`, `A shell necklace is ${t} long.`) : form(rnd, `A rope is ${t} long.`, `A fence is ${t} long.`, `A roll of tape is ${t} long.`);
  if (k === "V") return p.b === CU || p.b === PT ? form(rnd, `A pot holds ${t} of soup.`, `A pitcher holds ${t} of tea.`) : form(rnd, `A tank holds ${t} of water.`, `A barrel holds ${t} of apple juice.`);
  if (p.b === GR) return form(rnd, `A sample of sand has a mass of ${t}.`, `A pile of salt has a mass of ${t}.`);
  if (p.b === TN) return form(rnd, `A load of bricks weighs ${t}.`, `The boxes on a ship weigh ${t}.`);
  return units.us ? form(rnd, `A crate weighs ${t}.`, `A sack of rice weighs ${t}.`) : form(rnd, `A crate has a mass of ${t}.`, `A sack of rice has a mass of ${t}.`);
};
export type VC = [string, number, string];
/** An answer with units: slips of another size than the answer's and each other's; the first is always used. */
export const uq = (rnd: Rnd, level: Level, q: string, a: string, val: number, cands: VC[], why: string): Question | undefined => {
  const ok = cands.filter(([o, x], i) => x > 0 && o !== a && Math.abs(x - val) > 1e-9 && cands.findIndex(([f, y]) => f === o || Math.abs(y - x) < 1e-9) === i).map(([o, , t]): TCand => [o, t]);
  return ok.length < 3 ? undefined : tq(level, q, a, [ok[0], ...shuffled(rnd, ok.slice(1))], why);
};

export let FR = true; // set by fr() and dec()
/** a whole number, a fraction or mixed number in simplest form, or a decimal ("" when it needs more than 3 places) */
export const N = (r: R): string => { if (FR) return S(r); const x = v(r), y = Math.round(x * 1000); return Math.abs(x * 1000 - y) > 1e-9 ? "" : `${cm(Math.floor(y / 1000))}${y % 1000 ? `.${String(y % 1000).padStart(3, "0").replace(/0+$/, "")}` : ""}`; };
/** "3/4 foot", "2 3/4 feet", "0.75 feet" */
export const NA = (r: R, u: Un) => `${N(r)} ${v(r) === 1 || (FR && v(r) < 1) ? u.s : u.p}`;
export const mode = (fr: boolean, g: Gen): Gen => (rnd, level) => { FR = fr; try { return g(rnd, level); } finally { FR = true; } };
export const DEN: Record<number, number[]> = { 10: [2, 5, 10], 100: [2, 4, 5, 10, 20], 1000: [2, 4, 5, 8, 10], 12: [2, 3, 4, 6, 12], 3: [3], 36: [2, 3, 4, 6, 9, 12], 1760: [2, 4, 5, 8, 10], 5280: [2, 3, 4, 5, 8, 10], 4: [2, 4], 2: [2], 8: [2, 4, 8], 16: [2, 4, 8, 16], 32: [2, 4, 8], 2000: [2, 4, 5, 8, 10], 60: [2, 3, 4, 5, 6, 10, 12] };
export const DDEN: Record<number, number[]> = { 12: [2, 4], 36: [2, 4], 1760: [2, 4, 5, 10], 5280: [2, 4, 5, 10], 4: [2, 4], 2: [2], 8: [2, 4, 8], 16: [2, 4, 8], 32: [2, 4, 8], 2000: [2, 4, 5, 10], 60: [2, 4, 5, 10] };
/** a part below 1 of the bigger unit that is a whole number of the smaller one */
export const part = (rnd: Rnd, f: number): R => {
  if (!FR && f % 10 === 0 && !DDEN[f]) return re(() => { const t = f === 1000 ? int(rnd, 1, 199) * 5 : int(rnd, 1, f - 1); return [t, f] as R; });
  const n = pick(rnd, FR ? DEN[f] : DDEN[f]);
  return re(() => { const t = int(rnd, 1, n - 1); return gcd(t, n) === 1 ? [t, n] : undefined; });
};
/** pairs whose bigger unit has parts in this mode, and an amount w + part */
export type Xa = { p: Pr; w: number; r: R; n: number; c: number; x: number };
export const okP = (p: Pr) => p.f !== 7 && (FR || p.f !== 3);
export const xa = (rnd: Rnd, p: Pr, lo = 1, hi = 9): Xa => { const w = int(rnd, lo, p.b === MI ? Math.min(hi, 4) : hi), [t, n] = part(rnd, p.f), c = (t * p.f) / n; return { p, w, r: [w * n + t, n], n: t, c, x: w * p.f + c }; };
export const xk = (rnd: Rnd, k: Kind, lo = 1, hi = 9, ok: (p: Pr) => boolean = () => true) => xa(rnd, pr(rnd, k, (p) => okP(p) && ok(p)), lo, hi);
/** the digits after the point: 2.05 → 5, 2.5 → 5, 2.25 → 25 */
export const tail = (r: R) => Number(N(r).split(".")[1] ?? 0);
export const downWhy = ({ p, w, r, c, x }: Xa) => (FR ? `${w ? `${A(w, p.b)} is ${A(w * p.f, p.s)}, and ` : ""}${N([c, p.f])} of ${an(p.b)} is ${A(c, p.s)}${w ? `: ${cm(w * p.f)} + ${cm(c)} = ${cm(x)}` : ""}.` : `${one(p)}, so multiply: ${N(r)} ${X} ${cm(p.f)} = ${cm(x)}.`);
export const upWhy = ({ p, w, r, c, x }: Xa) => (FR ? `${cm(p.f)} ${p.s.p} make 1 ${p.b.s}. ${w ? `Take out ${A(w, p.b)}: ${A(c, p.s)} ${c === 1 ? "is" : "are"} left, and that` : `${A(c, p.s)}`} is ${S([c, p.f])} of ${an(p.b)}.` : `${one(p)}, so divide: ${cm(x)} ${D} ${cm(p.f)} = ${N(r)}.`);
export const downSlips = ({ p, w, r, n, c, x }: Xa): Cand[] => [
  ...(w ? [[w * p.f, `That leaves out the part after ${A(w, p.b)}.`] as Cand] : []),
  FR ? [w * p.f + n, `${N([c, p.f])} of ${an(p.b)} is ${A(c, p.s)}, not ${n}.`] : [w * p.f + tail(r), `0.${N(r).split(".")[1]} of ${an(p.b)} is ${A(c, p.s)}, not ${cm(tail(r))}.`],
  [v(r) * wf(p), wfT(p)], ...(!units.us && p.f >= 10 ? [[x * 10, "That is 10 times too many."], [x / 10, "That is 10 times too few."]] as Cand[] : []), [x + p.f, `That is 1 ${p.b.s} too much.`], [x - p.f, `That is 1 ${p.b.s} too little.`],
];
export const t = <Y,>(m: Y, us: Y): Y => (units.us ? us : m);
