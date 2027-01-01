// Grade 7 Topic 4: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g7/extra04.ts works every answer out again.
import { po, type Tm } from "../g6/expr";
import type { CountPic } from "../../render/art-count";
import { int, pick, type Rnd } from "../gk";
import { clean, type Cn, dec as N, type Maker, pct, usd, xn, xt } from "./build";
import { D, M, P, re, who, X, Z } from "./shared";

const NEG = { int: true, below: true } as const;
const isI = (v: number) => Number.isInteger(clean(v));
const SIGN = (v: number): Cn => [-v, "The size is right, but the sign is wrong."];
const sg = (rnd: Rnd) => (rnd() < 0.5 ? -1 : 1);
/** a whole number from `lo` to `hi`, with any sign */
const z = (rnd: Rnd, lo: number, hi: number) => sg(rnd) * int(rnd, lo, hi);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
/** "−4x + 7" */
const lin = (a: number, v: string, b: number) => po([[a, v], [b, ""]] as Tm[]);
const LET = ["x", "n", "k", "m", "t", "y"];
/** "+ 5" or "− 5" */
const add = (b: number, t = "") => `${b < 0 ? M : "+"} ${Math.abs(b) === 1 && t ? "" : N(Math.abs(b))}${t}`;
/** the step at the end of "ax + b = v" */
const solve = (a: number, v: string, b: number, t: number) => `${lin(a, v, b)} = ${Z(t)}, so ${po([[a, v]])} = ${Z(t - b)}, and ${v} = ${Z(t - b)} ${D} ${P(a)} = ${Z((t - b) / a)}`;

