// Grade 7 Topic 2: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g7/extra02.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import { clean, dec as N, fra as F, imp, type Maker, rf, usd, xn } from "./build";
import { D, M, re, two, u, who, X } from "./shared";

const I1 = { int: true } as const;
const isI = (v: number) => Number.isInteger(clean(v));
/** at most `p` places */
const at = (v: number, p = 2) => isI(v * 10 ** p);
const half = (rnd: Rnd, lo: number, hi: number) => int(rnd, 2 * lo, 2 * hi) / 2;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** 2.1.1: two taps, the second one is opened later. */
const ur: Maker = (rnd) => {
  const w = u("liters", "gallons"), { a, b, s, t, k, T } = re(() => {
    const a = u(int(rnd, 6, 30), int(rnd, 3, 12)), b = u(int(rnd, 6, 30), int(rnd, 3, 12)), s = int(rnd, 4, 12), t = int(rnd, 4, 12), k = int(rnd, 2, 9), T = int(rnd, 5, 25);
    return a !== b && s !== t ? { a, b, s, t, k, T } : undefined;
  }), all = k * a + T * (a + b), r = k + T;
  return xn(rnd, `Tap A fills ${a * s} ${w} in ${s} minutes, and tap B fills ${b * t} ${w} in ${t} minutes. Tap A runs alone for ${k} minutes. Then tap B is opened, too. After how many minutes in all are there ${N(all)} ${w} in the tank?`, r, [
    [T, `That is only the time with both taps. Tap A ran ${k} minutes before.`], [all / (a + b), `In the first ${k} minutes, only tap A is open.`], [all / (a + b) + k, `Take away what tap A fills in the first ${k} minutes.`], [all / a, "That is the time for tap A alone."], [T - k, `The ${k} minutes are added, not taken away.`], [r + k, `The first ${k} minutes count only once.`],
  ], `In 1 minute, A fills ${a} and B fills ${b} ${w}. A alone: ${k} ${X} ${a} = ${k * a}. Left: ${N(all)} ${M} ${k * a} = ${N(T * (a + b))}. Both together: ${N(T * (a + b))} ${D} ${a + b} = ${T} minutes, and ${k} + ${T} = ${r}.`, I1);
};
/** 2.1.2: the unit price of a mix. */
const up: Maker = (rnd) => {
  const w = u("kilogram", "pound"), [A, B] = pick(rnd, [["peanuts", "raisins"], ["almonds", "raisins"], ["dried apples", "peanuts"]] as const), lo = { peanuts: u(5, 2.5), raisins: u(4, 2), almonds: u(13, 6), "dried apples": u(11, 5) };
  const { p, q, a, b } = re(() => {
    const p = clean(lo[A] + int(rnd, 0, u(30, 16)) / 10), q = clean(lo[B] + int(rnd, 0, u(20, 12)) / 10), a = int(rnd, 2, 12), b = int(rnd, 2, 12), m = (a * p + b * q) / (a + b);
    return a !== b && p - q > 0.9 && at(m) ? { p, q, a, b } : undefined;
  }), all = clean(a * p + b * q), r = clean(all / (a + b));
  return xn(rnd, `A shop mixes ${a} ${w}s of ${A} at ${usd(p)} per ${w} with ${b} ${w}s of ${B} at ${usd(q)} per ${w}. What does 1 ${w} of the mix cost?`, r, [
    [(p + q) / 2, `That would be right only for equal weights. Here there are ${a} and ${b} ${w}s.`], [(a * q + b * p) / (a + b), "The two prices are switched."], [p + q, "That adds the two unit prices. The mix cannot cost more than its dearest part."], [all / a, `The mix weighs ${a + b} ${w}s, not ${a}.`], [all / b, `The mix weighs ${a + b} ${w}s, not ${b}.`],
  ], `${a} ${X} ${usd(p)} = ${usd(a * p)}, and ${b} ${X} ${usd(q)} = ${usd(b * q)}. Together: ${usd(all)} for ${a + b} ${w}s. ${usd(all)} ${D} ${a + b} = ${usd(r)}.`, { f: usd, u: 0.2 });
};
/** 2.1.3: a head start is caught up. */
const cr: Maker = (rnd) => {
  const w = u("kilometers", "miles"), [A, B] = two(rnd), { a, b, m, n, d } = re(() => {
    const a = u(int(rnd, 12, 20), int(rnd, 8, 12)), b = u(int(rnd, 17, 32), int(rnd, 11, 20)), m = pick(rnd, [10, 12, 15, 20, 30, 40, 45]), n = pick(rnd, [10, 12, 15, 20, 30, 40, 45]), d = half(rnd, 1, u(8, 5));
    return b - a >= 3 && m !== n && at((a * m) / 60, 1) && at((b * n) / 60, 1) && isI((60 * d) / (b - a)) && (60 * d) / (b - a) >= 5 ? { a, b, m, n, d } : undefined;
  }), r = (60 * d) / (b - a), x = clean((a * m) / 60), y = clean((b * n) / 60);
  return xn(rnd, `${A} is ${N(d)} ${w} ahead of ${B}. ${A} rides ${N(x)} ${w} in ${m} minutes, and ${B} rides ${N(y)} ${w} in ${n} minutes, both in the same direction. After how many minutes does ${B} catch up?`, r, [
    [(60 * d) / b, `In this time ${A} rides on, too.`], [(60 * d) / (a + b), `Both ride in the same direction. So take the difference of the speeds, not the sum.`], [(60 * d) / a, `That is the time ${A} needs for ${N(d)} ${w}.`], [d * (b - a), "Divide the head start by the difference of the speeds."], [2 * r, `Work out both speeds per hour once more.`],
  ], `In one hour, ${A} rides ${a} and ${B} rides ${b} ${w}. So ${B} comes ${b} ${M} ${a} = ${b - a} ${w} nearer in 60 minutes. For ${N(d)} ${w}: ${N(d)} ${D} ${b - a} ${X} 60 = ${r} minutes.`, { ...I1, u: r >= 20 ? 5 : 2 });
};
/** 2.1.4: the total and the ratio, then only one color is added. */
const er: Maker = (rnd) => {
  const [A, B] = pick(rnd, [["red", "blue"], ["green", "yellow"], ["white", "black"]] as const), { p, q, k, s, t } = re(() => {
    const p = int(rnd, 2, 9), q = int(rnd, 3, 11), k = int(rnd, 4, 20), s = int(rnd, 2, 11), t = int(rnd, 2, 11), add = (q * k * s) / t - p * k;
    return gcd(p, q) === 1 && gcd(s, t) === 1 && isI((q * k) / t) && add > 5 && add < 200 && (s !== p || t !== q) ? { p, q, k, s, t } : undefined;
  }), a = p * k, b = q * k, need = (b * s) / t, r = need - a;
  return xn(rnd, `A box has ${A} and ${B} beads in the ratio ${p}:${q}. There are ${a + b} beads in all. How many ${A} beads must be added so that the ratio is ${s}:${t}?`, r, [
    [need, `So many ${A} beads are needed in all. ${a} are there already.`], [((a + b) * s) / (s + t) - a, `The total does not stay ${a + b}. Only the number of ${B} beads stays.`], [(s - p) * k, `One part is not ${k} beads in the new ratio. Start with the ${b} ${B} beads.`], [a, `So many ${A} beads are there at the start.`], [(a * t) / s - b, `That would be ${B} beads that are added.`], [b - a, "That is only the difference of the two colors at the start."],
  ], `One part is ${a + b} ${D} ${p + q} = ${k}. So there are ${a} ${A} and ${b} ${B} beads. For ${b} ${B} beads, ${s}:${t} needs ${b} ${D} ${t} ${X} ${s} = ${need} ${A} beads. ${need} ${M} ${a} = ${r}.`, I1);
};
/** 2.2.1: the rest of a pool, in minutes. */
const uf: Maker = (rnd) => {
  const W = pick(rnd, ["pool", "tank", "pond"]), { a, t, e } = re(() => { const a = rf(rnd, [3, 4, 5, 6, 8, 9]), t = rf(rnd, [2, 3, 4, 5, 6]), e = rf(rnd, [3, 4, 5, 6, 8]), r = ((1 - e) / a) * t * 60; return a < 0.7 && e < 0.81 && isI(r) && r >= 12 && r <= 240 && isI(r / 2) ? { a, t, e } : undefined; }), v = a / t, r = clean(((1 - e) / v) * 60);
  return xn(rnd, `A pump fills ${imp(a)} of a ${W} in ${imp(t)} hour. The ${W} is already ${imp(e)} full. How many minutes does the pump need for the rest?`, r, [
    [60 / v, `That is the time for the whole ${W}. But ${imp(e)} is full already.`], [(e / v) * 60, `That is the time for ${imp(e)} of the ${W}, not for the rest.`], [(1 - e) * t * 60, `In ${imp(t)} hour, the pump does not fill the whole ${W}.`], [(1 - e) * v * 60, "Divide the rest by the unit rate. Do not multiply."], [a * t * 60, `Divide ${imp(a)} by ${imp(t)} to get the part for one hour.`],
  ], `In 1 hour: ${imp(a)} ${D} ${imp(t)} = ${F(v)} of the ${W}. The rest is 1 ${M} ${imp(e)} = ${imp(1 - e)}. ${imp(1 - e)} ${D} ${imp(v)} = ${F(r / 60)} hour${r > 60 ? "s" : ""}, and that is ${r} minutes.`, { ...I1, u: r >= 40 ? 10 : 4 });
};
/** 2.3.1: the same number is added to both parts. */
const dp: Maker = (rnd) => {
  const { a, b, c, d, n } = re(() => { const c = int(rnd, 2, 13), d = int(rnd, c + 1, 15), k = int(rnd, 2, 9), n = int(rnd, 3, 40), a = c * k - n, b = d * k - n; return gcd(c, d) === 1 && d - c > 1 && a > 1 && a * d !== b * c && k !== n ? { a, b, c, d, n } : undefined; }), k = (b - a) / (d - c);
  return xn(rnd, `The same number is added to both parts of the ratio ${a}:${b}. Now it forms a proportion with ${c}:${d}. Which number was added?`, n, [
    [k, `${k} is the number that both parts of ${c}:${d} are multiplied by.`], [c * k, `That is the new first part. The question asks what was added to ${a}.`], [d * k, `That is the new second part. The question asks what was added to ${b}.`], [b - a, "That is only the difference of the two parts."], [Math.abs(c - a), `The new ratio does not have to be ${c}:${d} itself, only equal to it.`], [Math.abs(d - b), `The new ratio does not have to be ${c}:${d} itself, only equal to it.`],
  ], `The difference of the parts stays ${b} ${M} ${a} = ${b - a}. In ${c}:${d} it is ${d - c}, so multiply by ${b - a} ${D} ${d - c} = ${k}: ${c * k}:${d * k}. Then ${c * k} ${M} ${a} = ${n}, and ${d * k} ${M} ${b} = ${n}.`, I1);
};
/** 2.3.2: two proportions in a chain. */
const sp: Maker = (rnd) => {
  const { a, b, c, d, e, x, y } = re(() => { const b = int(rnd, 2, 12), c = int(rnd, 3, 30), k = int(rnd, 2, 6), a = b * k, x = c * k, d = int(rnd, 2, 15), e = int(rnd, 2, 15), y = (x * e) / d; return b !== c && d !== e && gcd(d, e) === 1 && isI(y) && y > 3 && y < 300 && y !== x ? { a, b, c, d, e, x, y } : undefined; });
  return xn(rnd, `${a}/x = ${b}/${c}, and x/y = ${d}/${e}. Which number is y?`, y, [
    [x, "That is x. One more step is needed."], [(x * d) / e, `x/y = ${d}/${e} means: ${d} belongs to x, and ${e} belongs to y.`], [((a * b) / c) * (e / d), `In the first proportion, multiply ${a} by ${c} and divide by ${b}.`], [(a * e) / d, `${a} is not x. Find x first.`], [x + e - d, "Multiply. Equivalent ratios do not come from adding."], [x + y, "Here the question is only about y."],
  ], `${b}x = ${a} ${X} ${c} = ${N(a * c)}, so x = ${x}. Then ${x}/y = ${d}/${e}, so ${d}y = ${x} ${X} ${e} = ${N(x * e)}, and y = ${y}.`, I1);
};
/** 2.3.3: an area from a map. */
const sw: Maker = (rnd) => {
  const [c, k] = u(["centimeters", "kilometers"], ["inches", "miles"]), W = pick(rnd, ["forest", "lake", "park"]), { m, s, l, w } = re(() => { const m = int(rnd, 2, 5), s = half(rnd, 1, 6), l = int(rnd, 4, 15), w = int(rnd, 2, 12); return l > w && s > 1 && isI(m * s) && isI(l * s) && isI(w * s) && (l % m || w % m) ? { m, s, l, w } : undefined; }), g = m * s, r = l * s * w * s;
  return xn(rnd, `On a map, ${m} ${c} stand for ${g} ${k}. ${W === "park" ? "A park" : `A ${W}`} is a rectangle, ${l} ${c} long and ${w} ${c} wide on the map. What is its real area in square ${k}?`, r, [
    [l * w, `That is the area on the map, in square ${c}.`], [l * w * s, "Both lengths must be changed, not only one."], [2 * (l + w) * s, "That is the perimeter. The area is length times width."], [l * w * g, `${m} ${c} stand for ${g} ${k}, not 1. And both lengths must be changed.`], [(l * s + w * s), "Multiply the length and the width. Do not add them."], [l * g * w * s, `${m} ${c} stand for ${g} ${k}. So divide by ${m} for both lengths, not only for one.`], [l * g * w * g, `${m} ${c} stand for ${g} ${k}, not 1 of them.`],
  ], `The length is ${l} ${X} ${g} ${D} ${m} = ${l * s} ${k}, and the width is ${w} ${X} ${g} ${D} ${m} = ${w * s} ${k}. The area is ${l * s} ${X} ${w * s} = ${N(r)}.`, { ...I1, u: r >= 1000 ? 100 : r >= 200 ? 20 : 4 });
};
/** 2.3.4: how much is missing for the same color? */
const dw: Maker = (rnd) => {
  const w = u("liters", "gallons"), [A, B] = two(rnd), [P, Q] = pick(rnd, [["blue", "white"], ["red", "yellow"], ["green", "white"]] as const), { k, a, b, h } = re(() => { const k = pick(rnd, [1.5, 2, 2.5, 3, 3.5, 4]), a = int(rnd, 2, 9), b = int(rnd, 5, 20), h = int(rnd, 2, b - 2); return isI(k * a) && isI(k * b) && b > a && h !== a ? { k, a, b, h } : undefined; }), r = b - h;
  return xn(rnd, `${A} mixes ${k * a} ${w} of ${P} paint with ${a} ${w} of ${Q} paint. ${B} has mixed ${k * b} ${w} of ${P} with ${h} ${w} of ${Q}. How many ${w} of ${Q} must ${B} add to get the same color?`, r, [
    [b, `So much ${Q} is needed in all. ${h} ${w} are there already.`], [a + k * (b - a) - h, `The same difference is not the same ratio. Find how much ${P} belongs to 1 of ${Q}.`], [Math.abs(h - a), `More ${P} needs more ${Q}, too. ${a} ${w} are not enough.`], [k * b - h, `That would make both colors equal: ${k * b} and ${k * b}.`], [b + h, `The ${h} ${w} are there already, so take them away.`], [h, `So much ${Q} is there already.`], [b - a, `That only compares how much ${Q} is needed for both.`], [k * r, `That is the ${P} paint for the ${Q} paint that is missing.`],
  ], `${A} takes ${k * a} ${D} ${a} = ${N(k)} ${w} of ${P} for 1 of ${Q}. So ${k * b} ${w} of ${P} need ${k * b} ${D} ${N(k)} = ${b} of ${Q}. ${b} ${M} ${h} = ${r}.`, I1);
};
/** 2.4.1: x stands on both sides. */
const pe: Maker = (rnd) => {
  const { a, b, c, plus } = re(() => { const a = int(rnd, 2, 15), b = int(rnd, 2, 19), c = int(rnd, 2, 30), plus = rnd() < 0.5, v = plus ? c - b : c + b; return v > 0 && b !== c && v !== a ? { a, b, c, plus } : undefined; }), v = plus ? c - b : c + b;
  return xn(rnd, `${a}y ${plus ? "+" : M} ${b}x = ${c}x. What is the constant of proportionality k in y = kx?`, v / a, [
    [c / a, `The ${b}x on the left side must not be forgotten.`], [(plus ? c + b : Math.abs(c - b)) / a, plus ? `Take ${b}x away from both sides.` : `Add ${b}x to both sides.`], [a / v, "That is x divided by y. k is y divided by x."], [v, `y must stand alone. Divide both sides by ${a}, too.`], [b / a, `Bring the ${b}x to the other side first, together with the ${c}x.`],
  ], `${plus ? `Take ${b}x away from` : `Add ${b}x to`} both sides: ${a}y = ${v === 1 ? "" : v}x. Divide by ${a}: y = ${v % a ? `${v}/${a} ` : v / a}x. So k = ${imp(v / a)}.`, { f: imp, u: 1 / a });
};
/** 2.4.2: only the change is known. */
const pt: Maker = (rnd) => {
  const { a, b, c, k } = re(() => { const a = int(rnd, 2, 12), b = int(rnd, a + 2, 20), c = int(rnd, 3, 30), k = half(rnd, 1, 9); return c !== a && c !== b && c !== b - a && k > 1 && isI(k * (b - a)) && at(k * c, 1) ? { a, b, c, k } : undefined; }), d = k * (b - a), r = clean(k * c);
  return xn(rnd, `In a table, y is proportional to x. When x grows from ${a} to ${b}, y grows by ${d}. What is y when x is ${c}?`, r, [
    [(d / b) * c, `${d} belongs to the change of x, not to x = ${b}.`], [(d / a) * c, `${d} belongs to the change of x, not to x = ${a}.`], [d * c, `${d} is the change for ${b - a} more of x, not for 1 more.`], [d + c, "Find out how much y belongs to 1 of x, and multiply."], [c / k, "Multiply x by k. Do not divide."], [k * b, `That is y for x = ${b}.`],
  ], `x grows by ${b} ${M} ${a} = ${b - a}, and y by ${d}. So k = ${d} ${D} ${b - a} = ${N(k)}. For x = ${c}: ${c} ${X} ${N(k)} = ${N(r)}.`, { u: isI(r) ? (r > 60 ? 10 : 1) : 0.5 });
};
/** 2.4.3: two steps, one constant. */
const ck: Maker = (rnd) => {
  const { a, b, p, q } = re(() => { const a = pick(rnd, [0.5, 1.5, 2, 2.5, 3, 4, 5, 6]), b = pick(rnd, [0.5, 1.5, 2, 2.5, 3, 4, 5]), p = int(rnd, 2, 16), q = int(rnd, 2, 16); return a !== b && isI(a * p) && isI(b * q) && q !== a * p && a * b !== 1 ? { a, b, p, q } : undefined; }), r = clean(a * b);
  return xn(rnd, `y is proportional to x, and z is proportional to y. When x is ${p}, y is ${a * p}. When y is ${q}, z is ${b * q}. What is the constant k in z = kx?`, r, [
    [a, "That is the constant from x to y. The question is about z."], [b, "That is the constant from y to z. The question starts with x."], [a + b, "Multiply the two constants. Do not add them."], [(b * q) / p, `z = ${b * q} belongs to y = ${q}, not to x = ${p}.`], [a / b, "Both steps multiply, so multiply the two constants."], [b / a, "Both steps multiply, so multiply the two constants."],
  ], `From x to y: ${a * p} ${D} ${p} = ${N(a)}. From y to z: ${b * q} ${D} ${q} = ${N(b)}. Together: ${N(a)} ${X} ${N(b)} = ${N(r)}.`, { u: 0.5 });
};
/** 2.4.4: y is so much greater than x. */
const we: Maker = (rnd) => {
  const { k, p, x } = re(() => { const k = pick(rnd, [1.25, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6]), p = int(rnd, 2, 16), x = int(rnd, 4, 60); return isI(k * p) && isI(k * x) && p !== x ? { k, p, x } : undefined; }), d = clean((k - 1) * x);
  return xn(rnd, `y is proportional to x, and x = ${p} belongs to y = ${clean(k * p)}. For which x is y exactly ${d} greater than x?`, x, [
    [d / k, `That is x for y = ${d}. But y must be ${d} greater than x.`], [k * x, "That is y. The question asks for x."], [d / (k + 1), `y ${M} x is ${N(k)}x ${M} x, not ${N(k)}x + x.`], [d + p, "The difference grows, too, when x grows."], [d - p, "Find how much greater y is for 1 of x."], [p, `For x = ${p}, y is ${clean((k - 1) * p)} greater.`],
  ], `k = ${clean(k * p)} ${D} ${p} = ${N(k)}, so y = ${N(k)}x. Then y ${M} x = ${k === 2 ? "" : N(k - 1)}x. ${k === 2 ? `So x = ${x}` : `${N(k - 1)}x = ${d}, so x = ${x}`}.`, I1);
};
/** 2.5.1: where does the line start? */
const ig: Maker = (rnd) => {
  const { a, c, m, b } = re(() => { const a = int(rnd, 2, 9), c = int(rnd, a + 2, 18), m = half(rnd, 2, 12), b = int(rnd, 3, 40); return isI(m * a) && isI(m * c) && b !== m && b !== m * a ? { a, c, m, b } : undefined; }), y = m * a + b, z = m * c + b;
  return xn(rnd, `The graph of a relationship is a straight line through (${a}, ${y}) and (${c}, ${z}). How much less must every y be so that y is proportional to x?`, b, [
    [y, `That would bring the point (${a}, ${y}) down to 0. But x is ${a} there, not 0.`], [m, "So much does y grow for each 1 of x. Go back to x = 0 with it."], [z - y, "That is how much y grows between the two points."], [y - a, "A proportional line does not have y = x. Look at how fast y grows."], [y - m, `That goes back only 1 step of x, not ${a}.`], [m * a, `So much does y grow from x = 0 to x = ${a}.`],
  ], `x grows by ${c - a}, and y by ${z - y}. So y grows by ${z - y} ${D} ${c - a} = ${N(m)} for each 1 of x. At x = 0, y is ${y} ${M} ${a} ${X} ${N(m)} = ${b}. So every y must be ${b} less.`, I1);
};
/** 2.5.2: two missing numbers on one line. */
const bg: Maker = (rnd) => {
  const { a, b, c, k } = re(() => { const k = half(rnd, 1, 9), a = int(rnd, 2, 9), b = int(rnd, 3, 15), c = int(rnd, 4, 20); return new Set([a, b, c]).size === 3 && k > 1 && [a, b, c].every((v) => isI(k * v)) && k * b !== c ? { a, b, c, k } : undefined; }), y = k * b, r = y + c;
  return xn(rnd, `The points (${a}, ${k * a}), (${b}, b) and (c, ${k * c}) lie on one straight line with (0, 0). What is b + c?`, r, [
    [y, "That is only b. Add c, too."], [c, "That is only c. Add b, too."], [k * a + b - a + (a + k * c - k * a), "On such a line, multiply and divide by k. Do not add the same number."], [b / k + c, `b is a y. Multiply ${b} by k.`], [y + k * c * k, `c is an x. Divide ${k * c} by k.`], [Math.abs(y - c), "That is the difference of b and c, not the sum."],
  ], `k = ${k * a} ${D} ${a} = ${N(k)}. b = ${b} ${X} ${N(k)} = ${y}, and c = ${k * c} ${D} ${N(k)} = ${c}. b + c = ${y} + ${c} = ${r}.`, I1);
};
/** 2.5.3: how far apart are two lines? */
const eg: Maker = (rnd) => {
  const { a, b, p, q, x } = re(() => { const p = half(rnd, 1, 9), q = half(rnd, 1, 9), a = int(rnd, 2, 10), b = int(rnd, 2, 10), x = int(rnd, 6, 40); return p - q >= 0.5 && a !== b && x !== a && x !== b && isI(p * a) && isI(q * b) && at((p - q) * x, 1) ? { a, b, p, q, x } : undefined; }), r = clean((p - q) * x);
  return xn(rnd, `Two straight lines start at (0, 0). Line A goes through (${a}, ${p * a}), and line B goes through (${b}, ${q * b}). How much higher is line A than line B at x = ${x}?`, r, [
    [p - q, "That is the difference at x = 1."], [Math.abs(p * a - q * b), `The two points do not have the same x. Find both heights at x = ${x}.`], [p * x, "That is the height of line A. Take away the height of line B."], [q * x, "That is the height of line B only."], [(p + q) * x, "That adds the two heights. The question asks for the difference."], [Math.abs(p * a - q * b) * x, `The points are at x = ${a} and x = ${b}. Find k for each line first.`],
  ], `A: k = ${p * a} ${D} ${a} = ${N(p)}. B: k = ${q * b} ${D} ${b} = ${N(q)}. At x = ${x}, A is at ${N(p * x)} and B is at ${N(q * x)}. ${N(p * x)} ${M} ${N(q * x)} = ${N(r)}.`, { u: isI(r) ? (r >= 60 ? 10 : 2) : 0.5 });
};
/** 2.5.4: the whole trip. */
const inn: Maker = (rnd) => {
  const w = u("kilometers", "miles"), [T, lo, hi] = pick(rnd, [["boat", u(16, 10), u(36, 22)], ["bike", u(14, 9), u(25, 15)], ["train", u(70, 45), u(140, 85)]] as const), { v, t, a, e } = re(() => { const v = half(rnd, lo, hi), t = int(rnd, 2, 5), a = int(rnd, 2, 7), e = half(rnd, 1, 4); return a !== t && isI(v * t) && at(v * e, 1) && (T !== "bike" || a + e < 8) ? { v, t, a, e } : undefined; }), r = a + e, d = v * t, l = clean(v * e);
  return xn(rnd, `The graph of a ${T} trip is a straight line from (0, 0) through (${t}, ${d}). The hours go across, and the ${w} go up. After ${a} hours, ${N(l)} ${w} of the trip are left. How many hours does the whole trip take?`, r, [
    [e, `That is only the time for the last ${N(l)} ${w}.`], [t + e, `The ${N(l)} ${w} are left after ${a} hours, not after ${t}.`], [a + t, `The last ${N(l)} ${w} do not need ${t} hours. Find the ${w} for 1 hour.`], [Math.abs(a - e), "Add the time for the rest. Do not take it away."], [a + 1, `Divide ${N(l)} by the ${w} for 1 hour. That is not 1.`], [r + t, `The ${t} hours to the point (${t}, ${d}) are already part of the ${a} hours.`],
  ], `In 1 hour: ${d} ${D} ${t} = ${N(v)} ${w}. The rest takes ${N(l)} ${D} ${N(v)} = ${N(e)} hour${e === 1 ? "" : "s"}. The whole trip takes ${a} + ${N(e)} = ${N(r)} hours.`, { u: isI(r) ? 1 : 0.5 });
};
/** 2.5.5: count the spaces on the grid. */
const gw: Maker = (rnd) => {
  const w = u("liters", "gallons"), { t, v, i, j, s } = re(() => { const v = u(half(rnd, 2, 12), half(rnd, 1, 5)), t = int(rnd, 2, 8), i = pick(rnd, [2, 4, 5, 10]), j = pick(rnd, [2, 3, 4, 5, 6, 8, 10, 20]), s = int(rnd, 3, 12), r = (s * i * v) / j; return isI(t * v) && i !== j && isI(r) && r >= 3 && r <= 20 && r !== s ? { t, v, i, j, s } : undefined; }), r = clean((s * i * v) / j), a = t * v;
  return xn(rnd, `A tap fills ${a} ${w} in ${t} minutes. On its graph, one space across stands for ${i} minutes, and one space up stands for ${j} ${w}. The line starts at (0, 0) and goes ${s} spaces across. How many spaces up does it go?`, r, [
    [s * v, `The spaces do not stand for 1. One space across is ${i} minutes, and one space up is ${j} ${w}.`], [s * i * v, `That is the number of ${w}. One space up stands for ${j} of them.`], [(s * v) / j, `One space across stands for ${i} minutes, not for 1.`], [(s * a) / j, `One space across stands for ${i} minutes, not for ${t}.`], [s, "The line goes up as many spaces as across only if both are equal. Work it out."], [(s * i) / j, `Use the unit rate, too: ${N(v)} ${w} per minute.`],
  ], `${s} spaces across are ${s} ${X} ${i} = ${s * i} minutes. In 1 minute: ${a} ${D} ${t} = ${N(v)} ${w}. In ${s * i} minutes: ${s * i} ${X} ${N(v)} = ${N(s * i * v)} ${w}. ${N(s * i * v)} ${D} ${j} = ${r} spaces up.`, I1);
};
/** 2.6.1: change from a bill. */
const ws: Maker = (rnd) => {
  const w = u("kilogram", "pound"), A = who(rnd), [W, lo, hi] = pick(rnd, [["pears", u(2.4, 1.2), u(4.6, 2.4)], ["grapes", u(4, 2), u(8, 4)], ["tomatoes", u(2.6, 1.4), u(5.5, 3)], ["cherries", u(7, 3.5), u(13, 6)]] as const);
  const { p, a, n, b } = re(() => { const p = int(rnd, 20 * lo, 20 * hi) / 20, a = int(rnd, 2, 8), n = half(rnd, 1, 12), b = pick(rnd, [20, 50, 100]), c = clean(p * n); return n !== a && at(c) && c < b - 1 && c > b * 0.15 && n * 2 !== a ? { p, a, n, b } : undefined; }), c = clean(p * n), g = clean(b - c);
  return xn(rnd, `${a} ${w}s of ${W} cost ${usd(p * a)}. ${A} buys some ${W}, pays with a $${b} bill and gets ${usd(g)} back. How many ${w}s does ${A} buy?`, n, [
    [g / p, `${usd(g)} is the change. First find what ${A} pays for the ${W}.`], [b / p, `${A} does not spend the whole $${b}. Take away the change first.`], [c / (p * a), `Divide by the price of 1 ${w}, not by the price of ${a}.`], [c / a, `Divide by the price of 1 ${w}, not by ${a}.`], [n + a, `The ${a} ${w}s only tell the price.`],
  ], `1 ${w} costs ${usd(p * a)} ${D} ${a} = ${usd(p)}. ${A} pays $${b} ${M} ${usd(g)} = ${usd(c)}. ${usd(c)} ${D} ${usd(p)} = ${N(n)} ${w}${n === 1 ? "" : "s"}.`, { u: 0.5, ok: (v) => at(v, 2) });
};

export const EXTRA2 = { ur, up, cr, er, uf, dp, sp, sw, dw, pe, pt, ck, we, ig, bg, eg, in: inn, gw, ws };
export const THIRD2: Record<string, never> = {};
