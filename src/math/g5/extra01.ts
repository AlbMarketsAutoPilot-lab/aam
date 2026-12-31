// Grade 5 Topic 1: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra01.ts works every answer out again.
import { int, pick, type Rnd, shuffled as sh } from "../gk";
import type { Question } from "../course";
import type { CountPic } from "../../render/art-count";
import type { Thirds } from "../gk/shared";
import { type Cand, cm, D3, Dp, form, nq, P, re, type TCand, tq, vq, words, X } from "./shared";

const L = "extra" as const;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const simp = (t: number, n: number) => { const g = gcd(t, n); return `${t / g}/${n / g}`; };
const NAMES = ["Mei", "Tao", "Ana", "Sam", "Lea", "Kai"];
const names = (rnd: Rnd, n: number) => sh(rnd, NAMES).slice(0, n);
/** decimals (in thousandths) as options; mistakes below zero or equal to another one are left out */
const dq = (rnd: Rnd, question: string, ans: number, cands: Cand[], why: string, pic?: CountPic) =>
  vq(L, question, D3(ans), sh(rnd, cands.filter(([v]) => v > 0 && Number.isInteger(v))).map(([v, t]): TCand => [D3(v), t]), why, pic ? { pic } : {});
const twoDigits = (rnd: Rnd) => re(() => { const n = int(rnd, 12, 98); return n % 10 && n % 11 && n !== 34 ? n : undefined; });
const line = (a: number, more: object): CountPic => ({ kind: "dline", th: true, a, b: a + 20, by: 1, labs: [a, a + 10, a + 20], ...more });
const grids = (ks: number[], labs?: string[]): CountPic => ({ kind: "dgrid", n: 100, ks, ...(labs ? { labs } : {}) });

/** 1.1.1: multiply first (a step the question does not name), then subtract. */
const ev = (rnd: Rnd): Question => {
  const [a, b, c] = re(() => { const x = int(rnd, 3, 6), y = int(rnd, 2, 3), z = int(rnd, 2, x + y - 1); return z !== x ? [x, y, z] : undefined; }), s = a + b, n = 10 ** s - 10 ** c;
  const q = form(rnd, `A machine makes ${P(a)} stickers each day. It works for ${P(b)} days. Then a store buys ${P(c)} of them. How many stickers are left?`,
    `A factory fills ${P(b)} boxes with ${P(a)} beads each. Then it sells ${P(c)} of them. How many beads are left?`);
  return nq("extra", q, n, sh(rnd, [
    [10 ** (a * b) - 10 ** c, `That reads ${P(a)} ${X} ${P(b)} as ${P(a * b)}: the exponents were multiplied. Multiplying joins the zeros, so ${a} + ${b} zeros.`],
    [10 ** s, `That is how many there were at first. Subtract the ${P(c)} that are gone.`],
    [10 ** s + 10 ** c, `That adds ${P(c)}, but these are gone, so subtract.`],
    [10 ** (s - 1) - 10 ** c, `That has one zero too few: ${P(a)} ${X} ${P(b)} has ${a} + ${b} zeros.`],
    [10 ** (s - c), "That subtracts the exponents. Write each number first, then subtract."],
    [10 ** a - 10 ** c, `That leaves out the ${P(b)}: it uses only one group of ${P(a)}.`],
    [10 ** s - 10 ** (c - 1), `That reads ${P(c)} with one zero too few.`],
  ] as Cand[]), `First multiply: ${P(a)} ${X} ${P(b)} = ${cm(10 ** a)} ${X} ${cm(10 ** b)} = ${cm(10 ** s)}. Then subtract ${P(c)} = ${cm(10 ** c)}: ${cm(10 ** s)} − ${cm(10 ** c)} = ${cm(n)}.`, 10 ** c);
};

/** 1.1.2: first all the boxes, then what is in them; one number is in words. */
const wp = (rnd: Rnd): Question => {
  const W = ["", "", "one hundred", "one thousand", "ten thousand"], book = rnd() < 0.5;
  const [a, b, c] = re(() => { const x = [int(rnd, 2, 5), int(rnd, 2, 3), int(rnd, 2, 4)]; return x[0] + x[1] + x[2] < 10 ? x : undefined; }), s = a + b + c;
  const q = book ? `A printer makes ${cm(10 ** a)} books. Each book has ${cm(10 ** b)} pages, and each page has ${W[c]} letters. How many letters is that, as a power of ten?`
    : `A warehouse has ${cm(10 ** a)} shelves. Each shelf has ${cm(10 ** b)} boxes, and each box holds ${W[c]} beads. How many beads is that, as a power of ten?`;
  const [mid, one, all] = book ? ["pages", "one book", "books"] : ["boxes", "one shelf", "shelves"];
  return tq(L, q, P(s), sh(rnd, [
    [P(a + b), `That is the number of ${mid}. Each of them holds ${W[c]} more things to count.`], [P(b + c), `That is only for ${one}. There are ${cm(10 ** a)} ${all}.`],
    [P(s + 1), "That has one zero too many: count the zeros of each number again."], [P(s - 1), "That has one zero too few: count the zeros of each number again."],
    ...(a * b !== a + b ? [[P(a * b + c), `That multiplies the exponents ${a} and ${b}. When powers of ten are multiplied, their zeros join: add them.`] as TCand] : []),
  ]), `First the ${mid}: ${cm(10 ** a)} ${X} ${cm(10 ** b)} has ${a} + ${b} = ${a + b} zeros. Then times ${W[c]}, which has ${c} zeros: ${a + b} + ${c} = ${s} zeros, ${P(s)}.`);
};

