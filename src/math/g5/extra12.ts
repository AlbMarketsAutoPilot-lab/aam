// Grade 5 Topic 12: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra12.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import type { Thirds } from "../gk/shared";
import { bq, type Maker, sys, wn } from "./build";
import { cm, D, form, re, tq, who, X } from "./shared";
import { fq } from "./frac07";
import { type R, S, two } from "./frac08";
import { A, AA, an, CE, CU, FO, FT, GA, GR, HR, IN, KG, type Kind, KM, LB, LI, ME, MI, ML, MN, NA, OZ, type Pr, P_, PT, QT, t, wf, wfT, YD, part } from "./unit12";

const E1 = "easy" as const, M1 = "medium" as const, H1 = "hard" as const, L = "extra" as const;
const P = (b: Pr["b"], s: Pr["s"]) => P_(b, s, 0, 0);
/** a decimal with up to three places */
const dd = (x: number) => { const y = Math.round(x * 1000); return `${cm(Math.floor(y / 1000))}${y % 1000 ? `.${String(y % 1000).padStart(3, "0").replace(/0+$/, "")}` : ""}`; };
/** dollars */
const usd = (n: number) => `$${cm(n)}`;
const stp = (x: number) => (x >= 1000 ? 100 : x >= 200 ? 10 : 1);

