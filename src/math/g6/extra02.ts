// Grade 6 Topic 2: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g6/extra02.ts works every answer out again.
import { int, pick, shuffled } from "../gk";
import { both, clean, dec as N, fra as F, type Maker, rd, rf, xn, xt } from "./build";
import { D, many, NB, one, re, u, who, X } from "./shared";

const M = "−", B = { below: true } as const, BI = { below: true, int: true, u: 1 } as const;
/** an ordered pair */
const P = (x: number, y: number) => `(${N(x)}, ${N(y)})`;
const nz = (rnd: Parameters<typeof int>[0], lo: number, hi: number) => re(() => int(rnd, lo, hi) || undefined);
/** "4 units right" and the like */
const LR = (k: number) => `${N(Math.abs(k))} ${k > 0 ? "right" : "left"}`, UD = (k: number) => `${N(Math.abs(k))} ${k > 0 ? "up" : "down"}`;
const sum2 = (a: number, b: number) => (a < 0 === b < 0 ? `${N(Math.abs(a))} ${Math.abs(a) >= Math.abs(b) ? M : "+"} ${N(Math.abs(b))}` : `${N(Math.abs(a))} + ${N(Math.abs(b))}`);

/** 2.1.1: marks between two points. */
const gi: Maker = (rnd) => {
  const { a, st, k, j } = re(() => { const k = int(rnd, 2, 6), st = int(rnd, 3, 25), a = -int(rnd, 8, 140), j = int(rnd, 1, k); return a + st * (k + 1) > 5 && a + st * j ? { a, st, k, j } : undefined; }), b = a + st * (k + 1), r = a + st * j, th = ["first", "second", "third", "fourth", "fifth", "sixth"];
  return xn(rnd, `On a number line, point A is at ${N(a)} and point B is at ${b}. Exactly ${k} marks lie between A and B, all equally far from each other. At which integer is the ${th[j - 1]} mark to the right of A?`, r, [
    [b - st * j, `That is the ${th[j - 1]} mark to the left of B.`], [a + ((b - a) / k) * j, `${k} marks make ${k + 1} steps, not ${k}.`], [r + st, "That is one mark too far."], [r - st, "That is one mark too few."], [-r, "That is on the wrong side of 0."], [st * j, `Those are the steps from 0. Start at ${N(a)}.`],
  ], `From A to B it is ${-a} + ${b} = ${b - a} units. ${k} marks make ${k + 1} equal steps: ${b - a} ${D} ${k + 1} = ${st}. Go ${j === 1 ? "one step" : `${j} steps`} of ${st} to the right from ${N(a)}: you reach ${N(r)}.`, BI);
};
/** 2.1.2: the integer from its distance to the opposite, a move, and the opposite. */
const oi: Maker = (rnd) => {
  const h = int(rnd, 24, 95), left = rnd() < 0.5, n = left ? -h : h, d = int(rnd, 5, 20) * (rnd() < 0.5 ? 1 : -1), m = n + d, r = -m;
  return xn(rnd, `An integer and its opposite are ${2 * h} units apart. The integer is ${left ? "less" : "greater"} than 0. What is the opposite of the integer that is ${Math.abs(d)} ${d > 0 ? "greater" : "less"}?`, r, [
    [m, "That is the new integer. Now take its opposite."], [-n, `That is the opposite of the first integer. Go ${Math.abs(d)} first.`], [-(2 * (left ? -h : h) + d), `The two integers share the ${2 * h} units: half of them on each side of 0.`], [-(n - d), `${d > 0 ? "Greater means to the right" : "Less means to the left"}.`], [n, "That is the first integer."],
  ], `0 is in the middle: ${2 * h} ${D} 2 = ${h}, so the integer is ${N(n)}. ${Math.abs(d)} ${d > 0 ? "to the right" : "to the left"} is ${N(m)}. Its opposite is ${N(r)}.`, BI);
};
/** 2.1.3: how many more on one side of 0? */
const ci: Maker = (rnd) => {
  const [a, b] = re(() => { const l = both(rnd, 2, 14, 95); return Math.abs(l[0] - l[1]) > 3 ? l : undefined; }), pos = b > a, r = Math.abs(a - b), big = Math.max(a, b) - 1, sm = Math.min(a, b) - 1;
  return xn(rnd, `The integer n fits ${N(-a)} < n < ${b}. How many more ${pos ? "positive than negative" : "negative than positive"} integers can n be?`, r, [
    [r + 1, "0 is not positive and not negative, so it does not count."], [r - 1, "The ends are left out on both sides, not only on one."], [a + b - 1, "That counts all the integers that fit."], [big, `Those are only the ${pos ? "positive" : "negative"} ones.`], [sm, `Those are only the ${pos ? "negative" : "positive"} ones.`], [a + b, "Subtract the two numbers of integers, do not add them."],
  ], `Positive: from 1 to ${b - 1}, that is ${b - 1}. Negative: from ${N(1 - a)} to ${M}1, that is ${a - 1}. ${big} ${M} ${sm} = ${r}.`, { int: true, u: 1 });
};
/** 2.1.4: the last day makes the goal exact. */
const DO: [string, string, string, string, number, number][] = [["wants to read", "pages a day", "pages must", "read", 20, 60], ["wants to do", "jumps a day", "jumps must", "do", 60, 200], ["wants to practice", "minutes a day", "minutes must", "practice", 25, 60]];
const ui: Maker = (rnd) => {
  const [w, per, what, v, lo, hi] = pick(rnd, DO), p = who(rnd), { g, l, s } = re(() => { const g = int(rnd, lo, hi), l = [nz(rnd, -15, 15), nz(rnd, -15, 15), nz(rnd, -15, 15)], s = l[0] + l[1] + l[2]; return new Set(l.map(Math.abs)).size === 3 && l.some((x) => x > 0) && l.some((x) => x < 0) && Math.abs(s) > 1 && g > 2 * Math.abs(s) ? { g, l, s } : undefined; }), r = g - s, sg = (k: number) => `${k > 0 ? "+" : M}${Math.abs(k)}`;
  return xn(rnd, `${p} ${w} ${g} ${per} and writes this goal as 0. The first three days show ${sg(l[0])}, ${sg(l[1])} and ${sg(l[2])}. How many ${what} ${p} ${v} on the fourth day to meet the goal exactly for all four days together?`, r, [
    [g + s, `The three days are ${Math.abs(s)} ${s > 0 ? "above" : "below"} the goal. The fourth day must ${s > 0 ? "be below it" : "be above it"}.`], [g, "Then the other three days are not made even."], [Math.abs(s), "That is only the difference from the goal."], [g - Math.abs(l[0]) - Math.abs(l[1]) - Math.abs(l[2]), "The days above the goal and the days below it work against each other."], [g - l[2], "All three days count, not only the last one."],
  ], `Above the goal: ${l.filter((x) => x > 0).reduce((a, b) => a + b, 0)}. Below it: ${-l.filter((x) => x < 0).reduce((a, b) => a + b, 0)}. Together that is ${Math.abs(s)} ${s > 0 ? "too many" : "too few"}. So the fourth day needs ${g} ${s > 0 ? M : "+"} ${Math.abs(s)} = ${r}.`, { int: true, u: 1 });
};
/** 2.2.1: k times as far from A as from B. */
const rl: Maker = (rnd) => {
  const { n, k, A, j, far } = re(() => { const n = pick(rnd, [3, 4, 5, 6, 8]), k = int(rnd, 2, 4), j = int(rnd, 1, 4), A = -int(rnd, 2, 2 * n); return A + j * (k + 1) > 0 && A + j * (k + 1) <= 3 * n ? { n, k, A, j, far: rnd() < 0.5 } : undefined; }), b = A + j * (k + 1), c = far ? b - j : A + j, r = c / n, [near, other] = far ? ["B", "A"] : ["A", "B"];
  return xn(rnd, `Point A is at ${F(A / n)} and point B is at ${F(b / n)}. Point C lies between them and is ${k} times as far from ${other} as from ${near}. At which number is C?`, r, [
    [(far ? A + j : b - j) / n, `Then C would be nearer to ${other}.`], [(A + b) / 2 / n, "That is halfway between A and B."], [(far ? b - (b - A) / k : A + (b - A) / k) / n, `${k} times as far and one time more: that makes ${k + 1} equal parts, not ${k}.`], [-r, "That is on the wrong side of 0."], [(b - A) / (k + 1) / n, `That is how far C is from ${near}. Go there from ${near}.`],
  ], `From A to B it is ${F(-A / n)} + ${F(b / n)} = ${F((b - A) / n)}. Cut this into ${k + 1} equal parts: each one is ${F(j / n)}. C is one part away from ${near}, and that is ${F(r)}.`, { ...B, f: F });
};
/** 2.2.2: how many decimals with one place lie between two numbers? */
const cr: Maker = (rnd) => {
  const { a, b, r, lo, hi } = re(() => { const a = -int(rnd, 1, 4) - rf(rnd, [3, 4, 6, 7, 8, 9]), b = (rnd() < 0.5 ? -int(rnd, 0, 2) - rf(rnd, [3, 4, 5, 6, 8]) : int(rnd, 0, 1) + rf(rnd, [3, 4, 5, 6, 8])), lo = Math.floor(clean(a * 10)) + 1, hi = Math.ceil(clean(b * 10)) - 1, r = hi - lo + 1; return r >= 4 && r <= 30 ? { a, b, r, lo, hi } : undefined; });
  const zeros = Array.from({ length: r }, (_, i) => lo + i).filter((x) => x % 10 === 0).length, one1 = (x: number) => `${x < 0 ? M : ""}${(Math.abs(x) / 10).toFixed(1)}`;
  return xn(rnd, `How many decimals with exactly one decimal place, such as ${M}0.3 or ${M}1.0, lie between ${F(a)} and ${F(b)}?`, r, [
    [r - zeros, `Numbers such as ${M}1.0 have one decimal place, too.`], [hi - lo, "Count the first and the last one, too."], [r + 1, "One of them is not between the two numbers."], [r + 2, "The numbers must be between the two ends, not past them."], [Math.ceil(b) - Math.ceil(a), "Those are only the integers."], [Math.abs(Math.abs(hi) - Math.abs(lo)) + 1, b > 0 ? "Count the negative ones, 0.0 and the positive ones." : "Count once more, one after the other."],
  ], `${F(a)} is about ${N(Math.round(a * 100) / 100)}, and ${F(b)} is about ${N(Math.round(b * 100) / 100)}. The first number between them is ${one1(lo)}, and the last one is ${one1(hi)}. Count them: ${r}.`, { int: true, u: 1 });
};
/** 2.2.3: from diver to diver. */
const cw: Maker = (rnd) => {
  const [p, q] = re(() => { const l = [who(rnd), who(rnd)]; return l[0] !== l[1] ? l : undefined; }), s = re(() => { const s = who(rnd); return s !== p && s !== q ? s : undefined; }), U = many("m").replace("yards", "feet");
  const { a, b, c, r } = re(() => { const a = -rd(rnd, u(9, 30), u(28, 80), 1), b = int(rnd, 2, 7) + pick(rnd, [1 / 4, 1 / 2, 3 / 4]), c = -rd(rnd, 1, 7, 1), r = clean(a + b + c); return Math.abs(b + c) > 0.3 ? { a, b, c, r } : undefined; });
  const q1 = clean(a + b);
  return xn(rnd, `The surface of a lake is 0. ${p} dives at ${N(a)} ${U}. ${q} is ${F(b)} ${U} higher than ${p}, and ${s} is ${N(-c)} ${U} deeper than ${q}. Which number, in ${U}, shows where ${s} is?`, r, [
    [q1, `That is where ${q} is.`], [clean(a - b + c), `${q} is higher, so nearer to the surface.`], [clean(a + b - c), `${s} is deeper than ${q}, so farther from the surface.`], [clean(-r), "Below the surface, the number is negative."], [clean(a + c), `${s} is compared with ${q}, not with ${p}.`], [clean(a - b - c), "Higher is nearer to the surface, and deeper is farther from it."],
  ], `${F(b)} = ${N(b)}. ${q}: ${N(-a)} ${M} ${N(b)} = ${N(-q1)} below the surface. ${s}: ${N(-q1)} + ${N(-c)} = ${N(-r)} below it. Below 0 the number is ${N(r)}.`, B);
};
/** 2.2.4: which two points are closest? */
const cl: Maker = (rnd) => re(() => {
  const raw = [-int(rnd, 1, 2) - rf(rnd, [3, 4, 5, 6]), -rd(rnd, 0.3, 1.9, 1), rf(rnd, [3, 4, 5, 6, 8]), rd(rnd, 1, 2.9, 1)], v = shuffled(rnd, raw), s = [...v].sort((a, b) => a - b), txt = (x: number) => (Number.isInteger(clean(x * 10)) && raw.indexOf(x) % 2 ? N(x) : F(x)), g = [0, 1, 2].map((i) => s[i + 1] - s[i]), m = Math.min(...g), i = g.indexOf(m);
  if (new Set(s.map(N)).size < 4 || [...g].sort((a, b) => a - b)[1] - m < 0.09 || m < 0.05) return undefined;
  const pr = (a: number, b: number) => `${txt(s[a])} and ${txt(s[b])}`, all: [number, number][] = [[0, 1], [1, 2], [2, 3], [0, 2], [1, 3], [0, 3]], d2 = (x: number) => N(Math.round(x * 100) / 100), ab = (x: number) => d2(Math.abs(x)), size = [...s.keys()].sort((a, b) => Math.abs(s[a]) - Math.abs(s[b])), trap = [0, 1, 2].map((k) => [size[k], size[k + 1]].sort() as [number, number]).sort((p, q) => Math.abs(Math.abs(s[p[0]]) - Math.abs(s[p[1]])) - Math.abs(Math.abs(s[q[0]]) - Math.abs(s[q[1]])))[0];
  return xt(rnd, `Four points on a number line are at ${txt(v[0])}, ${txt(v[1])}, ${txt(v[2])} and ${txt(v[3])}. Which two of these points are closest to each other?`, pr(i, i + 1), all.filter(([a, b]) => a !== i || b !== i + 1).map(([a, b]): [string, string] => [pr(a, b), a === trap[0] && b === trap[1] && s[a] < 0 && s[b] > 0 ? "They are almost equally far from 0, but on different sides of it." : b - a > 1 ? "Another point lies between these two." : `They are about ${d2(s[b] - s[a])} apart.`]), `From left to right: ${s.map(txt).join(", ")}. The distances are about ${g.map(d2).join(", ")}. ${s[i] < 0 && s[i + 1] > 0 ? `The shortest one goes over 0: ${ab(s[i])} and ${ab(s[i + 1])} together.` : `The shortest one is about ${d2(m)}.`}`);
});
/** 2.2.5: integers that are not whole numbers. */
const cd: Maker = (rnd) => re(() => {
  const ng = int(rnd, 2, 5), wh = int(rnd, 1, 3), ra = int(rnd, 1, 3), w = int(rnd, 2, 9);
  const neg = () => { const n = int(rnd, 1, 24), d = int(rnd, 2, 6); return rnd() < 0.5 ? `${M}${n * d}/${d}` : N(-n); }, who0 = () => { const n = int(rnd, 0, 24), d = int(rnd, 2, 6); return rnd() < 0.5 && n ? `${n * d}/${d}` : N(n); }, rat = () => { const d = pick(rnd, [3, 4, 5, 6]), v = rf(rnd, [d]) + int(rnd, 0, 2), t = Math.round(v * d); return rnd() < 0.5 ? `${rnd() < 0.6 ? M : ""}${t}/${d}` : `${rnd() < 0.7 ? M : ""}${N(rd(rnd, 0.3, w, 1))}`; };
  const A = Array.from({ length: ng }, neg), W = Array.from({ length: wh }, who0), R = Array.from({ length: ra }, rat), all = shuffled(rnd, [...A, ...W, ...R]); if (new Set(all).size < all.length || all.length < 5) return undefined;
  const negs = all.filter((t) => t.startsWith(M)).length, plain = A.filter((t) => !t.includes("/")).length;
  return xn(rnd, `How many of these numbers are integers, but not whole numbers: ${all.slice(0, -1).join(", ")} and ${all[all.length - 1]}?`, ng, [
    [ng + wh, "That counts the whole numbers, too. Leave them out."], [wh, "Those are the whole numbers."], [negs, "That counts all the negative numbers. Not every one of them is an integer."], [plain, `A fraction can be an integer, too. Simplify it first.`], [ra, "Those are not integers."], [all.length, "Not all of these numbers are integers."], [ng + ra, "That counts numbers that are not integers."],
  ], `Integers, but not whole numbers, are the negative integers: ${A.map((t) => (t.includes("/") ? `${t} = ${M}${Number(t.slice(1).split("/")[0]) / Number(t.split("/")[1])}` : t)).join(", ")}.`, { int: true, u: 1 });
});
/** 2.3.1: two absolute values and one distance. */
const ua: Maker = (rnd) => {
  const k = int(rnd, 2, 6), b = int(rnd, 6, 29), a = k * b, left = rnd() < 0.5, askA = rnd() < 0.6, dst = a + b, r = (askA ? a : b) * (left === askA ? -1 : 1);
  return xn(rnd, `Points A and B are on different sides of 0 on a number line, ${dst} units apart. A is to the ${left ? "left" : "right"} of 0, and its absolute value is ${k} times the absolute value of B. At which integer is ${askA ? "A" : "B"}?`, r, [
    [-r, `${askA ? "A" : "B"} is on the other side of 0.`], [askA ? (left ? 1 : -1) * b : (left ? -1 : 1) * a, `That is ${askA ? "B" : "A"}.`], [Math.sign(r) * (askA ? dst - dst / k : dst / k), `The distance has ${k} + 1 equal parts, not ${k}.`], [Math.sign(r) * (dst / 2), "That would be right if both were equally far from 0."], [Math.sign(r) * dst, "That is the whole distance between A and B."],
  ], `The distance has ${k} + 1 = ${k + 1} equal parts: ${dst} ${D} ${k + 1} = ${b}. So |B| = ${b}, and |A| = ${k} ${X} ${b} = ${a}. ${askA ? "A" : "B"} is ${r < 0 ? "left" : "right"} of 0, at ${N(r)}.`, BI);
};
/** 2.3.2: two equations with bars, and the distance. */
const av: Maker = (rnd) => {
  const [a, b] = both(rnd, 2, 8, 60), c = int(rnd, 3, 30), d = int(rnd, 3, 30), plus = rnd() < 0.5, most = rnd() < 0.5, r = most ? a + b : Math.abs(a - b), A = plus ? a + c : a - c;
  if (!plus && a <= c) return av(rnd);
  return xn(rnd, `|a| ${plus ? "+" : M} ${c} = ${A}, and |b| ${M} ${d} = ${N(b - d)}. How many units apart are a and b on a number line, if they are as ${most ? "far apart" : "near to each other"} as possible?`, r, [
    [most ? Math.abs(a - b) : a + b, `That is how far apart they are ${most ? "on the same side of 0. On different sides it is more" : "on different sides of 0. On the same side it is less"}.`], [Math.abs(most ? A + Math.abs(b - d) : A - (b - d)), "First find |a| and |b| from the two equations."], [Math.max(a, b), `That is the distance of ${a > b ? "a" : "b"} from 0.`], [2 * Math.max(a, b), "The numbers a and b do not have the same absolute value."], [Math.min(a, b), `That is the distance of ${a > b ? "b" : "a"} from 0.`],
  ], `|a| = ${a} and |b| = ${b}. ${most ? "On different sides of 0" : "On the same side of 0"} they are ${most ? "farthest apart" : "nearest to each other"}: ${most ? `${a} + ${b}` : `${Math.max(a, b)} ${M} ${Math.min(a, b)}`} = ${r}.`, { int: true, u: 1 });
};
/** 2.3.3: places, not changes. */
const aw: Maker = (rnd) => {
  const U = many("m").replace("yards", "feet"), { a, b, c } = re(() => { const a = int(rnd, u(12, 30), u(35, 99)), b = int(rnd, 3, a - 5), c = int(rnd, b + 3, u(39, 110)); return c !== a && a !== 2 * b ? { a, b, c } : undefined; }), P1 = pick(rnd, [["A submarine", "the surface of the sea"], ["A diver", "the surface of the lake"], ["A mine elevator", "the ground"]]), r = a + (a - b) + (c - b) + c;
  return xn(rnd, `${P1[0]} starts at 0, ${P1[1]}. It goes down to ${N(-a)} ${U}, up to ${N(-b)} ${U}, down to ${N(-c)} ${U}, and then back to 0. How many ${U} does it move in all?`.replace(/A diver(.*?)It goes/, "A diver$1The diver goes").replace(/(The diver.*)does it move/, "$1does the diver move"), r, [
    [a + b + c, "Those are places, not ways. Find the way from each place to the next one."], [a + (a - b) + (c - b), "The way back to 0 counts, too."], [2 * Math.max(a, c), "The way up in between and down again counts, too."], [a + b + c + c, "From one place to the next, subtract: both are below 0."], [r - 2 * (a - b), "One part of the way is missing."],
  ], `The ways are ${a}, then ${a} ${M} ${b} = ${a - b}, then ${c} ${M} ${b} = ${c - b}, and ${c} back to 0. ${a} + ${a - b} + ${c - b} + ${c} = ${r}.`, { int: true, u: 1 });
};
/** 2.3.4: two rules at once. */
const ia: Maker = (rnd) => {
  const { k, a, b } = re(() => { const k = int(rnd, 4, 45), a = k + int(rnd, 3, 20), b = k + int(rnd, 3, 20); return a !== b ? { k, a, b } : undefined; }), L = a - k - 1, R = b - k - 1, r = L + R;
  return xn(rnd, `How many integers x fit both rules, |x| > ${k} and ${N(-a)} < x < ${b}?`, r, [
    [R, "The numbers to the left of 0 can fit, too."], [L, "The numbers to the right of 0 can fit, too."], [r + 2, `|x| must be greater than ${k}, so ${k} and ${N(-k)} do not fit.`], [r + 1, "Look at the ends once more. None of them fits."], [a + b - 1, `That counts all integers between the ends. Leave out those near 0.`], [2 * k + 1, "Those are the integers that do not fit the first rule."],
  ], `Left of 0: from ${N(1 - a)} to ${N(-k - 1)}, that is ${L}. Right of 0: from ${k + 1} to ${b - 1}, that is ${R}. ${L} + ${R} = ${r}.`, { int: true, u: 1 });
};
/** 2.4.1: a place on two maps. */
const PL = ["farm", "school", "lake", "zoo", "bank", "park", "pool", "shop"];
const ob: Maker = (rnd) => {
  const [p, q] = both(rnd, 2, 0, 7).map((i) => PL[i]), { a, b, c, dx, dy } = re(() => { const g = () => nz(rnd, -12, 12), a = [g(), g()], b = [g(), g()], c = [g(), g()], dx = c[0] - b[0], dy = c[1] - b[1]; return dx && dy && Math.abs(dx) !== Math.abs(dy) && a[0] !== b[0] && a[1] !== b[1] && a[0] + dx && a[1] + dy ? { a, b, c, dx, dy } : undefined; }), r = [a[0] + dx, a[1] + dy];
  return xt(rnd, `On an old map of a town, the ${p} is at ${P(a[0], a[1])}. A new map has another origin. There the ${p} is at ${P(b[0], b[1])}, and the ${q} is at ${P(c[0], c[1])}. Where is the ${q} on the old map?`, P(r[0], r[1]), [
    [P(a[0] - dx, a[1] - dy), `That goes the wrong way. Go from the ${p} to the ${q}.`], [P(c[0], c[1]), "Those are the coordinates on the new map."], [P(r[1], r[0]), "The two coordinates are switched."], [P(a[0] + dx, a[1] - dy), "Check the way up or down."], [P(a[0] + c[0], a[1] + c[1]), `The ${p} is not at the origin of the new map.`],
  ], `On the new map, the way from the ${p} to the ${q} is ${LR(dx)} and ${UD(dy)}. Go the same way from ${P(a[0], a[1])} on the old map.`);
};
/** 2.4.2: jump ahead in a pattern. */
const gp: Maker = (rnd) => {
  const ab = "ABCDEFG", { a, s, k, j } = re(() => { const a = [nz(rnd, -25, 15), nz(rnd, -20, 20)], s = [nz(rnd, -9, 9), nz(rnd, -9, 9)], k = int(rnd, 2, 3), j = int(rnd, k + 1, 6); return Math.abs(s[0]) !== Math.abs(s[1]) ? { a, s, k, j } : undefined; }), at = (i: number): [number, number] => [a[0] + i * s[0], a[1] + i * s[1]], c = at(k);
  return xt(rnd, `Points ${ab.slice(0, j + 1).split("").join(", ").replace(/, (\w)$/, " and $1")} make a pattern: the step from each point to the next one is always the same. A is at ${P(a[0], a[1])} and ${ab[k]} is at ${P(...c)}. Where is ${ab[j]}?`, P(...at(j)), [
    [P(...at(j + 1)), `From A to ${ab[j]} there are ${j} steps, not ${j + 1}.`], [P(...at(j - 1)), "That is one step too few."], [P(a[0] + (j - k) * (c[0] - a[0]) + (c[0] - a[0]), a[1] + (j - k) * (c[1] - a[1]) + (c[1] - a[1])), `The way from A to ${ab[k]} is ${k} steps, not one.`], [P(a[0] + j * s[0], a[1] - j * s[1]), "Check if the steps go up or down."], [P(...at(-(j - k))), "That goes back, not on."],
  ], `From A to ${ab[k]} there are ${k} steps: ${LR(c[0] - a[0])} and ${UD(c[1] - a[1])}. One step is ${LR(s[0])} and ${UD(s[1])}. From ${ab[k]} to ${ab[j]} ${j - k === 1 ? "there is 1 more step" : `there are ${j - k} more steps`}.`);
};
/** 2.4.3: back to the start. */
const rp: Maker = (rnd) => {
  const { x, y, dx, dy } = re(() => { const x = nz(rnd, -24, 24), y = nz(rnd, -24, 24), dx = nz(rnd, -15, 15), dy = nz(rnd, -15, 15); return Math.abs(x) !== Math.abs(y) && Math.abs(dx) > 1 && Math.abs(dy) > 1 ? { x, y, dx, dy } : undefined; }), ax = rnd() < 0.5, ix = ax ? x : -x, iy = ax ? -y : y, e = [ix + dx, iy + dy] as const, m = ax ? "x-axis" : "y-axis";
  return xt(rnd, `A point is reflected across the ${m}. Then its image moves ${LR(dx)} and ${UD(dy)}, and stops at ${P(...e)}. Where was the point at first?`, P(x, y), [
    [P(ix, iy), "That is the image. Undo the reflection, too."], [P(-x, -y), `The ${m} is the mirror, so only one coordinate changes its sign.`], [P(ax ? e[0] : -e[0], ax ? -e[1] : e[1]), "That undoes only the reflection, not the move."], [P(ax ? ix + 2 * dx : -ix - 2 * dx, ax ? -iy - 2 * dy : iy + 2 * dy), "Go back the opposite way, not on."], [P(ax ? -ix : ix, ax ? iy : -iy), `Across the ${m}, ${ax ? "y" : "x"} changes its sign.`],
  ], `Undo the move: ${LR(-dx)} and ${UD(-dy)}. That is ${P(ix, iy)}. Reflect it across the ${m} once more.`);
};
/** 2.4.4: a quadrant and two distances give a point; then it moves. */
const SG: [string, number, number][] = [["I", 1, 1], ["II", -1, 1], ["III", -1, -1], ["IV", 1, -1]];
const qu: Maker = (rnd) => {
  const [Q, sx, sy] = pick(rnd, SG), { a, b, dx, dy } = re(() => { const [a, b] = both(rnd, 2, 3, 20), dx = nz(rnd, -30, 30), dy = nz(rnd, -30, 30); return Math.abs(dx) > 1 && Math.abs(dy) > 1 && sx * b + dx && sy * a + dy && (sx * b + dx > 0 !== sx > 0 || sy * a + dy > 0 !== sy > 0) ? { a, b, dx, dy } : undefined; }), x = sx * b, y = sy * a; // a from the x-axis, b from the y-axis
  return xt(rnd, `A point lies in Quadrant ${Q}. It is ${a} units from the x-axis and ${b} units from the y-axis. It moves ${LR(dx)} and ${UD(dy)}. Where is it now?`, P(x + dx, y + dy), [
    [P(sx * a + dx, sy * b + dy), "The distance from the x-axis is the height, so it belongs to y."], [P(x, y), "That is where the point was before it moved."], [P(b + dx, a + dy), `Mind the signs of the coordinates in Quadrant ${Q}.`], [P(-x + dx, -y + dy), `Those are the signs of another quadrant, not of Quadrant ${Q}.`], [P(x + dx, y - dy), "Check the way up or down."], [P(x - dx, y + dy), "Check the way to the side."],
  ], `In Quadrant ${Q} the point starts at ${P(x, y)}. Then it goes ${LR(dx)} and ${UD(dy)}.`);
};
/** 2.4.5: two lines cross, and a mirror. */
const dp: Maker = (rnd) => {
  const d = () => (rnd() < 0.5 ? nz(rnd, -25, 25) : (rnd() < 0.5 ? -1 : 1) * (rnd() < 0.5 ? rd(rnd, 1, 19, 1) : int(rnd, 1, 15) + 0.5)), [x, y, p, q] = re(() => { const l = [d(), d(), d(), d()]; return new Set(l.map(Math.abs)).size === 4 ? l : undefined; }), ax = rnd() < 0.5, m = ax ? "x-axis" : "y-axis", V = rnd() < 0.5, v = `a vertical line through ${P(x, p)}`, h = `a horizontal line through ${P(q, y)}`, t = V ? `${v} and ${h}` : `${h} and ${v}`, im = (a: number, b: number) => (ax ? P(a, -b) : P(-a, b));
  return xt(rnd, `Draw ${t}. Reflect the point where they cross across the ${m}. Where is its image?`, im(x, y), [
    [P(x, y), "That is the point where the lines cross. Reflect it, too."], [im(q, p), "A vertical line keeps x, and a horizontal line keeps y."], [ax ? P(-x, y) : P(x, -y), `Across the ${m}, ${ax ? "y" : "x"} changes its sign.`], [im(y, x), "The two coordinates are switched."], [P(-x, -y), "Only one coordinate changes its sign."],
  ], `On the vertical line x = ${N(x)}, and on the horizontal line y = ${N(y)}. They cross at ${P(x, y)}. Across the ${m}, only ${ax ? "y" : "x"} changes its sign.`);
};
/** 2.5.1: a ride on the map, in minutes. */
const dm: Maker = (rnd) => {
  const ps = both(rnd, 3, 0, 7).map((i) => PL[i]), { a, b, c, k, m, n } = re(() => { const g = (): [number, number] => [nz(rnd, -9, 9), nz(rnd, -7, 7)], a = g(), b = g(), c: [number, number] = rnd() < 0.5 ? [b[0], nz(rnd, -7, 7)] : g(), k = pick(rnd, u([2, 4, 5], [2, 3, 6])), m = pick(rnd, u([3, 4, 6], [4, 5, 7])), n = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(b[0] - c[0]) + Math.abs(b[1] - c[1]); return a[0] !== b[0] && a[1] !== b[1] && n > 9 && n < 34 && n * k * m <= 360 && Math.abs(b[0] - c[0]) + Math.abs(b[1] - c[1]) > 2 ? { a, b, c, k, m, n } : undefined; });
  const n1 = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]), n2 = n - n1, r = n * k * m, kk = k as number;
  return xn(rnd, `On a map, the ${ps[0]} is at ${P(...a)}, the ${ps[1]} at ${P(...b)}, and the ${ps[2]} at ${P(...c)}. One space is ${kk}${NB}${many("km")}. ${who(rnd)} rides along the grid lines from the ${ps[0]} by the ${ps[1]} to the ${ps[2]} and needs ${m} minutes for each ${one("km")}. How many minutes does the ride take?`, r, [
    [n * k, `That is the way in ${many("km")}.`], [n * m, `One space is ${kk} ${many("km")}, not 1.`], [n1 * k * m, `That is only the way to the ${ps[1]}.`], [n2 * k * m, `That is only the way from the ${ps[1]} on.`], [(Math.abs(a[0] - c[0]) + Math.abs(a[1] - c[1])) * k * m, `The ride goes by the ${ps[1]}.`], [(n + 1) * k * m, "Count the spaces once more."],
  ], `To the ${ps[1]}: ${Math.abs(a[0] - b[0])} + ${Math.abs(a[1] - b[1])} = ${n1} spaces. To the ${ps[2]}: ${Math.abs(b[0] - c[0])} + ${Math.abs(b[1] - c[1])} = ${n2} spaces. ${n} spaces are ${n} ${X} ${k} = ${n * k} ${many("km")}, and ${n * k} ${X} ${m} = ${N(r)}.`, { int: true, u: k * m });
};
/** 2.5.2: around a corner. */
const dt: Maker = (rnd) => {
  const { x, y, z, w, e } = re(() => { const x = nz(rnd, -48, 30), y = nz(rnd, -40, 40), z = nz(rnd, -40, 40), right = rnd() < 0.6, w = int(rnd, 8, 70), e = right ? x + w : x - w; return Math.abs(y - z) > 5 && e && Math.abs(w - Math.abs(x)) > 2 ? { x, y, z, w, e } : undefined; }), v = Math.abs(y - z), t = v + w, right = e > x;
  return xn(rnd, `You go straight from ${P(x, y)} to ${P(x, z)}, and from there straight to the ${right ? "right" : "left"} to (x, ${N(z)}). The whole way is ${t} units long. What is x?`, e, [
    [right ? x + t : x - t, "That uses the whole way for the second part."], [right ? x - w : x + w, `That goes to the ${right ? "left" : "right"}.`], [w, `That is how long the second part is. Start at ${N(x)}.`], [-e, "That is on the wrong side of the y-axis."], [right ? x + t - Math.abs(Math.abs(y) - Math.abs(z)) : x - t + Math.abs(Math.abs(y) - Math.abs(z)), "Find the first part once more. Mind the two sides of the x-axis."],
  ], `The first part is ${sum2(Math.abs(y) >= Math.abs(z) ? y : z, Math.abs(y) >= Math.abs(z) ? z : y)} = ${v} units. The second part is ${t} ${M} ${v} = ${w} units. Go ${w} to the ${right ? "right" : "left"} from ${N(x)}: x = ${N(e)}.`, BI);
};
/** 2.5.3: three pieces and two turns. */
const DIR = ["north", "east", "south", "west"], DV = [[0, 1], [1, 0], [0, -1], [-1, 0]];
const di: Maker = (rnd) => {
  const d = int(rnd, 0, 3), t1 = pick(rnd, [1, 3]), t2 = pick(rnd, [1, 3]), { x, y, l } = re(() => { const l = both(rnd, 3, 3, 24); return { x: nz(rnd, -15, 15), y: nz(rnd, -15, 15), l }; }), go = (a: number, b: number): [number, number] => { const q = [d, (d + a) % 4, (d + a + b) % 4]; return [x + q.reduce((s, k, i) => s + DV[k][0] * l[i], 0), y + q.reduce((s, k, i) => s + DV[k][1] * l[i], 0)]; }, T = (k: number) => (k === 1 ? "right" : "left"), e = go(t1, t2), q = [d, (d + t1) % 4, (d + t1 + t2) % 4];
  const mid: [number, number] = [x + DV[q[0]][0] * l[0] + DV[q[1]][0] * l[1], y + DV[q[0]][1] * l[0] + DV[q[1]][1] * l[1]];
  return xt(rnd, `North is up. A robot at ${P(x, y)} faces ${DIR[d]}. It goes ${l[0]} units forward, turns ${T(t1)}, goes ${l[1]} units forward, turns ${T(t2)}${t1 === t2 ? " again" : ""}, and goes ${l[2]} units forward. Where does it stop?`, P(...e), [
    [P(...go(4 - t1, t2)), `The first turn goes to the ${T(t1)}: from ${DIR[d]} to ${DIR[q[1]]}.`], [P(...go(t1, 4 - t2)), `The second turn goes to the ${T(t2)}: from ${DIR[q[1]]} to ${DIR[q[2]]}.`], [P(...go(4 - t1, 4 - t2)), "Both turns go the wrong way."], [P(...mid), "The last piece of the way is missing."], [P(e[1], e[0]), "The two coordinates are switched."],
  ], `It goes ${l[0]} ${DIR[q[0]]}, then ${l[1]} ${DIR[q[1]]}, then ${l[2]} ${DIR[q[2]]}.`);
};
/** 2.6.1: the center gives the opposite corner. */
const gq: Maker = (rnd) => {
  const h = rnd() < 0.4 ? 0.5 : 0, { cx, cy, a, b } = re(() => { const cx = nz(rnd, -9, 9) + h, cy = nz(rnd, -9, 9), a = nz(rnd, -12, 12) + (h && rnd() < 0.5 ? 0.5 : 0), b = nz(rnd, -12, 12); return Math.abs(Math.abs(a) - Math.abs(b)) > 1 && cx - a && cy - b && cx + a && cy + b ? { cx, cy, a, b } : undefined; }), x = cx - a, y = cy - b;
  return xt(rnd, `A rectangle has its sides along grid lines. Its center is at ${P(cx, cy)}, and one corner is at ${P(x, y)}. Which point is the corner opposite to it?`, P(cx + a, cy + b), [
    [P(cx + a, y), "That is a corner next to it, not the opposite one."], [P(x, cy + b), "That is a corner next to it on the other side."], [P(-x, -y), "That would be right only if the center were the origin."], [P(a, b), "That is the way from the corner to the center, not a point of the figure."], [P(cx + 2 * a, cy + 2 * b), "From the center, go the same way only once more."],
  ], `From the corner to the center it is ${LR(a)} and ${UD(b)}. Go the same way once more from the center.`);
};
/** 2.6.2: a plan with a scale. */
const PLAN = ["a garden", "a schoolyard", "a playground", "a parking lot"];
const ap: Maker = (rnd) => {
  const { a, b, c, d, k } = re(() => { const a = -int(rnd, 2, 9), b = int(rnd, 2, 9), c = -int(rnd, 2, 8), d = int(rnd, 2, 8), k = pick(rnd, u([2, 3, 4, 5], [6, 8, 9, 10])); return b - a !== d - c ? { a, b, c, d, k } : undefined; }), w = b - a, h = d - c, r = w * h * k * k, sq = `square ${many("m").replace("yards", "feet")}`, U = many("m").replace("yards", "feet"), [p, q] = rnd() < 0.5 ? [P(a, c), P(b, d)] : [P(a, d), P(b, c)];
  return xn(rnd, `On the plan of ${pick(rnd, PLAN)}, two opposite corners of a rectangle are at ${p} and ${q}. Its sides go along grid lines. Each unit of the plan is ${k} ${U} in real life. What is the real area in ${sq}?`, r, [
    [w * h * k, `Both sides are ${k} times as long, so multiply by ${k} two times.`], [w * h, "That is the area on the plan."], [2 * (w + h) * k, "That is the way around."], [w * h * k * k * k, `There are two sides, so multiply by ${k} only two times.`], [Math.abs(Math.abs(a) - b) * Math.abs(Math.abs(c) - d) * k * k, "The corners are on different sides of the axes: add the distances."], [(w * h * k * k) / 2, "That is half of the area."],
  ], `On the plan the sides are ${-a} + ${b} = ${w} and ${-c} + ${d} = ${h} units. In real life they are ${w * k} and ${h * k} ${U}. ${w * k} ${X} ${h * k} = ${N(r)}.`, { int: true });
};

export const EXTRA2 = { gi, oi, ci, ui, rl, cr, cw, cl, cd, ua, av, aw, ia, ob, gp, rp, qu, dp, dm, dt, di, gq, ap };