/** 1.1.3: what is sold is also in boxes. */
export const mtExtra = (rnd: Rnd): Question => {
  const n = twoDigits(rnd), k = int(rnd, 3, 4), j = int(rnd, 2, k - 1), all = n * 10 ** k, sold = n * 10 ** j, r = all - sold;
  const [t, q] = pick(rnd, [["pens", `A factory fills ${P(k)} boxes with ${n} pens in each box. Then it sells ${P(j)} of the boxes. How many pens are left?`],
    ["oranges", `A farm packs ${n} oranges in each bag. It has ${P(k)} bags and sends ${P(j)} of the bags to a market. How many oranges are left on the farm?`],
    ["seats", `A stadium has ${P(k)} rows with ${n} seats in each row. On game day ${P(j)} of the rows are full, and the others are empty. How many seats are empty?`]]);
  const group = t === "pens" ? "boxes" : t === "oranges" ? "bags" : "rows";
  return nq(L, q, r, sh(rnd, [
    [all - 10 ** j, `That takes away only ${cm(10 ** j)} ${t}, but these are ${cm(10 ** j)} ${group} with ${n} ${t} in each.`], [all, `That is the number of all the ${t}. Take away those in the ${P(j)} ${group}.`],
    [sold, `That is the number of ${t} in the ${P(j)} ${group}, not in the others.`], [all + sold, "That adds the two numbers. The story takes one part away, so subtract."],
    [all - sold / 10, `That reads ${P(j)} with one zero too few.`],
  ] as Cand[]), `All the ${t}: ${n} ${X} ${cm(10 ** k)} = ${cm(all)}. In ${cm(10 ** j)} ${group}: ${n} ${X} ${cm(10 ** j)} = ${cm(sold)}. ${cm(all)} − ${cm(sold)} = ${cm(r)}.`, 10 ** j);
};

/** 1.1.4: how many times as many, then back to the time at the start. */
const up = (rnd: Rnd): Question => {
  const d = int(rnd, 2, 3), b = int(rnd, 3, 9 - d), T = pick(rnd, [4, 5, 6, 8, 10, 20, 30]), n = T * 10 ** d;
  const q = form(rnd, `A machine makes ${P(b)} beads in ${T} days. It makes the same number every day. How many days does it need for ${P(b + d)} beads?`,
    `A printer prints ${P(b)} stickers in ${T} minutes and never gets faster or slower. How many minutes does it need for ${P(b + d)} stickers?`);
  const u = q.includes("days") ? "days" : "minutes", th = u === "days" ? "beads" : "stickers";
  return nq(L, q, n, sh(rnd, [
    [10 ** d, `That is how many times as many ${th} it makes. The first ${th} took ${T} ${u}, not 1.`], [d * T, `The exponents differ by ${d}, but that means ${cm(10 ** d)} times as many ${th}, not ${d} times.`],
    [n * 10, "That has one zero too many."], [n / 10, "That is ten times too few: count the steps between the exponents again."], [T + 10 ** d, `That adds ${T} and ${cm(10 ** d)}. But "times as long" means multiply.`],
  ] as Cand[]), `From ${P(b)} to ${P(b + d)} there are ${d} steps, so it is ${cm(10 ** d)} times as many ${th}. That takes ${cm(10 ** d)} times as long: ${cm(10 ** d)} ${X} ${T} = ${cm(n)} ${u}.`);
};

/** 1.2.1: a two-digit number in front of a place value. */
const se = (rnd: Rnd): Question => {
  const p = int(rnd, 7, 9), q = int(rnd, 3, p - 2), M = twoDigits(rnd), a = int(rnd, 1, 9), r = int(rnd, 1, q - 1), c = int(rnd, 1, 9), tail = rnd() < 0.6;
  const n = a * 10 ** p + M * 10 ** q + (tail ? c * 10 ** r : 0), t = `${cm(n)} = ${a} ${X} ${P(p)} + ___ ${X} ${P(q)}${tail ? ` + ${c} ${X} ${P(r)}` : ""}`, [m1, m2] = [Math.floor(M / 10), M % 10];
  return nq(L, form(rnd, `Find the missing number: ${t}`, `${t}. Which number goes in the blank?`), M, sh(rnd, [
    [m1, `That is only the digit ${m1}. With ${P(q)} it is worth ${cm(m1 * 10 ** q)}, but in the number it is worth ${cm(m1 * 10 ** (q + 1))}.`], [m2, `That leaves out the ${m1} in front of the ${m2}: ${cm(m1 * 10 ** (q + 1))} is still missing.`],
    [M * 10, `That is ten times too much: ${M * 10} ${X} ${P(q)} = ${cm(M * 10 ** (q + 1))}.`], [M * 10 ** q, `That is the whole missing value. The blank tells how many times ${P(q)} fits in it.`],
  ] as Cand[]), `The part that is missing is ${cm(M * 10 ** q)}. Take away the ${q} zeros of ${P(q)}: ${M} ${X} ${P(q)}.`);
};

