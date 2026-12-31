// Grade 5 Topic 3: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra03.ts works every answer out again.
import { int, pick, type Rnd, shuffled as sh } from "../gk";
import type { Level, Question } from "../course";
import type { CountPic } from "../../render/art-count";
import type { Thirds } from "../gk/shared";
import { type Cand, cm, form, P, re, type TCand, tq, vq, who, X } from "./shared";
import { $, am, askMany, carryFirst, dg, fact, four, full, groups, lead, mx, noCarry, nz, O, rows, T } from "./mul03";

const L = "extra" as const;
type Maker = (rnd: Rnd) => Question;
/** a number that is not near the middle between two of its greatest places */
const clear = (rnd: Rnd, d: number, lo = 0, hi = Infinity) => re(() => { const n = nz(rnd, d); return n >= lo && n <= hi && !"456".includes(String(n)[1]) ? n : undefined; });
/** Whole numbers as options. The answer is equally often the smallest, second, third or greatest: k slips are taken from below it,
 * the others from above; a plain "too much" or "too little" in steps of u fills in where a side has too few. */
export const wq = (rnd: Rnd, level: Level, question: string, ans: number, cands: Cand[], why: string, o: { f?: (v: number) => string; u?: number; pic?: CountPic } = {}): Question => {
  const f = o.f ?? cm, u = o.u ?? 10 ** Math.max(0, dg(ans) - 2), ok = sh(rnd, cands.filter(([v], i) => v > 0 && v !== ans && Number.isInteger(v) && cands.findIndex(([w]) => w === v) === i));
  const lo = ok.filter(([v]) => v < ans), hi = ok.filter(([v]) => v > ans), has = (v: number) => ok.some(([w]) => w === v);
  for (const d of [...sh(rnd, [u, 2 * u]), 3 * u]) {
    if (ans > d && !has(ans - d)) lo.push([ans - d, `That is ${f(d)} too little: check your work.`]);
    if (!has(ans + d)) hi.push([ans + d, `That is ${f(d)} too much: check your work.`]);
  }
  const k = int(rnd, Math.max(0, 3 - hi.length), Math.min(3, lo.length));
  return vq(level, question, f(ans), [...lo.slice(0, k), ...hi.slice(0, 3 - k)].map(([v, x]): TCand => [f(v), x]), why, o.pic ? { pic: o.pic } : {});
};
/** Three of the slips for texts, in any order. */
export const tx = (rnd: Rnd, level: Level, question: string, answer: string, cands: TCand[], why: string) => tq(level, question, answer, sh(rnd, cands), why);
/** which power of ten, 10 to 10,000 (and past it as options): the options are neighbors, k0 of them smaller than the answer */
const tenQ = (level: Level, question: string, d: number, k0: number, say: (e: number) => string, why: string): Question => {
  const lo = d - k0;
  return tq(level, question, cm(10 ** d), [0, 1, 2, 3].map((k) => lo + k).filter((e) => e !== d).map((e): TCand => [cm(10 ** e), say(e)]), why);
};