// ======================= the extra hard questions =======================
/** 12.1.1: two pieces, one is longer. Metric and US. */
const L1: Maker = (rnd) => {
  const p = t(P(ME, CE), P(FT, IN)), { n, c, d, x } = re(() => { const n = int(rnd, t(3, 6), t(9, 20)), c = t(5, 1) * int(rnd, 1, t(19, 11)), d = t(10, 2) * int(rnd, t(3, 3), t(14, 15)) + (c % 2), x = n * p.f + c; return (x + d) % 2 === 0 && d < x / 2 ? { n, c, d, x } : undefined; }), r = (x + d) / 2;
  return wn(rnd, L, `A ribbon is ${AA([n, p.b], [c, p.s])} long. ${who(rnd)} cuts it into two pieces. One piece is ${A(d, p.s)} longer than the other one. ${form(rnd, `How long is the longer piece, in ${p.s.p}?`, `How many ${p.s.p} long is the longer piece?`)}`, r, [
    [x / 2, "Then both pieces would have the same length."], [(x - d) / 2, "That is the shorter piece."], [x - d, `Those are two short pieces together.`], [x / 2 + d, `Half of the ribbon and ${d} more: then both pieces together are too long.`], [Math.floor((n * wf(p) + c + d) / 2), wfT(p)], [x, "That is the whole ribbon."],
  ], `${cm(n)} ${X} ${p.f} + ${c} = ${cm(x)}. Without the extra ${d} there are two equal pieces: ${cm(x)} − ${d} = ${cm(x - d)}, and ${cm(x - d)} ${D} 2 = ${cm((x - d) / 2)}. The longer piece: ${cm((x - d) / 2)} + ${d} = ${cm(r)}.`, { u: t(10, 1) });
};
/** 12.1.2: two boards, one longer; the answer is a mixed number. Metric and US. */
const L2: Maker = (rnd) => {
  const p = t(P(ME, CE), pick(rnd, [P(FT, IN), P(FT, IN), P(YD, IN)])), { r, c, a } = re((): { r: R; c: number; a: R } | undefined => { const w = int(rnd, 1, t(3, 6)), [m, n] = part(rnd, p.f), r: R = [w * n + m, n], c = t(5, 1) * int(rnd, t(2, 2), t(14, p.f === 12 ? 11 : 30)), a: R = [(2 * r[0] * p.f) / n + c, p.f]; return c !== 50 && (m * p.f) / n !== c && a[0] % p.f ? { r, c, a } : undefined; }), q = (k: number, e = 0): R => [(k * r[0] * p.f) / r[1] + e, p.f];
  return fq(rnd, L, `A board is ${NA(r, p.b)} long. A second board is ${A(c, p.s)} longer. ${form(rnd, `How long are both boards together, in ${p.b.p}?`, `What is the total length of the two boards, in ${p.b.p}?`)}`, a, [
    [q(1, c), "That is the second board only."], [q(2), `The second board is ${A(c, p.s)} longer.`], [q(2, 2 * c), "Only one of the two boards is longer."], [[a[0] - c + 0, p.f], `The extra ${A(c, p.s)} are missing.`], [[2 * r[0] * wf(p) + c * r[1], wf(p) * r[1]], wfT(p)], [[2 * r[0] + c * r[1], r[1]], `${A(c, p.s)} are not ${c} ${p.b.p}.`],
  ], `${A(c, p.s)} ${c === 1 ? "is" : "are"} ${S([c, p.f])} of ${an(p.b)}. Two boards of ${S(r)} are ${S([2 * r[0], r[1]])}, and ${S([2 * r[0], r[1]])} + ${S([c, p.f])} = ${S(a)}.`);
};
/** 12.2.1: pour until both have the same. Metric and US. */
const V1: Maker = (rnd) => {
  const p = t(P(LI, ML), pick(rnd, [P(GA, PT), P(QT, CU), P(GA, CU)])), { a, b, c, e, x, y } = re(() => { const a = int(rnd, 4, 12), b = int(rnd, 2, a - 1), c = t(50, 1) * int(rnd, 1, t(19, p.f - 1)), e = t(50, 1) * int(rnd, 1, t(19, p.f - 1)), x = a * p.f + c, y = b * p.f + e; return x > y + 3 && (x - y) % 2 === 0 && c !== e ? { a, b, c, e, x, y } : undefined; }), r = (x - y) / 2, [n, m] = two(rnd);
  return wn(rnd, L, `${n} has ${AA([a, p.b], [c, p.s])} of juice, and ${m} has ${AA([b, p.b], [e, p.s])}. ${form(rnd, `How many ${p.s.p} must ${n} give to ${m}, so that both have the same?`, `${n} pours some of it into ${m}'s jug. Then both have the same. How many ${p.s.p} does ${n} pour?`)}`, r, [
    [x - y, `Then ${m} would have more than ${n}: what ${n} gives away, ${m} gets.`], [(x + y) / 2, "That is what each of them has at the end."], [Math.round(((a - b) * p.f) / 2), `Look at the ${p.s.p}, too, not only at the ${p.b.p}.`], [Math.round(Math.abs((a - b) * wf(p) + c - e) / 2), wfT(p)], [x + y, "That is all the juice."],
  ], `${cm(x)} and ${cm(y)} ${p.s.p}: the difference is ${cm(x - y)}. Half of it goes to ${m}: ${cm(x - y)} ${D} 2 = ${cm(r)}.`, { u: t(r >= 400 ? 100 : 50, 1) });
};
/** 12.2.2: what is left goes into glasses. Metric and US. */
const V2: Maker = (rnd) => {
  const p = t(P(LI, ML), P(GA, CU)), { T, k, r, g, x } = re((): { T: number; k: number; r: R; g: number; x: number } | undefined => { const T = int(rnd, t(5, 3), t(12, 8)), k = int(rnd, 3, 8), r = pick(rnd, t<R[]>([[1, 2], [3, 4], [1, 4], [4, 5], [3, 5], [7, 10], [5, 4]], [[1, 2], [3, 4], [1, 4], [3, 8], [5, 8]])), g = pick(rnd, t([150, 200, 250, 300], [1, 2])), l = T * p.f - (k * r[0] * p.f) / r[1], x = l / g; return Number.isInteger(x) && x >= 6 && x <= 50 ? { T, k, r, g, x } : undefined; }), b = (r[0] * p.f) / r[1];
  return wn(rnd, L, `A barrel holds ${A(T, p.b)} of water. ${who(rnd)} fills ${k} bottles with ${NA(r, p.b)} each. ${form(rnd, `How many glasses of ${A(g, p.s)} can be filled with the rest?`, `The rest goes into glasses of ${A(g, p.s)}. How many glasses does it fill?`)}`, x, [
    [(T * p.f) / g, "That forgets the water in the bottles."], [(k * b) / g, "That is the water in the bottles, not the rest."], [(T * p.f - b) / g, `That takes away 1 bottle only. There are ${k}.`], [T * p.f - k * b, `Those are the ${p.s.p} that are left. Put them into glasses.`], [(T * wf(p) - (k * r[0] * wf(p)) / r[1]) / g, wfT(p)],
  ], `The bottles take ${k} ${X} ${S(r)} = ${S([k * r[0], r[1]])} ${p.b.p}, or ${cm(k * b)} ${p.s.p}. Left: ${cm(T * p.f)} − ${cm(k * b)} = ${cm(T * p.f - k * b)}, and ${cm(T * p.f - k * b)} ${D} ${g} = ${x}.`, { u: 1 });
};
/** 12.3.1: books in a box. Metric and US. */
const W1: Maker = (rnd) => {
  const p = t(P(KG, GR), P(LB, OZ)), { n, y, e, x } = re(() => { const n = pick(rnd, [4, 5, 6, 8, 10, 12]), y = t(50, 1) * int(rnd, t(4, 9), t(15, 30)), e = n * t(50, 1) * int(rnd, t(1, 1), t(2, 4)), x = n * y + e; return x % p.f && e < 1.5 * y && e >= t(150, 6) && x < t(12000, 400) ? { n, y, e, x } : undefined; }), amt = AA([Math.floor(x / p.f), p.b], [x % p.f, p.s]), hv = t("has a mass of", "weighs");
  return wn(rnd, L, `A box with ${n} equal books ${hv} ${amt}. The empty box ${hv} ${A(e, p.s)}. ${t(`What is the mass of one book, in grams?`, `How many ounces does one book weigh?`)}`, y, [
    [x / n, "The box is still in it. Subtract it first."], [(x + e) / n, "The box must be subtracted, not added."], [x - e, "Those are all the books together."], [(Math.floor(x / p.f) * wf(p) + (x % p.f) - e) / n, wfT(p)], [e / n, "That shares the empty box, not the books."],
  ], `${amt} is ${cm(x)} ${p.s.p}. The books: ${cm(x)} − ${cm(e)} = ${cm(x - e)}. One book: ${cm(x - e)} ${D} ${n} = ${cm(y)}.`, { u: t(y >= 400 ? 50 : 10, 1) });
};
/** 12.3.2: a part of the mass is the crate. Metric and US. */
const W2: Maker = (rnd) => {
  const p = t(P(KG, GR), P(LB, OZ)), { r, n, x } = re((): { r: R; n: number; x: number } | undefined => { const w = int(rnd, t(2, 3), t(9, 12)), [m, d] = part(rnd, p.f), r: R = [w * d + m, d], n = pick(rnd, [3, 4, 5, 6, 8, 10]), x = (r[0] * p.f) / d; return x % n === 0 && (!sys.us || x / n > 5) ? { r, n, x } : undefined; }), a = x - x / n, f = pick(rnd, ["apples", "pears", "potatoes", "carrots"]);
  return wn(rnd, L, `A crate of ${f} ${t("has a mass of", "weighs")} ${NA(r, p.b)}. 1/${n} of this is the crate itself. ${form(rnd, `How many ${p.s.p} of ${f} are in the crate?`, `What ${t("mass do", "weight do")} the ${f} have, in ${p.s.p}?`)}`, a, [
    [x / n, `That is the crate, not the ${f}.`], [x, `That is the crate together with the ${f}.`], [x + x / n, "The crate must be subtracted, not added."], [x - n, `1/${n} of the ${t("mass", "weight")} is not ${n} ${p.s.p}.`], [(r[0] * wf(p)) / r[1] - (r[0] * wf(p)) / r[1] / n, wfT(p)], [Math.floor(r[0] / r[1]) * p.f - x / n, `That leaves out the part after ${A(Math.floor(r[0] / r[1]), p.b)}.`],
  ], `${NA(r, p.b)} is ${cm(x)} ${p.s.p}. The crate: ${cm(x)} ${D} ${n} = ${cm(x / n)}. The ${f}: ${cm(x)} − ${cm(x / n)} = ${cm(a)}.`, { u: t(100, 1) });
};
/** 12.4.1: around a rectangle whose width is told by the difference. Metric and US. */
const l1: Maker = (rnd) => {
  const p = t(P(ME, CE), pick(rnd, [P(FT, IN), P(YD, IN)])), { n, c, d, x } = re(() => { const n = int(rnd, 2, t(6, p.f === 12 ? 12 : 4)), c = t(5, 1) * int(rnd, 1, t(19, p.f - 1)), x = n * p.f + c, d = t(5, 1) * int(rnd, t(4, 3), t(30, 20)); return d < 0.6 * x && d !== c ? { n, c, d, x } : undefined; }), r = 2 * (2 * x - d), th = pick(rnd, ["rug", "flag", "banner", "flower bed"]);
  return wn(rnd, L, `A ${th} is a rectangle. It is ${AA([n, p.b], [c, p.s])} long, and its width is ${A(d, p.s)} less. ${form(rnd, `What is its perimeter, in ${p.s.p}?`, `How many ${p.s.p} is it all the way around?`)}`, r, [
    [2 * x - d, "That is one long side and one short side. There are two of each."], [4 * x, "That is a square. The width is less."], [2 * (2 * x + d), `The width is ${d} ${p.s.p} less, not more.`], [2 * (x + d), `${d} is the difference, not the width.`], [4 * x - d, "Both short sides are shorter, not only one."], [2 * (2 * (n * wf(p) + c) - d), wfT(p)],
  ], `The length is ${cm(x)} ${p.s.p}, and the width is ${cm(x)} − ${d} = ${cm(x - d)}. Around: 2 ${X} (${cm(x)} + ${cm(x - d)}) = ${cm(r)}.`, { u: t(10, r > 200 ? 10 : 2) });
};
/** 12.4.2: there and back on five days. Metric and US. */
const l2: Maker = (rnd) => {
  const p = t(P(KM, ME), P(MI, YD)), { a, y } = re(() => { const a = t(0.05, 0.25) * int(rnd, t(8, 2), t(46, 9)), y = t(100, 440) * int(rnd, t(20, 6), t(200, 70)); return Math.abs(a - Math.round(a)) > 0.01 && 10 * a * p.f - y >= t(300, 440) && 10 * a * p.f - y < 0.8 * y ? { a, y } : undefined; }), r = 10 * a - y / p.f, [n, m] = two(rnd), nn = (k: number) => a * k - y / p.f;
  return bq(rnd, L, `${n} walks ${dd(a)} ${p.b.p} to school and the same way back, on 5 days a week. ${m} walks ${A(y, p.s)} in a week. How many more ${p.b.p} does ${n} walk?`, r, dd, [
    [nn(5), "That counts the way to school only. The way back is missing."], [nn(2), "That is for 1 day only. There are 5 days."], [10 * a, `That is ${n}'s whole way.`], [y / p.f, `That is ${m}'s way.`], [10 * a + y / p.f, "That adds the two ways. Find the difference."], [Math.abs(nn(7)), "There and back on 5 days are 10 ways, not 7."],
  ], `${n}: 2 ${X} 5 = 10 times ${dd(a)} is ${dd(10 * a)} ${p.b.p}. ${m}: ${cm(y)} ${D} ${cm(p.f)} = ${dd(y / p.f)}. ${dd(10 * a)} − ${dd(y / p.f)} = ${dd(r)}.`, (k) => [r + k * t(0.1, 0.25), `That is ${dd(Math.abs(k) * t(0.1, 0.25))} too ${k > 0 ? "much" : "little"}: check your work.`]);
};
/** 12.5.1: two faucets together. Metric and US. */
const v1: Maker = (rnd) => {
  const p = t(P(LI, ML), P(GA, QT)), { T, a, b, r } = re(() => { const T = int(rnd, t(12, 5), t(40, 18)) * t(3, 3), a = t(500, 1) * int(rnd, 3, t(13, 9)), b = t(500, 1) * int(rnd, 3, t(13, 9)), r = (T * p.f) / (a + b); return Number.isInteger(r) && a !== b && r > 3 ? { T, a, b, r } : undefined; });
  return wn(rnd, L, `A bathtub holds ${A(T, p.b)}. From the cold faucet come ${A(a, p.s)} of water each minute, and from the hot faucet ${A(b, p.s)}. ${form(rnd, "Both are open. After how many minutes is the tub full?", "How many minutes does it take to fill the tub with both faucets open?")}`, r, [
    [(T * p.f) / a, "That is with the cold faucet only."], [(T * p.f) / b, "That is with the hot faucet only."], [(T * p.f) / Math.abs(a - b), "Both faucets fill the tub. Add what they bring."], [Math.round((T * p.f) / a + (T * p.f) / b), "With both faucets open it goes faster, not slower."], [(T * wf(p)) / (a + b), wfT(p)], [r * 2, "Both faucets run at the same time. Do not take the time twice."],
  ], `Each minute ${cm(a)} + ${cm(b)} = ${cm(a + b)} ${p.s.p} come in. The tub holds ${cm(T * p.f)} ${p.s.p}: ${cm(T * p.f)} ${D} ${cm(a + b)} = ${r}.`, { u: 1 });
};
/** 12.5.2: whole bottles for a class. Metric and US. */
const v2: Maker = (rnd) => {
  const { p, b, g, k } = re(() => { const [p, b] = pick(rnd, t([[P(LI, ML), 1.5], [P(LI, ML), 1.25], [P(LI, ML), 0.75], [P(LI, ML), 2.5]] as [Pr, number][], [[P(QT, FO), 1.5], [P(GA, FO), 0.5], [P(QT, FO), 2.5], [P(GA, FO), 0.75]] as [Pr, number][])), g = pick(rnd, t([150, 200, 250, 300, 350], [6, 8, 9, 10, 12])), k = int(rnd, 14, 36), x = (k * g) / (b * p.f); return x % 1 && x > 3 && x < 16 ? { p, b, g, k } : undefined; }), T = k * g, one_ = b * p.f, r = Math.ceil(T / one_);
  return wn(rnd, L, `Each of ${k} children gets ${A(g, p.s)} of juice. The juice comes in bottles of ${dd(b)} ${p.b.p}. ${form(rnd, "How many bottles are needed?", "How many bottles must the teacher buy?")}`, r, [
    [r - 1, `${r - 1} bottles hold ${cm((r - 1) * one_)} ${p.s.p}. The children need ${cm(T)}.`], [r + 1, `${r} bottles are enough.`], [k, "That is one bottle for each child."], [Math.ceil(T / (b * wf(p))), wfT(p)], [Math.ceil(T / p.f), `That is the number of ${p.b.p}. A bottle does not hold 1 ${p.b.s}.`], [Math.floor(one_ / g), "That is how many children get juice from 1 bottle."],
  ], `The children need ${k} ${X} ${g} = ${cm(T)} ${p.s.p}. A bottle holds ${cm(one_)}. ${r - 1} bottles hold ${cm((r - 1) * one_)}, and ${r} bottles hold ${cm(r * one_)}.`, { u: 1 });
};
/** 12.6.1: one thing is several times as heavy as the other. Metric and US. */
const w1: Maker = (rnd) => {
  const p = t(P(KG, GR), P(LB, OZ)), { n, y, x } = re(() => { const n = int(rnd, 3, 9), y = t(10, 1) * int(rnd, t(15, 6), t(45, 18)), x = (n + 1) * y; return x % p.f && x > p.f ? { n, y, x } : undefined; }), [g, s] = pick(rnd, [["melon", "mango"], ["pumpkin", "turnip"], ["pineapple", "peach"], ["cabbage", "beet"]]), amt = AA([Math.floor(x / p.f), p.b], [x % p.f, p.s]), r = n * y;
  return wn(rnd, L, `A ${g} is ${n} times as heavy as a ${s}. Together they ${t("have a mass of", "weigh")} ${amt}. ${t(`What is the mass of the ${g}, in grams?`, `How many ounces does the ${g} weigh?`)}`, r, [
    [y, `That is the ${s}.`], [x, `That is the ${g} and the ${s} together.`], [Math.round(x / n), `The ${g} is ${n} equal parts, and the ${s} is one more. Divide by ${n + 1}.`], [x - Math.round(x / n), `There are ${n + 1} equal parts, not ${n}.`], [x - n, `"${n} times as heavy" does not mean ${n} ${p.s.p} more.`], [Math.round((Math.floor(x / p.f) * wf(p) + (x % p.f)) * (n / (n + 1))), wfT(p)], [(n - 1) * y, `That is ${n - 1} times the ${s}.`],
  ], `${amt} is ${cm(x)} ${p.s.p}. These are ${n} + 1 = ${n + 1} equal parts: ${cm(x)} ${D} ${n + 1} = ${cm(y)}. The ${g}: ${n} ${X} ${cm(y)} = ${cm(r)}.`, { u: t(r > 600 ? 50 : 10, 1) });
};
/** 12.6.2: the empty jar. Metric and US. */
const w2: Maker = (rnd) => {
  const p = t(P(KG, GR), P(LB, OZ)), { e, h } = re(() => { const e = t(10, 2) * int(rnd, t(12, 3), t(45, 8)), h = t(10, 2) * int(rnd, t(20, 4), t(75, 16)); return e !== h && (e + 2 * h) % p.f && (e + h) % p.f && e + 2 * h > p.f ? { e, h } : undefined; }), a = (e + 2 * h) / p.f, b = (e + h) / p.f, is = t("has a mass of", "weighs"), N = (x: number) => `${dd(x)} ${p.b.p}`;
  return wn(rnd, L, `A jar full of honey ${is} ${N(a)}. When half of the honey is gone, it ${is} ${N(b)}. ${t("What is the mass of the empty jar, in grams?", "How many ounces does the empty jar weigh?")}`, e, [
    [h, "That is half of the honey."], [2 * h, "That is all the honey in the full jar."], [e + h, "There is still honey in the jar."], [Math.round((e + 2 * h) / 2), "Only the honey is halved, not the jar."], [e + 2 * h, "That is the full jar."], [Math.abs(h - e) || 2 * e, "Take the other half of the honey away from the jar that is half full."],
  ], `Half of the honey: ${dd(a)} − ${dd(b)} = ${dd(a - b)} ${p.b.p}. Without the other half: ${dd(b)} − ${dd(a - b)} = ${dd(e / p.f)}, and that is ${A(e, p.s)}. The answer is ${cm(e)}.`.replace(" The answer is " + cm(e) + ".", ""), { u: t(10, 1) });
};
/** 12.7.1: one break less than lessons. */
const tm: Maker = (rnd) => {
  const p = P(HR, MN), { n, r, l, b } = re((): { n: number; r: R; l: number; b: number } | undefined => { const n = int(rnd, 3, 7), r = pick(rnd, [[1, 2], [3, 4], [2, 3], [5, 6], [7, 12], [5, 12], [5, 4], [4, 3], [4, 5]] as R[]), l = (r[0] * 60) / r[1], b = pick(rnd, [5, 10, 15, 20]); return b < l ? { n, r, l, b } : undefined; }), a = n * l + (n - 1) * b, [W, w] = pick(rnd, [["lessons", "lesson"], ["games", "game"], ["shows", "show"]]);
  return wn(rnd, L, `There are ${n} ${W} one after another. Each ${w} takes ${NA(r, HR)}, and between two ${W} there is always a break of ${A(b, MN)}. ${form(rnd, `How many minutes is it from the start of the first ${w} to the end of the last one?`, `How many minutes does it all take, from the first ${w} to the end of the last one?`)}`, a, [
    [n * (l + b), `After the last ${w} there is no break. There are only ${n - 1} breaks.`], [n * l, "The breaks are missing."], [n * l + b, `There are ${n - 1} breaks, not only 1.`], [(n - 1) * (l + b), `That leaves out the last ${w}.`], [(n * r[0] * 100) / r[1] + (n - 1) * b, "1 hour is 60 minutes, not 100."], [n * l + (n - 2) * b, `Between ${n} ${W} there are ${n - 1} breaks.`],
  ], `${NA(r, p.b)} is ${A(l, MN)}: ${n} ${X} ${l} = ${n * l}. Between ${n} ${W} there are ${n - 1} breaks: ${n - 1} ${X} ${b} = ${(n - 1) * b}. ${n * l} + ${(n - 1) * b} = ${a}.`, { u: 5 });
};
/** 12.8.1: whole cans of paint and their price. Metric and US. */
const sa: Maker = (rnd) => {
  const p = t(P(LI, ML), P(GA, QT)), { k, a, c, b, e } = re(() => { const k = int(rnd, 3, 9), a = int(rnd, 1, 3), c = t(50, 1) * int(rnd, 1, t(19, 3)), b = pick(rnd, [2, 3, 5]), e = b * int(rnd, t(5, 11), t(9, 16)) + int(rnd, 0, 4), x = (k * (a * p.f + c)) / (b * p.f); return x % 1 && x > 2 && x < 12 ? { k, a, c, b, e } : undefined; }), x = k * (a * p.f + c), n = Math.ceil(x / (b * p.f)), r = n * e;
  return wn(rnd, L, `Each of ${k} rooms needs ${AA([a, p.b], [c, p.s])} of paint. The paint comes in cans of ${A(b, p.b)}, for ${usd(e)} each. ${form(rnd, "How much does the paint for all the rooms cost?", "How much must be paid for the cans?")}`, r, [
    [(n - 1) * e, `${n - 1} cans hold ${A((n - 1) * b, p.b)}. That is not enough.`], [(n + 1) * e, `${n} cans are enough.`], [k * e, "That is one can for each room."], [Math.ceil((a * p.f + c) / (b * p.f)) * k * e, "One can may be used in two rooms. Add all the paint first."], [Math.ceil((k * a) / b) * e, `That leaves out the ${A(c, p.s)} for each room.`], [b * n * e, `${usd(e)} is the price of a can, not of 1 ${p.b.s}.`],
  ], `The rooms need ${k} ${X} ${cm(a * p.f + c)} = ${cm(x)} ${p.s.p}. A can holds ${cm(b * p.f)}. So ${n - 1} cans are too few, and ${n} are enough: ${n} ${X} ${e} = ${r}.`, { f: usd, u: e });
};
/** 12.8.2: how much a machine packs in some hours. Metric and US. */
const sb: Maker = (rnd) => {
  const p = t(P(KG, GR), P(LB, OZ)), { g, s, h, n } = re(() => { const g = pick(rnd, t([125, 200, 250, 400, 500, 750], [4, 6, 8, 10, 12])), s = pick(rnd, [5, 6, 8, 9, 10, 12, 15, 20]), h = int(rnd, 1, 4), n = (3600 * h) / s; return (n * g) % p.f === 0 ? { g, s, h, n } : undefined; }), r = (n * g) / p.f, of = pick(rnd, ["oats", "lentils", "popcorn", "raisins"]);
  return wn(rnd, L, `A machine fills a bag with ${A(g, p.s)} of ${of} every ${s} seconds. ${form(rnd, `How many ${p.b.p} of ${of} does it pack in ${A(h, HR)}?`, `It runs for ${A(h, HR)}. How many ${p.b.p} of ${of} does it pack?`)}`, r, [
    [r / 60, `That is for ${h} minute${h > 1 ? "s" : ""}, not for ${A(h, HR)}.`], [n, "That is the number of bags."], [(h * 60 * s * g) / p.f, `A bag comes every ${s} seconds, not ${s} bags each minute.`], [r / h === r ? 2 * r : r / h, h > 1 ? "That is for 1 hour only." : "That is for 2 hours."], [(n * g) / wf(p), wfT(p)], [(6000 * h * g) / s / p.f, "1 minute is 60 seconds, not 100."],
  ], `${A(h, HR)} ${h > 1 ? "are" : "is"} ${cm(h * 3600)} seconds: ${cm(h * 3600)} ${D} ${s} = ${cm(n)} bags. ${cm(n)} ${X} ${g} = ${cm(n * g)} ${p.s.p}, and ${cm(n * g)} ${D} ${cm(p.f)} = ${cm(r)}.`, { u: stp(r) });
};
/** 12.9.1: equal spaces, also at both ends. Metric and US. */
const sc: Maker = (rnd) => {
  const p = t(P(ME, CE), P(FT, IN)), { k, w, s, x } = re(() => { const k = int(rnd, 3, 8), w = int(rnd, t(20, 9), t(60, 24)), s = int(rnd, t(8, 4), t(35, 14)), x = k * w + (k + 1) * s; return x % p.f && w !== s && x > 2 * p.f ? { k, w, s, x } : undefined; }), amt = AA([Math.floor(x / p.f), p.b], [x % p.f, p.s]), rest = x - k * w;
  return wn(rnd, L, `A wall is ${amt} long. ${k} pictures, each ${A(w, p.s)} wide, hang in a row on it. All the spaces are equal: between the pictures and at both ends. How many ${p.s.p} wide is each space?`, s, [
    [Math.round(rest / k), `${k} pictures have ${k + 1} spaces: one more, because there is a space at both ends.`], [Math.round(rest / (k - 1)), `Those are only the spaces between the pictures. There is one at each end, too.`], [rest, "Those are all the spaces together."], [Math.round(x / (k + 1)), "Take away the pictures before you divide."], [Math.round((x - w) / (k + 1)), `There are ${k} pictures, not only 1.`], [Math.round(rest / 2), "There are spaces between the pictures, too, not only at the ends."],
  ], `The wall is ${cm(x)} ${p.s.p} long. The pictures take ${k} ${X} ${w} = ${cm(k * w)}, and ${cm(rest)} are left. ${k} pictures have ${k + 1} spaces: ${cm(rest)} ${D} ${k + 1} = ${s}.`, { u: 1 });
};
export const EXTRA12 = { L1, L2, V1, V2, W1, W2, l1, l2, v1, v2, w1, w2, tm, sa, sb, sc };

