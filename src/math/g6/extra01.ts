// Grade 6 Topic 1: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g6/extra01.ts works every answer out again.
import { type GkChapter, int, pick } from "../gk";
import { both, clean, dec, fra, imp, type Maker, qn, ratio, rd, rf, rm, usd, xn } from "./build";
import { D, many, NB, one, re, u, who, X } from "./shared";

const M = "−", F = fra, N = dec, $ = usd;
const den = (v: number) => ratio(v)[1];
/** this many places after the point, or fewer */
const c2 = (v: number) => Math.round(v * 100) / 100;
const pl = (v: number, p: number) => Number.isInteger(clean(v * 10 ** p));

/** 1.1.1: the wrong operation was used; go back and do the right one. */
const as: Maker = (rnd) => {
  const x = rd(rnd, 12, 96, int(rnd, 2, 3)), n = rd(rnd, 130, 890, 1), add = rnd() < 0.5, got = clean(add ? n - x : n + x), r = clean(add ? n + x : n - x);
  return xn(rnd, `${who(rnd)} must ${add ? `add ${N(x)} to` : `subtract ${N(x)} from`} a number, but ${add ? "subtracts it" : "adds it"} instead and gets ${N(got)}. What is the right answer?`, r, [
    [n, "That is the number at the start. Now do what was asked."], [clean(add ? n + 2 * x : n - 2 * x), `That uses ${N(x)} one time too often.`], [clean(add ? got - x : got + x), "That repeats the mistake."], [clean(got + (add ? 20 * x : -20 * x) / 10 + (add ? 0.9 : -0.9)), "Check the tenths."],
  ], `The number at the start: ${N(got)} ${add ? "+" : M} ${N(x)} = ${N(n)}. Then ${N(n)} ${add ? "+" : M} ${N(x)} = ${N(r)}.`);
};
/** 1.1.2: one factor changes; the change is multiplied by the other factor. */
const md: Maker = (rnd) => {
  const a = rd(rnd, 3, 19, 1), d = rd(rnd, 0.2, 1.9, 1), b = rd(rnd, 0.12, 0.98, 2), grow = rnd() < 0.5, c = clean(grow ? a + d : a - d), r = clean(d * b);
  return xn(rnd, `In the product ${N(a)} ${X} ${N(b)} the first factor is changed from ${N(a)} to ${N(c)}. By how much does the product ${grow ? "grow" : "shrink"}?`, r, [
    [d, "That is the change of the factor, not of the product."], [clean(c * b), "That is the new product."], [clean(a * b), "That is the old product."], [clean(r * 10), "The decimal point is one place too far to the right."], [clean(r / 10), "The decimal point is one place too far to the left."],
  ], `The factor changes by ${N(d)}, and the other factor stays ${N(b)}. So the product changes by ${N(d)} ${X} ${N(b)} = ${N(r)}.`);
};
/** 1.1.3: a fence with a gate. */
const aw: Maker = (rnd) => {
  const l = rd(rnd, 8, 24, 1), w = rd(rnd, 4, 7.9, 1), g = u(pick(rnd, [1, 1.5, 2]), pick(rnd, [1, 2, 3])), p = pick(rnd, u([14, 18, 22, 26, 32, 36], [9, 12, 15, 18, 24, 28])), G = 5 * int(rnd, 12, 30), way = clean(2 * (l + w)), cost = clean((way - g) * p), r = clean(cost + G);
  return xn(rnd, `A garden is ${N(l)} ${many("m")} long and ${N(w)} ${many("m")} wide. A fence goes all the way around it, except for a gate of ${N(g)} ${g === 1 ? one("m") : many("m")}. The fence costs $${p} a ${one("m")}, and the gate costs $${G}. What do fence and gate cost together?`, r, [
    [cost, "That is the fence only. Add the gate."], [clean(way * p + G), "No fence is needed where the gate is."], [clean((l + w - g) * p + G), "The garden has two long and two short sides."], [clean(l * w * p + G), "That uses the area. A fence goes around the garden."], [clean((way + g) * p + G), "Take the gate away from the way around, do not add it."],
  ], `All the way around: 2 ${X} (${N(l)} + ${N(w)}) = ${N(way)} ${many("m")}. Without the gate: ${N(clean(way - g))} ${many("m")}. ${N(clean(way - g))} ${X} $${p} = ${$(cost)}, and ${$(cost)} + $${G} = ${$(r)}.`, { f: $ });
};
/** 1.1.3, easy: the second one jumps less far; both together. */
const awE: Maker = (rnd) => {
  const [a, b] = re(() => { const a = who(rnd), b = who(rnd); return a !== b ? [a, b] : undefined; }), x = rd(rnd, u(2.3, 7.2), u(3.6, 11.5), 1), y = rd(rnd, u(0.12, 0.35), u(0.68, 1.95), 2), z = clean(x - y), r = clean(x + z);
  return qn(rnd, "easy", `In the long jump, ${a} jumps ${N(x)} ${many("m")}. ${b} jumps ${N(y)} ${many("m")} less. How many ${many("m")} are both jumps together?`, r, [
    [z, `That is the jump of ${b} only.`], [clean(x + x + y), `${b} jumps less far, so subtract ${N(y)}.`], [clean(x + y), `${N(y)} is only the difference, not the second jump.`], [clean(x + x), "The two jumps are not equally long."], [x, `That is the jump of ${a} only.`],
  ], `The second jump is ${N(x)} ${M} ${N(y)} = ${N(z)}. Together: ${N(x)} + ${N(z)} = ${N(r)}.`);
};
/** 1.1.4: the height comes from the squares, then the rectangle grows. */
const gr: Maker = (rnd) => {
  const [w, h] = both(rnd, 2, 12, 29), k = int(rnd, 2, 9), wide = rnd() < 0.4, n = w * h, r = n + w * k;
  return xn(rnd, `On grids of small squares, 100 to a whole, a rectangle is ${N(w / 10)} ${wide ? "tall" : "wide"} and covers ${n} small squares. It is made ${N(k / 10)} ${wide ? "wider" : "taller"}. How many small squares does it cover now?`, r, [
    [n + k, `Each new ${wide ? "column" : "row"} has ${w} small squares, not 1.`], [w * k, "Those are only the new small squares."], [n + 10 * k, `A new ${wide ? "column" : "row"} is as long as this rectangle, not as long as one whole.`], [n + h * k, `That makes it ${wide ? "taller" : "wider"}.`], [(w + k) * h + w * k, `Only one of the two sides changes.`],
  ], `${N(k / 10)} more means ${k} more ${wide ? "columns" : "rows"}, and each one has ${w} small squares: ${k} ${X} ${w} = ${w * k}. ${n} + ${w * k} = ${N(r)}.`, { u: 10 });
};
/** 1.1.5: two products from one known product. */
const pt: Maker = (rnd) => {
  const n = () => re(() => { const v = int(rnd, 12, 98); return v % 10 ? v : undefined; }), a = n(), b = n(), P = a * b;
  const pr = (p: number, q: number) => `${N(a / 10 ** p)} ${X} ${N(b / 10 ** q)}`, opt: [number, number][] = [[1, 0], [0, 1], [1, 1], [2, 0], [0, 2], [1, 2], [2, 1]];
  const { s, t } = re(() => { const s = pick(rnd, opt), t = pick(rnd, opt); return s[0] + s[1] !== t[0] + t[1] ? { s, t } : undefined; }), i = s[0] + s[1], j = t[0] + t[1], x = P / 10 ** i, y = P / 10 ** j, r = clean(x + y);
  return xn(rnd, `You know that ${a} ${X} ${b} = ${N(P)}. Use it to find ${pr(...s)} + ${pr(...t)}.`, r, [
    [clean(2 * x), `The second product is ${i < j ? "less" : "greater"} than the first one. Count its decimal places.`], [clean(2 * y), "Count the decimal places of each product on its own."], [x, "That is only the first product."], [y, "That is only the second product."], [clean(r * 10), "The decimal point is one place too far to the right."], [clean(r / 10), "The decimal point is one place too far to the left."],
  ], `The first factors have ${i} decimal place${i > 1 ? "s" : ""} in all: ${N(x)}. The second ones have ${j}: ${N(y)}. Together ${N(x)} + ${N(y)} = ${N(r)}.`);
};
/** 1.1.6: what the numbers can have been before they were rounded. */
const es: Maker = (rnd) => {
  const b = int(rnd, 12, 48), a = b + int(rnd, 9, 50), k = int(rnd, 0, 3), hi = (v: number) => clean(v + 0.49), lo = (v: number) => clean(v - 0.5), r = clean([hi(a) + hi(b), lo(a) + lo(b), hi(a) - lo(b), lo(a) - hi(b)][k]), op = k < 2 ? "+" : M, A = k % 2 ? lo(a) : hi(a), B = k === 0 || k === 3 ? hi(b) : lo(b);
  const two = (v: number) => v.toFixed(2);
  return xn(rnd, `Two numbers with two decimal places are rounded to whole numbers. The first one becomes ${a}, and the second one ${b}. What is the ${k % 2 ? "least" : "greatest"} possible ${k < 2 ? "sum of the two numbers" : "difference, the first number minus the second one"}?`, r, [
    [k < 2 ? a + b : a - b, "That is the estimate. The numbers themselves can be greater or less."], [clean(k < 2 ? r + (k ? 0.02 : 0.02) : r + (k === 2 ? 0.01 : -0.01)), k === 1 ? "That number is not the least one." : "A number with 50 hundredths would round up."], [clean(k < 2 ? a + b + (k ? -0.5 : 0.49) : a - b + (k === 2 ? 0.49 : -0.5)), "Both numbers were rounded, not only one."], [clean(k === 2 ? hi(a) - hi(b) : k === 3 ? lo(a) - lo(b) : a + b + (k ? -0.9 : 0.9)), k > 1 ? `For the ${k === 2 ? "greatest difference, take away as little" : "least difference, take away as much"} as possible.` : "Use two decimal places for each number."], [clean(k > 1 ? a - b + (k === 2 ? 0.9 : -0.9) : a + b + (k ? -0.49 : 0.5)), "Look at the hundredths, too."],
  ], `The first number is at ${k % 2 ? "least" : "most"} ${two(A)}, and the second one at ${B < b ? "least" : "most"} ${two(B)}. ${two(A)} ${op} ${two(B)} = ${N(r)}.`, { f: (v) => N(v) });
};
/** 1.2.1: the remainder was written after the point. */
const dq: Maker = (rnd) => {
  const d = pick(rnd, [4, 8, 16, 20, 25, 32, 40]), q = int(rnd, 12, 98), m = int(rnd, 1, Math.min(9, d - 1)), n = d * q + m, bad = clean(q + m / 10), good = clean(q + m / d), r = clean(Math.abs(bad - good)), more = good > bad;
  return xn(rnd, `${who(rnd)} divides ${N(n)} by ${d}, gets ${q}, remainder ${m}, and writes ${N(bad)}. By how much is this too ${more ? "small" : "great"}?`, r, [
    [m / 10, "That is the part that was written after the point. Compare it with the right one."], [m / d, "That is the right part after the point. Compare it with the wrong one."], [clean(r * 10), "The decimal point is one place too far to the right."], [clean(r / 10), "The decimal point is one place too far to the left."], [clean(m / 10 + m / d), "Subtract the two parts, do not add them."],
  ], `The remainder must be divided, too: ${m} ${D} ${d} = ${N(m / d)}. So the right quotient is ${N(good)}, and ${N(Math.max(good, bad))} ${M} ${N(Math.min(good, bad))} = ${N(r)}.`);
};
/** 1.2.2: the same number, another divisor. */
const dd: Maker = (rnd) => {
  const { a, b, q, n, r } = re(() => { const a = rd(rnd, 0.2, 0.9, 1), b = pick(rnd, [0.02, 0.04, 0.05, 0.08, 0.25, 0.3, 0.6, 0.12, 0.15]), q = rd(rnd, 2, 39, 1), n = clean(q * a), r = clean(n / b); return a !== b && pl(r, 2) ? { a, b, q, n, r } : undefined; });
  return xn(rnd, `A number divided by ${N(a)} is ${N(q)}. What do you get if you divide the same number by ${N(b)}?`, r, [
    [n, "That is the number. Now divide it by the new divisor."], [clean(q / b), `Find the number first, and divide that one, not ${N(q)}.`], [clean(r / 10), "The decimal point is one place too far to the left."], [clean(r * 10), "The decimal point is one place too far to the right."], [clean(n * b), "That multiplies by the new divisor."], [clean((q * b) / a), "That is turned around: a smaller divisor gives a greater quotient."],
  ], `The number is ${N(q)} ${X} ${N(a)} = ${N(n)}. Then ${N(n)} ${D} ${N(b)} = ${N(r)}.`);
};
/** 1.2.3: two stores, one amount. */
const FOOD: [string, number, number][] = [["rice", 2, 4], ["apples", 2, 5], ["beans", 2, 5], ["nuts", 11, 19], ["cheese", 12, 24]];
const dw: Maker = (rnd) => {
  const [f, lo, hi] = pick(rnd, FOOD), { p, q, a, b, n } = re(() => { const p = int(rnd, lo * 10, hi * 10) / 10, q = clean(p + int(rnd, 2, lo > 9 ? 25 : 9) / 10), a = pick(rnd, [1.5, 2.5, 3.5, 4.5]), b = pick(rnd, [0.5, 1.2, 1.5, 2.5, 3, 4]), n = int(rnd, 6, 18); return a !== b && pl(p * a, 2) && pl(q * b, 2) ? { p, q, a, b, n } : undefined; });
  const d = clean(q - p), r = clean(d * n), A = clean(p * a), B = clean(q * b), am = (v: number) => `${N(v)}${NB}${many("kg")}`;
  return xn(rnd, `In one store, ${am(a)} of ${f} cost ${$(A)}. In another store, ${am(b)} of the same ${f} cost ${$(B)}. ${who(rnd)} needs ${am(n)}. At these prices, how much less do they cost in the first store?`, r, [
    [d, `That is the difference for one ${one("kg")}.`], [clean(p * n), "That is the cost in the first store."], [clean(q * n), "That is the cost in the second store."], [Math.abs(clean(A - B)), "The two amounts are not the same. Find the price of one first."], [clean(Math.abs(A - B) * n), "First find the price of one in each store."],
  ], `One ${one("kg")} costs ${$(A)} ${D} ${N(a)} = ${$(p)} in the first store and ${$(B)} ${D} ${N(b)} = ${$(q)} in the second one. The difference is ${$(d)}, and ${n} ${X} ${$(d)} = ${$(r)}.`, { f: $ });
};
/** 1.3.1: two factors, then the result: what was the fraction? */
const fm: Maker = (rnd) => {
  const { s, a, b, r } = re(() => { const s = rf(rnd, [3, 4, 5, 7, 8, 9]), a = rf(rnd, [3, 4, 5, 6, 8]), b = rf(rnd, [2, 3, 4, 5, 7]), r = s * a * b; return a !== b && s !== a && s !== b && den(r) <= 120 ? { s, a, b, r } : undefined; });
  return xn(rnd, `A fraction is multiplied by ${F(a)}. The result is multiplied by ${F(b)}, and in the end there is ${F(r)}. Which fraction was it at the start?`, s, [
    [r / b, `That undoes only the factor ${F(b)}.`], [r / a, `That undoes only the factor ${F(a)}.`], [r * a * b, "That multiplies once more. Go back with the opposite operation."], [a * b, "That is the product of the two factors."], [r / (a + b), "Multiply the two factors, do not add them."],
  ], `Both factors together: ${F(a)} ${X} ${F(b)} = ${F(a * b)}. The fraction times ${F(a * b)} is ${F(r)}, so it is ${F(r)} ${D} ${F(a * b)} = ${F(s)}.`, { f: F });
};
/** 1.3.2: the sides of a square grow. */
const mm: Maker = (rnd) => {
  const { a, d } = re(() => { const a = rm(rnd, 2, 9, [2, 3, 4, 5]), d = pick(rnd, [1 / 2, 1 / 3, 2 / 3, 1 / 4, 3 / 4, 1, 2, 1 / 5, 2 / 5]); return den(a + d) <= 5 && den(a * d) <= 30 ? { a, d } : undefined; }), b = a + d, r = b * b - a * a;
  return xn(rnd, `The sides of a square are ${F(a)} units long. Each side is made ${F(d)} unit${d > 1 ? "s" : ""} longer. By how many square units does the area grow?`, r, [
    [d * d, `That is only the small corner. Two long strips are added, too.`], [b * b, "That is the whole new area."], [a * a, "That is the old area."], [2 * a * d, "The small corner is missing."], [4 * d, "That is the change of the way around."], [a * d + d * d, "Two strips are added, not only one."],
  ], `The new sides are ${F(b)} units long. ${F(b)} ${X} ${F(b)} = ${F(b * b)}, and before it was ${F(a)} ${X} ${F(a)} = ${F(a * a)}. ${F(b * b)} ${M} ${F(a * a)} = ${F(r)}.`, { f: F });
};
/** 1.3.3: a part, then a part of the rest. */
const fw: Maker = (rnd) => {
  const { a, b, n, r } = re(() => { const a = rf(rnd, [3, 4, 5, 6, 7]), b = rf(rnd, [2, 3, 4, 5]), n = u(int(rnd, 40, 300), int(rnd, 20, 90)) + pick(rnd, [0, 1 / 2]), r = n * (1 - a) * (1 - b); return a !== b && a < 0.7 && den(r) <= 12 && den(n * (1 - a)) <= 12 ? { a, b, n, r } : undefined; }), P = who(rnd);
  return xn(rnd, `A barrel holds ${F(n)} ${many("L")} of rainwater. On Monday ${P} uses ${F(a)} of it for the garden. On Tuesday ${P} uses ${F(b)} of the rest. How many ${many("L")} are left?`, r, [
    [n * (1 - a), "That is what was left after Monday."], [n * (1 - a) * b, "That is the water of Tuesday, not what is left."], [n * (1 - a - b), `${F(b)} of the rest is less than ${F(b)} of the whole barrel.`], [n - n * a * b, "That takes away only a part of a part."], [n * a * b, "That multiplies the two parts that were used."],
  ], `After Monday ${F(1 - a)} is left: ${F(1 - a)} ${X} ${F(n)} = ${F(n * (1 - a))}. After Tuesday ${F(1 - b)} of this is left: ${F(1 - b)} ${X} ${F(n * (1 - a))} = ${F(r)}.`, { f: F });
};
/** 1.3.4: small parts with exactly one color. */
const mo: Maker = (rnd) => {
  const { a, b, c, r } = re(() => { const a = rf(rnd, [3, 4, 5, 6]), b = rf(rnd, [3, 4, 5, 7, 8]), c = den(a) * int(rnd, 2, 5), r = den(b) * int(rnd, 2, 4); return c !== r && c * r <= 600 ? { a, b, c, r } : undefined; }), B = Math.round(a * c), Y = Math.round(b * r), x = B * (r - Y), y = Y * (c - B), ans = x + y;
  return xn(rnd, `A square is cut into ${c} columns and ${r} rows. ${F(a)} of the columns are blue, and ${F(b)} of the rows are yellow. How many small parts have exactly one color?`, ans, [
    [B * Y, "Those have both colors."], [x, "Those are only blue. The yellow ones without blue count, too."], [y, "Those are only yellow. The blue ones without yellow count, too."], [c * r - B * Y, "That counts the white parts, too."], [B * r + Y * c, "The parts with both colors do not count."], [ans + B * Y, "Leave out the parts with both colors."],
  ], `${B} columns are blue and ${Y} rows are yellow. Only blue: ${B} ${X} ${r - Y} = ${x}. Only yellow: ${Y} ${X} ${c - B} = ${y}. Together ${ans}.`, { int: true });
};
/** 1.3.5: how far apart are the two products around the exact one? */
const ep: Maker = (rnd) => {
  const A = int(rnd, 11, 59), B = int(rnd, 3, 12), a = A + rf(rnd, [3, 4, 5, 7, 8]), b = B + rf(rnd, [3, 4, 5, 6, 9]), lo = A * B, hi = (A + 1) * (B + 1), r = hi - lo;
  return xn(rnd, `Round both factors of ${F(a)} ${X} ${F(b)} down to whole numbers, and then both up. The exact product lies between the two results. How far apart are they?`, r, [
    [lo, "That is the product of the lower numbers."], [hi, "That is the product of the upper numbers."], [1, "The factors are 1 apart, but the products are not."], [A + B, "The small corner, 1 times 1, is missing."], [Math.abs((A + 1) * B - lo) + 1, "Both factors must be rounded up for the second product."], [Math.abs(A - B), "Multiply the numbers of each pair."],
  ], `Down: ${A} ${X} ${B} = ${N(lo)}. Up: ${A + 1} ${X} ${B + 1} = ${N(hi)}. ${N(hi)} ${M} ${N(lo)} = ${r}.`, { u: 1, int: true });
};
/** 1.3.6: from three parts to the fourth, with one whole number known. */
const am: Maker = (rnd) => {
  const { a, b, f, h } = re(() => { const [a, b] = both(rnd, 2, 3, 12), f = rf(rnd, [2, 3, 4, 5, 6]), h = rf(rnd, [2, 3, 4, 5, 7]); return f !== h && f * b !== a * h ? { a, b, f, h } : undefined; }), r = f * h, O = f * b, Y = a * h;
  return xn(rnd, `An area model shows a product of two mixed numbers. The first number is ${a} and a fraction. The blue part, whole times whole, is ${a * b}. The orange part, the first fraction times the other whole number, is ${F(O)}. The yellow part, ${a} times the other fraction, is ${F(Y)}. How much is the green part, fraction times fraction?`, r, [
    [f, "That is the first fraction only."], [h, "That is the second fraction only."], [O * Y, "Those are not the two fractions. Find the fractions first."], [f + h, "Multiply the two fractions, do not add them."], [r / b, "Divide each part by one whole number only once."], [r / a / b, `Orange must be divided by ${b} and yellow by ${a}, not by ${a * b}.`], [Math.abs(O - Y), "Find the two fractions first."], [O + Y, "That is the orange and the yellow part together."],
  ], `The other whole number is ${a * b} ${D} ${a} = ${b}. The first fraction is ${F(O)} ${D} ${b} = ${F(f)}, and the other one is ${F(Y)} ${D} ${a} = ${F(h)}. Green: ${F(f)} ${X} ${F(h)} = ${F(r)}.`, { f: F });
};
/** 1.4.1: how much of the way is left after some hops? */
const wm: Maker = (rnd) => {
  const { h, k, W, r } = re(() => { const h = rf(rnd, [3, 4, 5, 6, 7, 8]), k = int(rnd, 4, 13), W = int(rnd, 3, 9), r = W - h * k; return r > 0.1 && r < 4 && den(h * k) > 1 ? { h, k, W, r } : undefined; });
  return xn(rnd, `On a number line, equal hops of ${F(h)} start at 0 and go toward ${W}. After ${k} hops, how far is it still to ${W}?`, r, [
    [h * k, "That is the way of the hops. How much is left?"], [r / h, "That is the number of hops that are still needed, not the way."], [W - h, "That takes away only one hop."], [W - k / den(h), `One hop is ${F(h)}, not 1/${den(h)}.`], [r % 1 || r, "Count the whole numbers that are left, too."],
  ], `${k} ${X} ${F(h)} = ${F(h * k)}. Then ${W} ${M} ${F(h * k)} = ${F(r)}.`, { f: F });
};
/** 1.4.2: two divisions, one factor. */
const wf: Maker = (rnd) => {
  const { a, b } = re(() => { const a = rf(rnd, [3, 4, 5, 6, 7, 8, 9]), b = rnd() < 0.4 ? int(rnd, 2, 9) : rf(rnd, [2, 3, 4, 5, 7]); return a !== b && a * b !== 1 && a !== 1 / b ? { a, b } : undefined; }), r = 1 / a / b;
  return xn(rnd, `A number is divided by ${F(a)}, and then the result is divided by ${F(b)}. By which one number can you multiply at once instead?`, r, [
    [a * b, "That is the product of the divisors. Turn it around."], [1 / a, `That replaces only the first division, by ${F(a)}.`], [1 / b, `That replaces only the second division, by ${F(b)}.`], [b / a, `The second divisor must be turned around, too.`], [a / b, "The first divisor must be turned around, too."], [1 / a + 1 / b, "Multiply the two reciprocals, do not add them."],
  ], `Dividing by ${F(a)} is multiplying by ${imp(1 / a)}, and dividing by ${F(b)} is multiplying by ${imp(1 / b)}. Together: ${imp(1 / a)} ${X} ${imp(1 / b)} = ${F(r)}.`, { f: F });
};
/** 1.4.3: the reciprocal of a sum of reciprocals. */
const rc: Maker = (rnd) => {
  const { a, b, ta } = re(() => { const k = int(rnd, 0, 2), a = k ? rm(rnd, 1, 4, [2, 3, 4, 5]) : int(rnd, 2, 12), b = rnd() < 0.5 ? rm(rnd, 1, 5, [2, 3, 4]) : rf(rnd, [3, 4, 5, 7]), dc = k === 2 && pl(a, 2); return a !== b && den(1 / a + 1 / b) <= 60 && ratio(1 / a + 1 / b)[0] <= 60 ? { a, b, ta: dc ? N(a) : F(a) } : undefined; }), s = 1 / a + 1 / b, r = 1 / s;
  return xn(rnd, `Add the reciprocals of ${ta} and ${F(b)}. What is the reciprocal of this sum?`, r, [
    [s, "That is the sum. Now turn it around."], [a + b, "That adds the numbers, not their reciprocals."], [1 / (a + b), "That is the reciprocal of the sum of the two numbers."], [1 / a, `That is only the reciprocal of ${ta}.`], [1 / b, `That is only the reciprocal of ${F(b)}.`], [1 / (a * b), "Add the reciprocals, do not multiply them."],
  ], `The reciprocals are ${F(1 / a)} and ${F(1 / b)}. Their sum is ${imp(s)}, and turned around it is ${imp(r)}${imp(r) === F(r) ? "" : ` = ${F(r)}`}.`, { f: F });
};
/** 1.5.1: other hops to the same point. */
const fo: Maker = (rnd) => {
  const { h, k, j, r } = re(() => { const h = rf(rnd, [3, 4, 5, 7, 8]), k = int(rnd, 1, 5) + rf(rnd, [2, 3, 4]), j = rf(rnd, [2, 3, 4, 5, 6, 8, 10]), r = (h * k) / j; return h !== j && r > 1 && den(h * k) <= 30 && den(r) <= 12 ? { h, k, j, r } : undefined; }), A = h * k;
  return xn(rnd, `${F(k)} hops of ${F(h)} lead from 0 to point A on a number line. How many hops of ${F(j)} lead from 0 to A?`, r, [
    [A, "That is where point A is. Now divide by the new hop."], [k / j, `That leaves out how long the first hops are.`], [(k * j) / h, "That is turned around. Shorter hops must be more hops."], [A * j, "Divide by the new hop, do not multiply."], [h / j, "That is for one of the first hops only."],
  ], `Point A is at ${F(k)} ${X} ${F(h)} = ${F(A)}. ${F(A)} ${D} ${F(j)} = ${F(r)}.`, { f: F });
};
/** 1.5.2: what is left is known. */
const mw: Maker = (rnd) => {
  const { a, rest, r } = re(() => { const a = rf(rnd, [3, 4, 5, 6, 7, 8]), r = u(rm(rnd, 2, 12, [2, 3, 4, 5]), rm(rnd, 3, 16, [2, 3, 4])), rest = r * (1 - a); return a > 0.3 && a !== 0.5 && den(rest) <= 12 ? { a, rest, r } : undefined; }), [s, v] = pick(rnd, [["trail", "walked"], ["bike path", "ridden along"], ["river", "paddled along"]]);
  return xn(rnd, `${who(rnd)} has ${v} ${F(a)} of a ${s}, and ${F(rest)}${NB}${rest <= 1 ? `${one("km")} is` : `${many("km")} are`} still left. How many ${many("km")} long is the whole ${s}?`, r, [
    [rest / a, `The ${F(rest)} belong to the part that is left, not to ${F(a)}.`], [r * a, "That is the part that is done. The question is about the whole."], [rest * (1 - a), "That makes the rest even smaller. Divide by the fraction."], [rest + a, "A fraction of a way and a length cannot be added."], [rest + rest * a, `${F(a)} is a part of the whole, not of the rest.`],
  ], `The rest is 1 ${M} ${F(a)} = ${F(1 - a)} of the whole. ${F(rest)} ${D} ${F(1 - a)} = ${F(r)}.`, { f: F });
};
/** 1.5.3: multiplied instead of divided. */
const df: Maker = (rnd) => {
  const { a, x, got, r } = re(() => { const a = rf(rnd, [3, 4, 5, 6, 7, 8, 9]), x = rf(rnd, [2, 3, 4, 5, 6, 8]), got = a * x, r = x / a; return a !== x && den(got) <= 60 ? { a, x, got, r } : undefined; });
  return xn(rnd, `${who(rnd)} must divide a number by ${F(a)}, but multiplies it by ${F(a)} and gets ${F(got)}. What is the right quotient?`, r, [
    [x, "That is the number at the start. Now divide it."], [got * a, "That multiplies once more."], [got / a / a / a, "That divides one time too often."], [1 / r, "That is turned around."], [a / got, "Divide the result by the fraction, not the other way around."],
  ], `Go back: ${F(got)} ${D} ${F(a)} = ${F(x)}. That is the number. Then ${F(x)} ${D} ${F(a)} = ${F(r)}.`, { f: F });
};
/** 1.5.4: toward each other. */
const ds: Maker = (rnd) => {
  const { a, t, b, s, W, r, v, w } = re(() => { const a = rf(rnd, [2, 3, 4, 5]), t = rf(rnd, [4, 5, 6, 8]), b = rf(rnd, [2, 3, 4, 5]), s = rf(rnd, [3, 5, 6, 10]), v = a / t, w = b / s, r = pick(rnd, [1 / 2, 1 / 3, 2 / 3, 3 / 4, 1 / 4, 2, 3, 3 / 2]), W = (v + w) * r; return t < 0.7 && s < 0.7 && v >= 1 && w >= 1 && v < 5 && w < 5 && v !== w && den(v) <= 4 && den(w) <= 4 && den(W) <= 12 && den(v + w) <= 12 && u(W < 7, W > 1.5 && W < 12) ? { a, t, b, s, W, r, v, w } : undefined; });
  const am = (q: number) => `${F(q)}${NB}${q <= 1 ? one("km") : many("km")}`;
  return xn(rnd, `Two robots start at the two ends of a path of ${am(W)} and roll toward each other. One rolls ${am(a)} in ${F(t)} of an hour. The other one rolls ${am(b)} in ${F(s)} of an hour. After how many hours do they meet?`, r, [
    [W / v, "That is the time of the first robot alone."], [W / w, "That is the time of the second robot alone."], [v + w, "That is how far they roll together in one hour."], [W / Math.abs(v - w), "They roll toward each other, so add the two speeds."], [W / (a + b), `These ways do not take one hour. Find the way in one hour first.`], [W / (v * w), "Add the two speeds, do not multiply them."], [t * s, "The two times do not tell when they meet. Find the speeds first."], [r * t, "The way in one hour is already found. No time is multiplied again."], [W * (v + w), "Divide the path by what they roll in one hour."],
  ], `In one hour the first robot rolls ${F(a)} ${D} ${F(t)} = ${F(v)}, and the second one ${F(b)} ${D} ${F(s)} = ${F(w)}. Together that is ${F(v + w)}. ${F(W)} ${D} ${F(v + w)} = ${F(r)}.`, { f: F });
};
/** 1.6.1: the missing divisor, used again. */
const dm: Maker = (rnd) => {
  const { a, n, q, r } = re(() => { const a = rm(rnd, 2, 12, [2, 3, 4, 5, 8]), n = rm(rnd, 1, 4, [2, 3, 4, 5]), q = a / n, r = a * n; return den(q) <= 12 && q > 1 && den(r) <= 24 && q !== n ? { a, n, q, r } : undefined; });
  return xn(rnd, `${F(a)} divided by a number is ${F(q)}. What do you get if you multiply ${F(a)} by the same number?`, r, [
    [n, "That is the number. Now multiply."], [a * q, `That multiplies by the quotient ${F(q)}. Find the number first.`], [a / q / q, "That divides once more."], [q * n, `That leads back to ${F(a)}.`], [n + a, "Multiply, do not add."], [1 / n, "That is the number turned around."],
  ], `The number is ${F(a)} ${D} ${F(q)} = ${F(n)}. Then ${F(a)} ${X} ${F(n)} = ${imp(a)} ${X} ${imp(n)} = ${F(r)}.`, { f: F });
};
/** 1.6.2: a slower way back. */
const dx: Maker = (rnd) => {
  const { W, t, v, d, r } = re(() => { const t = rm(rnd, 1, 2, [2, 3, 4]), v = u(int(rnd, 20, 36) / 2, int(rnd, 16, 28) / 2), W = v * t, d = pick(rnd, [1, 3 / 2, 2, 5 / 2, 3]), r = W / (v - d); return den(W) <= 8 && den(r) <= 15 ? { W, t, v, d, r } : undefined; });
  return xn(rnd, `${who(rnd)} rides ${F(W)}${NB}${many("km")} in ${F(t)} hours at a steady speed. On the way back, the speed is ${F(d)}${NB}${d <= 1 ? one("km") : many("km")} per hour less. How many hours does the way back take?`, r, [
    [t, "That is the time for the way there. The way back is slower."], [v, "That is the speed of the way there."], [v - d, "That is the speed of the way back, not its time."], [W / (v + d), "The way back is slower, so subtract from the speed."], [r + t, "That is the time for both ways."], [t + d, "A speed cannot be added to a time."],
  ], `The speed there: ${F(W)} ${D} ${F(t)} = ${F(v)}. Back: ${F(v)} ${M} ${F(d)} = ${F(v - d)}. The time is ${F(W)} ${D} ${F(v - d)} = ${F(r)} hours.`, { f: F });
};
/** 1.6.3: about how long for more? */
const JOB: [string, string, string][] = [["A printer prints", "pages", "minutes"], ["A machine fills", "jars", "minutes"], ["A bakery bakes", "trays of bread", "hours"], ["A robot packs", "boxes", "hours"]];
const eq: Maker = (rnd) => {
  const [A, things, time] = pick(rnd, JOB), q = int(rnd, 6, 19), t = int(rnd, 3, 9), h = re(() => { const h = int(rnd, 11, 30); return h !== q && h > t ? h : undefined; }), near = (n: number) => { const f = rf(rnd, [5, 6, 7, 8, 9]), x = f < 0.5 ? n + f : n - 1 + f; return x; }, a = near(q * t), b = near(t), m = q * h;
  return xn(rnd, `${A} ${F(a)} ${things} in ${F(b)} ${time}. Use the nearest whole numbers: about how many ${time} are needed for ${m} ${things}?`, h, [
    [q, `That is about how many ${things} are done in one of the ${time}.`], [m / t, `Divide by the number of ${things} in one of the ${time}, not by ${t}.`], [t + q, "Divide, do not add."], [Math.round(m / (q * t)), `That is how many times ${q * t} fits. Each time takes ${t} ${time}.`], [q * t, `That is the first number of ${things}, rounded.`], [h + t, `The first ${t} ${time} are not added.`],
  ], `About ${q * t} ${D} ${t} = ${q} in one ${time.slice(0, -1)}. Then ${m} ${D} ${q} = ${h} ${time}.`, { u: 1, int: true });
};
/** 1.7.1: backward through two parts and an amount. */
const rn: Maker = (rnd) => {
  const { a, b, c, e, r, x } = re(() => { const a = rf(rnd, [3, 4, 5]), b = rf(rnd, [2, 3, 4, 5]), c = rd(rnd, 0.5, 4.5, 1), r = u(int(rnd, 20, 140), int(rnd, 9, 60)) / 2, x = clean(r * (1 - a) * (1 - b)), e = clean(x - c); return a !== b && e >= 0.5 && pl(e, 2) && pl(r * (1 - a), 2) ? { a, b, c, e, r, x } : undefined; }), P = who(rnd), y = clean(r * (1 - a));
  return xn(rnd, `${P} uses ${F(a)} of the water in a barrel for the trees, then ${F(b)} of the rest for the flowers, and then ${N(c)}${NB}${many("L")} for the car. Now ${N(e)}${NB}${e === 1 ? one("L") : many("L")} are left. How many ${many("L")} were in the barrel at first?`, r, [
    [x, "That is the water before the car was washed."], [y, "That is the water before the flowers got theirs."], [clean(e / (1 - a) / (1 - b)), `The ${N(c)} for the car must be added first.`], [clean(x / (1 - a)), `The part for the flowers was forgotten.`], [clean(x / (a * b)), "Use the parts that are left, not the parts that are used."], [clean(x / Math.abs(1 - a - b)), `${F(b)} of the rest is not ${F(b)} of the barrel.`],
  ], `Before the car: ${N(e)} + ${N(c)} = ${N(x)}. That is ${F(1 - b)} of the rest, so the rest was ${N(x)} ${D} ${F(1 - b)} = ${N(y)}. That is ${F(1 - a)} of the barrel: ${N(y)} ${D} ${F(1 - a)} = ${N(r)}.`);
};
/** 1.7.2: the price that brings the profit. */
const MADE: [string, number, number][] = [["mugs", 2, 6], ["candles", 2, 7], ["plants", 3, 8], ["T-shirts", 6, 12], ["lamps", 15, 30]];
const mn: Maker = (rnd) => {
  const [T, lo, hi] = pick(rnd, MADE), { n, k, c, p, g } = re(() => { const n = int(rnd, 20, 60), k = int(rnd, 2, 6), c = int(rnd, lo * 4, hi * 4) / 4, p = clean(c + int(rnd, 4, hi * 2) / 2), g = clean((n - k) * p - n * c); return Number.isInteger(g) && g >= 20 ? { n, k, c, p, g } : undefined; }), cost = clean(n * c), sad = T === "plants" ? "die" : T === "T-shirts" ? "have holes" : "break";
  return xn(rnd, `A shop buys ${n} ${T} for ${$(c)} each. ${k} of them ${sad} and cannot be sold. What must each of the others cost if the shop wants a profit of $${N(g)}?`, p, [
    [c2((cost + g) / n), `Only ${n - k} are left to sell.`], [c2(cost / (n - k)), "That only covers the costs. There is no profit yet."], [c2(g / (n - k)), "That forgets what the shop paid."], [c2(c + g / n), `The ${k} that cannot be sold bring no money.`], [c2(((n - k) * c + g) / (n - k)), `The shop paid for all ${n}.`],
  ], `The shop pays ${n} ${X} ${$(c)} = ${$(cost)}. With the profit, ${$(cost)} + $${N(g)} = ${$(cost + g)} must come in. ${$(cost + g)} ${D} ${n - k} = ${$(p)}.`, { f: $ });
};

export const THIRD1: Record<string, NonNullable<GkChapter["third"]>> = { aw: { easy: awE } };
export const EXTRA1 = { as, md, aw, gr, pt, es, dq, dd, dw, fm, mm, fw, mo, ep, am, wm, wf, rc, fo, mw, df, ds, dm, dx, eq, rn, mn };