/** 1.2.2: two values, then their difference. */
const pv = (rnd: Rnd): Question => {
  const i = int(rnd, 6, 8), j = int(rnd, 2, 4), d = int(rnd, 2, 9), len = int(rnd, i + 1, 9);
  const n = re(() => {
    const o = sh(rnd, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== d)), ds = Array.from({ length: len }, (_, k) => (k === i || k === j ? d : o.pop()!));
    return ds[len - 1] ? ds.reduce((t, x, k) => t + x * 10 ** k, 0) : undefined;
  }), hi = d * 10 ** i, lo = d * 10 ** j;
  return nq(L, form(rnd, `There are two ${d}s in ${cm(n)}. How much greater is the value of the first ${d} than the value of the second ${d}?`, `In ${cm(n)} the digit ${d} appears twice. What is the difference between the values of the two ${d}s?`), hi - lo, sh(rnd, [
    [10 ** (i - j), `That tells how many times as great the first ${d} is. The question asks for the difference, so subtract.`], [hi + lo, "That adds the two values. A difference is found by subtracting."],
    [hi - lo * 10, `That takes the second ${d} one place too far left.`], [hi - lo / 10, `That takes the second ${d} one place too far right.`], [hi / 10 - lo, `That takes the first ${d} one place too far right.`], [hi, `That is only the value of the first ${d}.`],
  ] as Cand[]), `The first ${d} is worth ${cm(hi)} and the second ${d} is worth ${cm(lo)}: ${cm(hi)} − ${cm(lo)} = ${cm(hi - lo)}.`, lo);
};

/** 1.2.3: words, a change that goes past 999 thousand, and words again. */
const nw = (rnd: Rnd): Question => {
  const m = int(rnd, 2, 48), t = int(rnd, 94, 98) * 10, o = int(rnd, 2, 99), k = re(() => { const k = int(rnd, 3, 9) * 10; return t + k > 1000 && k !== t % 100 ? k : undefined; });
  const n = m * 1e6 + t * 1e3 + o, add = k * 1e3, r = n + add;
  return tq(L, form(rnd, `A country had ${words(n)} people. Now it has ${cm(add)} more. How many people is that, in words?`, `A video had ${words(n)} views. Today it got ${cm(add)} more. How many views does it have now, in words?`), words(r), sh(rnd, [
    [words(r - 1e6), `That is ${cm(r - 1e6)}. ${t} thousand and ${k} thousand are more than 999 thousand, so the millions grow by 1.`], [words(n + add / 10), `That adds only ${cm(add / 10)}, not ${cm(add)}.`],
    [words(n + add * 10), `That adds ${cm(add * 10)}, not ${cm(add)}.`], [words(r + 1e6), "That makes the millions grow by 2. They grow only by 1."],
  ] as TCand[]), `In digits: ${cm(n)} + ${cm(add)} = ${cm(r)}. ${t} thousand and ${k} thousand are ${cm(t + k)} thousand, which is 1 million and ${t + k - 1000} thousand: ${words(r)}.`);
};

/** 1.3.1: put two parts together first, then rename the fraction. */
const fd = (rnd: Rnd): Question => {
  const ab = pick(rnd, [200, 250, 500]), a1 = int(rnd, 3, ab / 10 - 4) * 5, h = re(() => { const h = int(rnd, Math.ceil(ab * 0.23), Math.floor(ab * 0.37)); return ((h * 1000) / ab) % 10 ? h : undefined; });
  const h1 = re(() => { const x = Math.round((a1 * h) / ab) + int(rnd, -2, 2); return x > 0 && x < a1 && h - x > 0 && h - x < ab - a1 ? x : undefined; }), h2 = h - h1, v = (h * 1000) / ab;
  const q = form(rnd, `A baseball player got ${h1} hits in the first ${a1} times at bat and ${h2} hits in the next ${ab - a1}. A batting average is hits divided by times at bat, written in thousandths. What is the batting average for all of them together?`,
    `In spring a softball player got ${h1} hits in ${a1} times at bat. In summer it was ${h2} hits in ${ab - a1} times at bat. A batting average is hits divided by times at bat, in thousandths. What is the average for both seasons together?`);
  return vq(L, q, Dp(v, 3), sh(rnd, [
    [Dp(h, 3), `That is ${h} thousandths, as if there were 1,000 times at bat. There were ${ab}.`], [Dp(1000 - v, 3), "That is the part of the times at bat without a hit."],
    [Dp(h * 10, 3), `That is ${h} hundredths, as if there were 100 times at bat. There were ${ab}.`], [Dp(v + 10, 3), "That is 10 thousandths too much: multiply the top again."], [Dp(v - 10, 3), "That is 10 thousandths too little: multiply the top again."],
  ] as TCand[]), `Together ${h1} + ${h2} = ${h} hits in ${a1} + ${ab - a1} = ${ab} times at bat. ${h}/${ab} = ${v}/1,000, multiplying the top and the bottom by ${1000 / ab}: ${Dp(v, 3)}.`);
};

/** 1.3.2: back to the number first, then on from it. */
const rp = (rnd: Rnd): Question => {
  const m = rnd() < 0.5 ? int(rnd, 2, 9) : twoDigits(rnd);
  if (rnd() < 0.5) {
    const v = m * pick(rnd, m < 10 ? [1, 10] : [1]);
    return dq(rnd, form(rnd, `1/10 of a number is ${D3(v)}. What is 100 times the number?`, `When you take 1/10 of a number, you get ${D3(v)}. What do you get when you take 100 times the number?`), v * 1000, [
      [v * 100, `That is 100 times ${D3(v)}. But ${D3(v)} is only 1/10 of the number; find the number first.`], [v * 10, "That is the number itself. The question asks for 100 times the number."], [v * 10000, "That moves the digits one place too far to the left."], [v * 100000, "That moves the digits two places too far to the left."],
    ], `The number is 10 times ${D3(v)}, that is ${D3(v * 10)}. 100 times ${D3(v * 10)} moves each digit two places to the left: ${D3(v * 1000)}.`);
  }
  const v = m * pick(rnd, m < 10 ? [1000, 10000] : [1000]);
  return dq(rnd, form(rnd, `10 times a number is ${D3(v)}. What is 1/10 of the number?`, `When you take 10 times a number, you get ${D3(v)}. What do you get when you take 1/10 of the number?`), v / 100, [
    [v / 10, "That is the number itself. The question asks for 1/10 of the number."], [v, "That is 10 times the number. You need 1/10 of the number."], [v / 1000, "That moves the digits one place too far to the right."], [v / 10000, "That moves the digits two places too far to the right."], [v * 10, `That goes the wrong way: the number is smaller than ${D3(v)}.`],
  ], `The number is 1/10 of ${D3(v)}, that is ${D3(v / 10)}. 1/10 of ${D3(v / 10)} moves each digit one more place to the right: ${D3(v / 100)}.`);
};