/** 4.1.1: the number in the expression is covered; the value for another x. */
const ev: Maker = (rnd) => {
  const v = pick(rnd, LET), { a, p, q, c } = re(() => { const a = z(rnd, 2, 12), p = z(rnd, 2, 9), q = z(rnd, 2, 9), c = z(rnd, 2, 50); return p !== q && p !== -q ? { a, p, q, c } : undefined; }), s = a * p + c, r = a * q + c;
  return xn(rnd, `For ${v} = ${Z(p)}, the expression ${po([[a, v]])} + c has the value ${Z(s)}. What is its value for ${v} = ${Z(q)}?`, r, [
    SIGN(r), [a * q, "The number c belongs to the value, too."], [c, "That is the number c. One more step is needed."], [s, `The value changes when ${v} changes.`], [a * q - c, "Look at the sign of c once more."], [a * q + s, `${Z(s)} is not c. First take ${Z(a)} ${X} ${P(p)} away from it.`], [s - a * (q - p), `When ${v} grows, a value with ${Z(a)}${v} ${a < 0 ? "falls" : "grows"}.`],
  ], `${Z(a)} ${X} ${P(p)} = ${Z(a * p)}, so c = ${Z(s)} ${M} ${P(a * p)} = ${Z(c)}. Then ${Z(a)} ${X} ${P(q)} ${add(c)} = ${Z(a * q)} ${add(c)} = ${Z(r)}.`, NEG);
};
/** 4.1.2: one letter is missing, but the value is known. */
const tv: Maker = (rnd) => {
  const [v, w] = pick(rnd, [["x", "y"], ["m", "n"], ["a", "b"], ["p", "q"]] as const), { a, b, x, y } = re(() => { const a = int(rnd, 2, 9), b = z(rnd, 2, 9), x = z(rnd, 2, 9), y = z(rnd, 2, 9); return x !== y && a !== Math.abs(b) ? { a, b, x, y } : undefined; }), s = a * x + b * y, plus = rnd() < 0.5, r = x * y + (plus ? x : -x);
  return xn(rnd, `For ${w} = ${Z(y)}, the value of ${po([[a, v], [b, w]])} is ${Z(s)}. What is the value of ${v}${w} ${plus ? "+" : M} ${v}?`, r, [
    SIGN(r), [x, `That is ${v}. Put both numbers into ${v}${w} ${plus ? "+" : M} ${v}.`], [x * y, `The last ${v} is missing.`], [x * y + (plus ? -x : x), `Look at the sign: ${plus ? "add" : "subtract"} ${v}, and ${v} is ${Z(x)}.`], [x + y + (plus ? x : -x), `${v}${w} means ${v} ${X} ${w}, not ${v} + ${w}.`], [x * y + (plus ? y : -y), `Here ${v} is ${plus ? "added" : "subtracted"}, not ${w}.`],
  ], `${Z(b)} ${X} ${P(y)} = ${Z(b * y)}, so ${a}${v} = ${Z(s)} ${M} ${P(b * y)} = ${Z(a * x)}, and ${v} = ${Z(x)}. Then ${Z(x)} ${X} ${P(y)} ${plus ? "+" : M} ${P(x)} = ${Z(x * y)} ${plus ? "+" : M} ${P(x)} = ${Z(r)}.`, NEG);
};
/** 4.1.3: a percent, then a number, then a price for each. */
const wv: Maker = (rnd) => {
  const more = rnd() < 0.6, p = pick(rnd, [10, 15, 20, 25, 30, 35, 40, 45]), k = int(rnd, 5, 24), up = rnd() < 0.4, c = pick(rnd, [5, 8, 10, 12, 15, 20, 25]), f = more ? 1 + p / 100 : 1 - p / 100;
  const [q, v, w] = pick(rnd, [[`A concert had g guests on Friday. On Saturday there were ${p}% ${more ? "more" : "fewer"} guests, and ${k} ${up ? "late guests came, too" : "of them came free"}. ${up ? "Everybody on Saturday" : "Each of the others"} paid $${c}.`, "g", "the money from Saturday"], [`A class made c cards in May. In June it made ${p}% ${more ? "more" : "fewer"}, and ${k} ${up ? "extra cards came from a teacher" : "of them got lost"}. ${up ? "All cards from June" : "All the other cards from June"} are sold for $${c} each.`, "c", "the money for the cards from June"]] as const);
  const s = up ? "+" : M, o = up ? M : "+", E = (a: string) => a;
  return xt(rnd, `${q} Which expression is ${w}?`, `${c}(${N(f)}${v} ${s} ${k})`, [
    [E(`${N(f)}${v} ${s} ${c * k}`), `The ${N(f)}${v} must be multiplied by ${c}, too.`], [`${c}(${N(f)}${v} ${o} ${k})`, `The ${k} ${up ? "come on top, so add them" : "bring no money, so take them away"}.`], [`${c}(${N(p / 100)}${v} ${s} ${k})`, `${N(p / 100)}${v} is only the ${p}%. The number in the new ${v === "g" ? "day" : "month"} is ${more ? "100% and that" : "100% without that"}.`], [`${N(f)}(${c}${v} ${s} ${k})`, `The ${k} are ${v === "g" ? "people" : "cards"}, and each one counts $${c}.`], [`${c}(${v} ${more ? "+" : M} ${p} ${s} ${k})`, `${p}% of ${v} is not ${p}. It is ${N(p / 100)}${v}.`], [`${c}(${N(more ? 1 - p / 100 : 1 + p / 100)}${v} ${s} ${k})`, `${p}% ${more ? "more means more than 100%" : "fewer means less than 100%"}.`],
  ], `${p}% ${more ? "more" : "fewer"} than ${v} is ${N(f)}${v}. ${up ? "With" : "Without"} the ${k} it is ${N(f)}${v} ${s} ${k}. All of this is multiplied by ${c}.`);
};
/** 4.2.1: two numbers are missing in equivalent expressions. */
const id: Maker = (rnd) => {
  const v = pick(rnd, ["x", "n", "k", "t"]), { k, m, a, c } = re(() => { const k = z(rnd, 2, 9), m = int(rnd, 2, 9), a = z(rnd, 2, 12), c = z(rnd, 2, 30); return k * a + c && a !== m && Math.abs(c) !== Math.abs(k * a) ? { k, m, a, c } : undefined; }), b = k * m, e = k * a + c, r = a + b;
  return xn(rnd, `${Z(k)}(${m}${v} + a) ${add(c)} and b${v} ${add(e)} have the same value for every ${v}. What is a + b?`, r, [
    SIGN(r), [b, `That is b. Find a, too: ${Z(k)} ${X} a ${add(c)} = ${Z(e)}.`], [a, `That is a. Find b, too: ${Z(k)} ${X} ${m}.`], [a - b, "The question asks for the sum, not for the difference."], [e - c + b, `${Z(e - c)} is ${Z(k)} ${X} a, not a.`], [e + b, `${Z(e)} is the number in the second expression, not a.`], [-a + b, "Look at the sign of a once more."],
  ], `b = ${Z(k)} ${X} ${m} = ${Z(b)}. And ${Z(k)} ${X} a ${add(c)} = ${Z(e)}, so ${Z(k)} ${X} a = ${Z(e - c)} and a = ${Z(a)}. a + b = ${Z(a)} + ${P(b)} = ${Z(r)}.`, NEG);
};
/** 4.2.2: the distributive property backward. */
const pr: Maker = (rnd) => {
  const { a, b, c, T, d, sub } = re(() => { const a = rnd() < 0.5 ? z(rnd, 12, 48) : clean((z(rnd, 1, 9) * 10 + z(rnd, 1, 9)) / 10), T = pick(rnd, [100, 100, 10, 20, 1000]), b = int(rnd, 3, T === 1000 ? 940 : T * 0.9), c = T - b, d = z(rnd, 2, 40) * 10, sub = rnd() < 0.3; return a && !isI(b / 10) && b !== c && a * T + d && (!isI(a) || T > 20) && Math.abs(a) > 1 ? { a, b, c, T, d, sub } : undefined; });
  const B = sub ? T + c : b, r = clean(a * T + d), f = (x: number) => (x < 0 ? `(${N(x)})` : N(x));
  return xn(rnd, `What is ${N(a)} ${X} ${N(B)} ${sub ? M : "+"} ${f(a)} ${X} ${N(c)} ${add(d)}?`, r, [
    SIGN(r), [a * T - d, `Look at the last number: ${d < 0 ? "it is subtracted" : "it is added"}.`], [-a * T + d, `${N(a)} ${X} ${N(T)} is ${N(a * T)}.`], [a * T, `The ${N(Math.abs(d))} at the end ${Math.abs(d) === 1 ? "is" : "are"} missing.`], [2 * a * T + d, `The factor ${N(a)} is written only once in front of the parentheses.`], [a * (T + d), `${N(a)} is not a factor of the last number.`], [a * T * 10 + d, `${N(B)} ${sub ? M : "+"} ${N(c)} is ${N(T)}, not ${N(T * 10)}.`],
  ], `Both products have the factor ${N(a)}: ${N(a)} ${X} (${N(B)} ${sub ? M : "+"} ${N(c)}) = ${N(a)} ${X} ${N(T)} = ${N(a * T)}. ${N(a * T)} ${add(d)} = ${N(r)}.`, { below: true, u: isI(r) ? 10 : 1 });
};
/** 4.3.1: tiles with zero pairs, and their value is known. */
const tl: Maker = (rnd) => {
  const { a, b, pa, pb, x } = re(() => { const a = z(rnd, 2, 5), b = z(rnd, 1, 8), pa = int(rnd, 0, 2), pb = int(rnd, 0, 3), x = z(rnd, 2, 9); return pa + pb > 0 && Math.abs(a) + 2 * pa <= 8 && Math.abs(b) + 2 * pb <= 10 ? { a, b, pa, pb, x } : undefined; }), s = a * x + b;
  const row = (n: number, k: number, t: string) => [...Array.from({ length: (n > 0 ? n : 0) + k }, () => t), ...Array.from({ length: (n < 0 ? -n : 0) + k }, () => `${M}${t}`)];
  const pic: CountPic = { kind: "xbar", rows: [row(a, pa, "x"), row(b, pb, "1")] };
  return xn(rnd, `All these tiles together have the value ${Z(s)}. Which number is x?`, x, [
    SIGN(x), [(s + b) / a, "To go back, take the opposite of the number."], [s / a, "The small tiles belong to the value, too."], [s - b, `That is ${po([[a, "x"]])}. Now divide by ${Z(a)}.`], [(s - b) / (Math.abs(a) + 2 * pa), "Take away the zero pairs of x and −x first."], [x + a, "Divide by the number of x tiles. Do not subtract it."],
  ], `Without the zero pairs, ${lin(a, "x", b)} is left. ${solve(a, "x", b, s)}.`, { ...NEG, pic });
};
/** 4.3.2: from the simplest form back to the sum that is divided. */
const sp: Maker = (rnd) => {
  const v = pick(rnd, ["x", "n", "k", "t"]), { d, m, e, c } = re(() => { const d = z(rnd, 2, 9), m = z(rnd, 2, 9), e = z(rnd, 2, 20), c = z(rnd, 2, 15); return e !== c && Math.abs(m) !== Math.abs(d) ? { d, m, e, c } : undefined; }), a = d * m, b = d * (e - c), r = a + b;
  return xn(rnd, `(a${v} + b) ${D} ${P(d)} ${add(c)} has the simplest form ${lin(m, v, e)}. What is a + b?`, r, [
    SIGN(r), [a, "That is only a. Find b, too."], [b, "That is only b. Find a, too."], [a + d * e, `Take the ${Z(c)} away first: b ${D} ${P(d)} is ${Z(e - c)}.`], [a + d * (e + c), `To go back from ${add(c)}, do the opposite.`], [a - b, "The question asks for the sum, not for the difference."], [m + e - c, `a and b are divided by ${Z(d)}. So multiply to go back.`],
  ], `a ${D} ${P(d)} = ${Z(m)}, so a = ${Z(a)}. And b ${D} ${P(d)} = ${Z(e)} ${M} ${P(c)} = ${Z(e - c)}, so b = ${Z(b)}. a + b = ${Z(a)} + ${P(b)} = ${Z(r)}.`, NEG);
};
/** 4.3.3: simplify, and then find the letter. */
const ct: Maker = (rnd) => {
  const v = pick(rnd, LET), { a, b, c, d, x } = re(() => { const a = z(rnd, 2, 15), b = z(rnd, 2, 30), c = z(rnd, 2, 15), d = z(rnd, 2, 30), x = z(rnd, 2, 12), k = a + c; return Math.abs(k) > 1 && b + d && Math.abs(k) < 13 ? { a, b, c, d, x } : undefined; }), k = a + c, e = b + d, s = k * x + e;
  return xn(rnd, `${po([[a, v], [b, ""]])} ${add(c, v)} ${add(d)} has the value ${Z(s)}. Which number is ${v}?`, x, [
    SIGN(x), [s - e, `That is ${po([[k, v]])}. Now divide by ${Z(k)}.`], [(s + e) / k, `To go back from ${add(e)}, do the opposite.`], [s / k, `The ${Z(e)} belongs to the value, too.`], [(s - e) / (a - c), `The coefficients are ${Z(a)} and ${Z(c)}. Add them with their signs.`], [(s - b + d) / k, `The numbers are ${Z(b)} and ${Z(d)}. Add them with their signs.`], [k, `That is the coefficient of ${v}, not ${v}.`],
  ], `The simplest form is ${lin(k, v, e)}. ${solve(k, v, e, s)}.`, NEG);
};
/** 4.4.1: an area model with a value. */
const am: Maker = (rnd) => {
  const v = pick(rnd, LET), { k, a, b, x } = re(() => { const k = z(rnd, 2, 9), a = int(rnd, 2, 9), b = z(rnd, 2, 12), x = z(rnd, 2, 9); return a * x + b && Math.abs(k) !== a ? { k, a, b, x } : undefined; }), s = k * (a * x + b);
  const pic: CountPic = { kind: "amod", side: Z(k), tops: [`${a}${v}`, Z(b)], parts: ["", ""] };
  return xn(rnd, `All parts of this model together have the value ${Z(s)}. Which number is ${v}?`, x, [
    SIGN(x), [(s / k + b) / a, `To go back from ${add(b)}, do the opposite.`], [(s - b) / (k * a), `The ${Z(b)} on top is multiplied by the side, too.`], [(s - b) / a, "The side multiplies both tops. Do not forget it."], [s / k - b, `That is ${a}${v}. Now divide by ${a}.`], [s / (k * a), `The second part, ${Z(k)} ${X} ${P(b)}, is missing.`], [s / k, `That is the value of both tops together, not ${v}.`],
  ], `The parts are ${po([[k * a, v]])} and ${Z(k * b)}. ${solve(k * a, v, k * b, s)}.`, { ...NEG, pic });
};
/** 4.4.2: expand, and then put like terms together. */
const dp: Maker = (rnd) => {
  const v = pick(rnd, LET), { k, a, b, c, d } = re(() => { const k = z(rnd, 2, 9), a = int(rnd, 2, 9), b = z(rnd, 2, 9), c = z(rnd, 2, 20), d = z(rnd, 2, 30); return (k < 0 || rnd() < 0.3) && k * a + c && k * b + d ? { k, a, b, c, d } : undefined; }), m = k * a, n = k * b;
  return xt(rnd, `Which expression is the simplest form of ${Z(k)}(${lin(a, v, b)}) ${add(c, v)} ${add(d)}?`, lin(m + c, v, n + d), [
    [lin(m + c, v, b + d), `The ${Z(b)} in the parentheses gets the factor ${Z(k)}, too.`], [lin(m + c, v, d - n), `Look at the sign: ${Z(k)} ${X} ${P(b)} = ${Z(n)}.`], [lin(m - c, v, n + d), `The term ${po([[c, v]])} keeps its own sign.`], [lin(k * (a + c), v, n + d), `The factor ${Z(k)} belongs only to the parentheses, not to ${po([[c, v]])}.`], [lin(m + c, v, n - d), `The ${Z(d)} at the end keeps its own sign.`], [lin(c - m, v, n + d), `Look at the sign: ${Z(k)} ${X} ${a} = ${Z(m)}.`],
  ].filter(([o]) => o !== "0") as [string, string][], `${Z(k)} ${X} ${a}${v} = ${po([[m, v]])}, and ${Z(k)} ${X} ${P(b)} = ${Z(n)}. Like terms: ${Z(m)} ${add(c)} = ${Z(m + c)}, and ${Z(n)} ${add(d)} = ${Z(n + d)}.`);
};
/** 4.5.1: the value of the tops without the letter. */
const af: Maker = (rnd) => {
  const v = pick(rnd, LET), { g, a, b, t } = re(() => { const g = int(rnd, 4, 24), a = int(rnd, 2, 9), b = z(rnd, 2, 15), t = int(rnd, 2, 30); return gcd(a, b) === 1 && t !== a && t !== Math.abs(b) ? { g, a, b, t } : undefined; }), s = g * t, sub = [2, 3, 5, 7].filter((p) => g % p === 0 && g !== p);
  const pic: CountPic = { kind: "amod", side: "?", tops: ["", ""], parts: [`${g * a}${v}`, Z(g * b)] };
  return xn(rnd, `The side is the greatest common factor of the parts. All parts together have the value ${s}. What value do the two tops have together?`, t, [
    [g, `That is the side. Divide ${s} by it.`], ...sub.map((p): Cn => [s / p, `${p} is a common factor, but not the greatest one.`]), ...sub.map((p): Cn => [(s * p) / g, `${g / p} is a common factor, but not the greatest one.`]), [s, "That is the value of the parts. The side is still a factor of it."], [a + b, `${v} is not 1 here. Use the value ${s}.`], [s - g, "Side times tops gives the whole. So divide, do not subtract."],
  ], `The greatest common factor of ${g * a} and ${Math.abs(g * b)} is ${g}. The whole is side ${X} tops, so ${s} ${D} ${g} = ${t}.`, { int: true, pic });
};
/** 4.5.2: a value that is known. */
const fl: Maker = (rnd) => {
  const [v, w] = pick(rnd, [["x", "y"], ["m", "n"], ["a", "b"], ["p", "q"]] as const), { a, b, s, k, c } = re(() => { const a = int(rnd, 2, 9), b = z(rnd, 2, 9), s = int(rnd, 3, 20), k = z(rnd, 2, 9), c = z(rnd, 5, 60); return gcd(a, b) === 1 && k * s + c ? { a, b, s, k, c } : undefined; }), r = k * s + c;
  return xn(rnd, `The value of ${po([[a, v], [b, w]])} is ${s}. What is the value of ${po([[k * a, v], [k * b, w], [c, ""]])}?`, r, [
    SIGN(r), [k * s, `The ${Z(c)} at the end is missing.`], [-k * s + c, `${Z(k * a)} is ${Z(k)} ${X} ${a}. Look at the sign.`], [s + c, `The terms with letters are ${Z(k)} times as great as before.`], [k * (s + c), `The factor ${Z(k)} does not belong to the ${Z(c)}.`], [k * s - c, `Look at the sign of the last number.`], [s + k + c, `Multiply ${s} by ${Z(k)}. Do not add.`],
  ], `${po([[k * a, v], [k * b, w]])} = ${Z(k)}(${po([[a, v], [b, w]])}). So it is ${Z(k)} ${X} ${s} ${add(c)} = ${Z(k * s)} ${add(c)} = ${Z(r)}.`, NEG);
};
/** 4.5.3: as many boxes as possible, and each one is sold. */
const gf: Maker = (rnd) => {
  const [A, a, b] = pick(rnd, [["A baker", "cookies", "candies"], ["A farmer", "apples", "pears"], ["A club", "pens", "stickers"]] as const), { g, p, q, c } = re(() => { const g = int(rnd, 6, 36), p = int(rnd, 2, 9), q = int(rnd, 2, 12), c = pick(rnd, [3.5, 4.25, 4.5, 5.25, 5.5, 6.5, 6.75, 7.5]); return gcd(p, q) === 1 && g !== 10 ? { g, p, q, c } : undefined; }), r = g * c, sub = [2, 3, 5, 7].filter((d) => g % d === 0 && g !== d);
  return xn(rnd, `${A} packs ${N(g * p)} ${a} and ${N(g * q)} ${b}. Every box gets the same, nothing is left, and there are as many boxes as possible. A box sells for ${usd(c)}. How much money is that in all?`, r, [
    ...sub.map((d): Cn => [r / d, `${g / d} boxes are possible, but there can be more.`]), [(p + q) * c, `${p + q} is the number of things in one box, not the number of boxes.`], [r * 2, `${2 * g} boxes are too many: something would be left.`], [g * (p + q) * c, `The price is for a box, not for each of the things.`], [g * Math.min(p, q) * c, `The number of boxes must go into both numbers.`], [r + c, "That is the price of one box too much."], [r - c, "That is the price of one box too little."],
  ], `The greatest common factor of ${N(g * p)} and ${N(g * q)} is ${g}, so there are ${g} boxes. ${g} ${X} ${usd(c)} = ${usd(r)}.`, { f: usd, u: 2 * c });
};
/** 4.5.4: how many factors does a sum have? */
const sf: Maker = (rnd) => {
  const v = pick(rnd, LET), { g, a, b } = re(() => { const g = pick(rnd, [8, 9, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48, 50]), a = int(rnd, 2, 7), b = z(rnd, 2, 9); return gcd(a, b) === 1 && a !== Math.abs(b) ? { g, a, b } : undefined; }), F = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0), l = F(g), r = l.length;
  return xn(rnd, `How many whole numbers are factors of ${lin(g * a, v, g * b)}?`, r, [
    [r - 1, "1 and the greatest common factor itself count, too."], [r - 2, "1 and the greatest common factor itself count, too."], [F(g * a).length, `That counts all factors of ${g * a}. They must go into ${Math.abs(g * b)}, too.`], [F(Math.abs(g * b)).length, `That counts all factors of ${Math.abs(g * b)}. They must go into ${g * a}, too.`], [g, `That is the greatest common factor. The question asks how many factors there are.`], [r + 1, "One of your numbers does not go into both terms."],
  ], `The greatest common factor of ${g * a} and ${Math.abs(g * b)} is ${g}. Its factors are ${l.slice(0, -1).join(", ")} and ${g}: ${r} numbers.`, { int: true });
};
/** 4.6.1: the third side of a triangle. */
const ad: Maker = (rnd) => {
  const v = pick(rnd, ["x", "n", "k"]), { a, b, c, d, p, q, x } = re(() => { const a = int(rnd, 2, 9), b = z(rnd, 1, 12), c = int(rnd, 2, 9), d = z(rnd, 1, 12), e = int(rnd, 2, 9), f = z(rnd, 1, 12), x = int(rnd, 2, 9), [s, t, u] = [a * x + b, c * x + d, e * x + f]; return s > 2 && t > 2 && u > 2 && s + t > u && s + u > t && t + u > s && b + d + f ? { a, b, c, d, p: a + c + e, q: b + d + f, x } : undefined; }), e = p - a - c, f = q - b - d, r = e * x + f;
  return xn(rnd, `The perimeter of a triangle is ${lin(p, v, q)}. Two of its sides are ${lin(a, v, b)} and ${lin(c, v, d)}. How long is the third side for ${v} = ${x}?`, r, [
    [p * x + q, "That is the whole perimeter."], [(a + c) * x + b + d, "Those are the two sides that are given."], [e * x + q + b + d, `Subtract the numbers of the sides, too: ${Z(q)} ${M} ${P(b + d)}.`], [e + f, `${v} is ${x}, not 1.`], [(p - a) * x + q - b, "That is two sides together. Subtract the other side, too."], [(p - c) * x + q - d, "That is two sides together. Subtract the other side, too."], [e * x, "The numbers without a letter are missing."],
  ], `The two sides together are ${lin(a + c, v, b + d)}. So the third side is ${lin(e, v, f)}. ${e} ${X} ${x}${f ? ` ${add(f)}` : ""} = ${r}.`, { int: true });
};
/** 4.7.1: parentheses in parentheses. */
const sb: Maker = (rnd) => {
  const v = pick(rnd, ["x", "n", "k", "t"]), { a, b, c, d, e, f, plus } = re(() => { const l = Array.from({ length: 6 }, () => z(rnd, 2, 12)), [a, b, c, d, e, f] = l, plus = rnd() < 0.3; const s = plus ? -1 : 1; return a - c + s * e && b - d + s * f && a - c - s * e && b - d - s * f ? { a, b, c, d, e, f, plus } : undefined; }), s = plus ? -1 : 1, o = (x: number, y: number) => lin(x, v, y);
  return xt(rnd, `A = ${o(a, b)}, B = ${o(c, d)}, and C = ${o(e, f)}. Which expression is A ${M} (B ${plus ? "+" : M} C)?`, o(a - c + s * e, b - d + s * f), [
    [o(a - c - s * e, b - d - s * f), plus ? "The minus sign belongs to B and to C." : "The minus sign in front of the parentheses changes the sign of C, too."], [o(a - c + s * e, b - d - s * f), "The minus sign changes the numbers in C, too, not only the term with the letter."], [o(a + c - s * e, b + d - s * f), `That is A + (B ${plus ? "+" : M} C).`], [o(a + c + s * e, b + d + s * f), "The signs in B must change."], [o(a - c + s * e, b + d + s * f), `In B, both signs must change, also the sign of ${Z(d)}.`], [o(a - c - s * e, b - d + s * f), `Look at the term ${po([[e, v]])} in C once more.`],
  ].filter(([t]) => t !== "0") as [string, string][], `B ${plus ? "+" : M} C = ${o(c - s * e, d - s * f)}. Change both signs and add A: ${Z(a)} ${M} ${P(c - s * e)} = ${Z(a - c + s * e)}, and ${Z(b)} ${M} ${P(d - s * f)} = ${Z(b - d + s * f)}.`);
};
/** 4.8.1: three changes of a price, in one percent. */
const ew: Maker = (rnd) => {
  const [A] = who(rnd), t = pick(rnd, ["jacket", "tent", "lamp", "desk", "guitar", "camera"]), { p, q, x, r } = re(() => { const p = pick(rnd, [30, 40, 50, 60, 70, 75, 80, 100, 120]), q = pick(rnd, [10, 15, 20, 25, 30, 35, 40, 50]), x = pick(rnd, [4, 5, 6, 8, 10]), r = clean((1 + p / 100) * (1 - q / 100) * (100 + x) - 100); return isI(r * 10) && r > 2 && r !== p && r !== 20 ? { p, q, x, r } : undefined; }), f = clean((1 + p / 100) * (1 - q / 100));
  return xn(rnd, `A store pays c dollars for a ${t} and adds ${p}%. In a sale, it takes ${q}% off this price. Then ${A} pays a tax of ${x}% on the sale price. By what percent is the amount that ${A} pays greater than c?`, r, [
    [p - q + x, "Each percent is taken from another amount, so they cannot be added."], [100 * f - 100, `The tax of ${x}% is missing.`], [100 + r, "That is the amount in percent of c. How much greater is it than 100%?"], [100 * f - 100 + x, `The tax is ${x}% of the sale price, not of c.`], [(1 + p / 100) * (100 + x) - 100, `The ${q}% off are missing.`], [p - q, "Multiply the factors. Do not subtract the percents."],
  ], `The factors are ${N(1 + p / 100)}, ${N(1 - q / 100)} and ${N(1 + x / 100)}. ${N(1 + p / 100)} ${X} ${N(1 - q / 100)} ${X} ${N(1 + x / 100)} = ${N(1 + r / 100)}, so ${A} pays ${N(1 + r / 100)}c.`, { f: pct, u: isI(r) ? 5 : 2.5 });
};

export const EXTRA4 = { ev, tv, wv, id, pr, tl, sp, ct, am, dp, af, fl, gf, sf, ad, sb, ew };
