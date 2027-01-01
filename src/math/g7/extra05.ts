// Grade 7 Topic 5: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g7/extra05.ts works every answer out again.
import type { CountPic } from "../../render/art-count";
import { po, type Tm } from "../g6/expr";
import { int, pick, type Rnd } from "../gk";
import { clean, type Cn, dec as N, imp, type Maker, usd, xn, xt } from "./build";
import { D, M, P, re, who, X, Z } from "./shared";

const NEG = { int: true, below: true } as const;
const isI = (v: number) => Number.isInteger(clean(v));
const SIGN = (v: number): Cn => [-v, "The size is right, but the sign is wrong."];
const sg = (rnd: Rnd) => (rnd() < 0.5 ? -1 : 1);
const z = (rnd: Rnd, lo: number, hi: number) => sg(rnd) * int(rnd, lo, hi);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const lin = (a: number, v: string, b: number) => po([[a, v], [b, ""]] as Tm[]);
const LET = ["x", "n", "k", "m", "t", "y"];
const add = (b: number, t = "") => `${b < 0 ? M : "+"} ${Math.abs(b) === 1 && t ? "" : N(Math.abs(b))}${t}`;
/** "k × 5" with the sign that is clear: "−3 × (−5)" */
const mul = (a: number, b: number) => `${Z(a)} ${X} ${P(b)}`;
type W = "<" | "≤" | ">" | "≥";
const ALL: W[] = ["<", "≤", ">", "≥"], TURN: Record<W, W> = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
const up = (w: W) => w === ">" || w === "≥", open = (w: W) => w === "<" || w === ">";
const ray = (rnd: Rnd, w: W, at: number): CountPic => { const lo = at - int(rnd, 2, 4); return { kind: "ray", lo, hi: lo + 6, ...(lo < -9 || lo + 6 > 99 ? { lab: 2 } : {}), at, open: open(w), dir: up(w) ? 1 : -1 } as CountPic; };
/** the first and the last integer from `v` on, in the direction of the sign */
const edge = (w: W, v: number) => (w === ">" ? Math.floor(v) + 1 : w === "≥" ? Math.ceil(v) : w === "<" ? Math.ceil(v) - 1 : Math.floor(v));
const cnt = (a: number, b: number) => `From ${Z(a)} to ${Z(b)} there are ${Z(b)} ${M} ${P(a)} + 1 = ${b - a + 1} integers`;