/** 1.3.3: the middle is known, the far point is asked. */
const di = (rnd: Rnd): Question => {
  const a = int(rnd, 0, 9) * 1000 + int(rnd, 0, 97) * 10, [i, j] = re(() => { const i = int(rnd, 1, 19), j = int(rnd, 1, 19), c = 2 * j - i; return Math.abs(i - j) >= 3 && c >= 1 && c <= 19 && c !== 10 && i !== 10 && j !== 10 ? [i, j] : undefined; });
  const g = Math.abs(j - i), s = j > i ? 1 : -1, c = a + 2 * j - i;
  return dq(rnd, form(rnd, "Point B is halfway between point A and a point C. What number is at point C?", "Point C is not drawn. Point B is exactly in the middle between A and C. What number is at point C?"), c, [
    ...((i + j) % 2 === 0 ? [[a + (i + j) / 2, "That is halfway between A and B. But B is the middle, and C is on its other side."] as Cand] : []),
    [c + 1, "That is one step off: count the steps from A to B again."], [c - 1, "That is one step off: count the steps from A to B again."], [a + i - s * g, "That goes from A away from B. C is on the other side of B."], [a + j + s * 10 * g, "That reads each small step as one hundredth."],
  ], `A is at ${D3(a + i)} and B at ${D3(a + j)}: ${g} steps apart. From B go ${g} more steps the same way: ${D3(c)}.`, line(a, { pts: [[a + i, "A"], [a + j, "B"]].sort((x, y) => Number(x[0]) - Number(y[0])) }));
};

/** 1.3.4: rename the goal, subtract, simplify. */
const md = (rnd: Rnd): Question => {
  const [T, k] = re(() => { const T = pick(rnd, [60, 65, 70, 75, 80, 85, 90, 95, 64, 72, 76, 84, 88, 92]), k = int(rnd, 11, T - 8); return k % 10 && gcd(T - k, 100) > 1 && gcd(T - k, 100) < T - k ? [T, k] : undefined; }), m = T - k, g = simp(T, 100);
  return vq(L, form(rnd, `The square is one whole. What fraction of the square must still be shaded so that the model shows ${g}? Give the simplest form.`, `The model should show ${g} of one whole square, but it is not finished. What fraction of the square is still missing, in simplest form?`), simp(m, 100), sh(rnd, [
    [simp(100 - k, 100), `That is the whole white part. The model should show only ${g}.`], [simp(k, 100), "That is the part that is shaded already."], [g, "That is the goal, not the part that is still missing."], [simp(m, 1000), `That reads ${m} small squares as thousandths. They are hundredths.`],
  ] as TCand[]), `${g} = ${T}/100, and ${k} small squares are shaded: ${T} − ${k} = ${m} are missing. ${m}/100 = ${simp(m, 100)}.`, { pic: grids([k]) });
};

/** 1.3.5: the same words with and without "and", then the difference. */
const dw = (rnd: Rnd): Question => {
  const H = rnd() < 0.5 ? re(() => { const h = int(rnd, 1, 9) * 100; return h !== 700 ? h : undefined; }) : int(rnd, 2, 9) * 10, r = H >= 100 ? re(() => { const r = int(rnd, 2, 99); return r % 10 ? r : undefined; }) : int(rnd, 2, 9), [m, n] = names(rnd, 2);
  const x = H * 1000 + r, y = H + r, a = x - y;
  return dq(rnd, form(rnd, `${m} writes "${words(H)} and ${words(r)} thousandths" as a decimal. ${n} writes "${words(H + r)} thousandths" as a decimal. How much greater is ${m}'s number than ${n}'s?`,
    `One number is ${words(H)} and ${words(r)} thousandths. Another number is ${words(H + r)} thousandths. What is the difference between them?`), a, [
    [H * 1000, "That looks only at the whole part. The second number is not 0; subtract it, too."], [x + y, "That adds the two numbers. A difference is found by subtracting."], [x, "That is only the first number. Subtract the second one from it."],
    [a - r, `That subtracts from ${H}, but the first number also has ${r} thousandths.`],
    [x - r - 10 * H, `That reads ${words(H + r)} thousandths as hundredths.`],
  ], `"And" is the point: the first number is ${D3(x)}. Without "and", all of it is after the point: ${D3(y)}. ${Dp(x, 3)} − ${Dp(y, 3)} = ${D3(a)}.`);
};

