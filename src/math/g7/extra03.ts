// Grade 7 Topic 3: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g7/extra03.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import { clean, type Cn, dec as N, type Maker, pct, usd, xn } from "./build";
import { D, M, re, two, u, who, X } from "./shared";

const I1 = { int: true } as const;
const isI = (v: number) => Number.isInteger(clean(v));
/** at most `p` places */
const at = (v: number, p = 2) => isI(v * 10 ** p);
const five = (rnd: Rnd, lo: number, hi: number) => 5 * int(rnd, lo / 5, hi / 5);
/** a percent as a decimal: 35 → "0.35" */
const d = (p: number) => N(p / 100);
const Q = { f: pct, u: 1 } as const;
const c1 = (v: number, p = 1) => at(v, p);

/** 3.1.1: a small percent of a great percent. */
const pn: Maker = (rnd) => {
  const { p, q, n } = re(() => { const p = pick(rnd, [0.2, 0.3, 0.5, 0.6, 0.8]), q = five(rnd, 120, 450), n = 100 * int(rnd, 3, 48); return at((p * q * n) / 1e4, 1) && at((q * n) / 100, 0) && q % 50 ? { p, q, n } : undefined; }), m = (q * n) / 100, r = clean((p * m) / 100);
  return xn(rnd, `Which number is ${N(p)}% of ${q}% of ${N(n)}?`, r, [
    [r * 10, `${N(p)}% is ${d(p)}, not ${d(p * 10)}.`], [r * 100, `That is ${N(p)} times ${N(m)}. But ${N(p)}% is ${d(p)}.`], [r / 10, `The decimal point moves two places: ${N(p)}% is ${d(p)}.`], [((p + q) * n) / 100, "The two percents must not be added. Multiply step by step."], [(p * n) / 100, `That is ${N(p)}% of ${N(n)}. The ${q}% are missing.`],
  ], `${q}% of ${N(n)} is ${d(q)} ${X} ${N(n)} = ${N(m)}. ${N(p)}% of that is ${d(p)} ${X} ${N(m)} = ${N(r)}.`, { u: r >= 20 && isI(r) ? 2 : 0.5 });
};
/** 3.1.2: two groups, and no total is given. */
const pw: Maker = (rnd) => {
  const { a, p, q } = re(() => { const a = five(rnd, 20, 80), p = five(rnd, 10, 90), q = five(rnd, 10, 90); return a !== 50 && Math.abs(p - q) > 9 && at((a * p + (100 - a) * q) / 100, 1) ? { a, p, q } : undefined; }), r = clean((a * p + (100 - a) * q) / 100), x = clean((a * p) / 100), y = clean(((100 - a) * q) / 100);
  const [W, A, B, C] = pick(rnd, [["members of a club", "adults", "children", "like to swim"], ["guests of a festival", "adults", "children", "come by train"], ["students of a school", "in the lower grades", "in the upper grades", "play an instrument"]] as const), g = A.startsWith("in") ? "students " : "";
  return xn(rnd, `${a}% of the ${W} are ${A}, and the others are ${B}. ${p}% of the ${g}${A} and ${q}% of the ${g}${B} ${C}. What percent of all ${W.split(" ")[0]} ${C}?`, r, [
    [(p + q) / 2, "The two groups do not have the same size, so do not take the middle."], [x, `Those are only the ${g}${A}. The ${g}${B} are missing.`], [y, `Those are only the ${g}${B}. The ${g}${A} are missing.`], [((100 - a) * p + a * q) / 100, "The two groups are switched."], [p + q, "The two percents belong to different groups, so they cannot be added."],
  ], `Take 100 ${W.split(" ")[0]}: ${a} and ${100 - a}. ${p}% of ${a} is ${N(x)}, and ${q}% of ${100 - a} is ${N(y)}. ${N(x)} + ${N(y)} = ${N(r)} of 100.`, { ...Q, ok: (v) => v < 100 && c1(v) });
};
/** 3.1.3: "60% more" as boxes, with the total. */
const sm: Maker = (rnd) => {
  const [A, B] = two(rnd), w = pick(rnd, ["stickers", "marbles", "cards", "shells"]), { p, b, s, k, more } = re(() => {
    const more = rnd() < 0.6, p = pick(rnd, more ? [20, 25, 40, 50, 60, 75, 80] : [20, 25, 40, 60, 75, 80]), b = p % 25 ? 5 : p % 50 ? 4 : 2, s = more ? b + (b * p) / 100 : b - (b * p) / 100, k = int(rnd, 4, 30); return isI(s) ? { p, b, s, k, more } : undefined;
  }), all = (b + s) * k, r = s * k;
  return xn(rnd, `${A} has ${p}% ${more ? "more" : "fewer"} ${w} than ${B}. Together they have ${all} ${w}. How many does ${A} have?`, r, [
    [b * k, `So many does ${B} have.`], [(all * p) / 100, `${p}% of all ${w} is not the number of ${A}'s ${w}.`], [all / 2 + (more ? 1 : -1) * (all * p) / 200, `${B} does not have half of all ${w}.`], [(b * p * k) / 100, `That is only how many ${more ? "more" : "fewer"} ${A} has.`], [(all * (100 - p)) / 100, `100% are ${B}'s ${w}, not all ${all}.`], [k * (b + s) - k * b * (more ? 0.5 : 1.5), "Draw the boxes for both, and divide by their number."],
  ], `${B} has ${b} boxes, so ${A} has ${s}. That makes ${b + s} boxes, and ${all} ${D} ${b + s} = ${k}. ${A} has ${s} ${X} ${k} = ${r}.`, I1);
};
/** 3.2.1: two sentences, one after the other. */
const se: Maker = (rnd) => {
  const { p, q, x, y } = re(() => { const p = five(rnd, 15, 95), q = five(rnd, 20, 180), y = 20 * int(rnd, 3, 40), x = (q * y) / 100; return q !== 100 && p !== 50 && isI(x) && at((p * x) / 100, 0) && p !== q ? { p, q, x, y } : undefined; }), a = clean((p * x) / 100);
  return xn(rnd, `${p}% of x is ${N(a)}, and x is ${q}% of y. Which number is y?`, y, [
    [x, "That is x. One more step is needed."], [(x * q) / 100, `x is ${q}% of y, so divide x by ${d(q)}. Do not multiply.`], [(a * 100) / q, `${N(a)} is ${p}% of x, not x itself.`], [(a * p) / 100, `x is the whole here: divide ${N(a)} by ${d(p)}.`], [(x * (200 - q)) / 100, "Taking off a percent does not undo a percent. Divide."], [x + y, "Here the question is only about y."],
  ], `x = ${N(a)} ${D} ${d(p)} = ${N(x)}. Then ${N(x)} = ${d(q)} ${X} y, so y = ${N(x)} ${D} ${d(q)} = ${N(y)}.`, { ...I1, u: y >= 400 ? 40 : 20 });
};
/** 3.2.2: two coupons, and the order counts. */
const bc: Maker = (rnd) => {
  const [t, lo, hi] = pick(rnd, [["jacket", 50, 240], ["tent", 80, 400], ["camera", 100, 600], ["desk", 90, 500], ["guitar", 100, 600]] as const), { n, p, c } = re(() => { const n = 5 * int(rnd, lo / 5, hi / 5), p = five(rnd, 10, 40), c = pick(rnd, [5, 10, 12, 15, 18, 20, 24, 25, 30, 35, 45]); return c < n / 4 && at((n * p) / 100) ? { n, p, c } : undefined; }), r = clean((p * c) / 100), a = (n * (100 - p)) / 100 - c, b = ((n - c) * (100 - p)) / 100;
  return xn(rnd, `You may use two coupons for a ${t} that costs ${usd(n)}: ${p}% off and ${usd(c)} off. How much less do you pay if the ${p}% are taken off first?`, r, [
    [c - r, `That is ${100 - p}% of ${usd(c)}. Work out both ways and compare.`], [(n * p) / 100, `So much does the coupon with ${p}% save. The question is about the order.`], [Math.abs((n * p) / 100 - c), "That compares the two coupons, but you use both of them."], [c, `The ${usd(c)} are taken off in both ways.`], [r * 2, "Work out both ways step by step, and subtract."], [a, "That is what you pay. The question asks for the difference of both ways."],
  ], `Percent first: ${usd((n * (100 - p)) / 100)} ${M} ${usd(c)} = ${usd(a)}. Dollars first: ${100 - p}% of ${usd(n - c)} is ${usd(b)}. ${usd(b)} ${M} ${usd(a)} = ${usd(r)}, and that is ${p}% of ${usd(c)}.`, { f: usd, u: 0.5 });
};
/** 3.2.3: an estimate from one part of a number to another part. */
const ep: Maker = (rnd) => {
  const { p, q, n, p0, q0, a } = re(() => {
    const p0 = pick(rnd, [10, 20, 25, 30, 40, 50]), q0 = pick(rnd, [10, 20, 25, 50, 60, 75, 80, 150, 200]), n0 = pick(rnd, [200, 400, 600, 800, 1000, 1200, 2000, 4000, 6000, 8000, 12000]), p = clean(p0 + pick(rnd, [-0.4, -0.3, -0.2, 0.2, 0.3, 0.4])), q = clean(q0 + pick(rnd, [-0.6, -0.4, -0.3, 0.3, 0.4, 0.6])), a = Math.round((p0 * n0) / 100 + pick(rnd, [-1, 1]) * Math.max(1, Math.round(n0 * p0 * 0.0001)));
    return p0 !== q0 && isI((q0 * n0) / 100) && (q0 * n0) / 100 >= 40 && Math.abs((q0 * n0) / 100 - (a / p) * q) < (0.08 * a * q) / p ? { p, q, n: n0, p0, q0, a } : undefined;
  }), r = (q0 * n) / 100, b = (p0 * n) / 100, ex = (a / p) * q;
  const far: Cn[] = [[n, "That is about the whole number. One more step is needed."], [b, `That is about ${p0}% of the number, the part that is given.`], [(b * q0) / 100, `${N(a)} is only a part. Find the whole number first.`], [(n * p0 * p0) / 1e4, `Divide by the first percent to get the whole number.`], [r * 2, "That is about twice as much."], [r / 2, "That is only about half as much."], [r * 1.5, "That is too much by about one half."], [r * 10, "That is about 10 times as much."], [r / 10, "That is only about one tenth."], [(n * (q0 > 100 ? q0 - 100 : 100 - q0)) / 100, `That is the percent from ${q0}% to 100%, not ${q0}%.`]];
  return xn(rnd, `${N(p)}% of a number is ${N(a)}. Which is the best estimate for ${N(q)}% of the same number?`, r, far, `${p0}% of the number is about ${N(b)}, so the number is about ${N(n)}. ${q0}% of ${N(n)} is ${N(r)}.`, { ...I1, u: r / 2, ok: (v) => Math.abs(v - ex) > 0.3 * ex && v >= 4 });
};
/** 3.3.1: a percent of the rest, and the last group is known. */
const ew: Maker = (rnd) => {
  const { a, b, n } = re(() => { const a = five(rnd, 15, 75), b = five(rnd, 15, 80), n = 20 * int(rnd, 6, 60), l = ((100 - a) * (100 - b) * n) / 1e4; return a !== b && isI((a * n) / 100) && isI(l) && l > 9 && at(((100 - a) * (100 - b)) / 100, 1) && a + b !== 100 ? { a, b, n } : undefined; }), r = ((100 - a) * (100 - b)) / 100, l = (r * n) / 100;
  const [s, e, x, y, z] = pick(rnd, [["students of a school", "students", "walk", "come by bike", "take the bus"], ["visitors of a zoo", "visitors", "come by car", "come by bus", "come by train"], ["workers of a company", "workers", "work in the office", "drive a truck", "work in the kitchen"]] as const);
  return xn(rnd, `${a}% of the ${s} ${x}. ${b}% of the others ${y}, and the last ${N(l)} ${z}. How many ${e} are there in all?`, n, [
    [a + b < 100 ? (100 * l) / (100 - a - b) : 0, `The ${b}% belong to the others, not to all ${e}. So the percents cannot be added.`], [(100 * l) / (100 - b), `That is only the number of the others, without the ${a}%.`], [(100 * l) / (100 - a), `The last ${N(l)} are not all of the others. ${b}% of them are missing.`], [(100 * l) / b, `The last ${N(l)} are not the ${b}%. They are what is left.`], [n - l, `The last ${N(l)} ${e} belong to all ${e}, too.`], [(100 * l) / a, `The last ${N(l)} are not the ${a}%.`],
  ], `The others are ${100 - a}% of all. ${100 - b}% of them ${z}: ${d(100 - b)} ${X} ${100 - a}% = ${N(r)}%. ${N(l)} ${D} ${d(r)} = ${N(n)}.`, { ...I1, u: n >= 400 ? 50 : 20 });
};
/** 3.3.2: from the shares back to the bill. */
const ti: Maker = (rnd) => {
  const { n, p, c } = re(() => { const n = int(rnd, 3, 8), p = pick(rnd, [10, 15, 20, 20, 25]), c = int(rnd, 10, 55), b = (100 * n * c) / (100 + p); return isI(b) && b !== 100 ? { n, p, c } : undefined; }), T = n * c, b = (100 * T) / (100 + p);
  return xn(rnd, `${n} friends share a bill with a ${p}% tip. Each one pays ${usd(c)}. How much was the bill without the tip?`, b, [
    [(T * (100 - p)) / 100, `The tip was ${p}% of the bill, not of the ${usd(T)}.`], [T, "That is the bill with the tip."], [T - b, "That is only the tip."], [c, "That is the share of one friend."], [T - p, `${p}% is not ${usd(p)}.`], [(T * (100 + p)) / 100, "The tip is already in what they pay."],
  ], `Together they pay ${n} ${X} ${usd(c)} = ${usd(T)}. That is ${100 + p}% of the bill. ${usd(T)} ${D} ${d(100 + p)} = ${usd(b)}.`, { f: usd, u: b >= 100 ? 5 : 2 });
};
/** 3.3.3: when are two kinds of pay equal? */
const tt: Maker = (rnd) => {
  const [A, B] = two(rnd), { f, a, b } = re(() => { const f = 20 * int(rnd, 10, 35), a = int(rnd, 2, 6), b = int(rnd, a + 2, 15), s = (100 * f) / (b - a); return isI(s / 50) && s >= 2000 && s <= 12000 && s !== 10000 ? { f, a, b } : undefined; }), s = (100 * f) / (b - a);
  return xn(rnd, `${A} earns ${usd(f)} a week plus a commission of ${a}% on all sales. ${B} has no fixed pay, but gets a commission of ${b}% on all sales. For which sales do both earn the same?`, s, [
    [(100 * f) / b, `${A} gets a commission, too: ${a}% of all sales.`], [(100 * f) / (a + b), "Take the difference of the two percents, not the sum."], [(100 * f) / a, `That only makes ${A}'s commission as great as the fixed pay.`], [((b - a) * f) / 10, `Divide the ${usd(f)} by the difference of the percents.`], [s * 2, "Put this number in for both of them, and compare."], [s / 2, "Put this number in for both of them, and compare."],
  ], `${B} gets ${b}% ${M} ${a}% = ${b - a}% more of the sales. This must make up for ${usd(f)}: ${usd(f)} ${D} ${d(b - a)} = ${usd(s)}.`, { f: usd, u: 500, ok: (v) => isI(v) });
};
/** 3.4.1: the second of two changes is missing. */
const pc: Maker = (rnd) => {
  const { p, q, t, up } = re(() => { const up = rnd() < 0.5, p = pick(rnd, [10, 20, 25, 30, 40, 50, 60]), q = five(rnd, 10, 75), t = clean(((100 + (up ? p : -p)) * (100 + (up ? -q : q))) / 100 - 100); return isI(t) && t && Math.abs(t) < 70 && p !== q ? { p, q, t, up } : undefined; }), f = up ? 1 + p / 100 : 1 - p / 100, g = clean(1 + t / 100), T = Math.abs(t), z = t > 0 ? "greater" : "less";
  return xn(rnd, `A number ${up ? "rises" : "falls"} by ${p}%. Then it ${up ? "falls" : "rises"}, and now it is ${T}% ${z} than at the start. By what percent did it ${up ? "fall" : "rise"}?`, q, [
    [Math.abs(p + (up ? -t : t)), "Percents of different numbers cannot be added or subtracted."], [clean(100 * Math.min(g / f, 2 - g / f)) === q ? 0 : clean((100 * g) / f), `That is the whole number after the second change, in percent. Compare it with 100%.`], [T, "That compares with the start. Compare with the number after the first change."], [p, "The same percent down and up does not lead back, and here it is not even back at the start."], [(Math.abs(f - g) * 100) / g, "Divide by the number before the second change, not by the one after it."],
  ], `Start with 100. After the first change it is ${N(100 * f)}, and at the end ${N(100 * g)}. ${N(100 * g)} ${D} ${N(100 * f)} = ${N(g / f)}, so it ${up ? "falls" : "rises"} by ${q}%.`, { ...Q, u: 5, ok: (v) => c1(v) && v < 150 });
};
/** 3.4.2: the same with a story and numbers. */
const cw: Maker = (rnd) => {
  const [s, w] = pick(rnd, [["A town", "people"], ["A website", "users"], ["A club", "members"], ["A festival", "guests"]] as const), { n, p, q, m, e, up } = re(() => { const n = 100 * int(rnd, 6, 90), p = five(rnd, 5, 40), q = five(rnd, 5, 45), up = rnd() < 0.5, m = (n * (100 + p)) / 100, e = (m * (100 + (up ? q : -q))) / 100; return isI(m) && isI(e) && e !== n && p !== q ? { n, p, q, m, e, up } : undefined; });
  return xn(rnd, `${s} had ${N(n)} ${w}. In the first year the number grew by ${p}%. In the second year it ${up ? "grew" : "fell"} to ${N(e)}. By what percent did it ${up ? "grow" : "fall"} in the second year?`, q, [
    [(100 * Math.abs(e - n)) / n, `That compares with the start. In the second year, 100% are ${N(m)}.`], [(100 * Math.abs(e - m)) / n, `The change belongs to the second year, so divide it by ${N(m)}, not by ${N(n)}.`], [(100 * Math.abs(e - m)) / e, "Divide by the number before the change, not by the one after it."], [Math.abs((100 * Math.abs(e - n)) / n - p), "The percents belong to different numbers, so they cannot be subtracted."], [p, "That is the percent of the first year."], [(100 * e) / m, "That is the new number in percent of the old one, not the change."],
  ], `After the first year: ${d(100 + p)} ${X} ${N(n)} = ${N(m)}. The change after that is ${N(Math.abs(e - m))}. ${N(Math.abs(e - m))} ${D} ${N(m)} = ${d(q)}.`, { ...Q, u: 5, ok: (v) => c1(v) && v < 150 });
};
/** 3.4.3: two guesses for the same thing. */
const pe: Maker = (rnd) => {
  const [A, B] = two(rnd), w = u("meters", "feet"), T = pick(rnd, ["tower", "hill", "building"]), { n, p, q, a, b, lo, hi } = re(() => {
    const n = u(10 * int(rnd, 4, 30), 20 * int(rnd, 6, 45)), p = pick(rnd, [5, 10, 15, 20, 25, 30]), q = pick(rnd, [5, 7.5, 10, 12.5, 15, 20, 25, 30, 35]), lo = rnd() < 0.6, hi = rnd() < 0.5, a = (n * (100 + (lo ? -p : p))) / 100, b = (n * (100 + (hi ? q : -q))) / 100; return p !== q && a !== b && isI(a) && isI(b) ? { n, p, q, a, b, lo, hi } : undefined;
  }), e = Math.abs(b - n);
  return xn(rnd, `${A} guesses that a ${T} is ${N(a)} ${w} high. That is ${p}% too ${lo ? "low" : "high"}. ${B} guesses ${N(b)} ${w}. What is ${B}'s percent error?`, q, [
    [(100 * Math.abs(b - a)) / a, `${A}'s guess is not the real height. Find the real height first.`], [(100 * Math.abs(b - a)) / n, `That compares the two guesses. Compare ${B}'s guess with the real height.`], [(100 * e) / b, "Divide by the real height, not by the guess."], [Math.abs(lo === hi ? (100 * Math.abs(b - a)) / n - p * 2 : p + q), "Work out the real height first, then the error."], [p, `That is ${A}'s percent error.`], [(100 * b) / n, "That is the guess in percent of the real height, not the error."], [q * 2, "That is twice the percent error."],
  ], `The real height is ${N(a)} ${D} ${d(lo ? 100 - p : 100 + p)} = ${N(n)} ${w}. ${B}'s error is ${N(e)} ${w}. ${N(e)} ${D} ${N(n)} = ${d(q)}.`, { ...Q, u: 2.5, ok: (v) => c1(v) && v < 120 });
};
/** 3.4.4: only the difference after two changes is known. */
const po: Maker = (rnd) => {
  const [s, w] = pick(rnd, [["A website", "users"], ["A club", "members"], ["A channel", "followers"]] as const), { n, p, q, t, e } = re(() => { const n = 20 * int(rnd, 5, 100), p = five(rnd, 10, 60), q = five(rnd, 5, 50), t = clean(((100 + p) * (100 - q)) / 100 - 100), e = (n * Math.abs(t)) / 100; return Math.abs(t) >= 4 && at(t, 0) && isI((n * (100 + p)) / 100) && isI(e) && e > 3 && e !== n ? { n, p, q, t, e } : undefined; }), g = clean((100 + t) / 100), T = Math.abs(t), z = t > 0 ? "more" : "fewer";
  return xn(rnd, `${s} grew by ${p}% in the first year and lost ${q}% of its ${w} in the second. Now it has ${N(e)} ${w} ${z} than at the start. How many did it have at the start?`, n, [
    [p === q ? 0 : (100 * e) / Math.abs(p - q), `The ${q}% are taken from a greater number, so ${p} ${M} ${q} does not help.`], [n + (t > 0 ? e : -e), "That is the number now. The question is about the start."], [(100 * e) / p, `The ${N(e)} ${w} are not the ${p}% of the first year.`], [(100 * e) / q, `The ${N(e)} ${w} are not the ${q}% of the second year.`], [(n * (100 + p)) / 100, "That is the number after the first year."],
  ], `${d(100 + p)} ${X} ${d(100 - q)} = ${N(g)}, so now it has ${N(100 + t)}% of the first number. ${N(e)} ${w} are ${N(T)}%. ${N(e)} ${D} ${d(T)} = ${N(n)}.`, { ...I1, u: n >= 1000 ? 100 : n >= 300 ? 40 : 20 });
};
/** 3.5.1: some at full price, some on sale. */
const ms: Maker = (rnd) => {
  const [w, lo, hi] = pick(rnd, [["caps", 6, 16], ["T-shirts", 5, 15], ["backpacks", 14, 40], ["lamps", 12, 45]] as const), { n, c, p, k, q } = re(() => { const n = 10 * int(rnd, 3, 12), c = int(rnd, lo, hi), p = pick(rnd, [50, 60, 75, 80, 100, 120]), k = 5 * int(rnd, 2, n / 5 - 1), q = pick(rnd, [20, 25, 30, 40, 50]), v = (c * (100 + p)) / 100; return at(v) && at((v * (100 - q)) / 100) && k > n / 2 && isI((k * v + ((n - k) * v * (100 - q)) / 100)) ? { n, c, p, k, q } : undefined; });
  const v = (c * (100 + p)) / 100, s = (v * (100 - q)) / 100, a = clean(k * v), b = clean((n - k) * s), r = clean(a + b - n * c);
  return xn(rnd, `A store buys ${n} ${w} for ${usd(c)} each and marks them up by ${p}%. It sells ${k} of them at this price and the rest at ${q}% off. How great is the profit in all?`, r, [
    [a + b, `That is what the store gets. Take away the ${usd(n * c)} it paid.`], [a + b - k * c, `The store paid for all ${n} ${w}, not only for ${k}.`], [n * (v - c), `The last ${n - k} ${w} were sold at ${q}% off.`], [k * (v - c), `The last ${n - k} ${w} bring money, too.`], [a - n * c, `The last ${n - k} ${w} are not given away. They bring ${usd(b)}.`], [k * (v - c) + ((n - k) * (v - c) * (100 - q)) / 100, `The ${q}% are taken from the price, not from the profit.`],
  ], `The price is ${usd(v)}, and the sale price is ${usd(s)}. The store gets ${k} ${X} ${usd(v)} + ${n - k} ${X} ${usd(s)} = ${usd(a + b)}. It paid ${n} ${X} ${usd(c)} = ${usd(n * c)}. ${usd(a + b)} ${M} ${usd(n * c)} = ${usd(r)}.`, { f: usd, u: 20 });
};
const TH: [string, number, number][] = [["jacket", 40, 240], ["tent", 80, 500], ["camera", 100, 800], ["desk", 80, 600], ["guitar", 90, 800]];
/** 3.5.2: the second discount is missing. */
const fp: Maker = (rnd) => {
  const [t, lo, hi] = pick(rnd, TH), { n, p, q, m, e } = re(() => { const n = 10 * int(rnd, lo / 10, hi / 10), p = five(rnd, 10, 50), q = pick(rnd, [5, 10, 12.5, 15, 20, 25, 30, 40]), m = (n * (100 - p)) / 100, e = (m * (100 - q)) / 100; return p !== q && at(m) && at(e) && n !== 100 && m !== 100 ? { n, p, q, m, e } : undefined; }), s = clean(m - e);
  return xn(rnd, `A ${t} for ${usd(n)} is ${p}% off. With a coupon, another percent is taken off the sale price. Now you pay ${usd(e)}. What percent does the coupon take off?`, q, [
    [(100 * s) / n, `Compare the ${usd(s)} with the sale price, ${usd(m)}, not with ${usd(n)}.`], [(100 * (n - e)) / n, "That is the whole discount in one percent. The question is about the coupon."], [(100 * (n - e)) / n - p, "The percents belong to different prices, so they cannot be subtracted."], [(100 * s) / e, "Divide by the price before the coupon, not by the one after it."], [s, "Those are dollars, not percents."], [100 - q, "That is what you still pay of the sale price."],
  ], `The sale price is ${d(100 - p)} ${X} ${usd(n)} = ${usd(m)}. The coupon saves ${usd(m)} ${M} ${usd(e)} = ${usd(s)}. ${usd(s)} ${D} ${usd(m)} = ${d(q)}.`, { ...Q, u: 2.5, ok: (v) => c1(v) && v < 100 });
};
/** 3.5.3: a sale, a tax, and the money that is left. */
const pt: Maker = (rnd) => {
  const [t, lo, hi] = pick(rnd, TH), A = who(rnd), { n, p, q, m, x, b } = re(() => { const n = 5 * int(rnd, lo / 5, hi / 5), p = five(rnd, 10, 50), q = pick(rnd, [4, 5, 6, 7.5, 8, 9]), m = (n * (100 - p)) / 100, x = (m * q) / 100, e = m + x, b = pick(rnd, [60, 100, 150, 200, 300, 400, 500, 600]); return at(m) && at(x) && b - e > 4 && e > b / 3 ? { n, p, q, m, x, b } : undefined; }), r = clean(b - m - x);
  return xn(rnd, `${A} has ${usd(b)} and buys a ${t} that costs ${usd(n)}. It is ${p}% off, and then ${N(q)}% sales tax is added. How much money does ${A} have left?`, r, [
    [b - m, `The sales tax of ${usd(x)} is missing.`], [b - (n * (100 - p + q)) / 100, "The two percents belong to different prices, so they cannot be put together."], [m + x, `That is what ${A} pays. The question asks what is left.`], [b - m + x, "The tax is paid, too. It does not come back."], [b - m - (n * q) / 100, `The tax is a percent of the sale price, ${usd(m)}, not of ${usd(n)}.`], [b - (n * p) / 100, `${usd((n * p) / 100)} is what ${A} saves, not what ${A} pays.`],
  ], `The sale price is ${d(100 - p)} ${X} ${usd(n)} = ${usd(m)}. The tax is ${d(q)} ${X} ${usd(m)} = ${usd(x)}. Together that is ${usd(m + x)}, and ${usd(b)} ${M} ${usd(m + x)} = ${usd(r)}.`, { f: usd, u: r >= 20 ? 2 : 1 });
};
/** 3.5.4: a percent off, then dollars off. */
const sp: Maker = (rnd) => {
  const [t, lo, hi] = pick(rnd, TH), A = who(rnd), { n, p, c, m } = re(() => { const n = 5 * int(rnd, lo / 5, hi / 5), p = five(rnd, 10, 60), c = pick(rnd, [5, 8, 10, 12, 15, 20, 25, 30]), m = (n * (100 - p)) / 100; return at(m) && c < m / 3 && n !== 100 && m !== 100 ? { n, p, c, m } : undefined; }), e = m - c, f = (100 - p) / 100;
  return xn(rnd, `A ${t} is ${p}% off. At the register, another ${usd(c)} is taken off. ${A} pays ${usd(e)}. What was the original price?`, n, [
    [e / f, `That leaves out the ${usd(c)}. Add them first.`], [e / f + c, `The ${usd(c)} were taken off last, so add them first.`], [((e + c) * (100 + p)) / 100, `The ${p}% were a percent of the original price, not of ${usd(m)}.`], [m, "That is the sale price. One more step is needed."], [(e - c) / f, `The ${usd(c)} were taken off. To go back, add them.`], [m / (p / 100), `${usd(m)} is ${100 - p}% of the original price, not ${p}%.`],
  ], `Before the last step it was ${usd(e)} + ${usd(c)} = ${usd(m)}. That is ${100 - p}% of the original price. ${usd(m)} ${D} ${N(f)} = ${usd(n)}.`, { f: usd, u: n >= 200 ? 10 : 5 });
};
/** 3.6.1: two accounts together. */
const si: Maker = (rnd) => {
  const A = who(rnd), { a, b, p, q, t, x, y } = re(() => { const a = 200 * int(rnd, 2, 30), b = 200 * int(rnd, 2, 30), p = int(rnd, 3, 12) / 2, q = int(rnd, 3, 12) / 2, t = int(rnd, 3, 12), x = (a * p) / 100, y = (b * q) / 100; return a !== b && p !== q && isI(x) && isI(y) && x !== y ? { a, b, p, q, t, x, y } : undefined; }), all = t * (x + y);
  return xn(rnd, `${A} puts ${usd(a)} into an account with ${N(p)}% simple interest per year, and ${usd(b)} into another one with ${N(q)}%. After how many years is the interest of both accounts ${usd(all)} in all?`, t, [
    [all / x, "That is the time for the first account alone."], [all / y, "That is the time for the second account alone."], [(100 * all) / ((a + b) * (p + q)), "The two rates belong to different amounts, so they cannot be added."], [(200 * all) / ((a + b) * (p + q)), "The middle of the two rates is right only for equal amounts."], [t * 2, "Both accounts bring interest in the same years."], [t + 1, `After ${t + 1} years, it is ${usd(all + x + y)}.`], [t - 1, `After ${t - 1} years, it is only ${usd(all - x - y)}.`],
  ], `In one year: ${d(p)} ${X} ${usd(a)} = ${usd(x)}, and ${d(q)} ${X} ${usd(b)} = ${usd(y)}. Together: ${usd(x + y)}. ${usd(all)} ${D} ${usd(x + y)} = ${t}.`, I1);
};

export const EXTRA3 = { pn, pw, sm, se, bc, ep, ew, ti, tt, pc, cw, pe, po, ms, fp, pt, sp, si };
