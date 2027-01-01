// Grade 6 Topic 3: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g6/extra03.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import { clean, dec as N, fra as F, type Maker, rd, rf, xn, xt } from "./build";
import { same } from "./expr";
import { D, many, NB, one, re, sup, u, who, X } from "./shared";

const M = "−", I1 = { int: true, u: 1 } as const;
const g2 = (a: number, b: number): number => (b ? g2(b, a % b) : a), gcd = (...l: number[]) => l.reduce(g2), lcm = (a: number, b: number) => (a / g2(a, b)) * b;
const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
const fac = (n: number) => { const l: number[] = []; for (const p of PR) while (n % p === 0) { l.push(p); n /= p; } return l; };
const divs = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
/** an expression as the answer: options that are equal to it are left out */
const xe = (rnd: Rnd, q: string, a: string, c: [string, string][], why: string) => xt(rnd, q, a, c.filter(([o], i) => !same(o, a) && c.findIndex(([p]) => same(p, o)) === i), why);
const LET = ["x", "n", "y", "a", "w", "p"];
/** kx as a text: 1x is x */
const k1 = (k: number, v: string) => (k === 1 ? v : `${k}${v}`);
const ex2 = (rnd: Rnd): [string, string] => pick(rnd, [["a", "b"], ["x", "y"], ["m", "n"], ["s", "t"]]);