/** 1.4.1: a part that holds more than one digit. */
const xd = (rnd: Rnd): Question => {
  const o = int(rnd, 1, 9), big = int(rnd, 3, 9), sm = int(rnd, 1, 9), used = int(rnd, 1, big - 1), th = rnd() < 0.5, M = 10 * (big - used) + sm;
  const v = o * 1000 + (th ? big * 10 + sm : big * 100 + sm * 10), [f1, f2] = th ? ["(1/100)", "(1/1,000)"] : ["(1/10)", "(1/100)"], [n1, n2] = th ? ["hundredths", "thousandths"] : ["tenths", "hundredths"], t = `${D3(v)} = ${o} ${X} 1 + ${used} ${X} ${f1} + ___ ${X} ${f2}`;
  return nq(L, form(rnd, `Find the missing number: ${t}`, `${t}. Which number goes in the blank?`), M, sh(rnd, [
    [sm, `That would be right with ${big} ${n1}. But only ${used} ${used === 1 ? n1.slice(0, -1) : n1} ${used === 1 ? "is" : "are"} written.`], [10 * big + sm, `That counts all the ${n1} again, but ${used} of them ${used === 1 ? "is" : "are"} written already.`],
    [10 * (big - used), `That leaves out the ${sm} ${sm === 1 ? n2.slice(0, -1) : n2} at the end.`], [M * 10, `That is ten times too many ${n2}.`], [big - used + sm, `That adds the digits. Each of the ${n1} that are missing is 10 ${n2}.`],
  ] as Cand[]), `${D3(v)} has ${big} ${n1} and ${sm} ${sm === 1 ? n2.slice(0, -1) : n2}. ${big} − ${used} = ${big - used} of the ${n1} ${big - used === 1 ? "is" : "are"} still missing, that is ${10 * (big - used)} ${n2}. With the other ${sm}: ${M}.`);
};

/** 1.4.2: three parts of different sizes get one name. */
const eq = (rnd: Rnd): Question => {
  const t = int(rnd, 2, 8), h = twoDigits(rnd) % 50 + 11, small = rnd() < 0.5, m = small ? int(rnd, 2, 9) * 10 : int(rnd, 2, 9), n = small ? 10 * t + h + m / 10 : 100 * t + 10 * h + m, u = small ? "hundredths" : "thousandths";
  return nq(L, form(rnd, `How many ${u} are ${t} tenths, ${h} hundredths and ${m} thousandths together?`, `${t} tenths + ${h} hundredths + ${m} thousandths = ___ ${u}. What number goes in the blank?`), n, sh(rnd, [
    [t + h + m, `That adds the numbers as they are. Tenths, hundredths and thousandths have different sizes; write them all in ${u} first.`],
    small ? [10 * t + h + m, `That counts the ${m} thousandths as ${m} hundredths. 10 thousandths make only 1 hundredth.`] : [10 * t + 10 * h + m, `That counts each tenth as 10 thousandths. A tenth is 100 thousandths.`],
    small ? [n * 10, "That is the number of thousandths. The question asks for hundredths."] : [100 * t + h + m, `That counts the ${h} hundredths as ${h} thousandths. Each hundredth is 10 thousandths.`],
    small ? [t + h + m / 10, `That leaves the ${t} tenths as they are. Each tenth is 10 hundredths.`] : [n * 10, "That is ten times too many."],
  ] as Cand[]), small ? `${t} tenths = ${10 * t} hundredths and ${m} thousandths = ${m / 10} hundredths: ${10 * t} + ${h} + ${m / 10} = ${cm(n)} hundredths.` : `${t} tenths = ${100 * t} thousandths and ${h} hundredths = ${10 * h} thousandths: ${100 * t} + ${10 * h} + ${m} = ${cm(n)} thousandths.`);
};

/** 1.4.3: a riddle; each clue needs the one before. */
const pd = (rnd: Rnd): Question => {
  const [t, p, q] = re(() => { const t = int(rnd, 2, 4), p = int(rnd, 1, 5), q = int(rnd, 1, 5), o = t + p, c = o - q; return o <= 9 && c >= 1 && c !== o && c !== 2 * t && c !== t && 2 * t !== o ? [t, p, q] : undefined; }), o = t + p, c = o - q, e = 2 * t;
  const mk = (a: number, b: number, x: number, y: number, z: number) => a * 10000 + b * 1000 + x * 100 + y * 10 + z, v = mk(t, o, c, 0, e);
  const cands: Cand[] = [
    [mk(t, o, c, e, 0), "That leaves out the 0 in the hundredths place."], [mk(o, t, c, 0, e), "That swaps the tens and the ones."], ...(o + q <= 9 ? [[mk(t, o, o + q, 0, e), `The tenths digit is ${q} less than the ones digit, not ${q} more.`] as Cand] : []),
    ...(t - q >= 1 ? [[mk(t, o, t - q, 0, e), "The clue for the tenths starts from the ones digit, not from the tens digit."] as Cand] : []), ...(t + 2 !== e ? [[mk(t, o, c, 0, t + 2), `Twice ${t} is ${e}, not ${t + 2}.`] as Cand] : []), [mk(t, c, o, 0, e), "That swaps the ones and the tenths."],
  ];
  return dq(rnd, form(rnd, `The tens digit of a number is ${t}. Its ones digit is ${p} more than the tens digit. Its tenths digit is ${q} less than the ones digit. It has 0 hundredths, and its thousandths digit is twice the tens digit. What is the number?`,
    `I am a number with ${t} in the tens place. My ones digit is ${p} more than my tens digit, and my tenths digit is ${q} less than my ones digit. My hundredths digit is 0. My thousandths digit is twice my tens digit. What number am I?`), v, cands,
    `Tens: ${t}. Ones: ${t} + ${p} = ${o}. Tenths: ${o} − ${q} = ${c}. Hundredths: 0. Thousandths: twice ${t} is ${e}. In order: ${D3(v)}.`);
};