/** 3.1.1: two products of zeros are equal; the basic facts differ. */
const pt: Maker = (rnd) => {
  const [a, b, c, d] = re(() => { const [a, b] = [int(rnd, 2, 9), int(rnd, 2, 9)], c = int(rnd, 2, 9), d = (a * b) / c; return Number.isInteger(d) && d >= 2 && d <= 9 && c !== a && c !== b ? [a, b, c, d] : undefined; });
  const i = int(rnd, 1, 2), j = int(rnd, 2, 4), m = int(rnd, 1, i + j - 2), z = i + j - m, A = a * 10 ** i, B = b * 10 ** j, C = c * 10 ** m, r = d * 10 ** z, Pv = A * B;
  return wq(rnd, L, `What number makes this true? ${form(rnd, `${mx(A, B)} = ${cm(C)} ${X} ___`, `___ ${X} ${cm(C)} = ${mx(A, B)}`)}`, r, [
    [r / 10, "That has one zero too few."], [r * 10, "That has one zero too many."], [B, `${cm(B)} is a factor on the other side, but ${cm(C)} is not the other factor there.`], [Pv, `That is the whole product. ${cm(C)} times the blank must make it.`],
    [a * b * 10 ** z, `${cm(C)} ${X} ${cm(a * b * 10 ** z)} is ${c} times too much: the basic fact must be ${c} ${X} ${d}.`],
  ], `${mx(A, B)} = ${cm(Pv)}. ${c} ${X} ${d} = ${a * b}, and ${cm(C)} ${X} ${cm(r)} has the same zeros: ${mx(C, r)} = ${cm(Pv)}.`, { u: 10 ** z });
};
/** 3.1.2: numbers that make a power of ten, and an unknown between them. */
const TENS: [number, number][] = [[25, 40], [250, 4], [250, 40], [50, 20], [50, 200], [125, 8], [125, 80], [500, 20], [20, 5], [40, 25], [200, 50]];
const ez: Maker = (rnd) => {
  const [c, d] = pick(rnd, TENS), W = c * d, x = nz(rnd, 2) * 10 ** int(rnd, 0, 1), Pv = x * W;
  return wq(rnd, L, `What number makes this true? ${cm(c)} ${X} ___ ${X} ${cm(d)} = ${cm(Pv)}`, x, [
    [x / 10, "That has one zero too few."], [x * 10, "That has one zero too many."], [x * 100, "That has two zeros too many."], [x * d, `That is the blank times ${cm(d)}, not the blank alone.`], [x * c, `That is the blank times ${cm(c)}, not the blank alone.`],
  ], `${mx(c, d)} = ${cm(W)}, and ${mx(x, W)} = ${cm(Pv)}.`);
};
/** 3.1.3: groups, hours, and what is still missing. */
const ew: Maker = (rnd) => {
  const a = int(rnd, 2, 9) * 10, b = int(rnd, 2, 9) * 10, h = int(rnd, 3, 9), one = a * b, t = one * h, N = (Math.floor(t / 10000) + int(rnd, 1, 4)) * 10000, r = N - t, [s, w] = pick(rnd, [
    [`A factory fills ${a} crates every hour. Each crate holds ${b} bottles. A store orders ${cm(N)} bottles.`, "bottles"], [`A bakery fills ${a} trays every hour. Each tray holds ${b} rolls. A market orders ${cm(N)} rolls.`, "rolls"],
  ]);
  return wq(rnd, L, `${s} After ${h} hours, how many ${w} are still missing?`, r, [
    [t, `That is how many are ready after ${h} hours. How many are missing to ${cm(N)}?`], [N - one, `That counts one hour only. ${h} hours have passed.`], [N - t / 10, `That loses a zero: ${mx(one, h)} = ${cm(t)}.`], [r + one, `That counts only ${h - 1} hours.`], [r - one, `That counts ${h + 1} hours.`], [N + t, "That adds what is ready. Take it away from the order."],
  ], `In one hour: ${mx(a, b)} = ${cm(one)}. In ${h} hours: ${mx(one, h)} = ${cm(t)}. Missing: ${cm(N)} − ${cm(t)} = ${cm(r)}.`);
};
/** 3.2.1: the estimate is known, a factor is not. */
const es: Maker = (rnd) => {
  const A = clear(rnd, pick(rnd, [3, 4])), la = lead(A), t = int(rnd, 4, 7) * 10, near = () => pick(rnd, [-4, -3, -2, -1, 1, 2, 3, 4]), r = t + near(), E = la * t;
  const say = (v: number): TCand => [String(v), `${v} rounds to ${lead(v)}, and ${mx(la, lead(v))} = ${cm(la * lead(v))}, not ${cm(E)}.`];
  const lo = [t - 10 + near(), t - 20 + near()], hi = [t + 10 + near(), t + 20 + near()], k = int(rnd, 0, 3), N = who(rnd);
  // all three on one side: two of them round to the same ten
  const l = k === 0 ? [...hi, re(() => { const v = t + 10 + near(); return hi.includes(v) ? undefined : v; })] : k === 3 ? [...lo, re(() => { const v = t - 10 + near(); return lo.includes(v) ? undefined : v; })] : [...lo.slice(0, k), ...sh(rnd, hi).slice(0, 3 - k)];
  return tq(L, form(rnd, `${N} rounds both factors of ${cm(A)} ${X} ___ to their greatest place and gets the estimate ${cm(E)}. Which number can go in the blank?`, `With both factors rounded to their greatest place, ${cm(A)} ${X} ___ is about ${cm(E)}. Which number can the blank be?`), String(r), l.map(say),
    `${cm(A)} rounds to ${cm(la)}, and ${mx(la, t)} = ${cm(E)}. ${r} rounds to ${t}.`);
};
/** 3.2.2: two purchases, then what is left, all by estimate. */
const ep: Maker = (rnd) => {
  const a = clear(rnd, 2), p = clear(rnd, 3, 260, 990), c = clear(rnd, 2), q = clear(rnd, 3, 101, 240), x = lead(a) * lead(p), y = lead(c) * lead(q), e = x + y, B = (Math.floor(Math.max(e, a * p + c * q) / 10000) + int(rnd, 1, 3)) * 10000, r = B - e;
  return wq(rnd, L, `A school has ${$(B)}. It buys ${a} laptops at ${$(p)} each and ${c} desks at ${$(q)} each. About how much money is left? Round each number to its greatest place.`, r, [
    [e, "That is about what everything costs. What is left?"], [B - x, "That leaves out the desks."], [B - y, "That leaves out the laptops."], [B - x + y, "That adds the desks back. They cost money, too."], [B + e, "That adds the cost. Money that is spent is taken away."], [B - e / 10, "The cost in it has one zero too few."],
  ], `Laptops: about ${mx(lead(a), lead(p))} = ${cm(x)}. Desks: about ${mx(lead(c), lead(q))} = ${cm(y)}. Together: ${cm(x)} + ${cm(y)} = ${cm(e)}. Left: ${cm(B)} − ${cm(e)} = ${cm(r)}.`, { f: $, u: 1000 });
};
/** 3.3.1: the secret number is the difference of two products. */
const m1: Maker = (rnd) => {
  const n = full(rnd, 5), k = int(rnd, 3, 5), m = re(() => { const x = int(rnd, 6, 9); return x !== 2 * k && x !== 2 * k + 1 && x !== k + 1 ? x : undefined; }), A = n * k, B = A + n, r = n * m;
  return wq(rnd, L, `A secret number times ${k} is ${cm(A)}. The same number times ${k + 1} is ${cm(B)}. What is the secret number times ${m}?`, r, [
    [n, "That is the secret number itself."], [r - n, `That is the secret number times ${m - 1}.`], [r + n, `That is the secret number times ${m + 1}.`], [noCarry(n, m), "That forgets to add the regrouped digits."], [carryFirst(n, m), "That adds a regrouped digit before multiplying."], [A + B, `That adds the two products: the secret number times ${2 * k + 1}.`],
  ], `One more group of the number is ${cm(B)} − ${cm(A)} = ${cm(n)}, so that is the secret number. ${mx(n, m)} = ${cm(r)}.`);
};
/** 3.3.2: each library from the one before, then all three. */
const w1: Maker = (rnd) => {
  const n = full(rnd, 4), k = int(rnd, 3, 6), d = nz(rnd, 3), t = n * k, c = t + d, r = n + t + c, [s, w] = pick(rnd, [
    [`A village library has ${cm(n)} books. The town library has ${k} times as many. The city library has ${d} more books than the town library.`, "books do the three libraries have"],
    [`A theater sells ${cm(n)} tickets in May. In June it sells ${k} times as many. In July it sells ${d} more tickets than in June.`, "tickets does it sell in the three months"],
  ]), [one, two, three] = w.startsWith("books") ? ["village", "town", "city"] : ["May", "June", "July"];
  return wq(rnd, L, `${s} How many ${w} in all?`, r, [
    [c, `That is only the number for ${one === "May" ? "July" : "the city library"}.`], [n + c, `That leaves out ${one === "May" ? "June" : "the town library"}.`], [t + c, `That leaves out ${one === "May" ? "May" : "the village library"}.`], [2 * n + t + d, `That adds the ${d} to ${cm(n)}, but it is ${d} more than ${cm(t)}.`], [n + 2 * t, `That leaves out the ${d} more.`], [r + d, `That adds the ${d} two times.`],
  ], `${one[0].toUpperCase() + one.slice(1)}: ${cm(n)}. ${two[0].toUpperCase() + two.slice(1)}: ${mx(n, k)} = ${cm(t)}. ${three[0].toUpperCase() + three.slice(1)}: ${cm(t)} + ${d} = ${cm(c)}. In all: ${cm(n)} + ${cm(t)} + ${cm(c)} = ${cm(r)}.`);
};
/** 3.4.1: a top, a side and a part are hidden; the product is asked. */
const ax: Maker = (rnd) => {
  const a = full(rnd, 2), b = full(rnd, 2), p = four(a, b), s3 = p[0] + p[1] + p[2], r = a * b;
  return wq(rnd, L, form(rnd, "One part and two numbers of the area model are hidden. What is the product of the whole model?", "Find the hidden numbers of the area model first. What is the product of all four parts?"), r, [
    [s3, "That adds only the three parts you see. The hidden part belongs to the product, too."], [s3 + 10 * p[3], `The hidden part is ${O(a)} ${X} ${O(b)} = ${p[3]}, not ${10 * p[3]}.`], [s3 + O(a) + O(b), `The hidden part is ${O(a)} ${X} ${O(b)}, not ${O(a)} + ${O(b)}.`], [r - p[1], `That leaves out ${p[1]}.`], [r - p[2], `That leaves out ${p[2]}.`], [r + 100, "That is 100 too much: add the parts again."],
  ], `Top: ${cm(p[0])} ÷ ${T(a)} = ${T(b)}. Side: ${p[2]} ÷ ${T(b)} = ${O(a)}. Hidden part: ${O(a)} ${X} ${O(b)} = ${p[3]}. Then ${p.map(cm).join(" + ")} = ${cm(r)}.`, { pic: am(a, b, { askTop: 0, askLeft: 1, show: [p[0], p[1], p[2], null] }), u: 10 });
};
/** 3.4.2: three of the four partial products give the other factor. */
const pp: Maker = (rnd) => {
  const [a, b] = re(() => {
    const a = full(rnd, 2), b = full(rnd, 2), three = four(a, b).slice(0, 3); let n = 0;
    for (let x = 11; x < 100; x++) { const f = four(x, b); if (three.every((v) => { const i = f.indexOf(v); if (i >= 0) f.splice(i, 1); return i >= 0; })) n++; }
    return n === 1 && three[1] !== three[2] ? [a, b] : undefined;
  }), p = four(a, b), s3 = p[0] + p[1] + p[2], r = a * b;
  return wq(rnd, L, form(rnd, `A two-digit number is multiplied by ${b}. Three of the four partial products are ${cm(p[0])}, ${p[1]} and ${p[2]}. What is the whole product?`, `${cm(p[0])}, ${p[1]} and ${p[2]} are three of the four partial products of a two-digit number times ${b}. What is the whole product?`), r, [
    [s3, "That adds three partial products. There is a fourth one."], [s3 + 10 * p[3], `The fourth one is ones times ones: ${p[3]}, not ${10 * p[3]}.`], [s3 + O(b), `That adds ${O(b)}, but the fourth one is ${O(a)} ${X} ${O(b)} = ${p[3]}.`], [r - b, `That is ${a - 1} ${X} ${b}, one group of ${b} too few.`], [r + b, `That is ${a + 1} ${X} ${b}, one group of ${b} too many.`], [r + 100, "That is 100 too much: add again."],
  ], `${T(a)} ${X} ${T(b)} = ${cm(p[0])} and ${O(a)} ${X} ${T(b)} = ${p[2]}, so the number is ${a}. The fourth one is ${O(a)} ${X} ${O(b)} = ${p[3]}, and ${cm(s3)} + ${p[3]} = ${cm(r)}.`, { u: 10 });
};
const swap = (n: number) => O(n) * 10 + T(n) / 10;
/** 3.4.3: the digits of a factor are swapped by mistake. */
const m2: Maker = (rnd) => {
  const a = full(rnd, 2, 3), b = re(() => { const x = full(rnd, 2, 2); return O(x) !== T(x) / 10 ? x : undefined; }), c = swap(b), d = Math.abs(c - b), r = a * d, up = c > b, N = who(rnd);
  return wq(rnd, L, form(rnd, `${N} wants to find ${mx(a, b)}, but swaps the two digits of ${b} by mistake. The rest of the work is right. How much too ${up ? "great" : "small"} is ${N}'s product?`, `To find ${mx(a, b)}, ${N} writes the digits of ${b} in the wrong order and then multiplies without a mistake. How much too ${up ? "great" : "small"} is the product?`), r, [
    [d, `That is how much too ${up ? "great" : "small"} the factor is. The product changes by ${a} groups of ${d}.`], [a * c, `That is ${N}'s whole product.`], [a * b, "That is the right product."], [r + a, `The factors differ by ${d}, not by ${d + 1}.`], [r - a, `The factors differ by ${d}, not by ${d - 1}.`], [a, `That is one group of ${a}. The factors differ by ${d}.`],
  ], `${N} finds ${mx(a, c)} = ${cm(a * c)}, but ${mx(a, b)} = ${cm(a * b)}. ${up ? `${cm(a * c)} − ${cm(a * b)}` : `${cm(a * b)} − ${cm(a * c)}`} = ${cm(r)}, which is ${mx(a, d)}.`);
};
const list = (l: number[]) => (l.length === 2 ? `${l[0]} and ${l[1]}` : `${l.slice(0, -1).join(", ")} and ${l[l.length - 1]}`);
/** 3.5.1: make the numbers from digits, then multiply. */
const m3: Maker = (rnd) => {
  const l = sh(rnd, [2, 3, 4, 5, 6, 7, 8, 9]), x = l.slice(0, 3), y = l.slice(3, 5), up = (d: number[]) => Number([...d].sort((p, q) => q - p).join("")), dn = (d: number[]) => Number([...d].sort((p, q) => p - q).join(""));
  const [gx, gy] = pick(rnd, [[true, false], [false, true], [true, true], [false, false]]), w = (g: boolean) => (g ? "greatest" : "smallest"), a = gx ? up(x) : dn(x), b = gy ? up(y) : dn(y), a2 = gx ? dn(x) : up(x), b2 = gy ? dn(y) : up(y), r = a * b;
  return wq(rnd, L, `Use the digits ${list(x)} once each to write the ${w(gx)} three-digit number you can. Use the digits ${list(y)} once each to write the ${w(gy)} two-digit number you can. What is the product of your two numbers?`, r, [
    [a2 * b, `${a2} is the ${w(!gx)} three-digit number, not the ${w(gx)}.`], [a * b2, `${b2} is the ${w(!gy)} two-digit number, not the ${w(gy)}.`], [a2 * b2, `That multiplies ${a2} and ${b2}. Read again which numbers to write.`], [rows(a, b)[0] + (a * T(b)) / 10, `The tens row needs its zero: ${mx(a, T(b))} = ${cm(a * T(b))}.`], [noCarry(a, O(b)) + noCarry(a, T(b) / 10) * 10, "That forgets to add the regrouped digits."],
  ], `The numbers are ${a} and ${b}. ${mx(a, O(b))} = ${cm(a * O(b))}, ${mx(a, T(b))} = ${cm(a * T(b))}, and together ${mx(a, b)} = ${cm(r)}.`);
};
/** 3.6.1: the same digits, the zeros in other places. */
const wz: Maker = (rnd) => {
  const [p, q] = fact(rnd), F = [p * 1000 + q, p * 1000 + q * 10, p * 1000 + q * 100], [x, y] = pick(rnd, [[1, 0], [2, 0], [2, 1]]).map((i) => F[i]), t = full(rnd, 2), d = x - y, r = d * t;
  return wq(rnd, L, form(rnd, `How much greater is ${mx(x, t)} than ${mx(y, t)}?`, `Find the difference between ${mx(x, t)} and ${mx(y, t)}. How great is it?`), r, [
    [d, `That is how much greater the factor is. The product grows by ${t} groups of ${cm(d)}.`], [r * 10, "That has one zero too many."], [r / 10, "That has one zero too few."], [x * t, "That is the greater product. Take the other one away."], [y * t, "That is the smaller product, not the difference."], [d * swap(t), `That multiplies by ${swap(t)}, not by ${t}.`],
  ], `${mx(x, t)} = ${cm(x * t)} and ${mx(y, t)} = ${cm(y * t)}. ${cm(x * t)} − ${cm(y * t)} = ${cm(r)}, which is ${mx(d, t)}.`);
};
/** 3.7.1: from a row and the product back to the two-digit factor. */
const ms: Maker = (rnd) => {
  const a = full(rnd, 4), b = re(() => { const x = full(rnd, 2); return O(x) !== T(x) / 10 ? x : undefined; }), [r1, r2] = rows(a, b), Pv = a * b;
  return wq(rnd, L, form(rnd, `${cm(a)} is multiplied by a two-digit number with the standard algorithm. The ones row is ${cm(r1)}, and the product is ${cm(Pv)}. What is the two-digit number?`, `In a multiplication ${cm(a)} ${X} ___, the blank is a two-digit number. Its ones row is ${cm(r1)}, and the product is ${cm(Pv)}. What is the two-digit number?`), b, [
    [swap(b), `The ones digit comes from the ones row: ${mx(a, O(b))} = ${cm(r1)}.`], [T(b), `That is only the tens. The ones row gives the ones digit.`], [b + 10, `${mx(a, T(b) + 10)} = ${cm(a * (T(b) + 10))} is too much for the tens row.`], [b - 10, `${mx(a, T(b) - 10)} = ${cm(a * (T(b) - 10))} is too little for the tens row.`], [b + 1, `${mx(a, O(b) + 1)} = ${cm(a * (O(b) + 1))} is not the ones row.`], [b - 1, `${mx(a, O(b) - 1)} = ${cm(a * (O(b) - 1))} is not the ones row.`],
  ], `The ones row: ${mx(a, O(b))} = ${cm(r1)}. The tens row: ${cm(Pv)} − ${cm(r1)} = ${cm(r2)}, and ${mx(a, T(b))} = ${cm(r2)}. So the number is ${b}.`, { u: 1 });
};
/** 3.7.2: two products with the same factor make nearly 100 groups. */
const mb: Maker = (rnd) => {
  const a = full(rnd, 4), s = pick(rnd, [98, 99, 101, 102]), [c, d] = re(() => { const c = full(rnd, 2), d = s - c; return d > 11 && d % 10 && d !== c ? [c, d] : undefined; }), r = a * s, e = Math.abs(100 - s), g = e === 1 ? "group" : "groups";
  return wq(rnd, L, form(rnd, `What is ${mx(a, c)} + ${mx(a, d)}?`, `Add the two products ${mx(a, c)} and ${mx(a, d)}. What do you get?`), r, [
    [a * 100, `${c} + ${d} = ${s}, not 100.`], [a * (200 - s), s > 100 ? `That takes ${e} ${g} of ${cm(a)} away from 100 groups. There are ${s}, so add.` : `That adds ${e} ${g} of ${cm(a)} to 100 groups. There are only ${s}, so take away.`], [a * c + d, `That adds ${d}, not ${mx(a, d)}.`], [a * (s - 10), `${c} + ${d} = ${s}, not ${s - 10}.`], [a * (s + 10), `${c} + ${d} = ${s}, not ${s + 10}.`], [r * 10, "That has one zero too many."],
  ], `${c} groups and ${d} groups of ${cm(a)} are ${s} groups. ${mx(a, 100)} = ${cm(a * 100)}, and ${cm(a * 100)} ${s > 100 ? "+" : "−"} ${cm(a * e)} = ${cm(r)}.`);
};
/** 3.8.1: two kinds of tickets, then the cost of the show. */
const wm: Maker = (rnd) => {
  const [a, c, p, q, K] = re(() => { const a = full(rnd, 3), c = full(rnd, 3), p = int(rnd, 21, 48), q = int(rnd, 11, 19), t = a * p + c * q, K = int(rnd, 5, 30) * 1000; return p % 10 && K < t - 1500 && K > t / 4 ? [a, c, p, q, K] : undefined; }), x = a * p, y = c * q, r = x + y - K;
  return wq(rnd, L, `A theater sells ${a} adult tickets at ${$(p)} each and ${c} child tickets at ${$(q)} each. Putting on the show costs ${$(K)}. How much of the ticket money is left after that is paid?`, r, [
    [x + y, `That is all the ticket money. The ${$(K)} must still be paid.`], [x - K, "That leaves out the child tickets."], [y - K, "That leaves out the adult tickets."], [x + y + K, `That adds the ${$(K)}. It is paid, so take it away.`], [(a + c) * p - K, `That uses ${$(p)} for every ticket. A child ticket costs ${$(q)}.`], [rows(a, p)[0] + (a * T(p)) / 10 + y - K, `The tens row of ${mx(a, p)} needs its zero.`],
  ], `Adults: ${mx(a, p)} = ${cm(x)}. Children: ${mx(c, q)} = ${cm(y)}. Together: ${cm(x)} + ${cm(y)} = ${cm(x + y)}. Left: ${cm(x + y)} − ${cm(K)} = ${cm(r)}.`, { f: $ });
};
/** 3.9.1: which mistake gives this answer. */
const WRONG = ["Lost the zero of the tens row", "Found only the ones row", "Added instead of multiplying", "Wrote one zero too many"];
const ra: Maker = (rnd) => {
  const g = full(rnd, 3), n = full(rnd, 2), N = who(rnd), r1 = g * O(n), W = [r1 + (g * T(n)) / 10, r1, g + n, g * n * 10], k = int(rnd, 0, 3), E = lead(g) * lead(n);
  if (new Set(W).size < 4) return ra(rnd);
  return tx(rnd, L, `${askMany(groups(rnd, g, n))} ${N}'s answer is ${cm(W[k])}, and an estimate shows that it is not reasonable. ${form(rnd, `What did ${N} do wrong?`, `Which mistake did ${N} make?`)}`, WRONG[k],
    WRONG.map((o, i): TCand => [o, `That mistake would give ${cm(W[i])}.`]).filter((_, i) => i !== k), `The answer should be near ${mx(lead(g), lead(n))} = ${cm(E)}. ${[`${cm(r1)} + ${cm((g * T(n)) / 10)} = ${cm(W[0])}, but the tens row is ${mx(g, T(n))} = ${cm(g * T(n))}.`, `${mx(g, O(n))} = ${cm(r1)}, and the tens row is missing.`, `${g} + ${n} = ${cm(g + n)}, but equal groups are multiplied.`, `${mx(g, n)} = ${cm(g * n)}, so ${cm(W[3])} is 10 times too much.`][k]}`);
};
const off = (x: number, e: number) => Math.abs(x - e) / e;
/** 3.9.2: two kinds of groups taken from a whole; every other option is far from the estimate. */
const rm: Maker = (rnd) => {
  const k = int(rnd, 0, 3);
  return re(() => {
    const a = nz(rnd, 2), b = clear(rnd, 3, 110, 330), c = clear(rnd, 3, 110, 990), d = nz(rnd, 2), x = a * b, y = c * d, B = int(rnd, 10, 60) * 1000, r = B - x - y, e = B - lead(a) * lead(b) - lead(c) * lead(d);
    if (d > 40 || r < 2000 || e < 2000 || off(r, e) > 0.2) return undefined;
    const far = ([[B - x, "That leaves out the bags."], [B - y, "That leaves out the crates."], [x + y, "That is how many are packed, not how many are left."], [x, "That is only what the crates hold."], [y, "That is only what the bags hold."], [r * 10, "That has one zero too many."], [B + x + y, "That adds the packed apples. They are taken away."]] as Cand[]).filter(([v]) => off(v, e) > 0.4);
    const lo = sh(rnd, far.filter(([v]) => v < r)), hi = sh(rnd, far.filter(([v]) => v > r)), l = [...lo.slice(0, k), ...hi.slice(0, 3 - k)];
    if (lo.length < k || hi.length < 3 - k || new Set(l.map(([v]) => v)).size < 3) return undefined;
    return vq(L, `A farm has ${cm(B)} apples. It fills ${a} crates with ${b} apples each and ${c} bags with ${d} apples each. Which number of apples left is reasonable?`, cm(r), l.map(([v, s]): TCand => [cm(v), `${s} It is far from the estimate, ${cm(e)}.`]),
      `Packed: about ${mx(lead(a), lead(b))} + ${mx(lead(c), lead(d))} = ${cm(B - e)}. Left: about ${cm(B)} − ${cm(B - e)} = ${cm(e)}. The exact number is ${cm(r)}.`);
  });
};

