// Grade 6 Topic 5: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g6/extra05.ts works every answer out again.
import { int, pick, type Rnd, shuffled } from "../gk";
import { clean, dec as N, type Maker, rd, usd, xn, xt } from "./build";
import { D, many, NB, one, re, u, who, X } from "./shared";
import { low, TWO } from "./t05";

const M = "−", I1 = { int: true, u: 1 } as const;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const sf = (a: number, b: number): [number, number] => { const g = gcd(a, b); return [a / g, b / g]; };
const R = (a: number, b: number) => { const [x, y] = sf(a, b); return `${x}:${y}`; };
const some = <T>(rnd: Rnd, l: readonly T[], n: number): T[] => shuffled(rnd, [...l]).slice(0, n);
/** two different numbers without a common factor */
const co = (rnd: Rnd, lo: number, hi: number): [number, number] => re(() => { const a = int(rnd, lo, hi), b = int(rnd, lo, hi); return a !== b && gcd(a, b) === 1 ? [a, b] : undefined; });
const MIN = (n: number) => `${n} minute${n === 1 ? "" : "s"}`;
const TF = ["Work in the small unit first, and change at the end.", "Calculate once more, step by step."];

/** 5.1.1: one kind compared with both others together. */
const wr: Maker = (rnd) => {
  const [th, k] = pick(rnd, [["A box holds", ["red", "blue", "white"], "beads"], ["A pond has", ["orange", "black", "silver"], "fish"], ["A lot has", ["red", "white", "gray"], "cars"], ["A garden has", ["yellow", "pink", "white"], "roses"]].map((z): [[string, string], string[]] => [[z[0] as string, z[2] as string], z[1] as string[]])), { a, b, c } = re(() => { const g = int(rnd, 2, 9), [p, q] = co(rnd, 2, 9), c = p * g, o = q * g, a = int(rnd, 5, o - 5), b = o - a; return o > 12 && new Set([a, b, c]).size === 3 && c > 5 ? { a, b, c } : undefined; }), T = a + b + c, o = a + b;
  return xt(rnd, `${th[0]} ${T} ${th[1]}. ${a} of them are ${k[0]}, ${b} are ${k[1]}, and the others are ${k[2]}. What is the ratio of the ${k[2]} ${th[1]} to all the other ${th[1]}, in simplest form?`, R(c, o), [
    [R(c, T), `${T} are all the ${th[1]}. Compare with the ${k[0]} and ${k[1]} ones only.`], [R(o, c), `The ${k[2]} ${th[1]} are named first.`], [R(c, a), `The ${k[1]} ${th[1]} belong to the others, too.`], [R(c, b), `The ${k[0]} ${th[1]} belong to the others, too.`], [R(o, T), `That compares the ${k[0]} and ${k[1]} ones with all.`], [R(a, b), `That compares only ${k[0]} and ${k[1]}.`],
  ], `${T} ${M} ${a} ${M} ${b} = ${c} are ${k[2]}. The others are ${a} + ${b} = ${o}. ${c}:${o} in simplest form is ${R(c, o)}.`);
};
/** 5.1.2: two rows are known together, the other two are compared. */
const T3: [string, string, string, string][] = [["Roses", "Tulips", "Lilies", "flowers"], ["Goats", "Sheep", "Cows", "animals"], ["Cars", "Vans", "Buses", "vehicles"], ["Oaks", "Pines", "Maples", "trees"]];
const td: Maker = (rnd) => {
  const [x, y, z] = pick(rnd, T3), { a, b, c, e } = re(() => { const a = int(rnd, 1, 6), b = int(rnd, 1, 6), c = int(rnd, 2, 8), e = int(rnd, 6, 35); return new Set([a, b, c]).size === 3 && c - a > 1 ? { a, b, c, e } : undefined; }), K = (a + b) * e, k = c - a;
  return xn(rnd, `${x} and ${low(y)} together are ${K}. How many more ${low(z)} than ${low(x)} are there?`, k * e, [
    [e, "That is one box."], [c * e, `That is the number of all ${low(z)}.`], [Math.abs(c - b) * e, `Compare with the ${low(x)}, not with the ${low(y)}.`], [(c - a - b) * e, `Compare the ${low(z)} only with the ${low(x)}.`], [(K / (a + b + c)) * k, `${K} belongs only to the first two rows.`], [K / 2, "The rows are not equal."], [(k + 1) * e, `The row of ${low(z)} has ${k} boxes more.`], [(k - 1) * e, `The row of ${low(z)} has ${k} boxes more.`], [a * e, `That is the number of ${low(x)}.`], [(c + a) * e, "How many more: subtract, do not add."],
  ], `${a} + ${b} = ${a + b} boxes are ${K}, so one box is ${K} ${D} ${a + b} = ${e}. The ${low(z)} have ${c} ${M} ${a} = ${k} more boxes: ${k} ${X} ${e} = ${k * e}.`, { int: true, u: e, pic: { kind: "tdia", rows: [[x, a], [y, b], [z, c]] } });
};
/** 5.1.3: the boxes change. */
const wm: Maker = (rnd) => {
  const [x, y] = pick(rnd, TWO.filter((t) => t[0] !== "Wins")), { a, b, k, e, top } = re(() => { const a = int(rnd, 2, 7), b = int(rnd, 2, 7), k = int(rnd, 1, 3), e = int(rnd, 4, 15), top = rnd() < 0.5; return a !== b && (top ? a + k !== b : b + k !== a) ? { a, b, k, e, top } : undefined; }), n = k * e, A = top ? a + k : a, B = top ? b : b + k, w = low(top ? x : y);
  return xt(rnd, `Each box stands for ${e}. Now ${n} more ${w} are added. What is the ratio of ${low(x)} to ${low(y)} then, in simplest form?`, R(A, B), [
    [R(a, b), `That is the ratio before the ${n} ${w} are added.`], [R(B, A), `The ${low(x)} are named first.`], [top ? R(a + n, b) : R(a, b + n), `${n} ${w} are not ${n} boxes. One box stands for ${e}.`], [top ? R(a, b + k) : R(a + k, b), `The ${w} get more, not the ${low(top ? y : x)}.`], [R(a + k, b + k), `Only the ${w} get more.`], [top ? R(a + 2 * k, b) : R(a, b + 2 * k), `${n} ${D} ${e} = ${k}: count the new boxes again.`],
  ], `${n} ${D} ${e} = ${k} more box${k === 1 ? "" : "es"} for the ${w}. Then there are ${A} boxes of ${low(x)} and ${B} boxes of ${low(y)}${R(A, B) === `${A}:${B}` ? "" : `: ${A}:${B}`}. The ratio is ${R(A, B)}.`, { pic: { kind: "tdia", rows: [[x, a], [y, b]] } });
};
/** 5.2.1: what must be added to one number? */
const ie: Maker = (rnd) => {
  const { a, b, p, q, first } = re(() => { const [p, q] = co(rnd, 2, 11), e = int(rnd, 3, 9), first = rnd() < 0.5, b = (first ? q : p) * e, g = (first ? p : q) * e, a = int(rnd, 2, g - 3); return g > 8 && a !== b && g - a !== b ? { a, b, p, q, first } : undefined; }), e = b / (first ? q : p), g = (first ? p : q) * e, r = g - a, [s, t] = first ? [a, b] : [b, a];
  return xn(rnd, `Which number must be added to the ${first ? "first" : "second"} number of ${s}:${t} to make the ratio equivalent to ${p}:${q}?`, r, [
    [g, `That is the new ${first ? "first" : "second"} number. How much is added to ${a}?`], [e, `${b} is ${e} ${X} ${first ? q : p}. Multiply ${first ? p : q} by ${e}, too.`], [Math.abs((first ? p : q) - a), `The ${first ? "second" : "first"} number is ${b}, not ${first ? q : p}.`], [(b * (first ? q : p)) / (first ? p : q) - a, `The ${first ? "first" : "second"} number belongs to the ${first ? p : q}.`], [Math.abs(b - a), "The two numbers need not be equal."], [r + (first ? p : q), `${b} is ${e} ${X} ${first ? q : p}.`], [r - (first ? p : q), `${b} is ${e} ${X} ${first ? q : p}.`],
  ], `The ${first ? "second" : "first"} number stays ${b} = ${first ? q : p} ${X} ${e}. So the ${first ? "first" : "second"} one must be ${first ? p : q} ${X} ${e} = ${g}. ${g} ${M} ${a} = ${r}.`, I1);
};
/** 5.2.2: two missing numbers, added. */
const we: Maker = (rnd) => {
  const { p, q, e, f } = re(() => { const [p, q] = co(rnd, 2, 9), e = int(rnd, 3, 12), f = int(rnd, 3, 12); return e !== f && Math.abs(p - q) < 7 ? { p, q, e, f } : undefined; }), A = q * e, B = p * f, x = p * e, y = q * f, r = x + y;
  return xn(rnd, `Both x:${A} and ${B}:y are equivalent to ${p}:${q}. What is x + y?`, r, [
    [x, "That is only x."], [y, "That is only y."], [A + B, "Those are the numbers you know. Find x and y."], [x + (B * p) / q, `${B} is the first number of its ratio, so it belongs to the ${p}.`], [(A * q) / p + y, `${A} is the second number of its ratio, so it belongs to the ${q}.`], [A - (q - p) + B + (q - p), `Multiply, do not use the difference of ${p} and ${q}.`], [e + f, `Those are the numbers that ${p} and ${q} are multiplied by.`], [r + p, "Calculate x once more."], [r - p, "Calculate x once more."], [r + q, "Calculate y once more."], [r - q, "Calculate y once more."],
  ], `${A} = ${q} ${X} ${e}, so x = ${p} ${X} ${e} = ${x}. ${B} = ${p} ${X} ${f}, so y = ${q} ${X} ${f} = ${y}. ${x} + ${y} = ${r}.`, { int: true, u: p });
};
/** 5.2.3: the difference is known, the total is asked. */
const rt: Maker = (rnd) => {
  const [h, k] = pick(rnd, [["Red", "White"], ["Salt", "Flour"], ["Wins", "Losses"], ["Adults", "Kids"], ["Pears", "Plums"], ["Nuts", "Seeds"]]), { p, q, ms, e } = re(() => { const [p, q] = co(rnd, 2, 11), ms = some(rnd, [2, 3, 4, 5, 6, 7], 2).sort((a, b) => a - b), e = int(rnd, 8, 20); return q - p > 1 && e !== p + q ? { p, q, ms, e } : undefined; }), d = (q - p) * e, T = (p + q) * e;
  return xn(rnd, `The table goes on with the same ratio. In one column, the lower number is ${d} greater than the upper one. What do the two numbers of this column add up to?`, T, [
    [q * e, "That is only the lower number."], [p * e, "That is only the upper number."], [(p + q) * d, `The difference of ${p} and ${q} is ${q - p}, so ${d} is not one part.`], [e, "That is one part."], [d, "That is the difference, not the sum."], [T + d, "The difference is already in the lower number."], [(d / (p + q)) * (q - p), `${d} is the difference, not the sum. Divide it by ${q - p}.`], [T + p + q, `${d} ${D} ${q - p} = ${e}: check it again.`], [T - p - q, `${d} ${D} ${q - p} = ${e}: check it again.`], [(d * (p + q)) / q, `${d} belongs to ${q - p} parts.`],
  ], `The ratio is ${p}:${q} in simplest form, with a difference of ${q - p}. ${d} ${D} ${q - p} = ${e}. The numbers are ${p * e} and ${q * e}, and ${p * e} + ${q * e} = ${T}.`, { int: true, u: p + q, pic: { kind: "rtab", heads: [h, k], rows: [ms.map((m) => p * m), ms.map((m) => q * m)] } });
};
/** 5.2.4: one thing is used up, what is left of the other? */
const ew: Maker = (rnd) => {
  const p = who(rnd), [g, gs, s, t] = pick(rnd, [["batch of muffins", "batches", "eggs", "bananas"], ["gift bag", "gift bags", "pens", "erasers"], ["fruit basket", "baskets", "plums", "peaches"], ["bouquet", "bouquets", "roses", "lilies"]]), { a, b, n, l } = re(() => { const a = int(rnd, 2, 7), b = int(rnd, 2, 7), n = int(rnd, 6, 18), l = int(rnd, 4, 30); return a !== b && l >= 1 && n !== a && n !== b ? { a, b, n, l } : undefined; }), A = a * n + l, B = b * n;
  return xn(rnd, `Each ${g} needs ${a} ${s} and ${b} ${t}. ${p} has ${A} ${s} and ${B} ${t}, and makes ${gs} until all the ${t} are used up. How many ${s} are left?`, l, [
    [a * n, `That is how many ${s} are used.`], [n, `That is how many ${gs} ${p} makes.`], [Math.abs(A - B), `For each ${g}, ${a} ${s} and ${b} ${t} are used, not the same number.`], [A - n, `Each ${g} needs ${a} ${s}, not 1.`], [A - b * n, `Those are the ${t}. Each ${g} needs ${a} ${s}.`], [A % a, `The ${t} are used up first, so some ${s} for more ${gs} are left, too.`], [l + a, `${B} ${D} ${b} = ${n} ${gs}.`], [l - a, `${B} ${D} ${b} = ${n} ${gs}.`], [l + 2 * a, `${B} ${D} ${b} = ${n} ${gs}.`],
  ], `${B} ${D} ${b} = ${n} ${gs}. They need ${n} ${X} ${a} = ${n * a} ${s}. ${A} ${M} ${n * a} = ${l}.`, I1);
};
/** 5.3.1: two mixes in one jar. */
const cr: Maker = (rnd) => {
  const [s, S1, g, G1] = pick(rnd, [["scoops of cocoa", "scoops", "glasses of milk", "glasses"], ["spoons of syrup", "spoons", "glasses of water", "glasses"], ["drops of dye", "drops", "jars of water", "jars"]]), { a, b, c, d } = re(() => { const k = int(rnd, 2, 5), [p, q] = co(rnd, 1, 9), a = int(rnd, 2, 15), b = int(rnd, 4, 30), c = p * k - a, d = q * k - b; return q > p && c > 1 && d > 2 && a < b && c < d && a * d !== b * c && a !== c && b !== d ? { a, b, c, d } : undefined; }), A = a + c, B = b + d;
  return xt(rnd, `Mix A has ${a} ${s} for ${b} ${g}. Mix B has ${c} ${s} for ${d} ${g}. Both are poured together. What is the ratio of ${S1} to ${G1} now, in simplest form?`, R(A, B), [
    [R(a, b), "That is mix A alone."], [R(c, d), "That is mix B alone."], [R(B, A), `The ${S1} are named first.`], [R(A, A + B), `That compares the ${S1} with ${S1} and ${G1} together.`], [R(a + d, b + c), `Add ${S1} to ${S1}, and ${G1} to ${G1}.`], [R(Math.abs(a - c), Math.abs(b - d)), "Both mixes are together, so add the numbers."],
  ], `${a} + ${c} = ${A} ${S1}, and ${b} + ${d} = ${B} ${G1}. ${A}:${B} in simplest form is ${R(A, B)}.`);
};
/** 5.4.1: from the line to a price. */
const tg: Maker = (rnd) => {
  const [x, y, z, lo, hi] = pick(rnd, [["Boxes", "Pens", "pen", 1, 4], ["Packs", "Cards", "card", 1, 3], ["Bags", "Rolls", "roll", 1, 2], ["Crates", "Melons", "melon", 2, 6]] as [string, string, string, number, number][]), { dx, k, sy, n, c } = re(() => { const dx = int(rnd, 1, 2), dy = int(rnd, 1, 5), sy = pick(rnd, [2, 4, 5, 10]), k = (dy * sy) / dx, n = int(rnd, 7, 20), c = int(rnd, lo, hi); return Number.isInteger(k) && k > 2 && c > 1 && k !== c && k !== n && !(dx === 2 && dy % 2 === 0) ? { dx, k, sy, n, c } : undefined; }), r = n * k * c, one = low(x).replace(/e?s$/, (e) => (e === "es" && x === "Boxes" ? "" : x === "Crates" ? "e" : "")), pts: [number, number][] = []; for (let i = 0; i * dx <= 6 && i * dx * k <= 6 * sy; i++) pts.push([i * dx, i * dx * k]);
  return xn(rnd, `The line shows how many ${low(y)} are in the ${low(x)}. One ${z} costs $${c}. What do the ${low(y)} in ${n} ${low(x)} cost in dollars?`, r, [
    [n * k, `That is the number of ${low(y)}. Each one costs $${c}.`], [n * c, `There are ${k} ${low(y)} in one ${one}, not 1.`], [k * c, `That is the price for one ${one}.`], [n * sy * c, `One space up is ${sy}, but the line goes up ${k} for one ${one}.`], [n * dx * k * c, `${dx * k} ${low(y)} belong to ${dx} ${low(x)}.`], [(n + 1) * k * c, `That is for ${n + 1} ${low(x)}.`], [(n - 1) * k * c, `That is for ${n - 1} ${low(x)}.`], [n * k + c, `Multiply by the price, do not add it.`],
  ], `The line goes through (${dx},${NB}${dx * k}), so ${dx > 1 ? `${dx} ${low(x)} hold ${dx * k}, and ` : ""}one ${one} holds ${k} ${low(y)}. ${n} ${X} ${k} = ${N(n * k)}, and ${N(n * k)} ${X} ${c} = ${N(r)}.`, { int: true, u: k * c, pic: { kind: "plane", x: 6, y: 6, sy, lns: [{ p: pts }], xl: x, yl: y } });
};
/** 5.5.1: the unit rate of a whole trip. */
const ur: Maker = (rnd) => {
  const [v, lo, hi] = pick(rnd, [["ferry", u(18, 11), u(45, 28)], ["cyclist", u(12, 8), u(26, 16)], ["boat", u(14, 9), u(40, 25)], ["hiker", u(3, 2), u(6, 4)]] as [string, number, number][]), { a, b, s, t } = re(() => { const s = int(rnd, 1, 4), t = int(rnd, 2, 5), a = int(rnd, lo, hi), b = int(rnd, lo, hi), r = (a * s + b * t) / (s + t); return s !== t && a !== b && Number.isInteger(clean(r * 10)) && Math.abs(a - b) >= Math.max(1, lo / 5) ? { a, b, s, t } : undefined; }), A = a * s, B = b * t, r = clean((A + B) / (s + t)), K = many("km"), h = (n: number) => `${n} hour${n === 1 ? "" : "s"}`;
  return xn(rnd, `A ${v} ${v === "hiker" ? "walks" : v === "cyclist" ? "rides" : "goes"} ${A} ${K} in ${h(s)}, and then ${B} ${K} in ${h(t)}. What is the unit rate for the whole trip, in ${K} per hour?`, r, [
    [(a + b) / 2, `The two parts take ${h(s)} and ${h(t)}, so the number in the middle is wrong.`], [a, "That is only the first part."], [b, "That is only the second part."], [a + b, "Do not add the two unit rates."], [(A + B) / 2, `Divide by the whole time, ${h(s + t)}.`], [A + B, `That is the whole way. Divide it by ${s + t}.`], [(A + B) / t, `The time of the first part counts, too.`],
  ], `The whole way: ${A} + ${B} = ${A + B} ${K}. The whole time: ${s} + ${t} = ${s + t} hours. ${A + B} ${D} ${s + t} = ${N(r)}.`, { u: 0.5 });
};
/** 5.5.2: in and out at the same time. */
const rw: Maker = (rnd) => {
  const { t, a, o, r } = re(() => { const t = int(rnd, 3, 12), a = int(rnd, u(8, 5), u(30, 18)), o = int(rnd, 2, a - 3), r = int(rnd, 8, 40); return t !== r && o !== t && (a - o) * r % 5 === 0 ? { t, a, o, r } : undefined; }), T = (a - o) * r, L = many("L");
  return xn(rnd, `A tap gives ${a * t} ${L} of water in ${t} minutes. At the same time, ${o} ${L} flow out of the tank every minute. After how many minutes are there ${T} ${L} in the tank, if it is empty at the start?`, r, [
    [T / a, `${o} ${L} flow out every minute, too.`], [T / (a + o), "The water that flows out is subtracted, not added."], [T / (a * t - o), `${a * t} ${L} come in ${t} minutes, not in 1.`], [T / (a * t), `That many times ${t} minutes, and only without a hole.`], [T / o, `${o} ${L} per minute is what flows out.`], [a - o, `That is how many ${L} are added in one minute.`], [r + t, `Divide ${T} by what is added in one minute.`], [(T / (a * t)) * t, `${o} ${L} flow out every minute, too.`], [r - t, `Divide ${T} by what is added in one minute.`],
  ], `In one minute, ${a * t} ${D} ${t} = ${a} ${L} come in and ${o} flow out: ${a} ${M} ${o} = ${a - o} more. ${N(T)} ${D} ${a - o} = ${r}.`, I1);
};
/** 5.6.1: how much time does the second pump save? */
const cp: Maker = (rnd) => {
  const [m, th, hi] = pick(rnd, [["Pump", many("L"), u(30, 20)], ["Printer", "pages", 40], ["Robot", "parcels", 24]] as [string, string, number][]), v = { Pump: "moves", Printer: "prints", Robot: "sorts" }[m]!, { a, b, s, t, T } = re(() => { const a = int(rnd, 6, hi), b = int(rnd, 4, a - 1), s = int(rnd, 2, 9), t = int(rnd, 2, 9), k = int(rnd, 1, 20), L = (a * (a + b)) / gcd(a, a + b), T = L * k; return s !== t && T >= 300 && T <= 2400 && T / (a + b) >= 8 ? { a, b, s, t, T } : undefined; }), A = T / a, C = T / (a + b), r = A - C;
  return xn(rnd, `${m} A ${v} ${a * s} ${th} in ${MIN(s)}, and ${m.toLowerCase()} B ${v} ${b * t} in ${MIN(t)}. There are ${N(T)} ${th} to do. How many minutes are saved if both work together and not only A?`, r, [
    [C, "That is the time for both together. Compare it with A alone."], [A, "That is the time for A alone."], [T / b - A, "That compares A alone with B alone."], [T / b - C, "That compares both together with B alone, not with A."], [T / b, "That is the time for B alone."], [T / (a - b), "Together they are faster, so add the two unit rates."], [A / 2, "B is not as fast as A."], [r + 2, `A alone needs ${A} minutes, and both need ${C}.`], [r - 2, `A alone needs ${A} minutes, and both need ${C}.`],
  ], `A does ${a} per minute: ${N(T)} ${D} ${a} = ${A} minutes. B does ${b}, so both do ${a + b}: ${N(T)} ${D} ${a + b} = ${C} minutes. ${A} ${M} ${C} = ${r}.`, I1);
};
/** 5.6.2: two kinds, other amounts. */
const up: Maker = (rnd) => {
  const P: [string, number, number][] = [["rice", u(2, 1), u(4, 2)], ["nuts", u(9, 5), u(18, 9)], ["cheese", u(12, 6), u(22, 11)], ["grapes", u(4, 2), u(8, 4)], ["cherries", u(7, 4), u(14, 7)], ["potatoes", u(1, 1), u(3, 2)]], [f, g] = some(rnd, P, 2), K = (n: number) => `${n} ${n === 1 ? one("kg") : many("kg")}`;
  const { a, b, n, m, x, y } = re(() => { const a = rd(rnd, f[1], f[2], 1), b = rd(rnd, g[1], g[2], 1), n = int(rnd, 2, 5), m = int(rnd, 2, 5), x = int(rnd, 1, 6), y = int(rnd, 1, 6); return x !== n && y !== m && a !== b && Math.abs(a - b) > 0.3 ? { a, b, n, m, x, y } : undefined; }), A = clean(a * n), B = clean(b * m), r = clean(a * x + b * y);
  return xn(rnd, `${K(n)} of ${f[0]} cost ${usd(A)}, and ${K(m)} of ${g[0]} cost ${usd(B)}. What do ${K(x)} of ${f[0]} and ${K(y)} of ${g[0]} cost together?`, r, [
    [a * y + b * x, `The ${f[0]} and the ${g[0]} are mixed up.`], [A + B, "That is the price of the first amounts."], [A * x + B * y, `${usd(A)} and ${usd(B)} are not the prices for 1 ${one("kg")}.`], [a * x, `That is only the ${f[0]}.`], [b * y, `That is only the ${g[0]}.`], [(a + b) * (x + y), `Each kind has its own amount.`], [((A + B) / (n + m)) * (x + y), `The two kinds have different prices, so calculate each one alone.`], [a + b, `That is the price for 1 ${one("kg")} of each.`],
  ], `1 ${one("kg")} of ${f[0]}: ${usd(A)} ${D} ${n} = ${usd(a)}. 1 ${one("kg")} of ${g[0]}: ${usd(B)} ${D} ${m} = ${usd(b)}. ${x} ${X} ${usd(a)} + ${y} ${X} ${usd(b)} = ${usd(clean(a * x))} + ${usd(clean(b * y))} = ${usd(r)}.`, { f: usd, u: 0.1 });
};
/** 5.7.1: two ratios and a total. */
const rr: Maker = (rnd) => {
  const [x, y, z, al, w] = pick(rnd, [["cats", "dogs", "rabbits", "animals", "An animal shelter has"], ["novels", "comics", "picture books", "books", "A shelf holds"], ["oaks", "pines", "maples", "trees", "A park has"], ["drummers", "dancers", "jugglers", "people", "A parade has"]]), { a, b, c, d, e } = re(() => { const [a, b] = co(rnd, 2, 7), [c, d] = co(rnd, 2, 7), L = (b * c) / gcd(b, c), A = (a * L) / b, C = (d * L) / c, S = A + L + C, e = int(rnd, 2, 12); return b !== c && A !== C && S <= 45 && S * e <= 400 && S * e > 60 && new Set([a, b, c, d]).size > 2 ? { a, b, c, d, e } : undefined; }), L = (b * c) / gcd(b, c), A = (a * L) / b, C = (d * L) / c, S = A + L + C, T = S * e;
  return xn(rnd, `${w} ${x}, ${y}, and ${z}, ${T} ${al} in all. The ratio of ${x} to ${y} is ${a}:${b}, and the ratio of ${y} to ${z} is ${c}:${d}. How many ${z} are there?`, C * e, [
    [A * e, `That is the number of ${x}.`], [L * e, `That is the number of ${y}.`], [(T / (a + b + d)) * d, `The ${y} are ${b} parts in one ratio and ${c} in the other. Make them equal first.`], [(T / (c + d)) * d, `The ${x} belong to the ${T} ${al}, too.`], [(T / (a + b + c + d)) * d, `The ${y} are in both ratios, but count them once.`], [e, "That is one part."], [T / 3, "The three groups are not equal."], [(C + 1) * e, `The ${z} are ${C} of ${S} parts.`], [(C - 1) * e, `The ${z} are ${C} of ${S} parts.`],
  ], `Make the ${y} equal: ${a}:${b} is ${A}:${L}, and ${c}:${d} is ${L}:${C}. All parts: ${A} + ${L} + ${C} = ${S}. One part is ${T} ${D} ${S} = ${e}, and ${C} ${X} ${e} = ${C * e}.`, { int: true, u: e });
};
/** 5.7.2: how fast for the rest? */
const sd: Maker = (rnd) => {
  const [v, lo, hi] = pick(rnd, [["bus", u(8, 5), u(18, 12)], ["truck", u(8, 5), u(16, 11)], ["train", u(14, 9), u(28, 18)]] as [string, number, number][]), { a, b, s, t } = re(() => { const a = int(rnd, lo, hi) * 5, b = int(rnd, lo, hi) * 5, s = int(rnd, 1, 4), t = int(rnd, 2, 4); return Math.abs(a - b) >= 10 && Math.abs(a - b) <= 50 && s !== t ? { a, b, s, t } : undefined; }), T = a * s + b * t, h = s + t, K = many("km");
  return xn(rnd, `A trip of ${T} ${K} should take ${h} hours. For the first ${s === 1 ? "hour" : `${s} hours`}, the ${v} goes ${a} ${K} per hour. How many ${K} per hour must it go for the rest of the time?`, b, [
    [T / h, `That is the average speed. The first part was ${b > a ? "slower" : "faster"}.`], [(T - a * s) / h, `For the rest there are only ${t} hours left.`], [T / t, `The first ${a * s} ${K} are done already.`], [(T - a) / t, `In ${s} hours the ${v} goes ${a * s} ${K}, not ${a}.`], [clean((2 * T) / h - a), "The two parts do not take the same time."], [a, "That is the speed of the first part."], [T - a * s, `That is the distance that is left. Divide it by ${t} hours.`], [b + 10, `${T - a * s} ${K} are left for ${t} hours.`], [b - 10, `${T - a * s} ${K} are left for ${t} hours.`],
  ], `The first part is ${s} ${X} ${a} = ${s * a} ${K}. ${T} ${M} ${s * a} = ${T - s * a} ${K} are left for ${h} ${M} ${s} = ${t} hours. ${T - s * a} ${D} ${t} = ${b}.`, { int: true, u: 5 });
};
/** 5.8.1: both units of a rate change. */
const cc: Maker = (rnd) => {
  const [st, m, b, s, k] = pick(rnd, u([["A conveyor belt moves", 3, "meters", "centimeters", 100], ["A garden hose gives", 3, "liters", "milliliters", 1000], ["A machine fills in", 3, "kilograms", "grams", 1000]], [["A conveyor belt moves", 5, "feet", "inches", 12], ["A fire hose gives", 15, "gallons", "quarts", 4], ["A machine fills in", 15, "pounds", "ounces", 16]]) as [string, number, string, string, number][]), { v } = re(() => { const v = m * int(rnd, 2, u(15, m === 15 ? 12 : 16)); return v !== 60 ? { v } : undefined; }), r = (v * k) / 60, V = `1 ${({ feet: "foot" } as Record<string, string>)[b] ?? b.slice(0, -1)} = ${N(k)} ${s}`;
  return xn(rnd, `${st} ${v} ${b}${st.includes("fills") ? " of sand" : st.includes("hose") ? " of water" : ""} per minute. How many ${s} is that per second?`, r, [
    [v * k, `That is per minute. A minute has 60 seconds, so divide by 60.`], [v / 60, `Change the ${b} into ${s}, too.`], [v * 60, "For 1 second it is less than for 1 minute, so divide by 60."], [(v * 60) / k, `${V}: multiply by ${N(k)}, and divide by 60.`], [(v * k) / 100, "A minute has 60 seconds, not 100."], [(v * (k === 100 ? 1000 : k === 1000 ? 100 : k === 12 ? 3 : k === 4 ? 2 : 12)) / 60, `${V}.`], [(v * k) / 24, "A minute has 60 seconds."],
  ], `${V}. ${v} ${X} ${N(k)} = ${N(v * k)} ${s} per minute. ${N(v * k)} ${D} 60 = ${N(r)} ${s} per second.`, { u: r >= 50 ? 10 : 1 });
};
/** 5.8.2: both amounts change their unit. */
const cu: Maker = (rnd) => {
  const [pw, lo, hi] = pick(rnd, [["plaster", u(200, 8), u(450, 24)], ["paste powder", u(10, 1), u(50, 4)], ["juice powder", u(40, 2), u(120, 6)]] as [string, number, number][]), { g, w, W } = re(() => { const g = u(10, 1) * int(rnd, lo / u(10, 1), hi / u(10, 1)), w = pick(rnd, u([200, 250, 400, 500], [2, 3, 4, 6])), W = int(rnd, u(10, 6), u(60, 40)), n = (W * u(1000, 4)) / w; return Number.isInteger(n) && Number.isInteger(clean(((n * g) / u(1000, 16)) * u(10, 1))) && n * g > u(1000, 16) ? { g, w, W } : undefined; }), k = u(1000, 16), kw = u(1000, 4), [s, b, ws, wb] = u(["grams", "kilograms", "milliliters", "liters"], ["ounces", "pounds", "quarts", "gallons"]), big = W * kw, n = big / w, r = clean((n * g) / k);
  return xn(rnd, `${g} ${g === 1 ? "ounce" : s} of ${pw} ${g === 1 ? "goes" : "go"} into ${w} ${ws} of water. How many ${b} of it go into ${W} ${wb} of water?`, r, [
    [n * g, `Those are ${s}. Change them into ${b}.`], [n, `That is how many times as much water it is. Multiply it by ${g} ${s}.`], [clean((W / w) * g), `Change the ${wb} into ${ws} first.`], [u(r * 10, r * 2), `1 ${b.slice(0, -1)} = ${N(k)} ${s}: count again.`], [u(r / 10, r / 2), `1 ${b.slice(0, -1)} = ${N(k)} ${s}: count again.`], [clean(((big / g) * w) / k), `It is ${N(n)} times as much water, so it takes ${N(n)} times ${g} ${s}.`], [clean((W * g) / k), `${g} ${s} are for ${w} ${ws}, not for 1 ${wb.slice(0, -1)}.`],
  ], `${W} ${X} ${N(kw)} = ${N(big)} ${ws}, and ${N(big)} ${D} ${w} = ${N(n)} times as much water. ${N(n)} ${X} ${g} = ${N(n * g)} ${s}, and ${N(n * g)} ${D} ${N(k)} = ${N(r)} ${b}.`);
};
/** 5.8.3: bottles are bought whole. */
const cd: Maker = (rnd) => {
  const { n, k, g, B } = re(() => { const n = int(rnd, 8, 30), k = int(rnd, 2, 3), g = pick(rnd, u([150, 200, 250, 300], [6, 8, 10, 12])), B = pick(rnd, u([750, 1000, 1500, 2000], [32, 64, 128])), q = (n * k * g) / B; return !Number.isInteger(q) && q > 2.1 && q < 30 ? { n, k, g, B } : undefined; }), T = n * k * g, r = Math.ceil(T / B), bt = u(`${N(B / 1000)} ${B === 1000 ? "liter" : "liters"}`, B === 32 ? "1 quart" : B === 64 ? "2 quarts" : "1 gallon"), s = u("milliliters", "fluid ounces");
  return xn(rnd, `Each of ${n} guests drinks ${k} glasses of juice with ${g} ${s} each. Juice comes in bottles of ${bt}. What is the smallest number of bottles that is enough?`, r, [
    [r - 1, `${r - 1} bottles hold only ${N((r - 1) * B)} ${s}.`], [Math.ceil((n * g) / B), `Every guest drinks ${k} glasses, not 1.`], [Math.ceil((n * k * 2 * g) / B), `There are ${n} ${X} ${k} = ${n * k} glasses.`], [r + 1, `${r} bottles hold ${N(r * B)} ${s}, and that is enough.`], [n * k, "That is the number of glasses."], [Math.floor(B / g), "That is how many glasses one bottle fills."], [Math.ceil(T / B / 2), `${bt.replace(/^/, "One bottle is ")}, that is ${N(B)} ${s}.`], [r + 2, `${r} bottles hold ${N(r * B)} ${s}, and that is enough.`],
  ], `${n} ${X} ${k} ${X} ${g} = ${N(T)} ${s}. One bottle has ${N(B)} ${s}. ${r - 1} ${X} ${N(B)} = ${N((r - 1) * B)} is not enough, and ${r} ${X} ${N(B)} = ${N(r * B)} is.`, I1);
};
/** 5.9.1: three units in one story. */
const mu: Maker = (rnd) => {
  const p = who(rnd), [b, m, s, kb, ks] = u(["meters", "centimeters", "millimeters", 100, 10], ["yards", "feet", "inches", 36, 12]);
  const { L, a, c } = re(() => { const L = u(int(rnd, 12, 60) / 10, int(rnd, 3, 9)), a = u(int(rnd, 15, 95), int(rnd, 2, 6)), c = u(int(rnd, 8, 60) * 10, int(rnd, 14, 40)), r = u(L * 100 - a - c / 10, L * 36 - a * 12 - c); return r > u(15, 12) && (US2() ? c % 12 !== 0 : true) ? { L, a, c } : undefined; }), all = clean(L * kb), A = u(a, a * ks), C = u(c / ks, c), r = clean(all - A - C), un = u(m, s);
  return xn(rnd, `A ribbon is ${N(L)} ${b} long. ${p} cuts off one piece of ${a} ${m} and one piece of ${c} ${s}. How many ${un} are left?`, r, [
    [all - a - c, `Change the ${u(s, m)} into ${un}, too.`], [all - A, `The piece of ${c} ${s} is cut off, too.`], [all - C, `The piece of ${a} ${m} is cut off, too.`], [A + C, "That is how much is cut off."], [all + C - A, "Both pieces are cut off, so subtract both."], [clean(L * u(1000, 12)) - A - C, u("1 meter is 100 centimeters.", "1 yard is 3 feet, and that is 36 inches.")], [r + 10, TF[1]], [r - 10, TF[1]],
  ], u(`${N(L)} meters are ${N(all)} centimeters, and ${c} millimeters are ${N(C)} centimeters. ${N(all)} ${M} ${a} ${M} ${N(C)} = ${N(r)}.`, `${L} yards are ${all} inches, and ${a} feet are ${A} inches. ${all} ${M} ${A} ${M} ${c} = ${r}.`), { int: true, u: u(10, 12) });
};
const US2 = () => u(false, true);
/** 5.9.2: from the map to the time. */
const mp: Maker = (rnd) => {
  const p = who(rnd), { c, e, v, r } = re(() => { const c = int(rnd, 3, 15), e = pick(rnd, u([200, 250, 300, 400, 500], [0.2, 0.25, 0.3, 0.4, 0.5])), v = pick(rnd, u([4, 5, 6], [2, 2.5, 3, 4])), d = (c * e) / u(1000, 1), r = clean((d / v) * 60); return Number.isInteger(r) && r >= 12 && r <= 120 && d >= 0.5 ? { c, e, v, r } : undefined; }), d = clean((c * e) / u(1000, 1)), K = many("km");
  return xn(rnd, `On a map, 1 ${u("centimeter", "inch")} stands for ${N(e)} ${u("meters", "miles")}. A path is ${c} ${u("centimeters", "inches")} long there. ${p} walks ${N(v)} ${K} per hour. How many minutes does the whole path take?`, r, [
    [clean(d * v), "Time is distance divided by speed, not times speed."], [clean((d / v) * 100), "An hour has 60 minutes, not 100."], [clean((v / d) * 60), "Divide the distance by the speed, not the other way around."], [clean(((c * e) / v) * u(1, 6)), u("Change the meters into kilometers first.", "An hour has 60 minutes.")], [clean(((e / u(1000, 1)) * 60) / v), `That is the time for 1 ${u("centimeter", "inch")} of the map.`], [clean(d * 60), `That would be right for 1 ${one("km")} per hour.`], [r + 5, "Calculate the time once more."], [r - 5, "Calculate the time once more."], [r + 10, "Calculate the time once more."],
  ], `The path: ${c} ${X} ${N(e)} = ${N(clean(c * e))} ${u("meters", "miles")}${u(`, that is ${N(d)} kilometers`, "")}. The time: ${N(d)} ${D} ${N(v)} hours, and that is ${N(d)} ${X} 60 ${D} ${N(v)} = ${r} minutes.`, { int: true, u: 1 });
};
/** 5.9.3: once around, in another unit. */
const ms: Maker = (rnd) => {
  const [g, t, lo, hi] = pick(rnd, [["garden", "posts", 6, 24], ["patio", "lamps", 4, 15], ["playground", "small trees", 15, 40]] as [string, string, number, number][]), { a, b, s } = re(() => { const a = int(rnd, lo, hi), b = int(rnd, Math.ceil(a / 2), a - 1), s = pick(rnd, u([40, 50, 60, 80, 120, 150, 200, 250], [2, 4, 5, 6, 8])), n = (2 * (a + b) * u(100, 3)) / s; return Number.isInteger(n) && n >= 12 && n <= 90 ? { a, b, s } : undefined; }), k = u(100, 3), [B, S1] = u(["meters", "centimeters"], ["yards", "feet"]), P = 2 * (a + b), r = (P * k) / s;
  return xn(rnd, `A ${g} is ${a} ${B} long and ${b} ${B} wide. All around it stand ${t}, one every ${s} ${S1}. How many ${t} are there?`, r, [
    [((a + b) * k) / s, "All around it there are four sides."], [(a * b * k) / s, `That uses the area. All around it is ${a} + ${b} + ${a} + ${b}.`], [(P * k) / s + 1, `It goes all around, so the last one is also the first one.`], [P, `That is the way around in ${B}.`], [(P * u(10, 12)) / s, `1 ${u("meter", "yard")} is ${k} ${S1}.`], [(P * u(1000, 1)) / s, `1 ${u("meter", "yard")} is ${k} ${S1}.`], [(2 * a * k) / s, "The two short sides count, too."], [r - 1, "Calculate once more, step by step."], [r - 4, "The four corners count, too."],
  ], `All around: ${a} + ${b} + ${a} + ${b} = ${P} ${B}, and that is ${P} ${X} ${k} = ${N(P * k)} ${S1}. ${N(P * k)} ${D} ${s} = ${r}.`, I1);
};
/** 5.10.1: two systems in one comparison. */
const bt: Maker = (rnd) => {
  if (rnd() < 0.5) {
    const [f, lo, hi] = pick(rnd, [["cheese", 5, 10], ["coffee", 7, 14], ["nuts", 4, 9], ["tea", 12, 25]] as [string, number, number][]), { x, y } = re(() => { const x = int(rnd, lo * 2, hi * 2) / 2, d = pick(rnd, [-3, -2, -1.5, -1, 1, 1.5, 2, 3]), y = clean(Math.round(2.2 * x + d)); return Math.abs(2.2 * x - y) > 0.35 ? { x, y } : undefined; }), A = clean(2.2 * x), a = A < y, r = clean(Math.abs(A - y)), ans = (w: boolean, v: number) => `Store ${w ? "A" : "B"}, by about ${usd(clean(v))}`;
    return xt(rnd, `1 kilogram is about 2.2 pounds. Store A sells ${f} for ${usd(x)} per pound, and store B sells it for ${usd(y)} per kilogram. In which store is 1 kilogram cheaper, and by about how much?`, ans(a, r), [
      [ans(!a, r), `1 kilogram costs about ${usd(A)} at store A and ${usd(y)} at store B.`], [ans(true, y - x), `${usd(x)} is the price of a pound, not of a kilogram.`], [ans(a, r + 1), `2.2 ${X} ${usd(x)} = ${usd(A)}. Subtract again.`], [ans(!a, r + 1), `1 kilogram costs about ${usd(A)} at store A and ${usd(y)} at store B.`], [ans(true, y - x / 2), "A kilogram is heavier than a pound, so it costs more."],
    ], `At store A, 1 kilogram costs about 2.2 ${X} ${usd(x)} = ${usd(A)}. At store B it costs ${usd(y)}. ${a ? usd(y) : usd(A)} ${M} ${a ? usd(A) : usd(y)} = ${usd(r)}.`);
  }
  const { v, w, t } = re(() => { const v = int(rnd, 6, 14) * 5, w = int(rnd, 6, 22) * 5, t = int(rnd, 2, 5); return Math.abs(1.6 * v - w) >= 4 && Math.abs(1.6 * v - w) <= 30 && v !== w ? { v, w, t } : undefined; }), V = clean(1.6 * v), d = Math.abs(V - w), r = clean(d * t);
  return xn(rnd, `1 mile is about 1.6 kilometers. Car A goes ${v} miles per hour, and car B goes ${w} kilometers per hour. They start together and go the same way. About how many kilometers are between them after ${t} hours?`, r, [
    [d, `That is after 1 hour.`], [Math.abs(v - w) * t, `Change the ${v} miles into kilometers first.`], [clean(Math.abs(v / 1.6 - w) * t), `A mile is longer than a kilometer, so multiply by 1.6.`], [clean(r / 1.6), "Those are miles. The question asks for kilometers."], [clean(V * t), "That is how far car A goes."], [w * t, "That is how far car B goes."], [clean(d * (t + 1)), `They drive for ${t} hours.`], [Math.abs(v - w), `Change the ${v} miles into kilometers first.`],
  ], `Car A goes ${v} ${X} 1.6 = ${V} kilometers per hour. The difference is ${Math.max(V, w)} ${M} ${Math.min(V, w)} = ${d} kilometers in 1 hour. After ${t} hours: ${t} ${X} ${d} = ${r}.`, { int: true, u: t });
};
export const EXTRA5 = { wr, td, wm, ie, we, rt, ew, cr, tg, ur, rw, cp, up, rr, sd, cc, cu, cd, mu, mp, ms, bt };