/** 1.5.1: halfway, and halfway again. */
const cl = (rnd: Rnd): Question => {
  const a = int(rnd, 0, 9) * 1000 + int(rnd, 0, 97) * 10, m = pick(rnd, [2, 4, 6, 8]), b = a + 2 * m, c = a + 20, p = a + m, v = (p + c) / 2, n = pick(rnd, NAMES);
  return dq(rnd, form(rnd, `Point P is halfway between ${D3(a)} and ${D3(b)}. Point Q is halfway between P and ${D3(c)}. What number is at Q?`, `${n} marks the number halfway between ${D3(a)} and ${D3(b)}. Then ${n} marks the number halfway between that mark and ${D3(c)}. What is the second number?`), v, [
    [p, "That is only the first point. The question asks for the second one."], [(b + c) / 2, `That is halfway between ${D3(b)} and ${D3(c)}. Start from the first point instead.`], [a + 10, `That is halfway between ${D3(a)} and ${D3(c)}.`], [v + 1, "That is one thousandth past the middle."], [v - 1, "That is one thousandth before the middle."],
  ], `Halfway between ${D3(a)} and ${D3(b)} is ${D3(p)}. From ${D3(p)} to ${D3(c)} is ${D3(c - p)}, and half of it is ${D3((c - p) / 2)}: ${D3(v)}.`, line(a, {}));
};

/** 1.5.2: every digit is tried, with care at both ends. */
const cd = (rnd: Rnd): Question => {
  const [W, c, lo, hi, fit] = re(() => {
    const W = int(rnd, 1, 19), c = int(rnd, 1, 8), lo = W * 1000 + int(rnd, 0, 5) * 100 + int(rnd, 1, 9) * 10, hi = W * 1000 + int(rnd, 4, 9) * 100 + pick(rnd, [0, int(rnd, 1, 9) * 10]);
    const at = (x: number) => W * 1000 + x * 100 + c * 10, fit = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => at(x) > lo && at(x) < hi);
    return fit.length >= 3 && fit.length <= 6 && [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].every((x) => at(x) !== lo && at(x) !== hi) ? [W, c, lo, hi, fit] as const : undefined;
  }), n = fit.length, f = fit[0], l = fit[n - 1], num = (x: number) => `${W}.${x}${c}`;
  const next = l < 9 ? ` ${num(l + 1)} is too great.` : "", prev = f > 0 ? ` ${num(f - 1)} is too small.` : "";
  return nq(L, form(rnd, `How many of the digits 0 to 9 can go in the box so that ${W}.□${c} is greater than ${D3(lo)} and less than ${D3(hi)}?`, `${W}.□${c} must be greater than ${D3(lo)} and less than ${D3(hi)}. How many different digits can go in the box?`), n, sh(rnd, [
    [n + 1, "That counts a digit that does not fit: check the digits at both ends."], [n - 1, "That misses a digit that fits: check the digits at both ends."], [n + 2, "That counts two digits that do not fit: check the digits at both ends."], [n - 2, "That misses two digits that fit: check the digits at both ends."],
  ] as Cand[]), `The digits ${fit.join(", ")} fit, from ${num(f)} to ${num(l)}.${prev}${next} That makes ${n} digits.`);
};

/** 1.5.3: five numbers under three kinds of names; the middle one is asked. */
const od = (rnd: Rnd): Question => {
  const F = [[3, 4], [4, 5], [5, 8], [7, 8], [7, 10], [13, 20], [17, 25], [3, 5], [16, 25], [7, 20], [3, 8], [2, 5]] as [number, number][];
  const items = re(() => {
    const [f, g] = sh(rnd, F), near = pick(rnd, F), val = ([a, b]: [number, number]) => (a * 1000) / b, it: [string, number][] = [[`${f[0]}/${f[1]}`, val(f)], [`${g[0]}/${g[1]}`, val(g)]];
    for (const v of [val(f) + pick(rnd, [-30, -5, 5, 20]), val(g) + pick(rnd, [-45, -8, 8, 45]), Math.floor(val(near) / 100) * 100 + int(rnd, 1, 9)]) it.push([D3(v), v]);
    const vs = it.map(([, v]) => v); return new Set(vs).size === 5 && Math.max(...vs) - Math.min(...vs) < 320 && vs.every((v) => v > 0 && v < 1000) ? sh(rnd, it) : undefined;
  }), s = [...items].sort((a, b) => a[1] - b[1]), O = ["first", "second", "third", "fourth", "last"];
  return tq(L, form(rnd, `Put these five numbers in order: ${items.map(([x]) => x).join(", ")}. Which one is in the middle?`, `Five cards show ${items.map(([x]) => x).join(", ")}. The cards are put in order from least to greatest. Which card is in the middle?`), s[2][0],
    sh(rnd, [0, 1, 3, 4]).map((i): TCand => [s[i][0], `From least to greatest, ${s[i][0]} comes ${O[i]}.`]), `From least to greatest: ${s.map(([x, v]) => (x.includes("/") ? `${x} = ${D3(v)}` : x)).join(", ")}. Two numbers come before ${s[2][0]} and two after it.`);
};