/** 5.1.1: two things that depend on one number, like terms put together. */
const cw: Maker = (rnd) => {
  const [A, a, b, pa, pb] = pick(rnd, [["A club", "caps", "pens", [9, 15], [2, 4]], ["A class", "shirts", "stickers", [12, 19], [2, 3]], ["A school", "books", "notebooks", [9, 19], [2, 4]]] as const), [w, m] = pick(rnd, [["twice", 2], ["3 times", 3], ["4 times", 4], ["5 times", 5]] as const);
  const p = int(rnd, pa[0], pa[1]), q = int(rnd, pb[0], pb[1]), s = int(rnd, 5, 24), n = int(rnd, 4, 25), T = (p + m * q) * n + s, E = (k: number, c: number) => `${lin(k, "n", c)} = ${N(T)}`;
  return xt(rnd, `${A} buys ${a} for $${p} each and ${w} as many ${b} for $${q} each. The shipping costs $${s}. In all that is ${usd(T)}. Let n be the number of ${a}. Which equation is right?`, E(p + m * q, s), [
    [E(p + q, s), `There are ${w} as many ${b}, so they cost ${m * q}n dollars.`], [E(m * p + q, s), `There are more ${b} than ${a}, not more ${a}.`], [E(p + m * q, -s), "The shipping is added. It does not make it cheaper."], [E(p + q + m, s), `"${w[0].toUpperCase()}${w.slice(1)} as many" means multiply, not add.`], [E(p + m * q + s, 0), "The shipping counts only once, not for each one."], [E(m * (p + q), s), `Only the ${b} are ${w} as many.`],
  ], `The ${a} cost ${p}n, and the ${b} cost ${q} ${X} ${m}n = ${m * q}n dollars. Together that is ${p + m * q}n, and the shipping of $${s} is added once.`);
};
/** 5.1.2: a longer sentence, in simplest form. */
const ww: Maker = (rnd) => {
  const v = pick(rnd, LET), dif = rnd() < 0.5, { a, b, c, n } = re(() => { const a = int(rnd, 3, 9), b = int(rnd, 2, 9), c = int(rnd, 2, 9), n = z(rnd, 2, 12); return c < a - 1 && b !== c ? { a, b, c, n } : undefined; }), more = rnd() < 0.4, k = more ? a + c : a - c, B = dif ? -b : b, T = a * (n + B) + (more ? c * n : -c * n), E = (x: number, y: number) => `${lin(x, v, y)} = ${Z(T)}`;
  return xt(rnd, `"${a} times the ${dif ? "difference" : "sum"} of ${v} and ${b}, ${more ? "increased" : "decreased"} by ${c} times ${v}, is ${Z(T)}." Which equation in simplest form says this?`, E(k, a * B), [
    [E(k, B), `${a} times the ${dif ? "difference" : "sum"}: the ${b} is multiplied by ${a}, too.`], [E(more ? a - c : a + c, a * B), `"${more ? "Increased" : "Decreased"} by" means ${more ? "add" : "subtract"}.`], [E(k, -a * B), `The ${dif ? "difference" : "sum"} of ${v} and ${b} is ${v} ${dif ? M : "+"} ${b}.`], [E(a, a * B + (more ? c : -c)), `It is ${c} times ${v}, not only ${c}.`], [E(a * (more ? 1 + c : c - 1), a * B), `Only the ${dif ? "difference" : "sum"} is multiplied by ${a}.`],
  ], `The sentence says ${a}(${lin(1, v, B)}) ${more ? "+" : M} ${c}${v} = ${Z(T)}. Expanded, it is ${a}${v} ${add(a * B)} ${more ? "+" : M} ${c}${v}. ${a}${v} and ${Z(more ? c : -c)}${v} make ${po([[k, v]])}.`);
};
/** 5.2.1: one solution for two equations. */
const st: Maker = (rnd) => {
  const v = pick(rnd, LET), L = v === "k" ? "c" : "k", { a, b, c, d, x } = re(() => { const a = z(rnd, 2, 9), b = z(rnd, 2, 30), c = z(rnd, 2, 9), d = z(rnd, 2, 30), x = z(rnd, 2, 12); return a !== c && d !== c * x ? { a, b, c, d, x } : undefined; }), r = d - c * x, T = a * x + b;
  return xn(rnd, `${lin(a, v, b)} = ${Z(T)} and ${po([[c, v]])} + ${L} = ${Z(d)} have the same solution. Which number is ${L}?`, r, [
    SIGN(r), [x, `That is ${v}. Put it into the second equation.`], [d + c * x, `To get ${L} alone, subtract ${mul(c, x)}.`], [d - x, `${v} is multiplied by ${Z(c)} in the second equation.`], [d - c, `Use the solution, ${v} = ${Z(x)}.`], [c * x, `That is ${po([[c, v]])}, not ${L}.`],
  ], `${po([[a, v]])} = ${Z(T - b)}, so ${v} = ${Z(x)}. Then ${mul(c, x)} + ${L} = ${Z(d)}, so ${L} = ${Z(d)} ${M} ${P(c * x)} = ${Z(r)}.`, NEG);
};
/** 5.2.2: what is left after two fractions of the whole. */
const sf: Maker = (rnd) => {
  const [A] = who(rnd), { a, b, c, d, n, l } = re(() => { const b = pick(rnd, [2, 3, 4, 5, 6, 8]), d = pick(rnd, [3, 4, 5, 6, 8, 10]), a = int(rnd, 1, b - 1), c = int(rnd, 1, d - 1), n = 10 * int(rnd, 3, 40), l = n * (1 - a / b - c / d); return b !== d && gcd(a, b) === 1 && gcd(c, d) === 1 && a / b + c / d < 0.95 && isI(n * a / b) && isI(n * c / d) && isI(l) && l > 7 ? { a, b, c, d, n, l: clean(l) } : undefined; });
  const f = clean(a / b + c / d), g = clean(1 - f);
  return xn(rnd, `${A} spends ${a}/${b} of the money on a game and ${c}/${d} of the money on a gift. ${usd(l)} are left. How much money was it at first?`, n, [
    [l / f, `${usd(l)} are what is left, not what ${A} spends.`], [l / (1 - a / b), `The gift is missing: ${c}/${d} of the money is gone, too.`], [l / (1 - c / d), `The game is missing: ${a}/${b} of the money is gone, too.`], [l / ((1 - a / b) * (1 - c / d)), "Both fractions are taken from all the money, not one from the rest."], [l * (1 + f), `The fractions are taken from all the money, not from ${usd(l)}.`], [n - l, "That is what the game and the gift cost together."],
  ], `${a}/${b} + ${c}/${d} = ${imp(f)} are gone, so ${imp(g)} of the money is left. ${usd(l)} ${D} ${imp(g)} = ${usd(n)}.`, { f: usd, u: n >= 200 ? 20 : 10 });
};
/** 5.2.3: zero pairs on both sides. */
const at: Maker = (rnd) => {
  const { a, b, t, x, pa, pr } = re(() => { const a = z(rnd, 1, 4), b = z(rnd, 1, 5), x = z(rnd, 1, 6), t = a * x + b, pa = int(rnd, 1, 2), pr = int(rnd, 1, 3); return t && Math.abs(t) <= 9 && Math.abs(a) !== 1 ? { a, b, t, x, pa, pr } : undefined; });
  const row = (n: number, k: number, c: string) => [...Array.from({ length: (n > 0 ? n : 0) + k }, () => c), ...Array.from({ length: (n < 0 ? -n : 0) + k }, () => `${M}${c}`)];
  const pic = { kind: "xbar", rows: [[...row(a, pa, "x"), ...row(b, 0, "1")], row(t, pr, "1")], names: ["Left", "Right"] } as CountPic;
  return xn(rnd, "Left and right are equal. Look for zero pairs first. Which number is x?", x, [
    SIGN(x), [(t + b) / a, "To clear the small tiles on the left, add their opposites on both sides."], [t - b, `That is ${po([[a, "x"]])}. Now share it equally.`], [(t + pr - b) / a, "On the right, a zero pair takes away one tile of each color."], [(t + 2 * pr - b) / a, "On the right, take away the zero pairs, too."], [(t - b) / (Math.abs(a) + 2 * pa), "On the left, take away the zero pairs of x and −x."], [t / a, "The small tiles on the left count, too."],
  ], `Without the zero pairs it is ${lin(a, "x", b)} = ${Z(t)}. So ${po([[a, "x"]])} = ${Z(t - b)}, and x = ${Z(t - b)} ${D} ${P(a)} = ${Z(x)}.`, { ...NEG, pic });
};
/** 5.3.1: two equations, one after the other. */
const sp: Maker = (rnd) => {
  const { a, b, c, x, y } = re(() => { const a = z(rnd, 2, 9), b = z(rnd, 2, 12), c = z(rnd, 2, 9), x = z(rnd, 2, 12), y = z(rnd, 2, 15); return x + b && x + y && a !== c ? { a, b, c, x, y } : undefined; }), s = a * (x + b), t = c * (x + y);
  return xn(rnd, `${Z(a)}(x ${add(b)}) = ${Z(s)} and ${Z(c)}(x + y) = ${Z(t)}. Which number is y?`, y, [
    SIGN(y), [x, "That is x. Put it into the second equation."], [x + y, `That is x + y. Take x = ${Z(x)} away.`], [t - x, `Divide both sides of the second equation by ${Z(c)} first.`], [s / a + b === x ? 0 : x + y - (s / a + b), `In the first equation, do the opposite of ${add(b)}.`], [t / c + x, `Subtract ${P(x)}. Do not add it.`],
  ], `x ${add(b)} = ${Z(s)} ${D} ${P(a)} = ${Z(s / a)}, so x = ${Z(x)}. And x + y = ${Z(t)} ${D} ${P(c)} = ${Z(x + y)}, so y = ${Z(x + y)} ${M} ${P(x)} = ${Z(y)}.`, NEG);
};
/** 5.3.2: the factor is missing in the chain. */
const cs: Maker = (rnd) => {
  const v = pick(rnd, ["x", "n", "k", "t"]), { a, b, x } = re(() => { const a = z(rnd, 2, 9), b = z(rnd, 2, 12), x = z(rnd, 2, 12); return x + b && x !== b && Math.abs(a) !== Math.abs(b) ? { a, b, x } : undefined; }), s = a * (x + b);
  return xn(rnd, `a(${v} ${add(b)}) = ${Z(s)} becomes a${v} ${add(a * b)} = ${Z(s)} in the next line. Which number is ${v}?`, x, [
    SIGN(x), [a, `That is the factor a. Now solve the equation.`], [s / a, `That is ${v} ${add(b)}. One more step is needed.`], [s / a + b, `To clear ${add(b)}, do the opposite.`], [s - a * b, `That is ${po([[a, v]])}. Now divide by ${Z(a)}.`], [(s + a * b) / a, `To clear ${add(a * b)}, do the opposite.`], [s / b - b, `Find a first: a ${X} ${P(b)} = ${Z(a * b)}.`],
  ], `Every term gets the factor: a ${X} ${P(b)} = ${Z(a * b)}, so a = ${Z(a)}. Then ${po([[a, v]])} = ${Z(s)} ${M} ${P(a * b)} = ${Z(s - a * b)}, and ${v} = ${Z(x)}.`, NEG);
};
/** 5.3.3: two kinds of tickets, and the other one is asked for. */
const wp: Maker = (rnd) => {
  const { a, c, d, p } = re(() => { const a = int(rnd, 2, 6), c = int(rnd, 2, 8), d = int(rnd, 3, 12), p = int(rnd, 5, 18); return a !== c ? { a, c, d, p } : undefined; }), T = a * (p + d) + c * p, r = p + d, pl = pick(rnd, ["a museum", "a zoo", "a show", "a fair"]);
  return xn(rnd, `At ${pl}, an adult ticket costs ${usd(d)} more than a child ticket. ${a} adults and ${c} children pay ${usd(T)} in all. How much does an adult ticket cost?`, r, [
    [p, "That is a child ticket. Read the question again."], [(T - d) / (a + c) + d, `Each of the ${a} adults pays ${usd(d)} more, not only one.`], [T / (a + c), "Adults and children do not pay the same."], [(T + a * d) / (a + c), `Take the ${usd(a * d)} away, do not add them.`], [(T - c * d) / (a + c) + d, `The adults pay more, not the children.`], [p + 2 * d, `An adult pays ${usd(d)} more only once.`],
  ], `A child pays c, and an adult pays c + ${d}. ${a}(c + ${d}) + ${c}c = ${T}, so ${a + c}c + ${a * d} = ${T}, and c = ${p}. An adult ticket costs ${usd(p)} + ${usd(d)} = ${usd(r)}.`, { f: usd, u: 2, ok: isI });
};
/** 5.3.4: a coupon, a part of the price, and shipping. */
const pf: Maker = (rnd) => {
  const A = who(rnd)[0], [t, lo, hi] = pick(rnd, [["jacket", 60, 240], ["tent", 90, 400], ["desk", 90, 500], ["guitar", 100, 600], ["backpack", 40, 110]] as const), { a, b, c, s, p } = re(() => { const b = pick(rnd, [3, 4, 5, 6, 8]), a = int(rnd, 1, b - 1), c = pick(rnd, [5, 8, 10, 12, 15, 20]), s = int(rnd, 4, 14), p = int(rnd, lo, hi); return gcd(a, b) === 1 && a / b >= 0.4 && isI(((p - c) * a) / b) && s !== c ? { a, b, c, s, p } : undefined; }), m = ((p - c) * a) / b, T = m + s;
  return xn(rnd, `A coupon takes ${usd(c)} off the price of a ${t}. Then ${A} pays only ${a}/${b} of this price, and ${usd(s)} for shipping. That is ${usd(T)} in all. How much did the ${t} cost at first?`, p, [
    [(m * b) / a, `The ${usd(c)} of the coupon are missing.`], [(T * b) / a + c, `The ${usd(s)} for shipping must be taken away first.`], [(m * b) / a - c, `The coupon took ${usd(c)} off. So add them to go back.`], [((T + s) * b) / a + c, `The shipping was added. So take ${usd(s)} away to go back.`], [(m * a) / b + c, `Multiply by the reciprocal, ${b}/${a}.`], [((m + c) * b) / a, `The coupon came first, so go back to it last.`],
  ], `${usd(T)} ${M} ${usd(s)} = ${usd(m)}. That is ${a}/${b} of the price after the coupon: ${usd(m)} ${X} ${b}/${a} = ${usd(p - c)}. ${usd(p - c)} + ${usd(c)} = ${usd(p)}.`, { f: usd, u: p >= 200 ? 10 : 5 });
};
/** two one-step inequalities, and the integers that fit both */
const both2 = (rnd: Rnd, mk: (w: W, v: number) => { t: string; why: string; cut: number } | undefined, mk2 = mk): { t: string[]; lo: number; hi: number; wl: W; wh: W; why: string[]; l: number; h: number } => re(() => {
  const wl = pick(rnd, [">", "≥"] as W[]), wh = pick(rnd, ["<", "≤"] as W[]), a = mk(wl, int(rnd, -20, 15)), b = mk2(wh, int(rnd, -12, 28)); if (!a || !b) return undefined;
  const lo = edge(wl, a.cut), hi = edge(wh, b.cut), n = hi - lo + 1; if (n < 4 || n > 24) return undefined;
  return { t: rnd() < 0.5 ? [a.t, b.t] : [b.t, a.t], lo, hi, wl, wh, why: [a.why, b.why], l: a.cut, h: b.cut };
});
const count = (rnd: Rnd, v: string, q: ReturnType<typeof both2>, x: Cn[] = []) => { const r = q.hi - q.lo + 1; return xn(rnd, `How many integers ${v} are solutions of both ${q.t[0]} and ${q.t[1]}?`, r, [
  [r - 1, "Count once more: the first and the last integer both count."], [r + 1, "Look at the two ends: does each of them make both inequalities true?"], [r + 2, "Look at the two ends: does each of them make both inequalities true?"], [r - 2, "Count the integers at both ends, too."], [Math.abs(q.hi + q.lo), "Do not add the two ends. Count the integers between them."], ...x,
], `${q.why[0]} ${q.why[1]} ${cnt(q.lo, q.hi)}.`, { int: true }); };
/** 5.4.1: add or subtract, and both must be true. */
const ia: Maker = (rnd) => {
  const v = pick(rnd, LET), mk = (w: W, c: number) => { const a = z(rnd, 2, 25); return { t: `${v} ${add(a)} ${w} ${Z(c + a)}`, why: `${v} ${w} ${Z(c)}.`, cut: c }; };
  const q = both2(rnd, mk); return count(rnd, v, q);
};
/** 5.5.1: multiply or divide, one of them by a negative number. */
const im: Maker = (rnd) => {
  const v = pick(rnd, LET), mk = (neg: boolean) => (w: W, c0: number) => { const k = neg ? -int(rnd, 2, 9) : int(rnd, 2, 9), s = k * c0 + int(rnd, 0, Math.abs(k) - 1), cut = clean(s / k); if (!s) return undefined; const e = edge(w, cut); return { t: `${po([[k, v]])} ${neg ? TURN[w] : w} ${Z(s)}`, why: neg ? `Divide by ${Z(k)} and turn the sign: the ${up(w) ? "least" : "greatest"} integer is ${Z(e)}.` : `Divide by ${k}: the ${up(w) ? "least" : "greatest"} integer is ${Z(e)}.`, cut }; };
  const f = rnd() < 0.5, q = both2(rnd, mk(f), mk(!f || rnd() < 0.3)), neg = f ? q.l : q.h, other = f ? q.h : q.l;
  return count(rnd, v, q, [[Math.abs(Math.trunc(other) - Math.trunc(-neg)) + 1, "Look at the signs when you divide by a negative number."]]);
};
/** 5.4.2: the number that is added is missing; then a new inequality. */
const ga: Maker = (rnd) => {
  const { w, at: n, a, c, d } = re(() => { const w = pick(rnd, ALL), at = z(rnd, 1, 15), a = z(rnd, 2, 15), c = at + a, d = c + z(rnd, 3, 20); return d && c ? { w, at, a, c, d } : undefined; }), cut = d - a, r = edge(w, cut);
  return xn(rnd, `The graph shows the solutions of x + a ${w} ${Z(c)}. What is the ${up(w) ? "least" : "greatest"} integer that makes x + a ${w} ${Z(d)} true?`, r, [
    SIGN(r), [open(w) ? cut : cut + (up(w) ? 1 : -1), open(w) ? `${Z(cut)} itself does not fit, because ${Z(d)} ${w} ${Z(d)} is not true.` : `${Z(cut)} itself fits, because ${Z(d)} ${w} ${Z(d)} is true.`], [d + a + (r - cut), `To get x alone, subtract a = ${Z(a)}. Do not add it.`], [edge(w, n), "That is the integer for the graph. Now use the new inequality."], [a, "That is the number a. One more step is needed."], [d, `Take a = ${Z(a)} away.`],
  ], `At the circle, both sides are equal: ${Z(n)} + a = ${Z(c)}, so a = ${Z(a)}. Then x ${add(a)} ${w} ${Z(d)}, and x ${w} ${Z(cut)}. The ${up(w) ? "least" : "greatest"} integer is ${Z(r)}.`, { ...NEG, pic: ray(rnd, w, n) });
};
/** 5.4.3: the sum of all integers that fit both. */
const so: Maker = (rnd) => {
  const { k, s, a, t, w1, w2, lo, hi } = re(() => { const k = int(rnd, 2, 8), s = -int(rnd, 5, 60), w1 = pick(rnd, [">", "≥"] as W[]), w2 = pick(rnd, ["<", "≤"] as W[]), a = z(rnd, 2, 20), h = int(rnd, -2, 10), t = h + a, lo = edge(w1, s / k), hi = edge(w2, h); return hi - lo >= 3 && hi - lo < 15 && lo > -12 && lo + hi && t ? { k, s, a, t, w1, w2, lo, hi } : undefined; }), S = (x: number, y: number) => ((x + y) * (y - x + 1)) / 2, r = S(lo, hi);
  return xn(rnd, `Look for all integers x that make both ${k}x ${w1} ${Z(s)} and x ${add(a)} ${w2} ${Z(t)} true. What is their sum?`, r, [
    SIGN(r), [S(lo, hi + 1), `Test ${Z(hi + 1)} in the second inequality. It does not fit.`], [S(lo, hi - 1), `Test ${Z(hi)} in the second inequality. It fits.`], [S(lo - 1, hi), `Test ${Z(lo - 1)} in the first inequality. It does not fit.`], [S(lo + 1, hi), `Test ${Z(lo)} in the first inequality. It fits.`], [hi - lo + 1, "That is how many integers there are, not their sum."], [lo + hi, "Add all the integers, not only the first and the last one."],
  ], `${k} ${X} ${P(lo)} = ${Z(k * lo)} fits, and ${k} ${X} ${P(lo - 1)} = ${Z(k * (lo - 1))} does not. ${Z(hi)} ${add(a)} = ${Z(hi + a)} fits, and ${Z(hi + 1)} does not. So add all integers from ${Z(lo)} to ${Z(hi)}: the sum is ${Z(r)}.`, NEG);
};
/** 5.4.4: a graph and a second rule. */
const gl: Maker = (rnd) => {
  const { w, at: n, c, r, a, b } = re(() => { const w = pick(rnd, ALL), at = z(rnd, 1, 14), c = at + (up(w) ? 1 : -1) * (int(rnd, 4, 15) + 0.5), a = up(w) ? edge(w, at) : Math.ceil(c), b = up(w) ? Math.floor(c) : edge(w, at); return { w, at, c, a, b, r: b - a + 1 }; }), C = `${c < 0 ? M : ""}${Math.floor(Math.abs(c)) || ""} 1/2`.replace(/^(−?) /, "$1");
  return xn(rnd, `How many of the integers on this graph are also ${up(w) ? "less" : "greater"} than ${C}?`, r, [
    [open(w) ? r + 1 : r - 1, open(w) ? `The circle is open, so ${Z(n)} is left out.` : `The circle is closed, so ${Z(n)} is taken in.`], [open(w) ? r - 1 : r + 1, "Count the integers at both ends once more."], [r + 2, "Count the integers at both ends once more."], [Math.abs(a + b), "Do not add the two ends. Count the integers between them."], [r * 2, "Each integer counts only once."],
  ], `The graph shows x ${w} ${Z(n)}. ${cnt(a, b)}.`, { int: true, pic: ray(rnd, w, n) });
};
/** kx (w) s with the graph x (q) at: the sign of k is known from the two signs */
const kx = (rnd: Rnd) => { const q = pick(rnd, ALL), k = z(rnd, 2, 12), n = z(rnd, 2, 12); return { q, k, n, w: k < 0 ? TURN[q] : q }; };
const test = (k: number, q: W, n: number) => `The sign ${k < 0 ? "turns around" : "stays"}, and x ${q} ${Z(n)} fits the graph.`;
/** 5.5.2: the number at the letter is missing. */
const gm: Maker = (rnd) => {
  const { q, k, n, w } = re(() => { const o = kx(rnd); return Math.abs(o.k) !== Math.abs(o.n) ? o : undefined; }), s = k * n;
  return xn(rnd, `The graph shows the solutions of kx ${w} ${Z(s)}. Which number is k?`, k, [
    SIGN(k), [n, "That is the number at the circle. What times it gives the other side?"], [s, `That is k ${X} ${P(n)}.`], [s - n, "k and x are multiplied. So divide, do not subtract."], [k + (k > 0 ? 1 : -1), `${mul(k + (k > 0 ? 1 : -1), n)} is ${Z((k + (k > 0 ? 1 : -1)) * n)}.`], [-k + 1, "Look at the signs: are both sides equal at the circle?"],
  ], `At the circle, both sides are equal: k ${X} ${P(n)} = ${Z(s)}, so k = ${Z(s)} ${D} ${P(n)} = ${Z(k)}. ${test(k, q, n)}`, { ...NEG, pic: ray(rnd, q, n) });
};
/** 5.6.2: the same with two steps. */
const g2: Maker = (rnd) => {
  const { q, k, n, w, b } = re(() => { const o = kx(rnd), b = z(rnd, 2, 30); return Math.abs(o.k) !== Math.abs(o.n) && o.k * o.n + b && Math.abs(o.k) < 10 ? { ...o, b } : undefined; }), s = k * n + b;
  return xn(rnd, `The graph shows the solutions of ax ${add(b)} ${w} ${Z(s)}. Which number is a?`, k, [
    SIGN(k), [(s + b) / n, `To clear ${add(b)}, do the opposite.`], [s / n, `The ${Z(b)} belongs to this side, too. Clear it first.`], [s - b, `That is a ${X} ${P(n)}. Now divide by ${Z(n)}.`], [n, "That is the number at the circle, not a."], [s - b - n, "a and x are multiplied. So divide, do not subtract."],
  ], `At the circle, both sides are equal: a ${X} ${P(n)} ${add(b)} = ${Z(s)}. So a ${X} ${P(n)} = ${Z(s - b)}, and a = ${Z(k)}. ${test(k, q, n)}`, { ...NEG, pic: ray(rnd, q, n) });
};
/** 5.5.5: two inequalities with the same graph, a number is missing in each. */
const go: Maker = (rnd) => {
  const { q, k, n, w, a } = re(() => { const o = kx(rnd), a = z(rnd, 2, 15); return o.n + a && o.k + a && Math.abs(o.k) < 10 ? { ...o, a } : undefined; }), r = a + k;
  return xn(rnd, `The graph shows the solutions of x + a ${q} ${Z(n + a)} and also of bx ${w} ${Z(k * n)}. What is a + b?`, r, [
    SIGN(r), [a, "That is only a. Find b, too."], [k, "That is only b. Find a, too."], [a - k, "The question asks for the sum. Look at the signs of a and b, too."], [n + n + a + k, `At the circle, ${Z(n)} + a = ${Z(n + a)}. So subtract ${Z(n)}, do not add it.`], [k * n - n + a, `b and x are multiplied. So divide ${Z(k * n)} by ${Z(n)}.`],
  ], `At the circle, both sides are equal. ${Z(n)} + a = ${Z(n + a)}, so a = ${Z(a)}. b ${X} ${P(n)} = ${Z(k * n)}, so b = ${Z(k)}. a + b = ${Z(a)} + ${P(k)} = ${Z(r)}.`, { ...NEG, pic: ray(rnd, q, n) });
};
/** 5.5.3: some are there already; how many more? */
const iw: Maker = (rnd) => {
  const [A, a, s, h, lo, hi] = pick(rnd, [["A library", "books", "shelves", "One shelf holds", 24, 60], ["A farmer", "eggs", "boxes", "One box holds", 12, 36], ["A school", "students for a trip", "buses", "One bus takes", 38, 58]] as const), { c, n, e, t } = re(() => { const c = int(rnd, lo, hi), t = int(rnd, 6, 22), e = int(rnd, 2, t - 2), n = c * (t - 1) + int(rnd, 1, c - 1); return t - e !== e ? { c, n, e, t } : undefined; }), r = t - e;
  return xn(rnd, `${h} ${c} ${a === "students for a trip" ? "students" : a}. ${A} has ${N(n)} ${a} and ${e} ${s}. At least how many more ${s} does it need?`.replace("A farmer has", "A farmer has").replace("does it need", A === "A farmer" ? "are needed" : "does it need"), r, [
    [t, `That is the number of ${s} in all. ${e} are there already.`], [r - 1, `With ${t - 1} ${s}, there is room for only ${N(c * (t - 1))}. Round up.`], [r + 1, `${t} ${s} are enough: there is room for ${N(c * t)}.`], [e, "Those are there already."], [r - 2, `With ${t - 2} ${s}, there is room for only ${N(c * (t - 2))}.`], [t + e, `The ${e} ${s} are there already. Take them away.`], [t - 1, `Round up, and take away the ${e} ${s} that are there.`],
  ], `${t - 1} ${X} ${c} = ${N((t - 1) * c)} is not enough, and ${t} ${X} ${c} = ${N(t * c)} is. So ${t} ${s} are needed in all, and ${t} ${M} ${e} = ${r} more.`, { int: true });
};
/** 5.5.4: two inequalities with the same solutions. */
const io: Maker = (rnd) => {
  const v = pick(rnd, LET), { k, c, w, a, div } = re(() => { const k = z(rnd, 2, 9), c = z(rnd, 2, 12), w = pick(rnd, ALL), a = z(rnd, 2, 30), div = rnd() < 0.5; return (k < 0 || rnd() < 0.3) && (div ? k * c : c) + a ? { k, c, w, a, div } : undefined; }), q = k < 0 ? TURN[w] : w, e = div ? k * c : c, t = div ? `${v} ${D} ${P(k)} ${w} ${Z(c)}` : `${po([[k, v]])} ${w} ${Z(k * c)}`, L = "a";
  return xn(rnd, `${t} and ${v} + ${L} ${q} ${Z(e + a)} have the same solutions. Which number is ${L}?`, a, [
    SIGN(a), [e, `That is the end of the solutions, ${v} ${q} ${Z(e)}. Now use the second inequality.`], [e + a + e, `To get ${L}, subtract ${P(e)}. Do not add it.`], [-e - (e + a), `Look at the sign: the first inequality gives ${v} ${q} ${Z(e)}.`], [div ? e + a - c : e + a - k * c, `Solve the first inequality: ${div ? `multiply by ${Z(k)}` : `divide by ${Z(k)}`}.`], [e + a, `That is ${v} + ${L} at the end of the solutions, not ${L}.`],
  ], `The first one gives ${v} ${q} ${Z(e)}. So ${v} + ${L} ${q} ${Z(e + a)} must give this, too: ${Z(e)} + ${L} = ${Z(e + a)}, and ${L} = ${Z(a)}.`, NEG);
};
/** 5.6.1: how many guests, if money must be left? */
const i2: Maker = (rnd) => {
  const [A] = who(rnd), { m, f, g, l, r } = re(() => { const m = 10 * int(rnd, 12, 60), f = int(rnd, 20, 80), g = int(rnd, 6, 19), l = 5 * int(rnd, 2, 10), r = Math.floor((m - f - l) / g); return r >= 6 && r <= 40 && (m - f - l) % g ? { m, f, g, l, r } : undefined; }), F = (x: number) => Math.floor(x / g);
  return xn(rnd, `${A} has ${usd(m)} for a party. The room costs ${usd(f)}, and each guest costs ${usd(g)}. At least ${usd(l)} must be left. What is the greatest number of guests?`, r, [
    [r + 1, `For ${r + 1} guests, only ${usd(m - f - (r + 1) * g)} are left.`], [F(m - f), `At least ${usd(l)} must be left.`], [F(m - l), `The room costs ${usd(f)}, too.`], [F(m), `The room and the ${usd(l)} are missing.`], [F(m - f + l), `The ${usd(l)} must be left. They cannot be spent.`], [r - 1, `${r} guests are possible, too: ${usd(m - f - r * g)} are left.`],
  ], `${m} ${M} ${f} ${M} ${g}n ≥ ${l}, so ${g}n ≤ ${m - f - l}. ${g} ${X} ${r} = ${g * r}, and ${g} ${X} ${r + 1} = ${g * (r + 1)} is too much. The greatest number is ${r}.`, { int: true });
};
/** 5.7.1: the perimeter of a rectangle. */
const i3: Maker = (rnd) => {
  const { d, T, w, r, k } = re(() => { const k = pick(rnd, [1, 1, 2, 3]), d = z(rnd, 2, 12), T = int(rnd, 30, 160), w = pick(rnd, ["<", "≤"] as W[]), r = edge(w, (T - 2 * d) / (2 + 2 * k)); return r > 3 && k * r + d > 2 && (k > 1 || d > 0) && r < 40 ? { d, T, w, r, k } : undefined; }), K = 2 + 2 * k, E = lin(k, "n", d), cut = clean((T - 2 * d) / K);
  return xn(rnd, `A rectangle is n wide and ${E} long. Its perimeter must be ${w === "<" ? `less than ${T}` : `at most ${T}`}. What is the greatest whole number for n?`, r, [
    [r + 1, `For n = ${r + 1}, the perimeter is ${K * (r + 1) + 2 * d}.`], [edge(w, (T - d) / K), "There are two long sides, so the number in the parentheses counts twice."], [edge(w, (T - d) / (1 + k)), "That adds only one width and one length. A rectangle has four sides."], [edge(w, (T + 2 * d) / K), `To clear ${add(2 * d)}, do the opposite.`], [k * r + d, "That is the length. n is the width."], [r - 1, `n = ${r} fits, too: the perimeter is ${K * r + 2 * d}.`],
  ], `2n + 2(${E}) = ${lin(K, "n", 2 * d)}. So ${K}n ${w} ${T - 2 * d}, and n ${w} ${isI(cut * 100) ? N(cut) : `${T - 2 * d} ${D} ${K}`}. The greatest whole number is ${r}.`, { int: true });
};
/** 5.7.2: a missing number in the parentheses. */
const g3: Maker = (rnd) => {
  const { q, p, e, n, b, k } = re(() => { const q = pick(rnd, ALL), p = z(rnd, 2, 7), e = z(rnd, 2, 9), n = z(rnd, 2, 12), b = z(rnd, 2, 12), k = p + e; return Math.abs(k) > 1 && k * n + p * b && n + b ? { q, p, e, n, b, k } : undefined; }), w = k < 0 ? TURN[q] : q, s = k * n + p * b;
  return xn(rnd, `The graph shows the solutions of ${Z(p)}(x + b) ${add(e, "x")} ${w} ${Z(s)}. Which number is b?`, b, [
    SIGN(b), [s - k * n, `b gets the factor ${Z(p)}, too. So divide by it.`], [n + b, `That is x + b at the circle. Take ${Z(n)} away.`], [(s - p * n) / p, `The term ${po([[e, "x"]])} is missing.`], [(s + e * n) / p - n, `To clear ${mul(e, n)}, do the opposite.`], [n, "That is the number at the circle, not b."], [(s - k * n) / k, `b is multiplied by ${Z(p)} only, not by ${Z(k)}.`],
  ], `At the circle, both sides are equal. Put in ${Z(n)}: ${Z(p)}(${Z(n)} + b) ${add(e * n)} = ${Z(s)}. So ${Z(p)}(${Z(n)} + b) = ${Z(s - e * n)}, ${Z(n)} + b = ${Z(n + b)}, and b = ${Z(b)}.`, { ...NEG, pic: ray(rnd, q, n) });
};

export const EXTRA5 = { cw, ww, st, sf, at, sp, cs, wp, pf, ia, ga, so, gl, im, gm, iw, io, go, i2, g2, i3, g3 };