/** 3.1.1: powers of two bases as one power. */
const ex: Maker = (rnd) => {
  const [b, ks] = pick(rnd, [[2, [2, 3, 4, 5]], [3, [2, 3, 4]], [5, [2, 3]], [10, [2, 3]]] as [number, number[]][]), { k, j, p, q, s } = re(() => { const k = pick(rnd, ks), j = pick(rnd, ks), p = int(rnd, 2, 4), q = int(rnd, 2, 5), s = int(rnd, 2, 6); return k !== j && p !== q ? { k, j, p, q, s } : undefined; }), r = k * p + j * q + s, A = N(b ** k), B = N(b ** j);
  return xn(rnd, `The product ${A}${sup(p)} ${X} ${B}${sup(q)} ${X} ${b}${sup(s)} is written as one power of ${b}. What is its exponent?`, r, [
    [p + q + s, `${A} and ${B} hold the factor ${b} more than once.`], [k + j + s, `${A} is there ${p} times, and ${B} is there ${q} times.`], [k * p + j * q, `The last factor is there, too: ${s} more.`], [k * p * j * q * s, "Add the numbers of factors, do not multiply them."], [(k + p) + (j + q) + s, `${A}${sup(p)} holds ${k} factors ${b}, ${p} times: multiply ${k} and ${p}.`], [k * p + j * q + 1, `${b}${sup(s)} is ${s} factors, not 1.`],
  ], `${A} = ${b}${sup(k)}, so ${A}${sup(p)} holds ${k} ${X} ${p} = ${k * p} factors ${b}. ${B} = ${b}${sup(j)}, so ${B}${sup(q)} holds ${j} ${X} ${q} = ${j * q}. In all: ${k * p} + ${j * q} + ${s} = ${r}.`, I1);
};
/** 3.1.2: all days together. */
const ev: Maker = (rnd) => {
  const [b, d] = re(() => { const b = int(rnd, 2, 7), d = int(rnd, 3, 6); return b ** d < 2600 ? [b, d] : undefined; }), l = Array.from({ length: d }, (_, i) => b ** (i + 1)), r = l.reduce((x, y) => x + y, 0), w = pick(rnd, ["a joke", "a riddle", "a song", "a photo"]);
  return xn(rnd, `On day 1, ${who(rnd)} sends ${w} to ${b} friends. On every next day, each person who got it the day before sends it to ${b} new people. How many people have gotten ${w} after ${d} days in all?`, r, [
    [b ** d, `Those are only the new people of day ${d}.`], [r - b, `The first ${b} friends count, too.`], [r - l[d - 1], `That is the number after ${d - 1} days.`], [b * d, `The number of new people is multiplied by ${b} every day. It is not ${b} each day.`], [b ** (d + 1), `That is one day too many, and only the new people.`], [r + 1, "The person who starts does not get it."],
  ], `New people: ${l.map(N).join(", ")}. Each day there are ${b} times as many. Together: ${l.map(N).join(" + ")} = ${N(r)}.`, { int: true, u: b });
};
/** 3.1.3: the missing factor in a sum. */
const tp: Maker = (rnd) => {
  const { a, p, n, q, A, B } = re(() => { const a = pick(rnd, [rd(rnd, 0.02, 0.09, 2), rd(rnd, 0.2, 0.9, 1), rd(rnd, 1.1, 9.8, 1)]), p = int(rnd, 3, 5), n = rd(rnd, 1.1, 9.8, rnd() < 0.5 ? 1 : 2), q = int(rnd, 2, 4), A = clean(a * 10 ** p), B = clean(n * 10 ** q); return p !== q && A >= 200 && A % 1 === 0 && B % 1 === 0 ? { a, p, n, q, A, B } : undefined; }), T = A + B;
  return xn(rnd, `${N(a)} ${X} 10${sup(p)} + n ${X} 10${sup(q)} = ${N(T)}. What is n?`, n, [
    [B, `That is the whole product n ${X} 10${sup(q)}.`], [clean(n * 10), `Divide by ${N(10 ** q)}: move the point ${q} places, not ${q - 1}.`], [clean(n / 10), `Divide by ${N(10 ** q)}: move the point ${q} places, not ${q + 1}.`], [clean(T / 10 ** q), `Take away the first product before you divide.`], [clean(B / 10 ** p), `The power at n is 10${sup(q)}, not 10${sup(p)}.`], [clean((T - a * 10 ** (p - 1)) / 10 ** q), `10${sup(p)} has ${p} zeros. Move the point ${p} places.`], [clean(T / 10 ** q - a), "Work out the first product before you take it away."],
  ], `First ${N(a)} ${X} ${N(10 ** p)} = ${N(A)}. Then ${N(T)} ${M} ${N(A)} = ${N(B)} is left for the second product. n = ${N(B)} ${D} ${N(10 ** q)} = ${N(n)}.`);
};
/** 3.1.4: two letters, then a power of them. */
const mb: Maker = (rnd) => {
  const { a, k, c, b } = re(() => { const a = int(rnd, 2, 12), k = pick(rnd, [2, 3]), c = pick(rnd, [2, 3, 4, 5, 10]), b = int(rnd, 2, 5); return b !== k && c !== a && a ** b <= 20000 && c ** b > 8 && a ** k < 1800 ? { a, k, c, b } : undefined; }), P = a ** k, Q = c ** b, r = a ** b;
  return xn(rnd, `a and b are whole numbers. a${sup(k)} = ${N(P)} and ${c}ᵇ = ${N(Q)}. How much is aᵇ?`, r, [
    [a * b, `aᵇ means ${b} equal factors ${a}, not ${a} ${X} ${b}.`], [b ** a, `a is the base and b is the exponent, not the other way around.`], [P, `That is a${sup(k)}. But b is ${b}.`], [a ** (b + 1), `b is ${b}: count the factors ${c} in ${N(Q)} once more.`], [a ** (b - 1), `b is ${b}: count the factors ${c} in ${N(Q)} once more.`], [P * b, `First find a. ${N(P)} is a${sup(k)}.`], [P * Q, "First find a and b. Do not multiply the two powers."],
  ], `${Array(k).fill(a).join(` ${X} `)} = ${N(P)}, so a = ${a}. ${Array(b).fill(c).join(` ${X} `)} = ${N(Q)}, so b = ${b}. aᵇ = ${a}${sup(b)} = ${N(r)}.`, { int: true, u: a });
};
/** 3.2.1: the greatest prime factor is changed for the next prime. */
const pf: Maker = (rnd) => {
  const { f, p, n } = re(() => { const s = Array.from({ length: int(rnd, 2, 4) }, () => pick(rnd, [2, 2, 3, 3, 5, 7])).sort((a, b) => a - b), p = pick(rnd, [5, 7, 11, 13, 17, 19, 23]), n = s.reduce((a, b) => a * b, p); return Math.max(...s) < p && n >= 60 && n <= 2400 ? { f: [...s, p], p, n } : undefined; }), q = PR[PR.indexOf(p) + 1], rest = n / p, r = rest * q, lo = f[0], lo2 = PR[PR.indexOf(lo) + 1];
  return xn(rnd, `The prime factorization of ${N(n)} gets a change: the greatest prime factor is replaced by the next greater prime number. What is the new product?`, r, [
    [rest * (p + 1), `${p + 1} is not a prime number. The next one after ${p} is ${q}.`], [rest * (p + 2), `${p + 2} is not a prime number. The next one after ${p} is ${q}.`], [(n / lo) * lo2, `That changes the least prime factor, not the greatest.`], [n * q, `${p} is replaced, so it is not there anymore.`], [rest, `The new prime number ${q} is missing.`], [n + q - p, "Multiply all the prime factors again."], [rest * PR[PR.indexOf(p) - 1], `That is the prime number before ${p}, not after it.`],
  ], `${N(n)} = ${f.join(` ${X} `)}. The greatest prime factor is ${p}, and the next prime number is ${q}. ${f.slice(0, -1).join(` ${X} `)} = ${rest}, and ${rest} ${X} ${q} = ${N(r)}.`, { int: true, u: rest });
};
/** 3.2.2: the number of common factors. */
const gc: Maker = (rnd) => {
  const { g, a, b } = re(() => { const g = pick(rnd, [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 44, 45, 48, 50, 54, 56, 60]), a = int(rnd, 2, 7), b = int(rnd, 2, 9); return a !== b && g2(a, b) === 1 && g * Math.max(a, b) <= 300 ? { g, a, b } : undefined; }), A = g * a, B = g * b, l = divs(g), r = l.length, pr = new Set(fac(g)).size;
  return xn(rnd, `How many common factors do ${A} and ${B} have in all, with 1 and the greatest one?`, r, [
    [r - 1, "1 and the greatest common factor count, too."], [r - 2, "1 and the greatest common factor count, too."], [pr, "Those are only the prime numbers."], [divs(A).length, `Those are the factors of ${A}. Not all of them go into ${B}.`], [divs(B).length, `Those are the factors of ${B}. Not all of them go into ${A}.`], [fac(g).length, `That is the number of primes in the product that makes ${g}.`], [g, "That is the greatest common factor itself. Count all of them."], [r + 1, "One of them does not go into both numbers."],
  ], `The greatest common factor is ${g}: ${A} = ${g} ${X} ${a} and ${B} = ${g} ${X} ${b}. The common factors are the factors of ${g}: ${l.slice(0, -1).join(", ")} and ${g}. That is ${r}.`, I1);
};
/** 3.2.3: the next common multiple after a number. */
const lc: Maker = (rnd) => {
  const { a, b, m, L, k } = re(() => { const a = int(rnd, 6, 30), b = int(rnd, 6, 40), m = lcm(a, b), k = int(rnd, 3, 9), L = Math.round((m * k - int(rnd, 5, m - 5)) / 10) * 10; return g2(a, b) > 1 && a < b && b % a && m >= 24 && m <= 180 && L > m * (k - 1) + 2 && L < m * k - 1 && L >= 100 ? { a, b, m, L, k } : undefined; }), r = m * k, up = (d: number) => (Math.floor(L / d) + 1) * d;
  return xn(rnd, `What is the least number greater than ${N(L)} that both ${a} and ${b} go into without a remainder?`, r, [
    [r - m, `That is less than ${N(L)}.`], [r + m, "There is a lesser one that fits, too."], [m, `That is the least common multiple, but it is not greater than ${N(L)}.`], [up(a * b), `The least common multiple is not ${a} ${X} ${b}: the two numbers share a factor.`], [up(a), `Only ${a} goes into it, not ${b}.`], [up(b), `Only ${b} goes into it, not ${a}.`], [L + m, `Count the multiples of ${m} from 0, not from ${N(L)}.`],
  ], `The least common multiple of ${a} and ${b} is ${m}. Every common multiple is a multiple of ${m}. ${m} ${X} ${k - 1} = ${N(r - m)} is too small, and ${m} ${X} ${k} = ${N(r)} is the first one that fits.`, { int: true, u: m });
};
/** 3.2.4: a square number, and the number that it is the square of. */
const pe: Maker = (rnd) => {
  const { l, n, m } = re(() => { const ps = [2, 3, 5, 7, 11].filter(() => rnd() < 0.6), l = ps.map((p): [number, number] => [p, p === 2 ? int(rnd, 1, 5) : p === 3 ? int(rnd, 1, 4) : int(rnd, 1, 2)]), n = l.reduce((a, [p, e]) => a * p ** e, 1), m = l.reduce((a, [p, e]) => a * (e % 2 ? p : 1), 1); return l.length > 1 && m > 1 && m < n && n >= 40 && n <= 3000 && n * m <= 90000 ? { l, n, m } : undefined; }), r = Math.round(Math.sqrt(n * m)), w = (x: [number, number][]) => x.map(([p, e]) => (e > 1 ? `${p}${sup(e)}` : p)).join(` ${X} `), odd = l.filter(([, e]) => e % 2).map(([p]) => p);
  return xn(rnd, `${N(n)} is multiplied by the least number that makes it a square number. The result is n². What is n?`, r, [
    [m, "That is the number to multiply by."], [n * m, "That is n². Take it apart into two equal factors."], [l.reduce((a, [p]) => a * p, 1), "Halve each exponent of the square number. Do not only drop the exponents."], [n * m / 2, "Half of n² is not n."], [r / l[0][0], `The factor ${l[0][0]} is there once more.`], [r * l[0][0], `The factor ${l[0][0]} is there once too often.`], [r * m, "Halve the exponents of all primes, also of the ones you added."],
  ], `${N(n)} = ${w(l)}. Every exponent must be even, so multiply by ${odd.length > 1 ? `${odd.join(` ${X} `)} = ${m}` : m}. That makes ${w(l.map(([p, e]) => [p, e + (e % 2)]))}. Halve the exponents: n = ${w(l.map(([p, e]) => [p, (e + (e % 2)) / 2]))} = ${r}.`, I1);
};
/** 3.2.5: pieces and cuts. */
const gw: Maker = (rnd) => {
  const [th, lo, hi] = pick(rnd, [["ropes", 9, 30], ["wooden boards", 12, 45], ["ribbons", 6, 30]] as [string, number, number][]), { g, a, b, t } = re(() => { const g = int(rnd, u(lo + 2, lo), u(hi, hi - 4)), a = int(rnd, 3, 8), b = int(rnd, 3, 9), t = pick(rnd, th[0] === "w" ? [2, 3, 4, 5] : [5, 6, 8, 12, 15]); return a < b && g2(a, b) === 1 && g * b <= u(250, 150) && divs(g).length > 2 ? { g, a, b, t } : undefined; }), A = g * a, B = g * b, w = th[0] === "w" ? "minutes" : "seconds", c = a + b - 2, r = c * t;
  return xn(rnd, `Two ${th} are ${A} and ${B} ${many("cm")} long. Both are cut into equal pieces, as long as possible, with nothing left over. One cut takes ${t}${NB}${w}. How many ${w} do all the cuts take?`, r, [
    [(a + b) * t, "Each one needs one cut less than it has pieces."], [(a + b - 1) * t, "There are two of them, and each one needs one cut less than it has pieces."], [c, `That is the number of cuts. One cut takes ${t} ${w}.`], [g * t, `${g} is the length of a piece in ${many("cm")}, not the number of cuts.`], [(a - 1) * t, `That is only the first one, ${A} ${many("cm")} long.`], [(b - 1) * t, `That is only the second one, ${B} ${many("cm")} long.`], [(a + b + 2) * t, "Each one needs one cut less than it has pieces, not one more."],
  ], `The greatest common factor of ${A} and ${B} is ${g}, so a piece is ${g} ${many("cm")} long. ${A} ${D} ${g} = ${a} pieces need ${a - 1} cuts, and ${B} ${D} ${g} = ${b} pieces need ${b - 1} cuts. ${c} ${X} ${t} = ${r}.`, { int: true, u: t });
};
/** 3.2.6: equal bags, some of them given away. */
const BAG: [string, string, string][] = [["red", "blue", "beads"], ["white", "black", "stones"], ["green", "red", "buttons"], ["yellow", "blue", "marbles"]];
const fn: Maker = (rnd) => {
  const [c1, c2, th] = pick(rnd, BAG), { g, a, b, k } = re(() => { const g = int(rnd, 8, 30), a = int(rnd, 2, 9), b = int(rnd, 2, 9), k = int(rnd, 2, g - 3); return a !== b && g2(a, b) === 1 && divs(g).length > 2 && g * (a + b) < 400 ? { g, a, b, k } : undefined; }), A = g * a, B = g * b, s = a + b, r = (g - k) * s, d = divs(g).filter((x) => x < g).pop()!, p = who(rnd);
  return xn(rnd, `${p} puts ${A} ${c1} and ${B} ${c2} ${th} into as many equal bags as possible, with nothing left over. Then ${p} gives away ${k} bags. How many ${th} are left?`, r, [
    [k * s, "Those are given away."], [A + B - k, `${k} bags are given away, not ${k} ${th}.`], [g - k, "That is the number of bags that are left."], [(g - k) * a, `Those are only the ${c1} ones.`], [(g - k) * b, `Those are only the ${c2} ones.`], [A + B - k * ((A + B) / d), `${d} is a common factor, but not the greatest one. There are ${g} bags.`], [A + B, "That is all of them. Some bags are given away."],
  ], `The greatest common factor of ${A} and ${B} is ${g}: ${A} + ${B} = ${g}(${a} + ${b}). So there are ${g} bags with ${s} ${th} each. ${g} ${M} ${k} = ${g - k} bags are left, and ${g - k} ${X} ${s} = ${r}.`, { int: true, u: s });
};
/** 3.3.1: the greatest whole number that fits. */
const wp: Maker = (rnd) => {
  const { a, b, c, n, L } = re(() => { const a = int(rnd, 3, 40), b = int(rnd, 2, 6), c = int(rnd, 2, 9), n = int(rnd, 2, 12), v = a + b * (n + c) ** 2, w = a + b * (n + c + 1) ** 2, L = Math.ceil((v + 1) / 10) * 10 + 10 * int(rnd, 0, 4); return L > v && L < w && n + c <= 15 ? { a, b, c, n, L } : undefined; }), f = (k: number) => a + b * (k + c) ** 2, q = (L - a) / b, qt = Number.isInteger(q) ? N(q) : `about ${N(Math.floor(q * 10) / 10)}`;
  return xn(rnd, `n is a whole number, and the value of ${a} + ${b} ${X} (n + ${c})² is less than ${N(L)}. What is the greatest number that n can be?`, n, [
    [n + 1, `Then the value is ${N(f(n + 1))}, and that is not less than ${N(L)}.`], [n - 1, `${n} fits, too: its value is ${N(f(n))}.`], [n + c, `That is n + ${c}. Take away the ${c}.`], [n + c + 1, `That is too much, also without the ${c}.`], [n + 2 * c, `Subtract ${c} at the end, do not add it.`], [Math.floor((L - a) / b) - c, "The sum in the parentheses is squared. Find the base of the power first."], [Math.floor(Math.sqrt(L / b)) - c, `Take away the ${a} first.`], [Math.floor(Math.sqrt(L - a)) - c, `The square is multiplied by ${b}. Divide first.`],
  ], `${b} ${X} (n + ${c})² must be less than ${N(L)} ${M} ${a} = ${N(L - a)}, so (n + ${c})² must be less than ${qt}. ${n + c}² = ${(n + c) ** 2} fits, but ${n + c + 1}² = ${(n + c + 1) ** 2} does not. n + ${c} = ${n + c}, so n = ${n}.`, I1);
};
/** 3.3.2: three layers undone. */
const br: Maker = (rnd) => {
  const { a, b, c, n, e, i } = re(() => { const a = int(rnd, 2, 9), c = int(rnd, 2, 9), n = int(rnd, 1, 12), s = n + c, i = int(rnd, 3, 30), b = s * s + i, e = int(rnd, 2, 40); return s >= 4 && s <= 13 && n !== c && n !== i ? { a, b, c, n, e, i } : undefined; }), T = a * i + e, s = n + c;
  return xn(rnd, `${a} ${X} [${b} ${M} (n + ${c})²] + ${e} = ${N(T)}, and n is a whole number. What is n?`, n, [
    [n - 1, `Then the power is ${s - 1}² = ${(s - 1) ** 2}, and not ${s * s}.`], [n - 2, `Then the power is ${s - 2}² = ${(s - 2) ** 2}, and not ${s * s}.`], [n + 1, `Then the power is ${s + 1}² = ${(s + 1) ** 2}, and not ${s * s}.`], [s, `That is n + ${c}. Take away the ${c}.`], [s + c, `Subtract ${c} at the end, do not add it.`], [i, "That is the value of the brackets."], [s * s, `That is (n + ${c})². Find the base first.`], [s * s - c, `First find which number has the square ${s * s}.`], [b - i - 2 * s > 0 ? Math.abs(s * s / 2 - c) : 0, `Half of ${s * s} is not the number that has the square ${s * s}.`],
  ], `Take away ${e}: ${N(T)} ${M} ${e} = ${N(a * i)}. Divide by ${a}: the brackets are worth ${i}. ${b} ${M} ${i} = ${s * s}, and ${s * s} = ${s}². So n + ${c} = ${s}, and n = ${n}.`, I1);
};
/** 3.3.3: one pair of parentheses, as great a value as possible. */
const dp: Maker = (rnd) => re(() => {
  const k = int(rnd, 0, 2), a = int(rnd, 2, 12), b = int(rnd, 2, 9), c = int(rnd, 2, 6);
  const [e, l]: [string, [string, number][]] = k === 0 ? [`${a} + ${b} ${X} ${c}²`, [[`(${a} + ${b}) ${X} ${c}²`, (a + b) * c * c], [`${a} + (${b} ${X} ${c})²`, a + (b * c) ** 2], [`(${a} + ${b} ${X} ${c})²`, (a + b * c) ** 2]]]
    : k === 1 ? [`${a} ${X} ${b} + ${c}²`, [[`(${a} ${X} ${b} + ${c})²`, (a * b + c) ** 2], [`${a} ${X} (${b} + ${c})²`, a * (b + c) ** 2], [`${a} ${X} (${b} + ${c}²)`, a * (b + c * c)]]]
      : [`${a} ${X} ${b} ${M} ${c}²`, [[`(${a} ${X} ${b} ${M} ${c})²`, (a * b - c) ** 2], [`${a} ${X} (${b} ${M} ${c})²`, a * (b - c) ** 2], [`${a} ${X} (${b} ${M} ${c}²)`, a * (b - c * c)]]];
  const v = k === 0 ? a + b * c * c : k === 1 ? a * b + c * c : a * b - c * c, low = rnd() < 0.75, ok = l.filter(([, x]) => x > 0), s = [...ok].sort((p, q) => (low ? p[1] - q[1] : q[1] - p[1])), r = s[0]?.[1];
  if (ok.length < 3 || (k === 2 && b <= c) || v <= 0 || new Set([...ok.map((x) => x[1]), v]).size < 4 || Math.max(...l.map((x) => x[1])) > 5000 || (low && r >= v) || (!low && r <= v)) return undefined;
  const two = k === 0 ? ((a + b) * c) ** 2 : k === 1 ? (a * (b + c)) ** 2 : (a * (b - c)) ** 2, bg = low ? "small" : "great", mx = low ? "smallest" : "greatest";
  return xn(rnd, `${who(rnd)} puts exactly one pair of parentheses into ${e}, so that the value is as ${bg} as possible. What is this value?`, r, [
    [v, "That is the value without parentheses."], [two, "That needs two pairs of parentheses. Use only one."], ...s.slice(1).map(([t, x]): [number, string] => [x, `That is ${t}. Another place makes the value ${low ? "smaller" : "greater"}.`]),
  ], `Try every place: ${ok.map(([t, x]) => `${t} = ${N(x)}`).join(", ")}. The ${mx} value is ${N(r)}.`, { int: true });
});
/** 3.3.4: two speeds of work; how many days in all? */
const DAY: [string, string, string, number, number][] = [["wants to read a book with", "pages", "reads", 15, 40], ["wants to fold", "paper stars", "folds", 12, 45], ["wants to solve", "puzzles", "solves", 4, 15], ["wants to learn", "new words", "learns", 8, 25]];
const nw: Maker = (rnd) => {
  const p = who(rnd), [w, th, v, lo, hi] = pick(rnd, DAY), { a, d, b, T } = re(() => { const a = int(rnd, lo, hi), d = int(rnd, 3, 12), b = int(rnd, lo, hi), e = int(rnd, 3, 12); return a !== b && d !== e && d !== a && d !== b ? { a, d, b, T: a * d + b * e } : undefined; });
  return xe(rnd, `${p} ${w} ${T} ${th}. ${p} ${v} ${a} a day for ${d} days and then ${b} a day until all are done. Which expression is the number of days that ${p} needs in all?`, `${d} + (${T} ${M} ${d} ${X} ${a}) ${D} ${b}`, [
    [`(${T} ${M} ${d} ${X} ${a}) ${D} ${b}`, `Those are only the days with ${b} a day. The first ${d} days count, too.`], [`${d} + ${T} ${M} ${d} ${X} ${a} ${D} ${b}`, "Without parentheses only the last product is divided."], [`${d} + (${T} ${M} ${a}) ${D} ${b}`, `${a} is only one day. There are ${d} of them.`], [`${d} + ${T} ${D} ${b}`, `After ${d} days there are fewer than ${T} left.`], [`${T} ${D} (${a} + ${b})`, `${p} does not do ${a} and ${b} on the same day.`],
  ], `In ${d} days ${p} ${v} ${d} ${X} ${a}. So ${T} ${M} ${d} ${X} ${a} are left, and at ${b} a day they take (${T} ${M} ${d} ${X} ${a}) ${D} ${b} days. Add the first ${d} days.`);
};
/** 3.3.5: back from the last step. */
const st: Maker = (rnd) => {
  const { a, b, c, n, up } = re(() => { const b = int(rnd, 2, 9), c = int(rnd, 2, 9), n = int(rnd, 1, 11), up = rnd() < 0.5, s = n + c, a = up ? int(rnd, 12, 90) : b * s * s + int(rnd, 8, 90); return s >= 4 && s <= 12 && n !== c && n !== b && a !== b * s * s ? { a, b, c, n, up } : undefined; }), s = n + c, t = b * s * s, o = up ? "+" : M;
  return xn(rnd, `${who(rnd)} works out ${N(a)} ${o} ${b} ${X} (n + ${c})² one step at a time. The last step is ${N(a)} ${o} ${N(t)}. Which whole number is n?`, n, [
    [n - 1, `Then the power is ${s - 1}² = ${(s - 1) ** 2}, and not ${s * s}.`], [n - 2, `Then the power is ${s - 2}² = ${(s - 2) ** 2}, and not ${s * s}.`], [n + 1, `Then the power is ${s + 1}² = ${(s + 1) ** 2}, and not ${s * s}.`], [s, `That is n + ${c}. Take away the ${c}.`], [s + c, `Subtract ${c} at the end, do not add it.`], [s * s, `That is (n + ${c})². Find the base first.`], [s * s - c, `First find which number has the square ${s * s}.`], [t / b / 2 - c, `Half of ${s * s} is not the number that has the square ${s * s}.`], [t - c, `Divide ${N(t)} by ${b} first.`], [up ? a + t : a - t, "That is the value of the expression."],
  ], `${N(t)} is ${b} ${X} (n + ${c})², so (n + ${c})² = ${N(t)} ${D} ${b} = ${s * s}. ${s * s} = ${s}², so n + ${c} = ${s}. Then n = ${n}.`, I1);
};
/** 3.3.6: a missing decimal. */
const nd: Maker = (rnd) => {
  const { a, n, b, B, T } = re(() => { const a = pick(rnd, [rd(rnd, 0.2, 0.9, 1), rd(rnd, 1.1, 4.9, 1), int(rnd, 2, 9)]), n = pick(rnd, [rd(rnd, 1.2, 9.8, 1), int(rnd, 3, 12)]), b = rd(rnd, 0.2, 1.5, 1), B = clean(b * b); return a % 1 || n % 1 ? { a, n, b, B, T: clean(a * n + B) } : undefined; }), p = clean(a * n);
  return xn(rnd, `${N(a)} ${X} n + (${N(b)})² = ${N(T)}. Which number is n?`, n, [
    [p, `That is ${N(a)} ${X} n. Now divide by ${N(a)}.`], [clean((T - 2 * b) / a), `(${N(b)})² is ${N(b)} ${X} ${N(b)}, not ${N(b)} ${X} 2.`], [clean((T - b) / a), `Square ${N(b)} before you take it away.`], [clean(n * 10), "Check the decimal point in the division."], [clean(n / 10), "Check the decimal point in the division."], [clean(T / a), `Take away (${N(b)})² first.`], [clean((T + B) / a), `(${N(b)})² is added, so undo it by subtracting.`], [clean(p * a), `n is multiplied by ${N(a)}. Undo it by dividing.`], [clean((T - B * 10) / a), `(${N(b)})² has two decimal places: ${N(B)}.`],
  ], `(${N(b)})² = ${N(B)}. Take it away: ${N(T)} ${M} ${N(B)} = ${N(p)}. So ${N(a)} ${X} n = ${N(p)}, and n = ${N(p)} ${D} ${N(a)} = ${N(n)}.`);
};
/** 3.3.7: a missing fraction. */
const nf: Maker = (rnd) => {
  const { f, h, n, q, T } = re(() => { const f = rf(rnd, [3, 4, 5, 6, 8]), h = rf(rnd, [2, 3, 4, 5]), q = pick(rnd, [int(rnd, 2, 6), int(rnd, 1, 4) + rf(rnd, [2, 3, 4, 5])]), n = q * f, T = q + h * h; return f !== h ? { f, h, n, q, T } : undefined; }), [t, d] = F(f).split("/");
  return xn(rnd, `n ${D} ${F(f)} + (${F(h)})² = ${F(T).replace(" ", NB)}. Which number is n?`, n, [
    [q, `That is n ${D} ${F(f)}. Undo the division, too.`], [q / f, `Undo the division: multiply by ${F(f)}, do not divide.`], [(T - h) * f, `Square ${F(h)} before you take it away.`], [T * f, `Take away (${F(h)})² first.`], [(T + h * h) * f, `(${F(h)})² is added, so undo it by subtracting.`], [(T - 2 * h) * f, `(${F(h)})² is ${F(h)} ${X} ${F(h)}, not ${F(h)} ${X} 2.`],
  ], `(${F(h)})² = ${F(h * h)}. Take it away: ${F(T)} ${M} ${F(h * h)} = ${F(q)}. So n ${D} ${t}/${d} = ${F(q)}, and n = ${F(q)} ${X} ${t}/${d} = ${F(n)}.`, { f: F });
};
/** 3.3.8: two different mistakes. */
const er: Maker = (rnd) => {
  const [p, q] = re(() => { const l = [who(rnd), who(rnd)]; return l[0] !== l[1] ? l : undefined; }), { a, b, c, d } = re(() => { const a = int(rnd, 2, 30), b = int(rnd, 2, 6), c = int(rnd, 2, 7), d = int(rnd, 2, 7); return c !== d && a !== b && c + d <= 11 ? { a, b, c, d } : undefined; }), s = c + d, ok = a + b * s * s, e = `${a} + ${b} ${X} (${c} + ${d})²`;
  const A: [string, number, string] = [`adds ${a} + ${b} first`, (a + b) * s * s, `${a + b} ${X} ${s}² = ${N((a + b) * s * s)}`], B: [string, number, string] = [`squares ${c} and ${d} each`, a + b * (c * c + d * d), `${a} + ${b} ${X} (${c * c} + ${d * d}) = ${N(a + b * (c * c + d * d))}`], C: [string, number, string] = [`multiplies by ${b} before squaring`, a + (b * s) ** 2, `${a} + (${b} ${X} ${s})² = ${N(a + (b * s) ** 2)}`], [x, y] = pick(rnd, [[A, B], [B, A], [C, B], [B, C]]), r = Math.abs(x[1] - y[1]);
  return xn(rnd, `${p} and ${q} work out ${e}. ${p} ${x[0]}. ${q} ${y[0]}. Both make no other mistake. How far apart are their two results?`, r, [
    [Math.abs(x[1] - ok), `That is how far ${p} is from the right value.`], [Math.abs(y[1] - ok), `That is how far ${q} is from the right value.`], [x[1], `That is the result of ${p}.`], [y[1], `That is the result of ${q}.`], [ok, "That is the right value of the expression."], [x[1] + y[1], "Subtract the two results, do not add them."],
  ], `${p}: ${x[2]}. ${q}: ${y[2]}. The difference is ${N(Math.max(x[1], y[1]))} ${M} ${N(Math.min(x[1], y[1]))} = ${N(r)}. The right value is ${N(ok)}.`, { int: true });
};
/** 3.4.1: ages. */
const vw: Maker = (rnd) => {
  const [p, q] = re(() => { const l = [who(rnd), who(rnd)]; return l[0] !== l[1] ? l : undefined; }), v = pick(rnd, LET), { k, a, b } = re(() => { const k = int(rnd, 2, 5), a = int(rnd, 2, 6), b = int(rnd, 3, 12); return new Set([k, a, b]).size === 3 ? { k, a, b } : undefined; });
  return xe(rnd, `${p} is ${v} years old. ${q} is ${k} times as old as ${p} was ${a} years ago. Which expression shows how old ${q} will be in ${b} years?`, `${k}(${v} ${M} ${a}) + ${b}`, [
    [`${k}${v} ${M} ${a} + ${b}`, `${k} times the whole age ${a} years ago: this needs parentheses.`], [`${k}(${v} ${M} ${a} + ${b})`, `The ${b} years are added to the age of ${q}, so they are not multiplied.`], [`${k}(${v} + ${b}) ${M} ${a}`, `${q} is compared with the age of ${p} ${a} years ago.`], [`${k}(${v} ${M} ${a})`, `That is how old ${q} is now.`], [`${k}(${v} + ${a}) + ${b}`, `${a} years ago ${p} was younger, not older.`], [`${k}(${v} ${M} ${a}) ${M} ${b}`, `In ${b} years ${q} will be older, not younger.`],
  ], `${a} years ago ${p} was ${v} ${M} ${a} years old. ${q} is ${k} times that: ${k}(${v} ${M} ${a}). In ${b} years that is ${b} more.`);
};
/** 3.4.2: bought in boxes, sold one by one. */
const SELL: [string, string, number, number, number, number][] = [["cookies", "broken", 12, 30, 5, 9], ["balloons", "broken", 20, 50, 4, 9], ["roses", "too old", 10, 24, 8, 15], ["muffins", "burnt", 6, 12, 5, 9]];
const vp: Maker = (rnd) => {
  const p = who(rnd), v = pick(rnd, ["n", "x", "b"]), [th, bad, l1, h1, l2, h2] = pick(rnd, SELL), { a, c, s, z } = re(() => { const a = int(rnd, l1, h1), c = int(rnd, l2, h2), s = int(rnd, 2, 4), z = int(rnd, 2, 9); return a * s > c + 4 && new Set([a, c, s, z]).size === 4 ? { a, c, s, z } : undefined; });
  return xe(rnd, `${p} buys ${v} boxes of ${a} ${th} for $${c} a box. ${z} ${th} are ${bad}, and ${p} sells each of the others for $${s}. Which expression is the number of dollars that ${p} gets more than ${p} pays?`, `${s}(${a}${v} ${M} ${z}) ${M} ${c}${v}`, [
    [`${s * a}${v} ${M} ${z} ${M} ${c}${v}`, `${z} ${th} are not sold, so ${z} times $${s} are missing, not $${z}.`], [`${s}(${a}${v} ${M} ${z}) ${M} ${c}`, `$${c} is the price of one box. There are ${v} boxes.`], [`${s}(${a}${v} ${M} ${z}) + ${c}${v}`, "What is paid must be subtracted."], [`${s * a}${v} ${M} ${c}${v}`, `${z} ${th} cannot be sold.`], [`${s}(${a}${v} ${M} ${z})`, "That is only what comes in. Subtract what is paid."], [`${s}(${a} ${M} ${z})${v} ${M} ${c}${v}`, `${z} ${th} in all are ${bad}, not ${z} in every box.`],
  ], `There are ${a}${v} ${th}, and ${a}${v} ${M} ${z} can be sold. They bring ${s}(${a}${v} ${M} ${z}) dollars. The boxes cost ${c}${v} dollars.`);
};
/** 3.4.3: the sum of all coefficients. */
const tc: Maker = (rnd) => re(() => {
  const d = pick(rnd, [3, 4, 5, 6, 7, 8]), [a, b, c] = pick(rnd, [["a", "b", "c"], ["x", "y", "z"], ["m", "n", "p"]]), w = int(rnd, 2, 9), t = int(rnd, 2, d - 1), k = int(rnd, 3, 20), one0 = rnd() < 0.6, W = one0 ? 1 : w, l = [one0 ? a : `${w}${a}`, `${b}/${d}`, `${t}${c}/${d}`, `${k}`], r = W + (1 + t) / d, i = pick(rnd, [[0, 1, 2, 3], [3, 0, 1, 2], [0, 3, 2, 1], [2, 0, 3, 1]]);
  if (g2(t, d) > 1) return undefined;
  return xn(rnd, `What is the sum of the coefficients in ${i.map((j) => l[j]).join(" + ")}?`, r, [
    [r + k, `${k} is the constant, not a coefficient.`], [one0 ? r - 1 : r - 1 / d, one0 ? `${a} means 1${a}, so its coefficient is 1.` : `${b}/${d} has a coefficient, too: 1/${d}.`], [W + 1 + t / d, `${b}/${d} means ${b} divided by ${d}. Its coefficient is 1/${d}, not 1.`], [W + d + t / d, `The coefficient of ${b}/${d} is 1/${d}, not ${d}.`], [W + 1 / d + t, `The coefficient of ${t}${c}/${d} is ${t}/${d}, not ${t}.`], [W + 1 / d, `The term ${t}${c}/${d} has a coefficient, too: ${t}/${d}.`], [W + t / d, `${b}/${d} has a coefficient, too: 1/${d}.`],
  ], `The coefficients are ${W} for ${a}, 1/${d} for ${b} and ${t}/${d} for ${c}. ${k} is the constant. ${W} + 1/${d} + ${t}/${d} = ${F(r)}.`, { f: F, u: 1 / d });
});
/** 3.5.1: a hidden number, then another value. */
const ve: Maker = (rnd) => {
  const v = pick(rnd, LET), sq = rnd() < 0.4, { a, k, x, y } = re(() => { const a = int(rnd, 2, sq ? 5 : 12), k = int(rnd, 8, 60), x = int(rnd, 2, sq ? 7 : 12), y = int(rnd, 3, sq ? 10 : 20); return x !== y && a !== x && a !== y ? { a, k, x, y } : undefined; }), f = (z: number) => a * (sq ? z * z : z), e = `${a}${v}${sq ? "²" : ""} + k`, V1 = f(x) + k, r = f(y) + k, t = (z: number) => `${a} ${X} ${sq ? z * z : z}`;
  return xn(rnd, `In ${e} the letter k stands for one fixed number. For ${v} = ${x} the value is ${V1}. What is the value for ${v} = ${y}?`, r, [
    [f(y), "Add k, too."], [f(y) + V1, `${V1} is the value for ${v} = ${x}, not the number k.`], [V1 + y - x, `When ${v} changes by 1, the value does not change by 1.`], [k, "That is only the number k."], [f(y) - k, "k is added, not subtracted."], [V1 * y / x, "The value does not grow in the same way, because k stays the same."], [sq ? a * 2 * y + k : a + y + k, sq ? `${y}² is ${y} ${X} ${y}, not ${y} ${X} 2.` : `${a}${v} means ${a} times ${v}.`], [sq ? (a * y) ** 2 + k : NaN, `Only ${v} is squared, not the ${a}.`],
  ], `For ${v} = ${x}: ${t(x)} = ${f(x)}, and ${V1} ${M} ${f(x)} = ${k}. So k = ${k}. For ${v} = ${y}: ${t(y)} + ${k} = ${f(y)} + ${k} = ${N(r)}.`, { int: true, u: a });
};
/** 3.5.2: a hidden factor, then another value. */
const vd: Maker = (rnd) => {
  const fr = rnd() < 0.4, { k, x, y, b } = re(() => { const k = int(rnd, 2, 12); return fr ? { k, x: rf(rnd, [2, 3, 4]) + int(rnd, 0, 2), y: rf(rnd, [2, 3, 4, 5]) + int(rnd, 0, 3), b: rf(rnd, [2, 3, 4]) + int(rnd, 0, 3) } : { k, x: rd(rnd, 0.2, 2.8, 1), y: rd(rnd, 0.3, 4.9, 1), b: rd(rnd, 0.4, 9.6, 1) }; }), f = fr ? F : N; if (Math.abs(x - y) < 0.1) return vd(rnd);
  const p = clean(k * x), V1 = clean(p + b), r = clean(k * y + b), g = (z: number) => f(z).replace(" ", NB);
  return xn(rnd, `In kx + ${g(b)} the letter k stands for one fixed number. For x = ${g(x)} the value is ${g(V1)}. What is the value for x = ${g(y)}?`, r, [
    [k * y, `Add the ${f(b)}, too.`], [V1 + y - x, "When x changes by 1, the value changes by k."], [k, "That is only the number k."], [V1 * y / x, `The ${f(b)} stays the same. Find k first.`], [(V1 / x) * y + b, `Take away ${f(b)} before you divide.`], [k + y + b, "kx means k times x."], [p * y + b, `${f(p)} is k ${X} ${f(x)}. Divide to find k.`], [k * y - b, `${f(b)} is added, not subtracted.`],
  ], `For x = ${f(x)}: k ${X} ${f(x)} = ${f(V1)} ${M} ${f(b)} = ${f(p)}, so k = ${f(p)} ${D} ${f(x)} = ${k}. For x = ${f(y)}: ${k} ${X} ${f(y)} + ${f(b)} = ${f(clean(k * y))} + ${f(b)} = ${f(r)}.`, { f });
};
/** 3.5.3: a ball in the air, at two times. */
const vs: Maker = (rnd) => {
  const q = u(5, 16), { h, v, s, t } = re(() => { const h = int(rnd, 1, u(3, 6)), v = u(int(rnd, 12, 30), 4 * int(rnd, 12, 24)), s = int(rnd, 1, 4), t = int(rnd, 1, 5), f = (z: number) => h + v * z - q * z * z; return s !== t && f(s) > 0 && f(t) > 0 && f(s) > f(t) ? { h, v, s, t } : undefined; }), f = (z: number) => h + v * z - q * z * z, r = f(s) - f(t), sec = (z: number) => `${z} ${z === 1 ? "second" : "seconds"}`, go = (z: number) => `${h} + ${v * z} ${M} ${q * z * z} = ${f(z)}`;
  return xn(rnd, `After t seconds a ball is ${h} + ${v}t ${M} ${q}t² ${many("m").replace("yards", "feet")} high. How many ${many("m").replace("yards", "feet")} higher is it after ${sec(s)} than after ${sec(t)}?`, r, [
    [f(s), `That is its height after ${sec(s)}. Compare it with the other one.`], [f(t), `That is its height after ${sec(t)}.`], [Math.abs(v * (s - t)), `The part with ${q}t² changes, too.`], [Math.abs(f(Math.abs(s - t))), "Work out both heights, and then subtract."], [Math.abs(v * (s - t) - 2 * q * (s - t)), "t² is t times t, not t times 2."], [r - h, `The ${h} is there in both heights.`], [r + h, `The ${h} is there in both heights.`], [f(s) + f(t), "Subtract the two heights, do not add them."], [Math.abs(v * (s - t) - q * (s - t)), "Square the t in the last part."],
  ], `After ${sec(s)}: ${go(s)}. After ${sec(t)}: ${go(t)}. ${f(s)} ${M} ${f(t)} = ${r} ${r === 1 ? one("m").replace("yard", "foot") : many("m").replace("yards", "feet")}.`, { int: true, u: u(5, 8) });
};
/** 3.6.1: the number in front is found from one term. */
const dm: Maker = (rnd) => {
  const v = pick(rnd, LET), { n, b, c, d } = re(() => { const n = int(rnd, 3, 12), b = int(rnd, 2, 9), c = int(rnd, 2, 12), d = int(rnd, 2, 30); return new Set([n, b, c, d]).size === 4 ? { n, b, c, d } : undefined; }), r = n * c + d;
  return xn(rnd, `k(${b}${v} + ${c}) + ${d} = ${n * b}${v} + e is true for every ${v}. Which number is e?`, r, [
    [c + d, `k multiplies the ${c}, too.`], [n * c, `The ${d} is still missing.`], [n * (c + d), `The ${d} stands outside the parentheses, so it is not multiplied.`], [n, "That is k, the number in front."], [n * b * c + d, `${n * b} is k ${X} ${b}. Find k first.`], [n * c - d, `The ${d} is added.`],
  ], `k ${X} ${b} = ${n * b}, so k = ${n}. Multiply the other term, too: ${n} ${X} ${c} = ${n * c}. Add ${d}: ${n * c} + ${d} = ${r}.`, I1);
};
/** 3.6.2: the perimeter of a rectangle from its area. */
const fv: Maker = (rnd) => {
  const v = pick(rnd, LET), { g, a, b } = re(() => { const g = int(rnd, 4, 16), a = int(rnd, 2, 9), b = int(rnd, 2, 11); return g2(a, b) === 1 && a !== b && divs(g).length > 2 ? { g, a, b } : undefined; }), A = g * a, B = g * b, d = divs(g).filter((x) => x < g).pop()!;
  return xe(rnd, `A rectangle has the area ${A}${v} + ${B} square units. Its width is the greatest common factor of ${A} and ${B}. Which expression is its perimeter?`, `${2 * a}${v} + ${2 * (b + g)}`, [
    [`${a}${v} + ${b + g}`, "That is only one length and one width. There are two of each."], [`${a}${v} + ${b}`, "That is the length."], [`${2 * a}${v} + ${2 * b}`, `The width ${g} belongs to the perimeter, too.`], [`${2 * a}${v} + ${2 * b + g}`, `There are two widths: ${g} + ${g}.`], [`${2 * A}${v} + ${2 * B}`, "Find the length first. The area is not the perimeter."], [`${2 * (A / d)}${v} + ${2 * (B / d + d)}`, `${d} is a common factor of ${A} and ${B}, but not the greatest one.`],
  ], `The greatest common factor is ${g}, and ${A}${v} + ${B} = ${g}(${a}${v} + ${b}). So the width is ${g} and the length is ${a}${v} + ${b}. Twice the length is ${2 * a}${v} + ${2 * b}, twice the width is ${2 * g}, together ${2 * a}${v} + ${2 * (b + g)}.`);
};
/** 3.6.3: the properties save work. */
const pp: Maker = (rnd) => {
  const v = pick(rnd, LET), [p, q] = pick(rnd, [[4, 25], [5, 20], [2, 50], [25, 4], [20, 5], [50, 2]]), { m, t, x } = re(() => { const t = pick(rnd, [100, 100, 200, 300]), m = int(rnd, 12, t - 12), x = int(rnd, 13, 98); return m % 10 && x % 10 && m !== t - m ? { m, t, x } : undefined; }), n = t - m, r = (p * q + t) * x;
  return xn(rnd, `Use the properties first, and then put in ${v} = ${x}: ${p} ${X} (${v} ${X} ${q}) + ${m}${v} + ${n}${v}. What is the value?`, r, [
    [p * q * x, `${m}${v} + ${n}${v} is missing.`], [t * x, `${p} ${X} (${v} ${X} ${q}) is missing.`], [(p + q + t) * x, `${p} and ${q} are multiplied, not added.`], [p * q + t * x, `${p} ${X} ${q} ${X} ${v}: the letter is there, too.`], [(p * q * t) * x, "Add the two parts, do not multiply them."], [p * q + t, `That is only the number in front of ${v}.`], [(p * q + t - 10) * x, `Add ${m} and ${n} once more.`], [(p * q + t + 10) * x, `Add ${m} and ${n} once more.`],
  ], `${p} ${X} (${v} ${X} ${q}) = ${p * q}${v}, and ${m}${v} + ${n}${v} = ${t}${v}. Together that is ${p * q + t}${v}. ${p * q + t} ${X} ${x} = ${N(r)}.`, { int: true, u: 10 * x });
};
/** 3.6.4: a square is cut out. */
const am: Maker = (rnd) => {
  const v = pick(rnd, LET), { w, a, b, s } = re(() => { const w = int(rnd, 5, 12), a = int(rnd, 2, 9), b = int(rnd, 6, 15), s = int(rnd, 3, w - 1); return w * b - s * s > 4 && s < b && s * s !== 4 * s && s !== a ? { w, a, b, s } : undefined; }), A = w * a, B = w * b, r = `${A}${v} + ${B - s * s}`;
  return xe(rnd, `A rectangle is ${w} units wide and ${a}${v} + ${b} units long. A square with sides of ${s} units is cut out of it. Which expression is the area that is left, in square units?`, r, [
    [`${A}${v} + ${B}`, "That is the whole rectangle. Take away the square."], [`${A}${v} + ${B + s * s}`, "The square is cut out, so its area is subtracted."], [`${A}${v} + ${Math.abs(B - 4 * s)}`, `The area of the square is ${s} ${X} ${s}, not 4 ${X} ${s}.`], [`${A}${v} + ${B - s}`, `The area of the square is ${s} ${X} ${s}, not ${s}.`], [`${A}${v} + ${Math.abs(b - s * s) || 1}`, `The ${b} is multiplied by ${w}, too.`], [`${a}${v} + ${B - s * s}`, `The ${a}${v} is multiplied by ${w}, too.`],
  ], `The rectangle: ${w}(${a}${v} + ${b}) = ${A}${v} + ${B}. The square: ${s} ${X} ${s} = ${s * s}. ${B} ${M} ${s * s} = ${B - s * s}, so ${r} is left.`);
};
/** 3.6.5: the whole upper side for given numbers. */
const af: Maker = (rnd) => {
  const [v, w] = ex2(rnd), { g, a, b, c, x, y } = re(() => { const g = int(rnd, 4, 15), a = int(rnd, 2, 9), b = int(rnd, 2, 9), c = int(rnd, 2, 12), x = int(rnd, 2, 9), y = int(rnd, 2, 9); return gcd(a, b, c) === 1 && new Set([a, b, c]).size === 3 && x !== y && divs(g).length > 2 ? { g, a, b, c, x, y } : undefined; }), r = a * x + b * y + c, d = divs(g).filter((z) => z < g).pop()!;
  return xn(rnd, `The areas of the three parts are ${g * a}${v}, ${g * b}${w} and ${g * c}. The lengths above have whole numbers, and the side is as long as possible. How long is the whole upper side for ${v} = ${x} and ${w} = ${y}?`, r, [
    [g * r, "That is the whole area."], [(r * g) / d, `The side can be longer than ${d}: the greatest common factor is ${g}.`], [a * x + b * y, "The third part belongs to the upper side, too."], [a * x + c, "The second part belongs to the upper side, too."], [a + b + c, `Put in ${v} = ${x} and ${w} = ${y}.`], [r + g, "The side on the left does not belong to the upper side."], [a * y + b * x + c, `${v} is ${x} and ${w} is ${y}, not the other way around.`], [g, "That is the side on the left."],
  ], `The greatest common factor of ${g * a}, ${g * b} and ${g * c} is ${g}. So the lengths are ${a}${v}, ${b}${w} and ${c}. For ${v} = ${x} and ${w} = ${y}: ${a * x} + ${b * y} + ${c} = ${r}.`, { int: true, u: 1, pic: { kind: "amod", side: "?", tops: ["", "", ""], parts: [`${g * a}${v}`, `${g * b}${w}`, `${g * c}`] } });
};
/** 3.7.1: the third side of a triangle. */
const lt: Maker = (rnd) => {
  const v = pick(rnd, LET), { a, b } = re(() => { const a = Array.from({ length: 3 }, () => int(rnd, 2, 9)), b = Array.from({ length: 3 }, () => int(rnd, 1, 12)), t = (l: number[]) => 2 * Math.max(...l) < l[0] + l[1] + l[2]; return t(a) && t(b) && a[0] !== a[1] ? { a, b } : undefined; }), A = a[0] + a[1] + a[2], B = b[0] + b[1] + b[2], e = (k: number, c: number) => `${k1(k, v)} + ${c}`, r = e(a[2], b[2]);
  return xe(rnd, `The perimeter of a triangle is ${e(A, B)}. Two of its sides are ${e(a[0], b[0])} and ${e(a[1], b[1])}. Which expression is the third side?`, r, [
    [e(A - a[0], B - b[0]), "Subtract the second side, too."], [e(a[0] + a[1], b[0] + b[1]), "Those are the two sides together. Subtract them from the perimeter."], [e(a[2], B - b[0] + b[1]), `Subtract both numbers, ${b[0]} and ${b[1]}.`], [e(A + a[0] + a[1], B + b[0] + b[1]), "Subtract the two sides, do not add them."], [e(A - a[1], B - b[1]), "Subtract the first side, too."], [`${a[2] + b[2]}${v}`, `A term with ${v} and a number are not like terms.`], [e(a[2], B), "Subtract the numbers, too."],
  ], `Together the two sides are ${e(a[0] + a[1], b[0] + b[1])}. ${A}${v} ${M} ${a[0] + a[1]}${v} = ${a[2]}${v} and ${B} ${M} ${b[0] + b[1]} = ${b[2]}. So the third side is ${r}.`);
};
/** 3.7.2: the blank in an equivalent expression. */
const e1: Maker = (rnd) => {
  const v = pick(rnd, LET), { a, b, c, d, e, f, g } = re(() => { const a = int(rnd, 2, 9), b = int(rnd, 2, 8), c = int(rnd, 2, 9), d = int(rnd, 3, 40), T = a * c + d, e = pick(rnd, divs(a * b).filter((x) => x > 2 && x !== a && x < a * b + 1)) ?? 0; return e && T % e === 0 && T / e > 1 && T / e !== c ? { a, b, c, d, e, f: (a * b) / e, g: T / e } : undefined; }), T = a * c + d;
  return xn(rnd, `${a}(${b}${v} + ${c}) + ${d} and ${e}(${k1(f, v)} + ___) are equivalent. Which number belongs in the blank?`, g, [
    [T, `${e} multiplies the number in the blank, too. Divide by ${e}.`], [(c + d) / e, `${a} multiplies the ${c}, too.`], [(a * c) / e, `The ${d} is missing.`], [c, "Do not only copy the number."], [d, "Do not only copy the number."], [c + d, `First multiply out on the left: ${a} ${X} ${c}.`], [T - e, `Divide by ${e}, do not subtract it.`], [a * c, `Add ${d}, and then divide by ${e}.`], [(a * (c + d)) / e, `The ${d} stands outside the parentheses.`],
  ], `On the left: ${a * b}${v} + ${a * c} + ${d} = ${a * b}${v} + ${T}. On the right ${e} times the blank must be ${T}: ${T} ${D} ${e} = ${g}.`, I1);
};
/** 3.7.3: two missing numbers. */
const e2: Maker = (rnd) => {
  const v = pick(rnd, ["x", "n", "y", "w"]), { p, q, a, b } = re(() => { const p = int(rnd, 2, 9), q = int(rnd, 2, 9), a = int(rnd, 2, 15), b = int(rnd, 2, 15); return new Set([p, q, a, b]).size === 4 ? { p, q, a, b } : undefined; }), A = p * q + b, B = p * a, r = a + b;
  return xn(rnd, `${p}(${q}${v} + a) + b${v} and ${A}${v} + ${B} are equivalent. How much is a + b?`, r, [
    [a, "That is only a."], [b, "That is only b."], [B + b, `a is multiplied by ${p}. Divide ${B} by ${p}.`], [a + A - q, `The ${q}${v} is multiplied by ${p}, too.`], [a + A, `${p}(${q}${v}) is already ${p * q}${v}. Only the rest is b.`], [B + A, `Those are the numbers of the second expression. First find a and b.`], [a * b, "Add a and b, do not multiply them."], [B - p + b, `Divide ${B} by ${p}, do not subtract.`],
  ], `Multiply out: ${p * q}${v} + ${p} ${X} a + b${v}. The numbers: ${p} ${X} a = ${B}, so a = ${a}. The terms with ${v}: ${p * q} + b = ${A}, so b = ${b}. ${a} + ${b} = ${r}.`, I1);
};
/** 3.7.4: one of several equal strips is cut. */
const es: Maker = (rnd) => {
  const v = pick(rnd, LET), { n, a, b, c, d } = re(() => { const n = int(rnd, 3, 8), a = int(rnd, 3, 8), b = int(rnd, 5, 15), c = int(rnd, 1, a - 2), d = int(rnd, 2, b - 2); return c !== d && a !== b && b - d > 1 ? { n, a, b, c, d } : undefined; }), e = (k: number, z: number) => `${k1(k, v)} + ${z}`, r = e(a - c, b - d), cut = `${c === 1 ? `one box` : `${c} boxes`} with ${v} and ${d} boxes with 1`;
  return xe(rnd, `${n} equal strips together are ${e(n * a, n * b)} long. From one of them, ${cut} are cut off. Which expression is the length of this strip now?`, r, [
    [e(a, b), "That is the strip before the cut."], [e(n * a - c, n * b - d), "That is the length of all the strips after the cut. Only one strip is asked for."], [e(a, b - d), `The ${c === 1 ? "box" : "boxes"} with ${v} ${c === 1 ? "is" : "are"} cut off, too.`], [e(a - c, b), "The boxes with 1 are cut off, too."], [e(a + c, b + d), "The boxes are cut off, so subtract them."], [e(c, d), "That is the part that is cut off."],
  ], `One strip: ${n * a}${v} ${D} ${n} = ${a}${v} and ${n * b} ${D} ${n} = ${b}, so ${e(a, b)}. Cut off ${e(c, d)}: ${a}${v} ${M} ${k1(c, v)} = ${k1(a - c, v)} and ${b} ${M} ${d} = ${b - d}. That leaves ${r}.`);
};
export const EXTRA3: Record<"ex" | "ev" | "tp" | "mb" | "pf" | "gc" | "lc" | "pe" | "gw" | "fn" | "wp" | "br" | "dp" | "nw" | "st" | "nd" | "nf" | "er" | "vw" | "vp" | "tc" | "ve" | "vd" | "vs" | "dm" | "fv" | "pp" | "am" | "af" | "lt" | "e1" | "e2" | "es", Maker> = { ex, ev, tp, mb, pf, gc, lc, pe, gw, fn, wp, br, dp, nw, st, nd, nf, er, vw, vp, tc, ve, vd, vs, dm, fv, pp, am, af, lt, e1, e2, es };