/** 1.5.4: share what is shaded. */
const cg = (rnd: Rnd): Question => {
  const [p, q] = re(() => { const p = int(rnd, 31, 95), q = int(rnd, 12, p - 6); return (p + q) % 2 === 0 && p - q <= 50 ? [p, q] : undefined; }), more = rnd() < 0.5, m = pick(rnd, NAMES), h = (p + q) / 2, [x, y] = more ? ["A", "B"] : ["B", "A"];
  return dq(rnd, form(rnd, `Shaded small squares move from model ${x} to model ${y} until both models show the same number. Which decimal does each model show then?`, `Two water tanks have the same size. Models A and B show how full they are. ${m} lets water run from tank ${x} to tank ${y} until both are equally full. Which decimal shows how full each tank is then?`), 10 * h, [
    [10 * q, `That is what model ${y} shows now. It gets some of the squares of model ${x}.`], [10 * (p - q), `That is how much more model ${x} shows than model ${y}.`], [5 * (p - q), `That is the part that moves from ${x} to ${y}, not what each model shows then.`], [10 * (p + q), "That is both models together. Share it between two."], [10 * h + 10, "That is one hundredth too much: count the shaded squares again."], [10 * h - 10, "That is one hundredth too little: count the shaded squares again."],
  ], `Together there are ${p} + ${q} = ${p + q} shaded squares. Shared equally, each model gets ${h}: ${D3(10 * h)}.`, grids(more ? [p, q] : [q, p], ["A", "B"]));
};

/** 1.6.1: two clues; the number must fit both. */
const rd = (rnd: Rnd): Question => {
  const W = int(rnd, 1, 29), t = int(rnd, 1, 8), T = W * 1000 + t * 100, low = rnd() < 0.5, H = low ? T - 50 : T + 50, most = rnd() < 0.5;
  const [a, b] = low ? [T - 50, T - 46] : [T + 45, T + 49], r = most ? b : a, ten = Dp(T, 1), hun = Dp(H, 2);
  const said = (v: number) => `${Dp(v, 3)} rounds to ${Dp(Math.round(v / 100) * 100, 1)} (tenths) and to ${Dp(Math.round(v / 10) * 10, 2)} (hundredths).`;
  const pool = [T - 51, T - 55, T - 56, T - 45, T + 44, T + 50, T + 54, T + 55, most ? T + 49 : T - 50, H].filter((v) => v !== r);
  // near mistakes: the numbers that fit one clue only come first
  const fits = (v: number) => [Math.round(v / 100) * 100 === T, Math.round(v / 10) * 10 === H], ok = [...new Set(pool)].filter((v) => fits(v).some(Boolean));
  return tq(L, form(rnd, `A number with three decimal places is ${ten} when rounded to the nearest tenth. Rounded to the nearest hundredth, it is ${hun}. What is the ${most ? "greatest" : "least"} it can be?`,
    `A scale shows three decimal places. Rounded to the nearest tenth, the number on it is ${ten}. Rounded to the nearest hundredth, it is ${hun}. What is the ${most ? "greatest" : "least"} number the scale can show?`), Dp(r, 3),
    sh(rnd, ok).map((v): TCand => [Dp(v, 3), fits(v).every(Boolean) ? `That fits both clues, but it is not the ${most ? "greatest" : "least"} number that does.` : said(v)]),
    `For ${hun} it must be from ${Dp(H - 5, 3)} to ${Dp(H + 4, 3)}. For ${ten} it must be from ${Dp(T - 50, 3)} to ${Dp(T + 49, 3)}. Both are true from ${Dp(a, 3)} to ${Dp(b, 3)}, so the ${most ? "greatest" : "least"} is ${Dp(r, 3)}.`);
};

/** 1.6.2: slower means more; then the rounding decides. */
const rw = (rnd: Rnd): Question => {
  const T = int(rnd, 12, 58) * 1000 + int(rnd, 1, 8) * 100, up = rnd() < 0.5, s = up ? 1 : -1, [m, n, k] = names(rnd, 3);
  // near: the time next to the tenth; far: the one past the middle
  const near = T + s * int(rnd, 1, 2) * 10, far = T + s * int(rnd, 7, 9) * 10, v = T + s * int(rnd, 31, 48), wrong = T + s * int(rnd, 52, 68), past = far + s * int(rnd, 2, 9), before = near - s * int(rnd, 2, 9);
  const [fast, slow] = [Math.min(near, far), Math.max(near, far)], r1 = (x: number) => Dp(Math.round(x / 100) * 100, 1);
  const out = (x: number) => (x < fast ? `That is faster than ${m}'s ${D3(fast)}: the time is less.` : `That is slower than ${n}'s ${D3(slow)}: the time is more.`);
  return dq(rnd, form(rnd, `${m} ran a race in ${D3(fast)} seconds and ${n} in ${D3(slow)} seconds. ${k} was slower than ${m} but faster than ${n}. Rounded to the nearest tenth, ${k}'s time is ${Dp(T, 1)} seconds. Which could be ${k}'s time, in seconds?`,
    `${m} swam in ${D3(fast)} seconds and ${n} in ${D3(slow)} seconds. ${k} finished after ${m} and before ${n}. The board rounds ${k}'s time to the nearest tenth and shows ${Dp(T, 1)}. Which could be ${k}'s exact time, in seconds?`), v, [
    [wrong, `That is between the two times, but it rounds to ${r1(wrong)}, not ${Dp(T, 1)}.`], [past, out(past)], [before, out(before)],
  ], `${k}'s time is more than ${D3(fast)} and less than ${D3(slow)}, and it rounds to ${Dp(T, 1)}. Only ${D3(v)} fits all the clues.`);
};

