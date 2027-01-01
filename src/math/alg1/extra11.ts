// Algebra 1 Topic 11: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra11.ts works every answer out again.
import { int, pick, shuffled } from "../gk";
import type { Question } from "../course";
import { abs, type Maker, sZ, whole, xn } from "./build";
import { D, half, M, re, u, X } from "./shared";
import { dplt, hst } from "./pics";

const IN = { int: true } as const, mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
type W = [number, string][];
const sum = (l: number[]) => l.reduce((a, b) => a + b, 0), srt = (l: number[]) => [...l].sort((a, b) => a - b), J = (l: number[]) => l.map(sZ).join(", ");
const med = (l: number[]) => { const s = srt(l), n = s.length; return (s[(n - 1) >> 1] + s[n >> 1]) / 2; }, quart = (l: number[]) => { const s = srt(l), h = s.length >> 1; return [med(s.slice(0, h)), med(s.slice(-h))]; };
const ok = (c: W, w: number) => c.filter(([v]) => v > 0 && abs(v - w) > 1e-9);

/** 11.1.1: a hidden bar from the estimated mean */
const idh: Maker = mk((r) => {
  const k = pick(r, [4, 5]), w = 10, from = 10 * int(r, 0, 5), v = Array.from({ length: k }, () => int(r, 1, 9)), i = int(r, 0, k - 1), mid = v.map((_, j) => from + w * j + 5), n = sum(v), S = sum(v.map((x, j) => x * mid[j])), m = S / n; if (!whole(m) || mid[i] === m || v[i] < 2) return undefined;
  const n0 = n - v[i], S0 = S - v[i] * mid[i], d = abs(mid[i] - m), g = `${from + w * i}–${from + w * i + 9}`;
  return xn(r, `One bar is hidden. The middles of the groups are ${mid.slice(0, -1).join(", ")}, and ${mid[k - 1]}. With them, the estimated mean of all values is ${m}. How high is the hidden bar?`, v[i], ok([
    [n0, "That is the number of values in the other bars."], [d, `That is how far the middle ${mid[i]} is from the mean.`], [n, "That is the number of all values."], [sum(v) / k, "The mean of the heights of the bars is not the mean of the values."], [v[i] + 1, `Test it: then the estimated mean is not ${m}.`], [v[i] - 1, `Test it: then the estimated mean is not ${m}.`], [v[i] + 2, `Test it: then the estimated mean is not ${m}.`],
  ], v[i]), `The other bars hold ${n0} values, and with their middles, the sum is ${sZ(S0)}. ${n0} ${X} ${m} = ${sZ(n0 * m)}, so they are ${abs(n0 * m - S0)} too ${n0 * m > S0 ? "low" : "high"}. A value of the group ${g} counts as ${mid[i]}, which is ${d} ${mid[i] > m ? "above" : "below"} the mean. So there are ${abs(n0 * m - S0)} ${D} ${d} = ${v[i]} of them.`, { ...IN, pic: hst(from, w, v, Math.max(...v) <= 6 ? 1 : 2, i) });
});
/** 11.1.2: new values change a percent */
const chs: Maker = mk((r) => {
  const n = pick(r, [20, 25, 30, 40, 50, 60, 80]), p = 5 * int(r, 2, 10), a = (n * p) / 100, k = pick(r, [5, 10, 20, 30, 40]), b = int(r, 0, k), N = n + k, w = Math.round((1000 * (a + b)) / N) / 10, lo = 10 * int(r, 2, 8); if (!whole(a) || !whole(w) || w * N !== 100 * (a + b) || w === p || w > 90) return undefined;
  return xn(r, `A histogram shows percents. The bar ${lo}–${lo + 9} has the height ${p}%, and there are ${n} values. Then ${k} more values come in, and ${b === 0 ? "none" : b} of them ${b === 1 ? "is" : "are"} in this group. How high is the bar now?`, w, ok([
    [p, "There are more values now, so the percent changes."], [p + b, `${b} values are not ${b}%.`], [p + (b / k) * 100, "The two percents belong to different numbers of values. Work with the values."], [(p + (b / k) * 100) / 2, "The two percents belong to different numbers of values. Work with the values."], [((a + b) / n) * 100, `Now there are ${N} values, not ${n}.`], [a + b, "That is the number of values in this group, not the percent."], [(a / N) * 100, `The ${b} new values in this group count, too.`],
  ], w), `${p}% of ${n} is ${a}, so the group had ${a} values before. Now it has ${a} + ${b} = ${a + b} values. All together, there are ${n} + ${k} = ${N} values. ${a + b} ${D} ${N} = ${w}%.`, { ...IN, f: (v) => `${sZ(v)}%` });
});
/** 11.1.3: two new dots move the mean by 1 */
const cdp: Maker = mk((r) => {
  const L = int(r, 7, 9), xs = Array.from({ length: L }, () => 0), from = int(r, 1, 60), n = int(r, 5, 9); for (let i = 0; i < n; i++) xs[int(r, 0, L - 1)]++; if (!xs[0] || !xs[L - 1] || Math.max(...xs) > 4) return undefined;
  const all = xs.flatMap((c, i) => Array<number>(c).fill(from + i)), S = sum(all), m = S / n, s = half(r) ? 1 : -1, x = ((m + s) * (n + 2) - S) / 2; if (!whole(m) || !whole(x) || x < from || x >= from + L) return undefined;
  return xn(r, `You add two dots above the same number. Then the mean is exactly 1 ${s > 0 ? "greater" : "less"} than before. Above which number are they?`, x, ok([
    [m, `Dots above the mean, ${m}, do not change it.`], [m + s, "That is the new mean. Dots there move the mean closer to it, but not all the way."], [2 * x - m - s, "Then one of the two dots would be enough. But there are two."], [m + s * (n + 2), "That is for one dot with all the work. Two dots share it."], [x + 1, `Test it: then the new sum does not fit to ${n + 2} ${X} ${m + s}.`], [x - 1, `Test it: then the new sum does not fit to ${n + 2} ${X} ${m + s}.`], [x + 2, `Test it: then the new sum does not fit to ${n + 2} ${X} ${m + s}.`],
  ], x), `The ${n} dots have the sum ${S}, so the mean is ${m}. With ${n + 2} dots and the mean ${m + s}, the sum is ${n + 2} ${X} ${m + s} = ${(n + 2) * (m + s)}. The two new dots bring ${(n + 2) * (m + s)} ${M} ${S} = ${2 * x}. So each one is above ${x}.`, { ...IN, pic: dplt(from, xs) });
});
/** 11.1.4: the first number that is an outlier */
const out: Maker = mk((r) => {
  const a = int(r, 20, 60), l = srt(Array.from({ length: 7 }, () => int(r, a, a + 20))), hi = half(r), full = hi ? [...l, 999] : [0, ...l], [q1, q3] = quart(full), iq = q3 - q1, lim = hi ? q3 + 1.5 * iq : q1 - 1.5 * iq, w = hi ? Math.floor(lim) + 1 : Math.ceil(lim) - 1; if (iq < 3 || w < 2 || new Set(l).size < 6 || (hi ? w <= l[6] + 1 : w >= l[0] - 1)) return undefined;
  return xn(r, `In order: ${hi ? `${J(l)}, x` : `x, ${J(l)}`}. Outliers are more than 1.5 interquartile ranges away from the box. What is the ${hi ? "least" : "greatest"} whole number x that is an outlier?`, w, ok([
    [hi ? w - 1 : w + 1, `The limit is ${lim}. This number is not ${hi ? "above" : "below"} it.`], [hi ? q3 + iq : q1 - iq, "That is one interquartile range away. Take 1.5 of them."], [hi ? l[6] + 1 : l[0] - 1, `That is only a new ${hi ? "greatest" : "least"} value. It is not far enough from the box.`], [hi ? Math.floor(q3 + 2 * iq) + 1 : Math.ceil(q1 - 2 * iq) - 1, "Take 1.5 interquartile ranges, not 2."], [1.5 * iq, "That is only the distance from the box."], [hi ? w + 1 : w - 1, "That is an outlier, too, but there is one closer to the box."], [Math.round(med(full) + (hi ? 1.5 : -1.5) * iq), "Start at the end of the box, not at the median."],
  ], w), `There are 8 values, so each half has 4. The quartiles are ${q1} and ${q3}, whatever x is, and 1.5 ${X} ${iq} = ${1.5 * iq}. The limit is ${hi ? `${q3} + ${1.5 * iq}` : `${q1} ${M} ${1.5 * iq}`} = ${lim}. x must be ${hi ? "greater" : "less"}, so it is ${w}.`, IN);
});
/** 11.2.1: which center, and how far is the other one */
const ccv: Maker = mk((r) => {
  const c = pick(r, [[`Snow depths, in ${u("centimeters", "inches")}`, 8, 30], [`Weights of boxes, in ${u("kilograms", "pounds")}`, 6, 30], [`Lengths of bike rides, in ${u("kilometers", "miles")}`, 8, 30], [`Heights of trees, in ${u("meters", "feet")}`, 8, 25]] as [string, number, number][]);
  const a = int(r, c[1], c[2]), n = pick(r, [5, 6, 7]), base = Array.from({ length: n - 1 }, () => int(r, a, a + 7)), o = a + 7 + int(r, 20, 45), l = shuffled(r, [...base, o]), m = sum(l) / n, d = med(l), w = m - d; if (!whole(m) || !whole(d) || w < 3) return undefined;
  const nb = sum(base) / (n - 1);
  return xn(r, `${c[0]}: ${J(l)}. Mean or median: one of them fits better as a typical value here. By how much is the other one greater?`, w, ok([
    [m, "That is the mean. Subtract the better center."], [d, "That is the median, the better center. How far is the mean from it?"], [o - Math.min(...l), "That is the range."], [o - m, "That is how far the outlier is from the mean."], [o - d, "That is how far the outlier is from the median."], [m - nb, "That is how much the mean falls without the outlier."], [w + 1, "Put the values in order again, and find the middle."], [w - 1, "Work out the sum of the values again."], [abs(m - l[n >> 1]), "Put the values in order before you take the middle one."],
  ], w), `The ${o} is an outlier. It pulls the mean, so the median fits better. In order: ${J(srt(l))}. The median is ${d}. The mean is ${sZ(sum(l))} ${D} ${n} = ${m}. So the mean is ${m} ${M} ${d} = ${w} greater.`, IN);
});
/** 11.2.2: the greatest number that mean and median allow */
const mmr: Maker = mk((r) => {
  const n = pick(r, [5, 5, 7]), d = int(r, 4, 25), m = int(r, d, d + 15), h = (n - 1) / 2, w = n * m - (h + 0) * d - h; if (w <= d + 2) return undefined; // h lower numbers 1, then d, h − 1 more d
  return xn(r, `${n} whole numbers are all at least 1. Some of them may be equal. Their mean is ${m}, and their median is ${d}. What is the greatest number that can be among them?`, w, ok([
    [n * m - d - (n - 2), `Then ${h} numbers above the middle would be less than ${d}. They must be at least ${d}.`], [n * m, `That is the sum of all ${n} numbers.`], [n * m - (n - 1) * d, `The numbers below the median can be as small as 1.`], [n * m - h * d, `The ${h} numbers below the median are at least 1 each.`], [w - 1, "One of the others can be 1 less."], [w + 1, `Then the sum of the others is too small: one would be 0, or the median would change.`], [n * m - (h + 1) * d - h, `Only ${h} of the other numbers must be at least ${d}, with the median.`], [n * m - d, "The other numbers count, too."],
  ], w), `The sum is ${n} ${X} ${m} = ${n * m}. To make one number as great as possible, make the others as small as possible: ${h} numbers below the middle are 1, the median is ${d}, and ${h - 1 === 1 ? "one number" : `${h - 1} numbers`} above it ${h - 1 === 1 ? "is" : "are"} ${d}, too. Together: ${h} + ${h} ${X} ${d} = ${h + h * d}. So the greatest one is ${n * m} ${M} ${h + h * d} = ${w}.`, IN);
});
/** 11.2.3: the two halves move apart or together */
const qiq: Maker = mk((r) => {
  const q1 = int(r, 10, 50), iq = int(r, 6, 30), q3 = q1 + iq, a = int(r, 1, 9), b = int(r, 1, 9), up1 = half(r), k = int(r, 2, 5), sh = (up1 ? -a : a) + b, w = k * (iq + sh), n = 2 * int(r, 4, 9); if (iq + sh < 2 || a === b || (up1 && a > b)) return undefined;
  return xn(r, `A list of ${n} different numbers has the quartiles ${q1} and ${q3}. Each number of the lower half gets ${a} ${up1 ? "greater" : "less"}, and each number of the upper half gets ${b} greater. Then all numbers are multiplied by ${k}. What is the new interquartile range?`, w, ok([
    [k * iq, "The two halves do not move by the same amount. So the distance changes, too."], [iq + sh, `All numbers are multiplied by ${k}, so the distance is, too.`], [k * (iq + (up1 ? a : -a) + b), `When the lower half gets ${up1 ? "greater" : "less"}, the distance gets ${up1 ? "smaller" : "greater"}.`], [k * iq + sh, `The ${a} and the ${b} come first. So they are multiplied by ${k}, too.`], [k * (iq + b), `The first quartile moves, too.`], [k * (q3 + b), "That is the new third quartile."], [k * (q1 + (up1 ? a : -a)), "That is the new first quartile."],
  ], w), `The first quartile becomes ${q1} ${up1 ? "+" : M} ${a} = ${q1 + (up1 ? a : -a)}, and the third one ${q3} + ${b} = ${q3 + b}. Their distance is ${iq + sh}. Multiplied by ${k}, it is ${w}.`, IN);
});
/** 11.2.4: two values join on both sides of the mean */
const mdv: Maker = mk((r) => {
  const n = int(r, 4, 18), d = int(r, 2, 9), e = int(r, 1, 20), m = int(r, 30, 80), w = (n * d + 2 * e) / (n + 2); if (!whole(w) || w === d || e === d) return undefined;
  return xn(r, `${n} values have the mean ${m} and the mean absolute deviation ${d}. Then the values ${m - e} and ${m + e} join them. What is the new mean absolute deviation?`, w, ok([
    [d, "The new values have other distances from the mean than the old ones had."], [(d + e) / 2, `There are ${n} old values and only 2 new ones.`], [(n * d + e) / (n + 1), "Two values join, not one."], [(n * d + 2 * e) / n, `Now there are ${n + 2} values, not ${n}.`], [e, `That is the distance of the two new values from the mean.`], [(n * d) / (n + 2), "The distances of the two new values count, too."], [w + 1, "Add all distances again."], [w - 1, "Add all distances again."], [n * d + 2 * e, `That is the sum of all distances. Divide it by ${n + 2}.`],
  ], w), `The new values are equally far below and above ${m}, so the mean stays ${m}. The distances had the sum ${n} ${X} ${d} = ${n * d}. Two distances of ${e} come in: ${n * d} + ${2 * e} = ${n * d + 2 * e}. And ${n * d + 2 * e} ${D} ${n + 2} = ${w}.`, IN);
});
/** 11.3.1: symmetric data, two tails */
const shp: Maker = mk((r) => {
  const m = 10 * int(r, 5, 40), s = int(r, 1, 12), t = s + int(r, 2, 15), B = int(r, 1, 15), A = B + int(r, 5, 25), sw = half(r), w = 100 - A - B, l = sw ? m - t : m - s, h = sw ? m + s : m + t; if (A >= 45) return undefined;
  return xn(r, `Data are symmetric with the mean ${m}. Of the values, ${A}% are greater than ${m + s}, and ${B}% are greater than ${m + t}. What percent lie between ${l} and ${h}?`, w, ok([
    [A - B, `That is the part between ${m + s} and ${m + t}.`], [100 - A, "Only one of the two tails is taken away there."], [100 - B, "Only one of the two tails is taken away there."], [A + B, "Those are the two tails together. The rest lies between."], [100 - 2 * A, `That is the part between ${m - s} and ${m + s}.`], [100 - 2 * B, `That is the part between ${m - t} and ${m + t}.`], [50 - B, `That is the part between ${m} and ${m + t}.`], [50 - A, `That is the part between ${m} and ${m + s}.`],
  ], w), `${l} is as far below ${m} as ${2 * m - l} is above it. The data are symmetric, so ${sw ? B : A}% are less than ${l}. And ${sw ? A : B}% are greater than ${h}. So between them are 100% ${M} ${sw ? B : A}% ${M} ${sw ? A : B}% = ${w}%.`, { ...IN, f: (v) => `${v}%` });
});
/** 11.4.1: first the missing value, then the standard deviation */
const sdp: Maker = mk((r) => {
  const n = pick(r, [4, 5, 5, 6]), dv = Array.from({ length: n - 1 }, () => int(r, -9, 9)), x = -sum(dv), all = [...dv, x], V = sum(all.map((v) => v * v)) / n, w = Math.sqrt(V), m = int(r, 22, 60), c = pick(r, [`Snow depths, in ${u("centimeters", "inches")}`, `Weights of boxes, in ${u("kilograms", "pounds")}`, `Lengths of bike rides, in ${u("kilometers", "miles")}`, `Heights of trees, in ${u("meters", "feet")}`]); if (!whole(w) || w < 2 || abs(x) > 14 || !x) return undefined;
  const l = dv.map((v) => v + m), mad = sum(all.map(abs)) / n, S0 = sum(dv.map((v) => v * v));
  return xn(r, `${c}: ${J(l)}, and x. These ${n} values are the whole population, and their mean is ${m}. What is the standard deviation?`, w, ok([
    [m + x, "That is x. Now find the distances from the mean."], [V, "That is the mean of the squares. Take its square root."], [mad, "That is the mean absolute deviation. Square the distances first."], [Math.max(...all) - Math.min(...all), "That is the range."], [Math.sqrt(S0 / (n - 1)), "The distance of x counts, too."], [Math.sqrt(S0 / n), "The distance of x counts, too."], [w + 1, "Square the distances again, and add them."], [w - 1, "Square the distances again, and add them."], [V * n, `That is the sum of the squares. Divide it by ${n}, and take the square root.`],
  ], w), `All values have the sum ${n} ${X} ${m} = ${n * m}, so x = ${n * m} ${M} ${sum(l)} = ${m + x}. The distances from ${m} have the squares ${J(all.map((v) => v * v))}. Their sum is ${V * n}. ${V * n} ${D} ${n} = ${V}, and √${V} = ${w}.`, IN);
});
/** 11.5.1: from the whole back to a part */
const twt: Maker = mk((r) => {
  const A = 10 * int(r, 2, 8), B = 100 - A, a = 5 * int(r, 1, 18), b = 5 * int(r, 1, 18), T = (A * a + B * b) / 100, N = 100 * int(r, 2, 9); if (!whole(T) || a === b || !whole((N * A * a) / 10000) || !whole((N * T) / 100) || T === b) return undefined;
  const [w, g1, g2, v] = pick(r, [["guests of a hotel", "business guests", "vacation guests", "arrive late"], ["orders", "app orders", "phone orders", "are paid by card"], ["visitors of a museum", "children", "adults", "buy a drink"], ["students in a survey", "walkers", "bus riders", "play an instrument"]] as const), n1 = (N * A) / 100, n2 = N - n1, c1 = (n1 * a) / 100, c = (N * T) / 100;
  return xn(r, `Of ${N} ${w}, ${A}% are ${g1}, and the rest are ${g2}. All together, ${T}% ${v}. Of the ${g1}, ${a}% ${v}. What percent of the ${g2} ${v}?`, b, ok([
    [T - a, "The percents belong to different groups. Work with the numbers in a two-way table."], [2 * T - a, `The two groups are not equally large.`], [100 - a, `That is the rest of the ${g1}.`], [((c - c1) / N) * 100, `That is a part of all ${N}. Divide by the ${n2} ${g2}.`], [T, `That is the percent for all ${N} together.`], [((n2 - (c - c1)) / n2) * 100, `That is the other part of the ${g2}.`], [B, `That is how many percent of all ${w} are ${g2}.`], [((c - c1) / c) * 100, `That is a part of the ${c} in this column. Divide by the ${n2} ${g2}.`],
  ], b), `There are ${n1} ${g1} and ${n2} ${g2}. ${T}% of ${N} is ${c}, and ${a}% of ${n1} is ${c1}. So ${c} ${M} ${c1} = ${c - c1} are ${g2}. ${c - c1} ${D} ${n2} = ${b}%.`, { ...IN, f: (x) => `${x}%` });
});
export const EXTRA11 = { idh, chs, cdp, out, ccv, mmr, qiq, mdv, shp, sdp, twt };