export const EXTRA3 = { pt, ez, ew, es, ep, m1, w1, am: ax, pp, m2, m3, wz, ms, mb, wm, ra, rm };

// ---- the levels' own third questions (only where the maker's own ones repeat their wording) ----
/** 3.1.1, easy: how many times as great. */
const ptTimes: Maker = (rnd) => {
  const [a, b] = fact(rnd), k0 = int(rnd, 0, 3), d = int(rnd, k0 + 1, 4), i = int(rnd, 0, d > 2 ? 1 : 2), u = mx(a, b * 10 ** i), v = mx(a, b * 10 ** (i + d));
  return tenQ("easy", form(rnd, `${v} is how many times as great as ${u}?`, `How many times as great as ${u} is ${v}?`), d, k0, (e) => `${cm(b * 10 ** i)} times ${cm(10 ** e)} is ${cm(b * 10 ** (i + e))}, not ${cm(b * 10 ** (i + d))}.`,
    `The factor ${a} stays, and ${cm(b * 10 ** (i + d))} is ${cm(10 ** d)} times as great as ${cm(b * 10 ** i)}. So the product is ${cm(10 ** d)} times as great, too.`);
};
/** 3.1.1, medium: a small fact with more zeros against great facts with fewer. */
const ptTop: Maker = (rnd) => re(() => {
  const n = int(rnd, 2, 4), most = rnd() < 0.5, l = [0, 1, 2, 3].map((i) => { const [a, b] = fact(rnd), z = n + ((i === 0) === most ? 1 : 0), j = int(rnd, 0, z); return { f: a * b, e: mx(a * 10 ** j, b * 10 ** (z - j)), v: a * b * 10 ** z, z }; }), v = l.map((x) => x.v);
  if (new Set(v).size < 4 || (most ? Math.max(...v) : Math.min(...v)) !== v[0] || l.slice(1).every((x) => (most ? x.f < l[0].f : x.f > l[0].f))) return undefined;
  return tx(rnd, "medium", `Which product is the ${most ? "greatest" : "least"}?`, l[0].e, l.slice(1).map((x): TCand => [x.e, `${x.e} = ${cm(x.v)}, and that is ${most ? "less" : "more"} than ${cm(v[0])}.`]), `${l[0].e} = ${cm(v[0])}. Count the zeros of the factors, not only the basic fact.`);
});
/** 3.1.1, hard: as a number times a power of ten. */
const ptPower: Maker = (rnd) => {
  const [a, b] = fact(rnd), f = a * b, i = int(rnd, 1, 3), j = int(rnd, 2, 3), n = i + j, A = a * 10 ** i, B = b * 10 ** j, o = (g: number, k: number) => `${g} ${X} ${P(k)}`;
  return tx(rnd, "hard", form(rnd, `Which expression is equal to ${mx(A, B)}?`, `How can you write ${mx(A, B)} with a power of ten?`), o(f, n), [
    [o(f, n - 1), "That power has one zero too few."], [o(f, n + 1), f % 10 ? "That power has one zero too many." : `The zero of ${mx(a, b)} = ${f} is already in ${f}.`], ...(a + b !== f ? [[o(a + b, n), `That adds ${a} and ${b}. The basic fact is ${mx(a, b)} = ${f}.`] as TCand] : []), [o(f, n + 2), "That power has two zeros too many."],
  ], `${mx(a, b)} = ${f}, and the factors have ${n} zeros together: ${f} ${X} ${P(n)} = ${cm(f * 10 ** n)}.`);
};
/** 3.1.2, easy: what the zeros mean. */
const ezBy: Maker = (rnd) => {
  const A = nz(rnd, 2), b = int(rnd, 2, 9), k0 = int(rnd, 0, 3), d = int(rnd, k0 + 1, 4), i = d > 1 ? int(rnd, 0, 1) : 0, j = d - i, f = A * b, big = mx(A * 10 ** i, b * 10 ** j);
  return tenQ("easy", form(rnd, `${mx(A, b)} = ${cm(f)}. What must you multiply ${cm(f)} by to get ${big}?`, `You know that ${mx(A, b)} = ${cm(f)}. By what number do you multiply ${cm(f)} to find ${big}?`), d, k0, (e) => `${cm(f)} ${X} ${cm(10 ** e)} = ${cm(f * 10 ** e)}, but ${big} = ${cm(f * 10 ** d)}.`,
    `The factors have ${d} end ${d === 1 ? "zero" : "zeros"} together, so multiply by ${cm(10 ** d)}: ${big} = ${cm(f * 10 ** d)}.`);
};
/** 3.1.2, medium: one equation is not true. */
const ezNot: Maker = (rnd) => {
  const l = re(() => { const l = [0, 1, 2, 3].map(() => { const c = nz(rnd, 2), b = int(rnd, 2, 9), i = int(rnd, 0, 1), j = int(rnd, 2, 3); return { c, b, z: i + j, e: mx(c * 10 ** i, b * 10 ** j), v: c * b * 10 ** (i + j) }; }); return new Set(l.map((x) => x.e)).size === 4 ? l : undefined; }), w = l[0].v * 10 / (rnd() < 0.5 ? 1 : 100);
  return tx(rnd, "medium", form(rnd, "Which equation is NOT true?", "One equation is NOT true. Which one is it?"), `${l[0].e} = ${cm(w)}`, l.slice(1).map((x): TCand => [`${x.e} = ${cm(x.v)}`, `This one is true: ${x.c} ${X} ${x.b} = ${x.c * x.b}, then ${x.z} zeros.`]), `${l[0].c} ${X} ${l[0].b} = ${l[0].c * l[0].b}, then ${l[0].z} zeros: ${l[0].e} = ${cm(l[0].v)}.`);
};
/** 3.1.2, hard: the difference of two products with the same factor. */
const ezDiff: Maker = (rnd) => {
  const t = int(rnd, 2, 9) * 10 ** int(rnd, 1, 2), y = nz(rnd, 2), d = int(rnd, 2, 9), x = y + d, B = x * 100, S = y * 100, r = t * d * 100;
  return wq(rnd, "hard", form(rnd, `How much greater is ${mx(t, B)} than ${mx(t, S)}?`, `${mx(t, B)} is greater than ${mx(t, S)}. By how much?`), r, [
    [d * 100, `That is how much greater the factor is. The product has ${t} groups of it.`], [r / 10, "That has one zero too few."], [r * 10, "That has one zero too many."], [t * B, "That is the greater product, not the difference."], [t * S, "That is the smaller product, not the difference."],
  ], `The factor is ${cm(d * 100)} greater, and ${mx(t, d * 100)} = ${cm(r)}. Check: ${cm(t * B)} − ${cm(t * S)} = ${cm(r)}.`, { u: t * 100 });
};
/** 3.2.2, medium: more or less than the exact number. */
const epSide: Maker = (rnd) => {
  const up = rnd() < 0.5, ok = (d: number) => re(() => { const n = clear(rnd, d); return lead(n) > n === up ? n : undefined; }), g = ok(3), n = ok(2), s = groups(rnd, g, n), N = who(rnd), o = (more: boolean, u: boolean) => `${more ? "More" : "Less"}, because both numbers were rounded ${u ? "up" : "down"}`;
  return tx(rnd, "medium", `${askMany(s)} ${N} estimates ${mx(lead(g), lead(n))} = ${cm(lead(g) * lead(n))}. Is the estimate more or less than the exact number, and why?`, o(up, up), [
    [o(!up, up), `Both numbers were rounded ${up ? "up" : "down"}, but then the product gets ${up ? "greater" : "smaller"}.`], [o(up, !up), `${cm(lead(g))} is ${up ? "more" : "less"} than ${cm(g)}, so ${cm(g)} was rounded ${up ? "up" : "down"}.`], [o(!up, !up), `Compare ${cm(lead(g))} with ${cm(g)} and ${lead(n)} with ${n}.`],
  ], `${cm(g)} was rounded ${up ? "up" : "down"} to ${cm(lead(g))} and ${n} to ${lead(n)}. The exact number is ${cm(g * n)}.`);
};
/** 3.2.2, hard: about how many groups. */
const epBoxes: Maker = (rnd) => {
  const p = clear(rnd, 3), k = int(rnd, 2, 9) * 10, need = lead(p) * k, o = pick(rnd, [`A city needs about ${cm(need)} light bulbs. One box holds ${p} light bulbs. About how many boxes does it need?`, `About ${cm(need)} people want to ride on a ferry. One trip takes ${p} people. About how many trips are needed?`]);
  const say = (v: number, t: string): Cand => [v, `${t}${mx(lead(p), v)} = ${cm(lead(p) * v)}, not ${cm(need)}.`];
  return wq(rnd, "hard", `${o} Round ${p} to its greatest place.`, k, [say(k / 10, "That has one zero too few. "), say(k * 10, "That has one zero too many. "), say(k + 10, ""), say(k - 10, ""), say(k + 20, ""), say(k - 20, ""), [lead(p), `That is about how many ${o.startsWith("A city") ? "bulbs are in one box" : "people ride on one trip"}.`]], `${p} rounds to ${cm(lead(p))}, and ${mx(lead(p), k)} = ${cm(need)}.`, { u: 10 });
};
/** 3.4.2, hard: ways to split a product, one of them wrong. */
const ppNot: Maker = (rnd) => {
  const [a, b] = re(() => { const a = full(rnd, 2), b = full(rnd, 2, 3); return b < 90 && a !== b ? [a, b] : undefined; }), e = 10 - O(b), up = T(b) + 10, eq = (r: string) => `${mx(a, b)} = ${r}`;
  const [w, t] = pick(rnd, [
    [`${mx(T(a), T(b))} + ${mx(O(a), O(b))}`, `leaves out ${T(a)} ${X} ${O(b)} and ${O(a)} ${X} ${T(b)}`], [`${mx(a, T(b))} + ${O(b)}`, `adds ${O(b)}, not ${a} ${X} ${O(b)}`], [`${mx(T(a), b)} + ${O(a)}`, `adds ${O(a)}, not ${O(a)} ${X} ${b}`], [`${mx(a, up)} − ${e}`, `takes away ${e}, not ${a} ${X} ${e}`],
  ]);
  return tx(rnd, "hard", form(rnd, "Which equation is NOT true?", `Which of these is NOT a right way to find ${mx(a, b)}?`), eq(w), [
    [eq(`${mx(T(a), b)} + ${mx(O(a), b)}`), `This one is right. It splits ${a} into ${T(a)} and ${O(a)}.`], [eq(`${mx(a, T(b))} + ${mx(a, O(b))}`), `This one is right. It splits ${b} into ${T(b)} and ${O(b)}.`], [eq(`${mx(a, up)} − ${mx(a, e)}`), `This one is right. ${b} is ${e} less than ${up}.`],
  ], `It ${t}. ${mx(a, b)} is ${cm(a * b)}.`);
};
/** 3.4.3, hard: ten more or fewer groups. */
const m2Ten: Maker = (rnd) => {
  const a = full(rnd, 2, 3), b = re(() => { const x = full(rnd, 2, 3); return x < 90 && x !== a ? x : undefined; }), up = rnd() < 0.5, c = up ? b + 10 : b - 10, Pv = a * b, s = up ? 1 : -1, r = Pv + s * 10 * a;
  return wq(rnd, "hard", form(rnd, `${mx(a, b)} = ${cm(Pv)}. Use it to find ${mx(a, c)}. What is the product?`, `You know that ${mx(a, b)} = ${cm(Pv)}. What is ${mx(a, c)}?`), r, [
    [Pv + 10 * s, `The factor changes by 10, but the product changes by 10 groups of ${a}.`], [Pv + a * s, `That changes the product by one group of ${a}. ${c} is 10 ${up ? "more" : "less"} than ${b}.`], [Pv - 10 * a * s, `That goes the wrong way: ${c} is ${up ? "more" : "less"} than ${b}.`], [Pv, `That is ${mx(a, b)}. ${c} is another factor.`], [Pv + 11 * a * s, `That is 11 groups of ${a} ${up ? "more" : "fewer"}, not 10.`], [r + 100, "That is 100 too much."], [r - 100, "That is 100 too little."],
  ], `${c} is 10 ${up ? "more" : "less"} than ${b}, so there are 10 ${up ? "more" : "fewer"} groups of ${a}: ${cm(Pv)} ${up ? "+" : "−"} ${10 * a} = ${cm(r)}.`);
};
/** 3.5.1, hard: from the two rows back to the factor. */
const m3Rows: Maker = (rnd) => {
  const a = full(rnd, 3), b = re(() => { const x = full(rnd, 2); return O(x) !== T(x) / 10 ? x : undefined; }), [r1, r2] = rows(a, b);
  return wq(rnd, "hard", form(rnd, `${a} is multiplied by a two-digit number. The ones row is ${cm(r1)}, and the tens row is ${cm(r2)}. What is the two-digit number?`, `The rows of ${a} times a two-digit number are ${cm(r1)} for the ones and ${cm(r2)} for the tens. What is the two-digit number?`), b, [
    [swap(b), "That has the two digits in the wrong order."], [O(b) + T(b) / 10, `That adds the digits. The tens row is ${a} times ${T(b)}, not ${T(b) / 10}.`], [T(b), "That is only the tens. The ones row gives the ones digit."], [b + 10, `${mx(a, T(b) + 10)} = ${cm(a * (T(b) + 10))} is too much.`], [b - 10, `${mx(a, T(b) - 10)} = ${cm(a * (T(b) - 10))} is too little.`], [b + 1, `${mx(a, O(b) + 1)} = ${cm(a * (O(b) + 1))} is too much for the ones row.`], [b - 1, `${mx(a, O(b) - 1)} = ${cm(a * (O(b) - 1))} is too little for the ones row.`],
  ], `${mx(a, O(b))} = ${cm(r1)} and ${mx(a, T(b))} = ${cm(r2)}, so the number is ${T(b)} + ${O(b)} = ${b}.`, { u: 1 });
};
/** 3.6.1, hard: the zeros decide which product is the greatest. */
const wzTop: Maker = (rnd) => re(() => {
  const [p, q] = fact(rnd), most = rnd() < 0.5, N = sh(rnd, [p * 1000 + q, p * 1000 + q * 10, p * 1000 + q * 100, p * 1000 + q * 11]), t = sh(rnd, [2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).map((x) => x * 10), l = N.map((n, i) => ({ e: mx(n, t[i]), v: n * t[i] })).sort((x, y) => (most ? y.v - x.v : x.v - y.v));
  if (Math.abs(l[0].v - l[1].v) < l[0].v / 50 || (most ? Math.max(...N) : Math.min(...N)) === N.find((n, i) => mx(n, t[i]) === l[0].e)) return undefined;
  return tx(rnd, "hard", form(rnd, `Which product is the ${most ? "greatest" : "least"}?`, `One of these products is the ${most ? "greatest" : "least"}. Which one?`), l[0].e, l.slice(1).map((x): TCand => [x.e, `${x.e} = ${cm(x.v)}, and that is ${most ? "less" : "more"} than ${cm(l[0].v)}.`]), `${l[0].e} = ${cm(l[0].v)}.`);
});
/** 3.7.1, easy: which multiplication belongs to a row. */
const msWhich: Maker = (rnd) => {
  const a = full(rnd, 3), b = re(() => { const x = full(rnd, 2); return O(x) !== T(x) / 10 ? x : undefined; }), tens = rnd() < 0.5, w = tens ? "tens" : "ones", t = T(b) / 10;
  return tx(rnd, "easy", form(rnd, `Which multiplication gives the ${w} row of ${mx(a, b)}?`, `${mx(a, b)} is worked the standard way. Which multiplication belongs to the ${w} row?`), mx(a, tens ? T(b) : O(b)), [
    [mx(a, tens ? O(b) : T(b)), `That is the ${tens ? "ones" : "tens"} row.`], [mx(a, t), `The ${t} in ${b} stands for ${T(b)}, not for ${t}.`], [mx(O(a), tens ? T(b) : O(b)), `A row multiplies the whole number ${a}, not only its ones.`],
  ], `${b} is ${T(b)} + ${O(b)}. The ${w} row is ${a} times ${tens ? T(b) : O(b)}.`);
};
/** 3.7.1, hard: where the first mistake is. */
const WHERE = ["In the ones row", "In the tens row", "In the product", "There is no mistake"];
const msFind: Maker = (rnd) => re(() => {
  const a = full(rnd, 4), b = full(rnd, 2), [r1, r2] = rows(a, b), k = int(rnd, 0, 3), N = who(rnd), x = k === 0 ? noCarry(a, O(b)) : r1, y = k === 1 ? (rnd() < 0.5 ? r2 / 10 : noCarry(a, T(b) / 10) * 10) : r2, S = x + y + (k === 2 ? pick(rnd, [1000, -1000, 100, -100]) : 0);
  if ((k === 0 && x === r1) || (k === 1 && y === r2)) return undefined;
  const why = [`${mx(a, O(b))} = ${cm(r1)}, not ${cm(x)}.`, `${mx(a, T(b))} = ${cm(r2)}, not ${cm(y)}.`, `Both rows are right, but ${cm(r1)} + ${cm(r2)} = ${cm(a * b)}, not ${cm(S)}.`, `${mx(a, O(b))} = ${cm(r1)}, ${mx(a, T(b))} = ${cm(r2)}, and their sum is ${cm(a * b)}.`][k];
  const no = [k === 3 ? "The ones row is right." : "The ones row is right. Look further.", k === 0 ? "There is a mistake before it, in the ones row." : "The tens row is right.", k === 3 ? "The two rows are added right." : `The first mistake comes earlier, in the ${k ? "tens" : "ones"} row.`, "Work out every row again: one number is wrong."];
  return tx(rnd, "hard", `${N} works out ${mx(a, b)}. Ones row: ${cm(x)}. Tens row: ${cm(y)}. Product: ${cm(S)}. ${form(rnd, "Where is the first mistake?", "Check every step. Where is the first mistake?")}`, WHERE[k], WHERE.map((o, i): TCand => [o, no[i]]).filter((_, i) => i !== k), why);
});
/** 3.7.2, easy: a digit of the product. */
const mbDigit: Maker = (rnd) => {
  const [a, b, i] = re(() => { const a = full(rnd, 3), b = full(rnd, 2), i = int(rnd, 1, 3); return Math.floor((a * b) / 10 ** i) % 10 && a * b >= 10 ** (i + 1) ? [a, b, i] : undefined; }), Pv = a * b, d = Math.floor(Pv / 10 ** i) % 10, s = cm(Pv), at = s.length - 1 - (i + Math.floor(i / 3)), put = (x: string) => s.slice(0, at) + x + s.slice(at + 1);
  const k = int(rnd, Math.max(0, d - 6), Math.min(3, d)), l = [0, 1, 2, 3].map((j) => d - k + j).filter((x) => x !== d);
  return tq("easy", form(rnd, `One digit of the product is missing. What digit goes in the box? ${mx(a, b)} = ${put("□")}`, `Multiply to find the missing digit of the product: ${mx(a, b)} = ${put("□")}`), String(d), l.map((x): TCand => [String(x), `That would make the product ${put(String(x))}.`]), `${mx(a, O(b))} = ${cm(a * O(b))} and ${mx(a, T(b))} = ${cm(a * T(b))}; together ${s}.`);
};
/** 3.7.2, hard: one factor twice as great, the other half. */
const mbHalf: Maker = (rnd) => {
  const [a, b] = re(() => { const a = full(rnd, 4), b = full(rnd, 2); return a % 2 === 0 && b % 2 === 0 && b > 23 ? [a, b] : undefined; }), half = rnd() < 0.5, x = half ? a / 2 : a * 2, r = half ? b * 2 : b / 2;
  return wq(rnd, "hard", `What number makes this true? ${form(rnd, `${mx(a, b)} = ${cm(x)} ${X} ___`, `${cm(x)} ${X} ___ = ${mx(a, b)}`)}`, r, [
    [b, `With ${b}, the product would be ${half ? "half as great" : "twice as great"}: ${cm(a)} is not ${cm(x)}.`], [half ? b / 2 : b * 2, `That changes both factors in the same direction. ${cm(x)} is ${half ? "half of" : "twice"} ${cm(a)}, so the other factor must be ${half ? "twice" : "half"} ${b}.`], [half ? b + 2 : b - 2, `That changes ${b} by 2. It must be ${half ? "2 times" : "half"} ${b}.`], [r + 10, `${mx(x, r + 10)} = ${cm(x * (r + 10))}, too much.`], [r - 10, `${mx(x, r - 10)} = ${cm(x * (r - 10))}, too little.`],
  ], `${cm(x)} is ${half ? "half of" : "twice"} ${cm(a)}, so the other factor is ${half ? "twice" : "half"} ${b}: ${r}. Both products are ${cm(a * b)}.`, { u: 1 });
};
/** 3.8.1, medium: times as many, how many more. */
const wmTimes: Maker = (rnd) => {
  const n = full(rnd, 4), k = full(rnd, 2), r = n * (k - 1), [s, w, big] = pick(rnd, [
    [`A town library has ${cm(n)} books. The national library has ${k} times as many books.`, "books", "national library"], [`A small garden center grows ${cm(n)} plants. A big one grows ${k} times as many plants.`, "plants", "big garden center"],
  ]);
  return wq(rnd, "medium", `${s} How many more ${w} does the ${big} ${w === "books" ? "have" : "grow"}?`, r, [
    [n * k, `That is how many it ${w === "books" ? "has" : "grows"}. How many more is that than ${cm(n)}?`], [n * (k + 1), `That is both together. "How many more" asks for the difference.`], [n + k, `That adds ${k}. ${k} times as many means multiply.`], [n * (k - 2), `That takes ${cm(n)} away two times.`], [n * k - k, `That takes away ${k}, not ${cm(n)}.`],
  ], `${mx(n, k)} = ${cm(n * k)}, and ${cm(n * k)} − ${cm(n)} = ${cm(r)}.`);
};
/** 3.9.2, easy: which estimate fits the story. */
const rmPlan: Maker = (rnd) => re(() => {
  const a = clear(rnd, 2), b = clear(rnd, 3), c = clear(rnd, 2), d = clear(rnd, 3), [A, B, C, D] = [a, b, c, d].map(lead), v = [A * B + C * D, A * B, Math.abs(A * B - C * D), A + B + C + D, (A + C) * (B + D)];
  if (A * B <= C * D || new Set(v).size < 5) return undefined;
  return tx(rnd, "easy", form(rnd, `A shop gets ${a} boxes of ${b} marbles and ${c} boxes of ${d} marbles. Which estimate fits the number of marbles in all?`, `A shop sells ${a} packs of ${b} beads and ${c} packs of ${d} beads. Which estimate fits the number of beads in all?`), `${mx(A, B)} + ${mx(C, D)}`, [
    [`${mx(A, B)} − ${mx(C, D)}`, "That finds a difference, but the question asks how many in all."], [[A, B, C, D].map(cm).join(" + "), "Equal groups are multiplied, not added."], [mx(A + C, B + D), "That puts every kind together before multiplying. Each kind has its own number of groups."],
  ], `${a} rounds to ${cm(A)}, ${b} to ${cm(B)}, ${c} to ${cm(C)} and ${d} to ${cm(D)}. Two products, then add: about ${cm(v[0])}.`);
});
/** 3.9.2, medium: what an estimate can tell. */
const TELL = ["It is reasonable", "It is far too great", "It is far too small", "It is surely exactly right"];
const rmTell: Maker = (rnd) => re(() => {
  const a = clear(rnd, 3), b = clear(rnd, 2), c = clear(rnd, 3), d = clear(rnd, 2), x = a * b + c * d, e = lead(a) * lead(b) + lead(c) * lead(d), k = int(rnd, 0, 2), W = k === 0 ? x : k === 1 ? x * 10 : pick(rnd, [a * b, c * d, a * O(b) + (a * T(b)) / 10 + c * O(d) + (c * T(d)) / 10]), N = who(rnd);
  if (off(x, e) > 0.2 || (k && off(W, e) < 0.45)) return undefined;
  return tq("medium", `A theater sells ${a} tickets at ${$(b)} on Friday and ${c} tickets at ${$(d)} on Saturday. ${N} says that is ${$(W)} in all. What does an estimate tell about this answer?`, TELL[k], TELL.map((o, i): TCand => [o, i === 3 ? "An estimate shows only whether an answer is close, not whether it is exact." : `Compare ${$(W)} with the estimate.`]).filter((_, i) => i !== k),
    `About ${mx(lead(a), lead(b))} + ${mx(lead(c), lead(d))} = ${cm(e)}, and ${cm(W)} is ${["close to it", "much more", "much less"][k]}.`);
});
/** 3.9.2, hard: is there enough. */
const rmEnough: Maker = (rnd) => re(() => {
  const a = clear(rnd, 2), b = clear(rnd, 3), c = clear(rnd, 2), d = clear(rnd, 3), x = a * b + c * d, e1 = lead(a) * lead(b), e2 = lead(c) * lead(d), e = e1 + e2, yes = rnd() < 0.5, need = (yes ? Math.floor((Math.min(x, e) * 0.75) / 1000) : Math.ceil((Math.max(x, e) * 1.3) / 1000)) * 1000;
  if (need < 3000 || e1 === e2) return undefined;
  const o = (y: boolean, v: number) => `${y ? "Yes" : "No"}: there are about ${cm(v)} sheets`, say = (v: number, t: string): TCand => [o(v >= need, v), t];
  return tx(rnd, "hard", `A school needs ${cm(need)} sheets of paper. It has ${a} packs of ${b} sheets and ${c} packs of ${d} sheets. Estimate: is there enough paper?`, o(yes, e), [
    [o(!yes, e), `About ${cm(e)} sheets are ${yes ? "more" : "fewer"} than ${cm(need)}.`], say(e1, "That estimate leaves out the second kind of packs."), say(e2, "That estimate leaves out the first kind of packs."), say(e * 10, "That estimate has one zero too many."),
  ], `About ${mx(lead(a), lead(b))} + ${mx(lead(c), lead(d))} = ${cm(e)}, and that is ${yes ? "more" : "less"} than ${cm(need)}.`);
});

export const THIRD3: Partial<Record<keyof typeof EXTRA3, Thirds>> = {
  pt: { easy: ptTimes, medium: ptTop, hard: ptPower }, ez: { easy: ezBy, medium: ezNot, hard: ezDiff }, ep: { medium: epSide, hard: epBoxes }, pp: { hard: ppNot }, m2: { hard: m2Ten }, m3: { hard: m3Rows },
  wz: { hard: wzTop }, ms: { easy: msWhich, hard: msFind }, mb: { easy: mbDigit, hard: mbHalf }, wm: { medium: wmTimes }, rm: { easy: rmPlan, medium: rmTell, hard: rmEnough },
};