/** 1.7.1: the step is half of a gap of two steps. */
const sq = (rnd: Rnd): Question => {
  const d = pick(rnd, [50, 75, 120, 125, 150, 250, 350, 450]), a = int(rnd, 10, 80) * 50 + d, b = a + 2 * d, first = rnd() < 0.4, r = first ? a - d : b + d;
  const q = `In a pattern, the same number is added each time. The 2nd number is ${D3(a)} and the 4th number is ${D3(b)}. What is the ${first ? "1st" : "5th"} number?`;
  return dq(rnd, q, r, first ? [
    [a - 2 * d, `That takes away ${D3(2 * d)}, but that is two steps. From the 2nd number back to the 1st there is only one.`], [a + d, "That is the 3rd number."], [a - d / 10, "That is not right: line up the points when you subtract."], [a - d + 100, "That is 0.1 too much: subtract again."], [a - d - 100, "That is 0.1 too little: subtract again."],
  ] : [
    [b + 2 * d, `That adds ${D3(2 * d)}, but that is two steps. From the 4th number to the 5th there is only one.`], [a + d, "That is the 3rd number."], [b + d / 10, "That is not right: line up the points when you add."], [b + 3 * d, "That is the 7th number."],
  ], `From the 2nd to the 4th number there are two steps: ${D3(b)} − ${D3(a)} = ${D3(2 * d)}, so one step is ${D3(d)}. ${first ? `${D3(a)} − ${D3(d)}` : `${D3(b)} + ${D3(d)}`} = ${D3(r)}.`);
};

export const EXTRA1 = { ev, wp, up, se, pv, nw, fd, rp, di, md, dw, xd, eq, pd, cl, cd, od, cg, rd, rw, sq };

// ---- the levels' own third questions ----
/** 1.3.4, hard: the white part, in simplest form. */
const mdWhite = (rnd: Rnd): Question => {
  const k = re(() => { const k = int(rnd, 12, 94); return k % 10 && gcd(k, 100) > 1 ? k : undefined; }), w = 100 - k;
  return vq("hard", form(rnd, "The square is one whole. Which fraction in simplest form names the part that is NOT shaded?", "What fraction of the square is white? Give the simplest form."), simp(w, 100), sh(rnd, [
    [simp(k, 100), "That is the shaded part."], [simp(w, 1000), `That reads the ${w} white squares as thousandths. They are hundredths.`], [simp(w + 1, 100), "That is one small square too many."], [simp(w - 1, 100), "That is one small square too few."],
  ] as TCand[]), `${k} small squares are shaded, so 100 − ${k} = ${w} are white. ${w}/100 = ${simp(w, 100)}.`, { pic: grids([k]) });
};
export const THIRD1: Partial<Record<keyof typeof EXTRA1, Thirds>> = { md: { hard: mdWhite } };

/** 1.1.3: a third question for each level (its maker, gen-power-of-ten.ts, gives two). */
export const mtThird: Thirds = {
  easy: (rnd) => {
    const n = int(rnd, 2, 9), k = int(rnd, 2, 3), r = n * 10 ** k, t = pick(rnd, [["jar", "beads"], ["roll", "stickers"], ["bag", "seeds"]]);
    return nq("easy", `Each ${t[0]} has ${cm(10 ** k)} ${t[1]}. How many ${t[1]} are in ${n} ${t[0]}s?`, r, [
      [r / 10, `That has one zero too few. ${cm(10 ** k)} has ${k} zeros.`], [r * 10, `That has one zero too many. ${cm(10 ** k)} has only ${k} zeros.`], [n + 10 ** k, `That adds ${n} and ${cm(10 ** k)}. ${n} ${t[0]}s mean ${n} times ${cm(10 ** k)}.`],
    ], `${n} ${X} ${cm(10 ** k)} = ${cm(r)}: write ${n} and ${k} zeros.`, 10 ** k);
  },
  medium: (rnd) => {
    const n = twoDigits(rnd), k = int(rnd, 3, 5), r = n * 10 ** k;
    return nq("medium", form(rnd, `What is ${n} ${X} ${P(k)} in standard form?`, `Write ${n} ${X} ${P(k)} in standard form.`), r, sh(rnd, [
      [n * 10 * k, `That reads ${P(k)} as 10 ${X} ${k}. The exponent tells how many tens are multiplied.`], [r / 10, `That has only ${k - 1} zeros. The exponent ${k} means ${k} zeros.`], [r * 10, `That has ${k + 1} zeros. The exponent ${k} means ${k} zeros.`], [n + 10 ** k, `That adds ${P(k)}. The sign ${X} means multiply.`],
    ] as Cand[]), `${P(k)} = ${cm(10 ** k)} has ${k} zeros. Write ${n} and ${k} zeros: ${cm(r)}.`, 10 ** (k - 1));
  },
  hard: (rnd) => {
    const m = twoDigits(rnd), j = int(rnd, 1, 2), k = int(rnd, 2, 4), n = m * 10 ** j, r = n * 10 ** k;
    return tq("hard", form(rnd, `Which number is missing? ___ ${X} ${P(k)} = ${cm(r)}`, `___ ${X} ${P(k)} = ${cm(r)}. What number goes in the blank?`), cm(n), sh(rnd, ([
      [m, `That takes away all the zeros. Only ${k} of them come from ${P(k)}.`], [n * 10, `That takes away only ${k - 1} ${k === 2 ? "zero" : "zeros"}. ${P(k)} has ${k} zeros.`], ...(j === 2 ? [[n / 10, `That takes away ${k + 1} zeros. ${P(k)} has only ${k} zeros.`]] : []), [n * 100, `That takes away ${k - 2 || "no"} ${k === 3 ? "zero" : "zeros"}. ${P(k)} has ${k} zeros.`],
    ] as Cand[]).map(([v, t]): TCand => [cm(v), t])), `${P(k)} has ${k} zeros. Take ${k} zeros away from ${cm(r)}: ${cm(n)}. Its own ${j === 1 ? "zero stays" : "zeros stay"}.`);
  },
};