// ======================= the levels' own third questions =======================
const main = (rnd: Rnd, k: Kind): Pr => (k === "L" ? t(pick(rnd, [P(ME, CE), P(KM, ME)]), pick(rnd, [P(FT, IN), P(YD, IN)])) : k === "V" ? t(P(LI, ML), pick(rnd, [P(GA, CU), P(GA, PT), P(CU, FO), P(QT, FO)])) : t(P(KG, GR), P(LB, OZ)));
/** 3 kilograms 40 grams = 3,040 grams: a small rest needs its zeros */
const wSame = (k: Kind): Maker => (rnd) => {
  const p = main(rnd, k), n = int(rnd, 2, t(12, 9)), c = t(p.f === 100 ? int(rnd, 2, 9) : pick(rnd, [5, 8, 20, 25, 40, 45, 60, 75, 80, 90]), int(rnd, 1, p.f - 1)), x = n * p.f + c, show = (v: number) => A(v, p.s);
  return bq(rnd, M1, form(rnd, `Which amount equals ${AA([n, p.b], [c, p.s])}?`, `What is another way to write ${AA([n, p.b], [c, p.s])}?`), x, show, [
    [Number(`${n}${c}`), `Do not write ${n} and ${c} side by side. 1 ${p.b.s} is ${A(p.f, p.s)}.`], [n * wf(p) + c, wfT(p)], [n * p.f + c * 10, sys.us ? `The ${A(c, p.s)} do not change.` : `The ${c} ${p.s.p} are not ${cm(c * 10)}. Put the zeros in the right place.`], [n + c, "That adds two different units."], [n * p.f, `The ${A(c, p.s)} are missing.`], [(n + 1) * p.f + c, `That is 1 ${p.b.s} too much.`],
  ], `${A(n, p.b)} ${n === 1 ? "is" : "are"} ${A(n * p.f, p.s)}: ${cm(n * p.f)} + ${c} = ${cm(x)}.`, (j) => [x + j * t(10, 1), `That is ${A(Math.abs(j) * t(10, 1), p.s)} too ${j > 0 ? "much" : "little"}: check your work.`]);
};
/** how much is missing to a whole number of big units */
const wGap = (k: Kind): Maker => (rnd) => {
  const p = main(rnd, k), { N, n, c } = re(() => { const N = int(rnd, 4, 12), n = N - int(rnd, 1, 3), c = t(p.f >= 1000 ? 50 : 5, 1) * int(rnd, 1, t(19, p.f - 1)); return n > 0 && c * 2 !== p.f ? { N, n, c } : undefined; }), r = N * p.f - n * p.f - c, q = k === "L" ? [`A ${p.b === KM ? "trail is to be" : "kite string should be"} ${A(N, p.b)} long. ${AA([n, p.b], [c, p.s])} of it ${p.b === KM ? "are built" : "are there"} already.`, "missing"] : k === "V" ? [`A ${p.b === CU ? "pitcher" : "tub"} holds ${A(N, p.b)}. There ${n > 1 ? "are" : "is"} ${AA([n, p.b], [c, p.s])} of water in it.`, "still missing until it is full"] : [`${who(rnd)} needs ${A(N, p.b)} of flour for a bakery and has ${AA([n, p.b], [c, p.s])}.`, "still missing"];
  return wn(rnd, M1, `${q[0]} How many ${p.s.p} are ${q[1]}?`, r, [
    [(N - n) * p.f + c, `The ${A(c, p.s)} are there already. Subtract them.`], [(N - n) * p.f, `${A(c, p.s)} ${c === 1 ? "is" : "are"} there, too.`], [Math.abs((N - n) * wf(p) - c), wfT(p)], [n * p.f + c, "That is what is there already."], [p.f - c, N - n > 1 ? `That is only what is missing to ${A(n + 1, p.b)}.` : "Check the whole units again, too."], [N * p.f, `That is all of the ${A(N, p.b)}.`],
  ], `${A(N, p.b)} are ${cm(N * p.f)} ${p.s.p}, and ${AA([n, p.b], [c, p.s])} ${n === 1 ? "is" : "are"} ${cm(n * p.f + c)}. ${cm(N * p.f)} − ${cm(n * p.f + c)} = ${cm(r)}.`, { u: t(10, 1) });
};
/** how many small packs make up a whole number of big units */
const wFill = (k: "V" | "W"): Maker => (rnd) => {
  const p = k === "V" ? t(P(LI, ML), pick(rnd, [P(GA, CU), P(QT, FO), P(CU, FO)])) : t(P(KG, GR), P(LB, OZ)), { n, g } = re(() => { const n = int(rnd, 2, 12), g = pick(rnd, t([50, 100, 125, 200, 250, 500], [2, 4, 6, 8])), x = (n * p.f) / g; return g < p.f && Number.isInteger(x) && x > 5 && x < 100 ? { n, g } : undefined; }), r = (n * p.f) / g;
  const q = k === "V" ? form(rnd, `How many glasses of ${A(g, p.s)} can you fill from ${A(n, p.b)} of juice?`, `${who(rnd)} pours ${A(n, p.b)} of juice into glasses of ${A(g, p.s)}. How many glasses are that?`) : form(rnd, `How many bags of ${A(g, p.s)} can you fill from ${A(n, p.b)} of nuts?`, `${who(rnd)} packs ${A(n, p.b)} of nuts into bags of ${A(g, p.s)}. How many bags are that?`);
  return wn(rnd, E1, q.replace("glasses are that", "glasses does that make").replace("bags are that", "bags does that make"), r, [[p.f / g, `That is for 1 ${p.b.s} only.`], [(n * wf(p)) / g, wfT(p)], [(n * p.f) / 1, `That is the number of ${p.s.p}.`], [p.f / g + n, `Each ${p.b.s} gives the same number: multiply by ${n}, do not add.`], [(n + 1) * (p.f / g), `That is for ${A(n + 1, p.b)}.`], [(n - 1) * (p.f / g), `That is for ${A(n - 1, p.b)}.`]], `${A(n, p.b)} ${n === 1 ? "is" : "are"} ${cm(n * p.f)} ${p.s.p}, and ${cm(n * p.f)} ${D} ${g} = ${r}.`, { u: 1 });
};
/** several equal small ones: how many big units together? */
const vAll: Maker = (rnd) => {
  const p = t(P(LI, ML), pick(rnd, [P(GA, QT), P(GA, CU), P(QT, CU), P(CU, FO)])), { m, g } = re(() => { const m = int(rnd, 4, 40), g = t(50, 1) * int(rnd, t(2, 2), t(18, 6)), x = (m * g) / p.f; return Number.isInteger(x) && x > 2 && x < 30 && g % p.f ? { m, g } : undefined; }), r = (m * g) / p.f, a = p.s === QT ? "pots" : "mugs";
  return wn(rnd, E1, `${m} ${a} hold ${A(g, p.s)} of soup each. ${form(rnd, `How many ${p.b.p} are that together?`, `What do they hold together, in ${p.b.p}?`)}`.replace("are that together", "is that together"), r, [[m * g, `That is the total in ${p.s.p}. Change it into ${p.b.p}.`], [(m * g) / wf(p), wfT(p)], [m, `That is the number of ${a}.`], [r * 10, "That is 10 times too many."], [Math.round((m + g) / 2), "Multiply, then change the unit."]], `${m} ${X} ${cm(g)} = ${cm(m * g)} ${p.s.p}, and ${cm(m * g)} ${D} ${cm(p.f)} = ${r}.`, { u: 1 });
};
/** between two fractions of a unit */
const xBet = (k: "V" | "W"): Maker => (rnd) => {
  const p = k === "V" ? t(P(LI, ML), pick(rnd, [P(GA, CU), P(QT, FO)])) : t(pick(rnd, [P(KG, GR)]), pick(rnd, [P(LB, OZ), P({ ...LB, s: "ton", p: "tons", ab: "T", v: 32000 }, LB)])), F = t([[1, 4], [1, 2], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10]], [[1, 4], [1, 2], [3, 4], [1, 8], [3, 8], [5, 8], [7, 8]]) as R[], v = (r: R) => (r[0] * p.f) / r[1], st = p.f >= 1000 ? 10 : 1;
  const { a, b, x } = re(() => { const a = pick(rnd, F), b = pick(rnd, F), d = v(b) - v(a); return d > 2 * st && d <= p.f / 2 ? { a, b, x: v(a) + st * int(rnd, 1, d / st - 1) } : undefined; }), lo = v(a), hi = v(b), near = (j: number): [number, string] => { const y = j > 0 ? hi + st * int(rnd, 1, Math.max(1, Math.round((p.f - hi) / st) + 3)) : lo - st * int(rnd, 1, Math.max(1, Math.floor(lo / st) - 1)); return [y > 0 && !(y >= lo && y <= hi) ? y : -1, j > 0 ? `That is more than ${NA(b, p.b)}.` : `That is less than ${NA(a, p.b)}.`]; };
  const W = k === "V" ? "volume" : t("mass", "weight"), c: [number, string][] = [1, 1, 1, -1, -1, -1].map(near);
  return bq(rnd, E1, `Which ${W} is more than ${NA(a, p.b)} but less than ${NA(b, p.b)}?`, x, (y) => A(y, p.s), c, `${NA(a, p.b)} is ${A(lo, p.s)}, and ${NA(b, p.b)} is ${A(hi, p.s)}.`, (j) => (j > 0 ? [hi + j * st, `That is more than ${NA(b, p.b)}.`] : lo + j * st > 0 ? [lo + j * st, `That is less than ${NA(a, p.b)}.`] : undefined));
};
const V2M: Maker = (rnd) => {
  const p = t(P(LI, ML), pick(rnd, [P(GA, CU), P(QT, FO), P(GA, PT)])), { r, c, x } = re((): { r: R; c: number; x: number } | undefined => { const w = int(rnd, 1, 6), [m, n] = part(rnd, p.f), r: R = [w * n + m, n], c = t(50, 1) * int(rnd, 2, t(18, 9)); return (m * p.f) / n !== c ? { r, c, x: (r[0] * p.f) / n } : undefined; }), up = rnd() < 0.5, a = up ? x + c : x - c, w = Math.floor(r[0] / r[1]);
  return wn(rnd, M1, `There ${w > 1 || r[0] !== r[1] ? "are" : "is"} ${NA(r, p.b)} of water in a pot. ${up ? `${who(rnd)} pours in ${A(c, p.s)} more.` : `${who(rnd)} takes out ${A(c, p.s)}.`} How many ${p.s.p} are in the pot now?`, a, [[up ? x - c : x + c, up ? "More water comes in: add." : "Water is taken out: subtract."], [x, "That is the water before."], [up ? w * p.f + c : w * p.f - c, `That leaves out the part after ${A(w, p.b)}.`], [(r[0] * wf(p)) / r[1] + (up ? c : -c), wfT(p)], [w * p.f + (r[0] % r[1]) + (up ? c : -c), `${S([r[0] % r[1], r[1]])} of ${an(p.b)} is not ${r[0] % r[1]}.`]], `${NA(r, p.b)} is ${cm(x)} ${p.s.p}, and ${cm(x)} ${up ? "+" : "−"} ${c} = ${cm(a)}.`, { u: t(a >= 1000 ? 100 : 50, 1) });
};
/** an amount in two units, shared equally */
const wShare = (k: "V" | "W"): Maker => (rnd) => {
  const p = k === "V" ? t(P(LI, ML), pick(rnd, [P(QT, FO), P(GA, CU), P(CU, FO)])) : t(P(KG, GR), P(LB, OZ)), { n, y, x } = re(() => { const n = int(rnd, 3, 12), y = t(25, 1) * int(rnd, t(6, 3), t(30, 30)), x = n * y; return x % p.f && x > p.f && x < 12 * p.f && (sys.us || x % 50 === 0) ? { n, y, x } : undefined; }), a = Math.floor(x / p.f), c = x % p.f;
  return wn(rnd, H1, k === "V" ? form(rnd, `${who(rnd)} shares ${AA([a, p.b], [c, p.s])} of lemonade equally among ${n} glasses. How many ${p.s.p} are in each glass?`, `${n} children share ${AA([a, p.b], [c, p.s])} of juice equally. How many ${p.s.p} does each child get?`) : form(rnd, `${AA([a, p.b], [c, p.s])} of clay are shared equally among ${n} children. How many ${p.s.p} does each child get?`, `${who(rnd)} packs ${AA([a, p.b], [c, p.s])} of beans into ${n} equal bags. How many ${p.s.p} are in each bag?`), y, [
    [x, "That is all of it, not one share."], [(a * p.f) / n, `That leaves out the ${A(c, p.s)}.`], [(a * wf(p) + c) / n, wfT(p)], [Math.round((a * p.f) / n + c), `The ${A(c, p.s)} are shared, too.`], [Math.round(x / (n - 1)), `That shares it among ${n - 1}.`], [Math.round(x / (n + 1)), `That shares it among ${n + 1}.`],
  ], `${AA([a, p.b], [c, p.s])} ${a === 1 ? "is" : "are"} ${cm(a * p.f)} + ${cm(c)} = ${cm(x)} ${p.s.p}, and ${cm(x)} ${D} ${n} = ${cm(y)}.`, { u: t(y >= 300 ? 25 : 10, 1) });
};
const saE: Maker = (rnd) => {
  const p = t(P(KG, GR), P(LB, OZ)), { n, g, c } = re(() => { const n = int(rnd, 2, 9), g = pick(rnd, t([100, 125, 200, 250, 500], [2, 4, 8])), c = int(rnd, 2, 6); return (n * p.f) / g <= 60 ? { n, g, c } : undefined; }), k = (n * p.f) / g, of = pick(rnd, ["cookies", "dried apples", "tea", "nuts"]);
  return wn(rnd, E1, `${who(rnd)} packs ${A(n, p.b)} of ${of} into bags of ${A(g, p.s)} and sells each bag for ${usd(c)}. ${form(rnd, "How much money is that for all the bags?", "How much do all the bags bring?")}`, k * c, [[n * c, `That is ${usd(c)} for each ${p.b.s}, not for each bag.`], [(p.f / g) * c, `That is for 1 ${p.b.s} only.`], [k, "That is the number of bags."], [((n * wf(p)) / g) * c, wfT(p)], [k + c, "Each bag costs the same: multiply."], [(k - 1) * c, "One bag is missing."]], `${cm(n * p.f)} ${D} ${g} = ${k} bags, and ${k} ${X} ${c} = ${k * c}.`, { f: usd, u: c });
};
const saM: Maker = (rnd) => {
  const p = t(P(KM, ME), P(MI, YD)), { a, c, d } = re(() => { const a = int(rnd, 1, t(6, 3)), c = t(50, 10) * int(rnd, 1, t(19, 90)), d = t(50, 10) * int(rnd, t(3, 15), t(18, 90)); return c < p.f && c !== d ? { a, c, d } : undefined; }), x = a * p.f + c, r = 2 * x - d, [n, m] = two(rnd);
  return wn(rnd, M1, `${n} runs ${AA([a, p.b], [c, p.s])}. ${m} runs ${A(d, p.s)} less. ${form(rnd, `How many ${p.s.p} do they run together?`, `How many ${p.s.p} are both runs together?`)}`, r, [[x - d, `That is ${m}'s run only.`], [2 * x + d, `${m} runs less, not more.`], [2 * x, `${m} runs ${A(d, p.s)} less than ${n}.`], [x + d, `${d} ${p.s.p} is the difference, not ${m}'s run.`], [2 * (a * wf(p) + c) - d, wfT(p)], [2 * (x - d), `Only ${m} runs less.`]], `${n} runs ${cm(x)} ${p.s.p}, and ${m} runs ${cm(x)} − ${d} = ${cm(x - d)}. ${cm(x)} + ${cm(x - d)} = ${cm(r)}.`, { u: 100 });
};
const saH: Maker = (rnd) => {
  const p = t(P(KM, ME), P(MI, YD)), { v, a, c, r } = re(() => { const v = pick(rnd, t([50, 60, 75, 80, 90, 100], [80, 88, 90, 100, 110])), a = t(int(rnd, 1, 3), int(rnd, 1, 2)), c = t(50, 20) * int(rnd, 0, t(19, 40)), r = (2 * (a * p.f + c)) / v; return Number.isInteger(r) && r > 15 && r < 100 ? { v, a, c, r } : undefined; }), x = a * p.f + c, n = who(rnd), to = pick(rnd, ["the library", "the swimming pool", "the park", "the beach"]);
  return wn(rnd, H1, `${n} walks ${A(v, p.s)} each minute. It is ${AA([a, p.b], [c, p.s])} to ${to}. ${form(rnd, `How many minutes does ${n} walk there and back?`, `How many minutes does the whole way there and back take?`)}`, r, [[r / 2, "That is the way there only."], [(2 * a * p.f) / v, c ? `That leaves out the ${A(c, p.s)}.` : "That is the answer, without the rest."], [(2 * (a * wf(p) + c)) / v, wfT(p)], [2 * x, `That is the whole way in ${p.s.p}, not the time.`], [r * 2, "That is there and back two times."]], `There and back: 2 ${X} ${cm(x)} = ${cm(2 * x)} ${p.s.p}. ${cm(2 * x)} ${D} ${v} = ${r}.`, { u: 1 });
};
const sbE: Maker = (rnd) => {
  const p = t(P(KG, GR), P(LB, OZ)), { k, g, n, r } = re(() => { const k = int(rnd, 2, 5), g = t(10, 1) * int(rnd, t(5, 3), t(25, 9)), n = int(rnd, 2, t(8, 12)), r = (n * p.f) / (k * g); return Number.isInteger(r) && r > 4 && r < 60 ? { k, g, n, r } : undefined; }), a = pick(rnd, ["cats", "rabbits", "small dogs"]);
  return wn(rnd, E1, `${k} ${a} eat ${A(g, p.s)} of food each, every day. ${form(rnd, `For how many days does a bag of ${A(n, p.b)} last?`, `A bag holds ${A(n, p.b)}. How many days does it last?`)}`, r, [[r * k, `That is for one animal. There are ${k}.`], [(n * wf(p)) / (k * g), wfT(p)], [k * g, `That is what they eat in 1 day, in ${p.s.p}.`], [r + k, `The ${k} ${a} eat at the same time. Divide by ${k}.`], [Math.round(r / k), `That divides by ${k} two times.`]], `Every day ${k} ${X} ${g} = ${cm(k * g)} ${p.s.p}. The bag has ${cm(n * p.f)}: ${cm(n * p.f)} ${D} ${cm(k * g)} = ${r}.`, { u: 1 });
};
const sbM: Maker = (rnd) => {
  const p = t(P(LI, ML), P(GA, CU)), { T, k, g, d, r } = re(() => { const T = int(rnd, t(15, 4), t(60, 20)), k = int(rnd, 3, 12), g = t(50, 1) * int(rnd, t(3, 1), t(12, 4)), d = int(rnd, 2, 7), r = T * p.f - k * g * d; return r > 0.1 * T * p.f && r < 0.6 * T * p.f && k !== d ? { T, k, g, d, r } : undefined; }), x = k * g * d, per = A(g, p.s);
  return wn(rnd, M1, `A rain barrel has ${A(T, p.b)} of water in it. ${who(rnd)} gives ${k} plants ${per} each, every day. ${form(rnd, `How many ${p.s.p} are left after ${d} days?`, `How many ${p.s.p} of water are in the barrel after ${d} days, if it does not rain?`)}`, r, [[x, "That is what the plants get, not what is left."], [T * p.f - k * g, "That is after 1 day only."], [T * p.f - g * d, `That waters 1 plant only. There are ${k}.`], [T * p.f - g * (k + d), "Multiply the plants by the days. Do not add them."], [T * wf(p) - x, wfT(p)], [T * p.f - x - k * g, "That is 1 day too many."]], `The plants get ${k} ${X} ${g} ${X} ${d} = ${cm(x)} ${p.s.p}. ${cm(T * p.f)} − ${cm(x)} = ${cm(r)}.`, { u: t(100, r > 60 ? 10 : 1) });
};
/** [thing, kind, [metric unit, low, high, step], [US unit, low, high, step]] */
type Th = [string, [string, number, number, number], [string, number, number, number]];
const TH: Th[] = [
  ["A new pencil is", ["millimeters", 175, 190, 5], ["inches", 7, 8, 1]], ["A classroom door is", ["centimeters", 198, 215, 1], ["inches", 78, 84, 1]], ["A school bus is", ["meters", 10, 13, 1], ["feet", 32, 42, 1]],
  ["A bike ride of two hours is", ["kilometers", 24, 34, 1], ["miles", 15, 22, 1]], ["A bed is", ["centimeters", 190, 210, 5], ["inches", 75, 82, 1]], ["A paper clip is", ["millimeters", 28, 50, 1], ["inches", 1, 2, 1]], ["A soccer field is", ["meters", 92, 110, 2], ["yards", 100, 120, 2]],
  ["The way between two cities is", ["kilometers", 85, 400, 5], ["miles", 55, 250, 5]], ["A table is", ["centimeters", 120, 180, 5], ["feet", 4, 6, 1]], ["A tall tree is", ["meters", 18, 35, 1], ["feet", 60, 110, 5]],
];
const U3 = { m: ["millimeters", "centimeters", "meters", "kilometers"], u: ["inches", "feet", "yards", "miles"] };
const scE: Maker = (rnd) => {
  const x = pick(rnd, TH), [u, lo, hi, st] = sys.us ? x[2] : x[1], n = lo + st * int(rnd, 0, Math.floor((hi - lo) / st)), l = sys.us ? U3.u : U3.m, i = l.indexOf(u), long = /ride|way|tree|door/.test(x[0]) ? (/tree|door/.test(x[0]) ? "tall" : "long") : "long", a = `${cm(n)} ${n === 1 ? { inches: "inch" }[u] ?? u : u}`;
  const w = l.filter((y) => y !== u).map((y): [string, string] => [`${cm(n)} ${n === 1 ? ({ inches: "inch", feet: "foot", yards: "yard", miles: "mile" } as Record<string, string>)[y] : y}`, `${y[0].toUpperCase()}${y.slice(1)} are ${l.indexOf(y) > i ? "longer" : "shorter"} than ${u}. That would be much too ${l.indexOf(y) > i ? "long" : "short"}.`]);
  return tq(E1, `${x[0]} about ${cm(n)} ___ ${long}. ${form(rnd, "Which answer makes sense?", "The unit is missing. Which length is right?")}`, a, w, `Think of the real thing: ${u} fit here.`);
};
const scH: Maker = (rnd) => {
  const p = t(P(LI, ML), P(QT, FO)), { a, c, g, n, r } = re(() => { const a = int(rnd, 2, t(9, 7)), c = t(50, 1) * int(rnd, 1, t(19, 31)), g = pick(rnd, t([250, 400, 500, 600, 750], [12, 18, 20, 24, 30])), x = a * p.f + c, n = Math.ceil(x / g), r = n * g - x; return r > 0 && n > 3 && r * 2 !== g ? { a, c, g, n, r } : undefined; }), x = a * p.f + c;
  return wn(rnd, H1, `A wall needs ${AA([a, p.b], [c, p.s])} of paint. The paint is sold in cans of ${A(g, p.s)}. ${who(rnd)} buys just enough cans. ${form(rnd, `How many ${p.s.p} of paint are left over?`, `How many ${p.s.p} too much is that?`)}`, r, [[g - r, `That is what is needed from the last can. The rest of it is left over.`], [n, "That is the number of cans."], [n * g, "That is all the paint in the cans."], [x, "That is the paint for the wall."], [Math.abs(Math.ceil((a * wf(p) + c) / g) * g - a * wf(p) - c), wfT(p)], [r + g, "Then there is one can too many."]], `The wall needs ${cm(x)} ${p.s.p}. ${n - 1} cans hold ${cm((n - 1) * g)}: too little. ${n} cans hold ${cm(n * g)}, and ${cm(n * g)} − ${cm(x)} = ${cm(r)}.`, { u: t(50, 1) });
};
export const THIRD12: Partial<Record<keyof typeof EXTRA12, Thirds>> = {
  L1: { medium: wSame("L") }, V1: { easy: wFill("V"), medium: wSame("V"), hard: wShare("V") }, V2: { easy: xBet("V"), medium: V2M }, W1: { easy: wFill("W"), medium: wSame("W"), hard: wShare("W") }, W2: { easy: xBet("W") },
  l1: { medium: wGap("L") }, v1: { easy: vAll, medium: wGap("V") }, w1: { medium: wGap("W") }, sa: { easy: saE, medium: saM, hard: saH }, sb: { easy: sbE, medium: sbM }, sc: { easy: scE, hard: scH },
};
