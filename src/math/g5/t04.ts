// Math mode M9, Grade 5 Topic 4
// ==== Topic 4: Use Models and Strategies to Multiply Decimals. Grade 4 never multiplies a decimal, and Grade 5 Topic 1
// moves the point of a whole number or a decimal one place at a time. Topic 4 is Common Core 5.NBT.A.2 (the point and
// powers of ten, with exponents) and 5.NBT.B.7 (multiply decimals to hundredths with models, place-value strategies and
// properties; Topic 4 goes on to thousandths): decimals times 10, 100, 1,000 and 10ⁿ (which mistake, missing factors and
// powers), estimates (round to whole numbers and tens, between which two products, more or less, which answer is
// reasonable), decimal squares and blocks (groups of hundredths, regrouping tenths and wholes), area models (a decimal
// times a two-digit number, then a decimal times a decimal, read backward and checked), the standard algorithm with
// one-, two- and three-digit factors (missing digits, which mistake), the Distributive Property (split and compensate),
// grids (tenths times tenths, the green overlap, a factor greater than 1 on two squares), two decimals to hundredths and
// thousandths (cross parts left out, places counted), the Associative and Commutative Properties, where the point goes
// (from a whole-number product, by an estimate, greater or less than a factor), money, and word problems: one and more
// steps, times as many, how much more, change and money left. 4.4.3 has distance, weight and liquid volume in Metric
// (kilometers, kilograms, liters) and US (miles, pounds, gallons), each with its own numbers; the rest is money, hours
// and counts. The introductions are in intro04.ts, the extra hard questions and the new third ones in extra04.ts, and what all of them
// share in dec04.ts. Decimals are [n, p]: the whole number n with p places after the point (3.45 is [345, 2]).
import { type GkChapter, int, pick, type Rnd, shuffled } from "../gk";
import type { IntroPart, Level, Question } from "../course";
import type { CountPic } from "../../render/art-count";
import { own, ownOne } from "../intro";
import { type Dn, type DC, nm, F, pl, W, mul, add, sub, sh, fl, fr, R1, R10, dd, md, T, mx, cents, M, mm, two, thing, noCarry, carryFirst, dq as dq0, mq, money as money0, s, how, howM, sAdd, sNC, sCF, s2, sX, cat as cat0, goods, sP, s3 } from "./dec04";
import { EXTRA4, EXTRA4_US, THIRD4 } from "./extra04";
import { INTRO4, INTRO4_US } from "./intro04";
import { by, C, cm, form, type Gen, mute, nq, P as E, Q6, re, type TCand, tq, who, X } from "./shared";

let US = false;
/** A decimal answer. When it is a round whole number, a plain mistake is a round number, too: 340 or 360 for 350, not 351. */
const dq = (level: Level, question: string, ans: Dn, cands: DC[], why: string, extra: Partial<Question> = {}, near = true) => {
  const n = nm(ans)[0], u = 10 ** (String(n).length - String(n).replace(/0+$/, "").length), round = near && whole(ans) && u > 1;
  return dq0(level, question, ans, round ? [...cands, ...[1, -1, 2, -2, 3].map((k): DC => [W(n + k * u), `That is ${cm(Math.abs(k) * u)} too ${k > 0 ? "much" : "little"}.`])] : cands, why, extra, near);
};
const whole = (d: Dn) => nm(d)[1] === 0;
const cat = (level: Level, question: string, opts: string[], k: number, gives: string[], why: string) => cat0(level, question, opts, k, gives, why, "The result is wrong: work it out again.");
/** whole dollars, also in "That is $3 too much" */
const money = (q: Question): Question => { const m = money0(q); return { ...m, wrong: m.wrong.map((w) => ({ ...w, text: w.text.replace(/^That is (\d+) too/, "That is $$$1 too") })) }; };

// ======================= 4.1.1 multiply a decimal by a power of ten: with exponents =======================
const peStd: Gen = (rnd, level) => {
  const a = dd(rnd, 1, 9.99, 2), k = int(rnd, 2, 3), A = sh(a, k);
  return dq(level, form(rnd, `What is ${F(a)} ${X} ${E(k)}?`, `Write the product in standard form: ${F(a)} ${X} ${E(k)}. What is it?`), A,
    [[mul(a, W(10 * k)), `${E(k)} is not 10 ${X} ${k}.`], [sh(a, k - 1), "The point moved one place too few."], [sh(a, k + 1), "The point moved one place too many."], [sh(a, -k), "The point moved the wrong way: multiplying by a power of ten makes a number greater."]],
    `${E(k)} = ${cm(10 ** k)}, so the point moves ${k} places to the right: ${F(A)}.`);
};
const peZeros: Gen = (rnd, level) => {
  const a = dd(rnd, 1.1, 9.9, 1), k = int(rnd, 2, 4), A = sh(a, k);
  return dq(level, form(rnd, `Find the value of ${F(a)} ${X} ${E(k)}.`, `What is the value of ${F(a)} ${X} ${E(k)}?`), A,
    [[`${F(a)}${"0".repeat(k)}`, "Zeros were written after the digits, so the number did not change: the point must move."], [sh(a, k - 1), "The point moved one place too few."], [sh(a, k + 1), "The point moved one place too many."], [mul(a, W(10 * k)), `${E(k)} is not 10 ${X} ${k}.`]],
    `${E(k)} moves the point ${k} places to the right; write zeros where there are no digits: ${F(A)}.`);
};
const peExp: Gen = (rnd, level) => {
  const a = dd(rnd, 0.1, 99.99, pick(rnd, [2, 3])), k = int(rnd, 2, 5), A = sh(a, k), z = pl(A) ? 0 : String(A[0]).length - String(A[0]).replace(/0+$/, "").length;
  const c: TCand[] = [[E(k - 1), "The point moves one place too few with it."], [E(k + 1), "The point moves one place too many with it."], ...(z && z !== k ? [[E(z), "That counts the zeros of the product, not the places the point moved."] as TCand] : []), [E(k + 2), "The point moves two places too many with it."]];
  return tq(level, form(rnd, `What power of ten makes this true? ${F(a)} ${X} ___ = ${F(A)}`, `Which power of ten goes in the blank? ${F(A)} = ${F(a)} ${X} ___`), E(k), c,
    `The point moved ${k} places to the right, from ${F(a)} to ${F(A)}: ${E(k)}.`);
};
const peSame: Gen = (rnd, level) => {
  const a = dd(rnd, 0.1, 99.9, pick(rnd, [1, 2])), k = int(rnd, 2, 5);
  return tq(level, form(rnd, `Which is the same as ${F(a)} ${X} ${E(k)}?`, `${F(a)} ${X} ${E(k)}: which is the same as this?`), `${F(a)} ${X} ${cm(10 ** k)}`,
    [[`${F(a)} ${X} ${10 * k}`, `${E(k)} is not 10 ${X} ${k}.`], [`${F(a)} ${X} ${cm(10 ** (k - 1))}`, `${cm(10 ** (k - 1))} is 10 to the power ${k - 1}.`], [`${F(a)} ${X} ${k}`, "The exponent is not a factor: it tells how many tens are multiplied."]],
    `${E(k)} is ${k} tens multiplied: ${cm(10 ** k)}.`);
};
const peBig: Gen = (rnd, level) => {
  const a = dd(rnd, 0.101, 0.999, 3), k = int(rnd, 4, 6), A = sh(a, k);
  return dq(level, form(rnd, `What is ${F(a)} ${X} ${E(k)}?`, `Write the product in standard form: ${F(a)} ${X} ${E(k)}. What is it?`), A,
    [[sh(a, 3), `That moves the point only 3 places; ${E(k)} moves it ${k}.`], [sh(a, k - 1), "The point moved one place too few."], [sh(a, k + 1), "The point moved one place too many."], [mul(a, W(10 * k)), `${E(k)} is not 10 ${X} ${k}.`]],
    `${E(k)} moves the point ${k} places to the right; write zeros where there are no digits: ${F(A)}.`);
};
const peSum: Gen = (rnd, level) => {
  const a = dd(rnd, 1.1, 9.9, 1), b = dd(rnd, 1.1, 9.9, 1), i = int(rnd, 3, 4), j = int(rnd, 1, i - 1), A = sh(a, i), B = sh(b, j), S = add(A, B);
  return dq(level, form(rnd, `What is ${F(a)} ${X} ${E(i)} + ${F(b)} ${X} ${E(j)}?`, `Write in standard form: ${F(a)} ${X} ${E(i)} + ${F(b)} ${X} ${E(j)}. What is it?`), S,
    [[add(sh(a, i - 1), sh(b, j - 1)), "Each point moved one place too few."], [add(sh(a, j), sh(b, i)), "The exponents were swapped."], [add(A, sh(b, j - 1)), `${F(b)} ${X} ${E(j)} moved one place too few.`], [add(sh(a, i + 1), sh(b, j + 1)), "Each point moved one place too many."]],
    `${F(a)} ${X} ${E(i)} = ${F(A)} and ${F(b)} ${X} ${E(j)} = ${F(B)}; ${F(A)} + ${F(B)} = ${F(S)}.`);
};

// ======================= 4.1.2 multiply a decimal by a power of ten =======================
const ptOne: Gen = (rnd, level) => {
  const a = dd(rnd, 1.01, 99.99, 2), k = int(rnd, 1, 3), A = sh(a, k);
  return dq(level, form(rnd, `What is ${F(a)} ${X} ${cm(10 ** k)}?`, `Multiply: ${F(a)} ${X} ${cm(10 ** k)}. What is the product?`), A,
    [[`${F(a)}${"0".repeat(k)}`, "Zeros were written after the digits, so the number did not change."], [sh(a, k - 1), "The point moved one place too few."], [sh(a, k + 1), "The point moved one place too many."], [sh(a, -k), "The point moved the wrong way."]],
    `${cm(10 ** k)} has ${k} zero${s(k)}, so the point moves ${k} place${s(k)} to the right: ${F(A)}.`);
};
const ptMoney: Gen = (rnd, level) => {
  const a = md(rnd, 0.25, 5.95), k = int(rnd, 1, 3), [o, m] = thing(rnd, a), P = sh(a, k);
  return mq(level, form(rnd, `One ${o} costs ${M(a)}. How much do ${cm(10 ** k)} ${m} cost?`, `A store buys ${cm(10 ** k)} ${m} at ${M(a)} each. How much does the store pay?`), P,
    [[sh(a, k - 1), "The point moved one place too few."], [sh(a, k + 1), "The point moved one place too many."], [a, "That is the price of one."]],
    `${M(a)} ${X} ${cm(10 ** k)}: the point moves ${k} place${s(k)} to the right, ${M(P)}.`);
};
const ptChain: Gen = (rnd, level) => {
  const a = dd(rnd, 0.01, 9.99, pick(rnd, [2, 3])), j = int(rnd, 1, 2), A = sh(a, j + 1);
  return dq(level, form(rnd, `What is ${F(a)} ${X} 10 ${X} ${cm(10 ** j)}?`, `Multiply: ${F(a)} ${X} 10 ${X} ${cm(10 ** j)}. What is the product?`), A,
    [[sh(a, j), "That leaves out the factor 10."], [mul(a, W(10 + 10 ** j)), `That adds 10 and ${cm(10 ** j)}; multiply by both.`], [sh(a, j + 2), "The point moved one place too many."]],
    `${F(a)} ${X} 10 = ${F(sh(a, 1))}, and ${F(sh(a, 1))} ${X} ${cm(10 ** j)} = ${F(A)}: the point moves ${j + 1} places in all.`);
};
const ptWhich: Gen = (rnd, level) => {
  const t = rnd() < 0.5, A = t ? dd(rnd, 10.1, 99.9, 1) : dd(rnd, 101, 999, 0), k = t ? 1 : 2, f = (d: Dn, p: number) => `${F(d)} ${X} ${cm(10 ** p)}`;
  return tq(level, form(rnd, `Which product is ${F(A)}?`, `Which multiplication has a product of ${F(A)}?`), f(sh(A, -k), k),
    shuffled(rnd, [[f(sh(A, -k + 1), k), `That is ${F(sh(A, 1))}.`], [f(sh(A, -k - 1), k), `That is ${F(sh(A, -1))}.`], [f(sh(A, -k), k + 2), `That is ${F(sh(A, 2))}.`]] as TCand[]),
    `${F(sh(A, -k))} ${X} ${cm(10 ** k)}: the point moves ${k} place${s(k)} to the right, ${F(A)}.`);
};
const ptPattern: Gen = (rnd, level) => {
  const a = dd(rnd, 0.011, 0.099, 3), k = int(rnd, 4, 5), A = sh(a, k);
  return dq(level, `${F(a)} ${X} 10 = ${F(sh(a, 1))} and ${F(a)} ${X} 100 = ${F(sh(a, 2))}. What is ${F(a)} ${X} ${cm(10 ** k)}?`, A,
    [[sh(a, 3), `That is ${F(a)} ${X} 1,000.`], [sh(a, k - 1), "The point moved one place too few."], [sh(a, k + 1), "The point moved one place too many."], [`${F(a)}${"0".repeat(k)}`, "Zeros were written after the digits, so the number did not change."]],
    `Each zero of ${cm(10 ** k)} moves the point one more place: ${F(A)}.`);
};
const ERR_PT = ["The point moved the wrong way", "The point moved one place too few", "Zeros were written after the digits", "The point moved one place too many"];
const ptErr: Gen = (rnd, level) => {
  const a = dd(rnd, 1.01, 9.99, 2), k = int(rnd, 2, 3), N = who(rnd), gives = [F(sh(a, -k)), F(sh(a, k - 1)), `${F(a)}${"0".repeat(k)}`, F(sh(a, k + 1))], c = int(rnd, 0, 3);
  return tq(level, `${N} wrote ${F(a)} ${X} ${cm(10 ** k)} = ${gives[c]}. What mistake did ${N} make?`, ERR_PT[c],
    ERR_PT.map((o, i): TCand => [o, `That mistake would give ${gives[i]}.`]).filter((_, i) => i !== c), `The product is ${F(sh(a, k))}: the point moves ${k} places to the right.`);
};

// ======================= 4.1.3 find the missing number =======================
const pmFactor: Gen = (rnd, level) => {
  const k = int(rnd, 1, 2), x = dd(rnd, 0.01, 9.99, pick(rnd, k === 2 ? [1, 2] : [2, 3])), A = sh(x, k);
  return dq(level, form(rnd, `What number makes this true? ___ ${X} ${cm(10 ** k)} = ${F(A)}`, `Find the missing factor: ${F(A)} = ___ ${X} ${cm(10 ** k)}`), x,
    [[sh(A, k), "That multiplies again: the missing factor is less than the product."], [sh(x, 1), "The point is one place too far to the right."], [sh(x, -1), "The point is one place too far to the left."]],
    `${F(x)} ${X} ${cm(10 ** k)} = ${F(A)}: going back, the point moves ${k} place${s(k)} to the left.`);
};
const pmPow: Gen = (rnd, level) => {
  const a = dd(rnd, 0.11, 9.99, 2), k = int(rnd, 2, 4), A = sh(a, k);
  return nq(level, form(rnd, `What number makes this true? ${F(a)} ${X} ___ = ${F(A)}`, `Find the missing factor: ${F(A)} = ${F(a)} ${X} ___`), 10 ** k,
    [[10 ** (k - 1), "That moves the point one place too few."], [10 ** (k + 1), "That moves the point one place too many."], [10 ** (k - 2), "That moves the point two places too few."], [10 ** (k + 2), "That moves the point two places too many."]],
    `The point moved ${k} places to the right, from ${F(a)} to ${F(A)}: ${F(a)} ${X} ${cm(10 ** k)} = ${F(A)}.`);
};
const pmBoth: Gen = (rnd, level) => {
  const a = dd(rnd, 0.11, 9.99, 2), j = int(rnd, 2, 3), x = sh(a, j - 1);
  return dq(level, form(rnd, `What number makes this true? ___ ${X} 10 = ${mx(a, W(10 ** j))}`, `Find the missing number: ${mx(a, W(10 ** j))} = ___ ${X} 10`), x,
    [[sh(a, j), `That is ${mx(a, W(10 ** j))} itself; the blank times 10 must make it.`], [sh(a, j + 1), "That multiplies by 10 again."], [sh(a, j - 2), "The point is one place too far to the left."]],
    `${mx(a, W(10 ** j))} = ${F(sh(a, j))}, and ${F(x)} ${X} 10 = ${F(sh(a, j))}.`);
};
const pmExp: Gen = (rnd, level) => {
  const a = dd(rnd, 0.11, 9.99, 2), i = int(rnd, 3, 4), j = int(rnd, 1, i - 1), x = sh(a, i - j);
  return dq(level, form(rnd, `What number makes this true? ${F(a)} ${X} ${E(i)} = ___ ${X} ${E(j)}`, `Find the missing number: ___ ${X} ${E(j)} = ${F(a)} ${X} ${E(i)}`), x,
    [[sh(a, i), `That is ${F(a)} ${X} ${E(i)} itself; the blank times ${E(j)} must make it.`], [sh(a, i + j), "That adds the exponents."], [sh(a, i - j + 1), "The point is one place too far to the right."], [sh(a, i - j - 1), "The point is one place too far to the left."]],
    `${F(a)} ${X} ${E(i)} = ${F(sh(a, i))}, and ${F(x)} ${X} ${E(j)} = ${F(sh(a, i))}.`);
};
const pmChain: Gen = (rnd, level) => {
  const a = dd(rnd, 0.01, 9.99, pick(rnd, [2, 3])), i = int(rnd, 1, 2), j = int(rnd, 1, 2), A = sh(a, i + j);
  return nq(level, form(rnd, `What number makes this true? ${mx(a, W(10 ** i))} ${X} ___ = ${F(A)}`, `Find the missing factor: ${F(A)} = ${mx(a, W(10 ** i))} ${X} ___`), 10 ** j,
    [[10 ** (i + j), `That is the whole change; ${cm(10 ** i)} already moved the point ${i} place${s(i)}.`], [10 ** (j + 1), "That moves the point one place too many."], [10 ** (j - 1), "That moves the point one place too few."], [10 ** (j + 2), "That moves the point two places too many."]],
    `${mx(a, W(10 ** i))} = ${F(sh(a, i))}, and ${F(sh(a, i))} ${X} ${cm(10 ** j)} = ${F(A)}.`);
};
const pmMix: Gen = (rnd, level) => {
  const x = dd(rnd, 0.01, 0.99, 2), i = int(rnd, 1, 2), d = int(rnd, 1, 2), j = i + d, L = sh(x, d);
  return dq(level, form(rnd, `What number makes this true? ${F(L)} ${X} ${E(i)} = ___ ${X} ${cm(10 ** j)}`, `Find the missing number: ___ ${X} ${cm(10 ** j)} = ${F(L)} ${X} ${E(i)}`), x,
    [[sh(L, i), `That is ${F(L)} ${X} ${E(i)} itself; the blank times ${cm(10 ** j)} must make it.`], [sh(x, 1), "The point is one place too far to the right."], [sh(x, -1), "The point is one place too far to the left."], [L, `That leaves the point of ${F(L)} where it was.`]],
    `${F(L)} ${X} ${E(i)} = ${F(sh(L, i))}, and ${F(x)} ${X} ${cm(10 ** j)} = ${F(sh(L, i))}.`);
};

// ======================= 4.2.1 estimate products of whole numbers and decimals =======================
const other1 = (a: Dn) => (R1(a) === fl(a) ? fl(a) + 1 : fl(a));
const esRound: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), a = dd(rnd, 2.1, 9.9, 1), r = R1(a);
  return nq(level, form(rnd, `Estimate ${m} ${X} ${F(a)} by rounding ${F(a)} to the nearest whole number. What is the estimate?`, `Round ${F(a)} to the nearest whole number to estimate ${F(a)} ${X} ${m}. What is the estimate?`), m * r,
    [[m * other1(a), `That rounds ${F(a)} the wrong way: it rounds to ${r}.`], [m + r, "That adds instead of multiplying."], [m * (r + 1), `${F(a)} rounds to ${r}.`]],
    `${F(a)} rounds to ${r}, and ${m} ${X} ${r} = ${m * r}.`, m);
};
const N0 = who;
const esTwo: Gen = (rnd, level) => {
  const b = re(() => { const b = int(rnd, 12, 89); return b % 10 && b % 10 !== 5 ? b : undefined; }), a = dd(rnd, 2.1, 9.9, 1), r = R1(a), t = R10(b), t2 = t === b - (b % 10) ? t + 10 : t - 10;
  return nq(level, form(rnd, `Estimate ${b} ${X} ${F(a)}: round ${b} to the nearest ten and ${F(a)} to the nearest whole number. What is the estimate?`, `To estimate ${F(a)} ${X} ${b}, ${N0(rnd)} rounds ${F(a)} to the nearest whole number and ${b} to the nearest ten. What is the estimate?`), t * r,
    [[t * other1(a), `That rounds ${F(a)} the wrong way.`], [t2 * r, `That rounds ${b} the wrong way.`], [b * r, `That rounds only ${F(a)}.`], [t + r, "That adds instead of multiplying."]],
    `${b} rounds to ${t} and ${F(a)} to ${r}: ${t} ${X} ${r} = ${cm(t * r)}.`, 10);
};
const esCost: Gen = (rnd, level) => {
  const a = re(() => { const a = md(rnd, 3.05, 19.95); return (a[0] * 10 ** (2 - a[1])) % 100 !== 50 ? a : undefined; }), m = int(rnd, 3, 9), r = R1(a), [o, ms] = goods(rnd, a), N = who(rnd);
  return money(nq(level, form(rnd, `A ${o} costs ${M(a)}. About how much do ${m} ${ms} cost? Round the price to the nearest dollar.`, `${N} buys ${m} ${ms} at ${M(a)} each. Round the price to the nearest dollar: about how much does ${N} spend?`), m * r,
    [[m * other1(a), `That rounds ${M(a)} the wrong way: it rounds to $${r}.`], [m + r, "That adds instead of multiplying."], [m * (r + 1), `${M(a)} rounds to $${r}.`]],
    `${M(a)} rounds to $${r}, and ${m} ${X} $${r} = $${m * r}.`, m));
};
const esBetween: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), a = dd(rnd, 2.1, 9.9, 1), f = fl(a), p = (x: number, y: number) => `${x} and ${y}`;
  return tq(level, form(rnd, `${m} ${X} ${F(a)} is between which two numbers?`, `Between which two numbers is ${m} ${X} ${F(a)}?`), p(m * f, m * (f + 1)),
    shuffled(rnd, [[p(m * (f - 1), m * f), `${m} ${X} ${f - 1} and ${m} ${X} ${f} are both too small.`], [p(m * (f + 1), m * (f + 2)), `${m} ${X} ${f + 1} and ${m} ${X} ${f + 2} are both too big.`], [p(f, f + 1), `Those are the whole numbers around ${F(a)}, not around the product.`]] as TCand[]),
    `${F(a)} is between ${f} and ${f + 1}, so ${m} ${X} ${F(a)} is between ${m} ${X} ${f} = ${m * f} and ${m} ${X} ${f + 1} = ${m * (f + 1)}.`);
};
const MORE = ["More: both factors were rounded up", "Less: both factors were rounded down", "More: both factors were rounded down", "Less: both factors were rounded up"];
const esMore: Gen = (rnd, level) => {
  const up = rnd() < 0.5, N = who(rnd);
  const [a, b] = re((): [Dn, number] | undefined => { const a = dd(rnd, 2.1, 9.9, 1), b = int(rnd, 12, 89); return b % 10 && b % 10 !== 5 && (R1(a) > a[0] / 10) === up && (R10(b) > b) === up ? [a, b] : undefined; });
  return tq(level, `${N} estimates ${b} ${X} ${F(a)} as ${R10(b)} ${X} ${R1(a)}. Is the estimate more or less than the exact product?`, MORE[up ? 0 : 1],
    MORE.filter((_, i) => i !== (up ? 0 : 1)).map((o): TCand => [o, o.startsWith("More") === up ? `The reason is wrong: look at how ${b} and ${F(a)} were rounded.` : "Look at which way each factor was rounded."]),
    `${b} was rounded ${up ? "up" : "down"} to ${R10(b)} and ${F(a)} ${up ? "up" : "down"} to ${R1(a)}, so the estimate ${cm(R10(b) * R1(a))} is ${up ? "more" : "less"} than the product.`);
};
const esReason: Gen = (rnd, level) => {
  const b = int(rnd, 12, 89), a = dd(rnd, 1.01, 9.99, 2), P = mul(W(b), a), e = R10(b) * R1(a);
  return dq(level, form(rnd, `Which product is reasonable for ${b} ${X} ${F(a)}? Estimate first.`, `Estimate first: which product is reasonable for ${F(a)} ${X} ${b}?`), P,
    [[sh(P, 1), `That is about 10 times too great: the estimate is ${cm(e)}.`], [sh(P, -1), `That is about 10 times too small: the estimate is ${cm(e)}.`], [sh(P, 2), `That is about 100 times too great: the estimate is ${cm(e)}.`], [sh(P, -2), `That is about 100 times too small: the estimate is ${cm(e)}.`]],
    `${b} ${X} ${F(a)} is about ${R10(b)} ${X} ${R1(a)} = ${cm(e)}, and ${F(P)} is close to it.`, {}, false);
};

// ======================= 4.3.1 multiply a decimal by a one-digit whole number using blocks =======================
const sq = (m: number, a: Dn): CountPic => ({ kind: "dgrid", n: 100, ks: Array(m).fill(nm(a)[0] * 10 ** (2 - pl(a))) });
const hund = (rnd: Rnd, lo: number, hi: number) => re((): Dn | undefined => { const n = int(rnd, lo, hi); return n % 10 ? [n, 2] : undefined; });
const tw = (a: Dn, m: number): DC => { const n = nm(a)[0] * 10 ** (2 - pl(a)), t = Math.floor(n / 10), h = n % 10; return [add(W(m * t), [m * h, 2]), `That reads ${m * t} tenths as ${m * t} wholes: ${m * t} tenths is ${F(T(m * t))}.`]; };
const bkPic: Gen = (rnd, level) => {
  const m = int(rnd, 2, 3), a = hund(rnd, 13, 49), P = mul(W(m), a);
  return dq(level, form(rnd, `Each square is one whole. What is ${m} ${X} ${F(a)}?`, `Each square is one whole, and each shows ${F(a)}. What is ${m} ${X} ${F(a)}?`), P,
    [sNC(a, m), ...sP(P), sAdd(W(m), a)], `${m} groups of ${F(a)}: ${how(W(m), a)}`, { pic: sq(m, a) });
};
const bkWhich: Gen = (rnd, level) => {
  const m = int(rnd, 2, 4), a = hund(rnd, 11, 89);
  return tq(level, form(rnd, "Each square is one whole. Which multiplication does the picture show?", "Each square is one whole. Which multiplication is shown?"), `${m} ${X} ${F(a)}`,
    shuffled(rnd, [[`${m} ${X} ${F(sh(a, 1))}`, `Each shaded part is less than one whole: ${F(a)}.`], [`${m} + ${F(a)}`, "Equal groups are multiplied, not added."], [`${m + 1} ${X} ${F(a)}`, `Count the squares again: there are ${m}.`]] as TCand[]),
    `${m} squares, each with ${F(a)} shaded: ${m} ${X} ${F(a)}.`, { pic: sq(m, a) });
};
const bkCross: Gen = (rnd, level) => {
  const m = int(rnd, 3, 4), a = re(() => { const a = hund(rnd, 26, 74); return m * a[0] > 100 ? a : undefined; }), P = mul(W(m), a);
  return dq(level, form(rnd, `Each square is one whole. Use the picture: what is ${m} ${X} ${F(a)}?`, `Each square is one whole. Regroup the shaded parts: what is ${m} ${X} ${F(a)}?`), P,
    [tw(a, m), sNC(a, m), ...sP(P), sAdd(W(m), a)], `${m} groups of ${F(a)} make more than one whole: ${how(W(m), a)}`, { pic: sq(m, a) });
};
const bkCount: Gen = (rnd, level) => {
  const [m, t, h] = re((): number[] | undefined => { const m = int(rnd, 3, 6), t = int(rnd, 2, 8), h = int(rnd, 2, 9); return m * t >= 10 && m * h >= 10 ? [m, t, h] : undefined; }), a: Dn = [10 * t + h, 2], P = mul(W(m), a);
  return dq(level, form(rnd, `Rods show tenths and small cubes show hundredths. ${m} groups each have ${t} rods and ${h} small cubes. What number do the blocks show in all?`, `${m} groups each have ${t} rods and ${h} small cubes. A rod is one tenth and a small cube is one hundredth. What number do the blocks show in all?`), P,
    [tw(a, m), [a, "That is one group only."], sNC(a, m), ...sP(P)],
    `${m * t} tenths and ${m * h} hundredths, regrouped: ${F(T(m * t))} + ${F([m * h, 2])} = ${F(P)}.`);
};
const bkGroups: Gen = (rnd, level) => {
  const m = int(rnd, 4, 9), a = hund(rnd, 11, 99), P = mul(W(m), a), g = (k: number) => `${k} groups of ${F(a)} make ${F(mul(W(k), a))}.`;
  return nq(level, form(rnd, `Some groups of ${F(a)} make ${F(P)} with blocks. How many groups are there?`, `How many groups of ${F(a)} are needed to show ${F(P)} with blocks?`), m,
    [[m + 1, g(m + 1)], [m - 1, g(m - 1)], [m + 2, g(m + 2)], [m - 2, g(m - 2)]], `${m} ${X} ${F(a)} = ${F(P)}.`);
};
const bkNo: Gen = (rnd, level) => {
  const m = int(rnd, 6, 9), a = re(() => { const a = dd(rnd, 1.11, 4.99, 2); return noCarry(a[0], m) !== a[0] * m ? a : undefined; }), P = mul(W(m), a);
  return dq(level, form(rnd, `Flats are wholes, rods are tenths and small cubes are hundredths. What is ${m} ${X} ${F(a)}?`, `Think of flats, rods and small cubes: what is ${m} ${X} ${F(a)}?`), P,
    [sNC(a, m), sCF(a, m), ...sP(P), sAdd(W(m), a)], how(W(m), a));
};

// ======================= area models: 4.3.2 (a two-digit number times a decimal) and 4.6.2 (two decimals) =======================
type AM = { A: Dn; B: Dn; left: Dn[]; top: Dn[] };
const vv = (d: Dn) => Math.round((d[0] / 10 ** d[1]) * 1000) / 1000;
const amPic = (m: AM, show: (Dn | null)[], o: { askTop?: number } = {}): CountPic => ({ kind: "amodel", top: m.top.map(vv), side: vv(m.A), show: show.map((d) => (d ? vv(d) : null)), wide: true, left: m.left.map(vv), ...o });
const parts = (m: AM) => m.left.flatMap((l) => m.top.map((t) => mul(l, t)));
const split = (d: Dn): Dn[] => (pl(d) === 2 && fl(d) === 0 ? [T(Math.floor(d[0] / 10)), [d[0] % 10, 2]] : [W(fl(d)), fr(d)]);
const AM43 = (rnd: Rnd, hard: boolean): AM => {
  const b = re(() => { const b = int(rnd, 12, 49); return b % 10 ? b : undefined; }), B = hard ? re(() => { const d = dd(rnd, 0.11, 0.99, 2); return Math.floor(d[0] / 10) ? d : undefined; }) : dd(rnd, 1.1, 9.9, 1);
  return { A: W(b), B, left: [W(b - (b % 10)), W(b % 10)], top: split(B) };
};
const AM46 = (rnd: Rnd): AM => { const A = dd(rnd, 2.1, 9.9, 1), B = dd(rnd, 1.1, 9.9, 1); return { A, B, left: split(A), top: split(B) }; };
type MK = (rnd: Rnd, hard: boolean) => AM;
const sumOf = (l: Dn[]) => l.reduce((t, d) => add(t, d), W(0));
const amProd = (mk: MK): Gen => (rnd, level) => {
  const m = mk(rnd, false), p = parts(m), P = mul(m.A, m.B);
  return dq(level, form(rnd, `The area model shows ${mx(m.A, m.B)}. What is the product?`, `Add the parts of the area model for ${mx(m.A, m.B)}. What is the product?`), P,
    [[add(p[0], p[1]), "That is only the top row: add the bottom row too."], [sumOf(p.slice(0, 3)), `That leaves out the part ${F(p[3])}.`], ...sP(P)],
    `${p.map(F).join(" + ")} = ${F(P)}.`, { pic: amPic(m, p) });
};
const amPart = (mk: MK): Gen => (rnd, level) => {
  const m = mk(rnd, true), p = parts(m), i = int(rnd, 0, 3), r = Math.floor(i / 2), c = i % 2;
  return dq(level, form(rnd, `The area model shows ${mx(m.A, m.B)}. What number goes in the part with the question mark?`, `What number belongs in the part with the question mark of this area model for ${mx(m.A, m.B)}?`), p[i],
    [...sP(p[i]), [add(m.left[r], m.top[c]), "That adds the side and the top; multiply them."]],
    `${mx(m.left[r], m.top[c])} = ${F(p[i])}.`, { pic: amPic(m, p.map((d, k) => (k === i ? null : d))) });
};
const amWhich = (mk: MK): Gen => (rnd, level) => {
  const m = mk(rnd, true), p = parts(m);
  return tq(level, form(rnd, "Which multiplication does the area model show?", "This area model is for which multiplication?"), mx(m.A, m.B),
    shuffled(rnd, [[mx(m.left[0], m.B), `That uses only ${F(m.left[0])} at the side.`], [mx(m.A, m.top[0]), `That leaves out ${F(m.top[1])} on top.`], [mx(m.A, sh(m.B, -1)), `The top numbers add to ${F(m.B)}.`]] as TCand[]),
    `The side is ${m.left.map(F).join(" + ")} = ${F(m.A)} and the top is ${m.top.map(F).join(" + ")} = ${F(m.B)}.`, { pic: amPic(m, p) });
};
const amTop = (mk: MK): Gen => (rnd, level) => {
  const m = mk(rnd, true), p = parts(m);
  return dq(level, form(rnd, "What number is missing on top of the area model?", "One number on top of the area model is hidden. What is it?"), m.top[1],
    [[p[1], "That is the part's product, not the number on top."], ...sP(m.top[1])],
    `${F(m.left[0])} ${X} ___ = ${F(p[1])}, and ${mx(m.left[0], m.top[1])} = ${F(p[1])}.`, { pic: amPic(m, p, { askTop: 1 }) });
};
const amWrong = (mk: MK): Gen => (rnd, level) => re(() => {
  const m = mk(rnd, true), p = parts(m), i = int(rnd, 0, 3), bad = sh(p[i], rnd() < 0.5 ? 1 : -1), show = p.map((d, k) => (k === i ? bad : d)), o = show.map(F);
  if (new Set(o).size < 4) return undefined;
  return tq(level, form(rnd, `One part of the area model for ${mx(m.A, m.B)} is wrong. Which one?`, `Which part of this area model for ${mx(m.A, m.B)} has a mistake?`), F(bad),
    o.filter((_, k) => k !== i).map((x): TCand => [x, `${x} is right.`]), `${mx(m.left[Math.floor(i / 2)], m.top[i % 2])} = ${F(p[i])}, not ${F(bad)}.`, { pic: amPic(m, show) });
});

// ======================= 4.3.2 area models: a decimal times a two-digit number =======================
const arNo: Gen = (rnd, level) => {
  const b = re(() => { const b = int(rnd, 21, 89); return b % 10 ? b : undefined; }), a = dd(rnd, 1.1, 9.9, 1), P = mul(W(b), a);
  return dq(level, form(rnd, `What is ${b} ${X} ${F(a)}? Use partial products.`, `Use partial products: what is ${b} ${X} ${F(a)}?`), P,
    [...s2(a, b), ...sP(P)], `${mx(W(b - (b % 10)), a)} = ${F(mul(W(b - (b % 10)), a))} and ${mx(W(b % 10), a)} = ${F(mul(W(b % 10), a))}; they add to ${F(P)}.`);
};

// ======================= 4.4.1 multiply a decimal by a one-digit whole number =======================
const regroups = (a: Dn, m: number) => noCarry(nm(a)[0], m) !== nm(a)[0] * m && carryFirst(nm(a)[0], m) !== nm(a)[0] * m;
const m1Gen = (lo: number, hi: number, p: number, mlo = 3): Gen => (rnd, level) => {
  const m = int(rnd, mlo, 9), a = re(() => { const a = dd(rnd, lo, hi, p); return regroups(a, m) ? a : undefined; }), P = mul(W(m), a);
  return dq(level, form(rnd, `What is ${m} ${X} ${F(a)}?`, `Multiply: ${F(a)} ${X} ${m}. What is the product?`), P, [sNC(a, m), sCF(a, m), ...sP(P), sAdd(W(m), a)], how(W(m), a));
};
const m1Box: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), a = dd(rnd, 1.01, 9.99, 2), i = int(rnd, 1, 2), t = F(a), at = t.length - i, d = Number(t[at]), P = mul(W(m), a), box = t.slice(0, at) + "□" + t.slice(at + 1);
  const os = shuffled(rnd, [d - 3, d - 2, d - 1, d + 1, d + 2, d + 3].filter((x) => x >= 0 && x <= 9)).slice(0, 3);
  const with_ = (o: number) => mul(W(m), [Number((t.slice(0, at) + o + t.slice(at + 1)).replace(/[.,]/g, "")), 2]);
  return tq(level, form(rnd, `What digit goes in the box? ${m} ${X} ${box} = ${F(P)}`, `Find the missing digit: ${m} ${X} ${box} = ${F(P)}`), String(d),
    os.map((o): TCand => [String(o), `With ${o}, the product is ${F(with_(o))}, not ${F(P)}.`]), `${m} ${X} ${F(a)} = ${F(P)}.`);
};
const ERR1 = ["It is right", "The regrouped digits were not added", "The decimal point is in the wrong place", "A regrouped digit was added before multiplying"];
const m1Err: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), a = re(() => { const a = dd(rnd, 1.01, 9.99, 2); return regroups(a, m) && noCarry(a[0], m) !== carryFirst(a[0], m) ? a : undefined; }), P = mul(W(m), a), N = who(rnd);
  const g = [P, sNC(a, m)[0] as Dn, sh(P, 1), sCF(a, m)[0] as Dn].map(F), c = int(rnd, 0, 3);
  if (new Set(g).size < 4) return m1Err(rnd, level);
  return cat(level, `${N} worked out ${m} ${X} ${F(a)} and got ${g[c]}. Which is true?`, ERR1, c, g, how(W(m), a));
};

// ======================= 4.4.2 multiply a decimal by a multi-digit whole number =======================
const two0 = (rnd: Rnd, lo = 12, hi = 49) => re(() => { const b = int(rnd, lo, hi); return b % 10 ? b : undefined; });
const mmTwo = (p: number, lo: number, hi: number): Gen => (rnd, level) => {
  const b = two0(rnd), a = dd(rnd, lo, hi, p), P = mul(W(b), a);
  return dq(level, form(rnd, `What is ${b} ${X} ${F(a)}?`, `Multiply: ${F(a)} ${X} ${b}. What is the product?`), P, [...s2(a, b), ...sP(P)], how(W(b), a));
};
const mmThree: Gen = (rnd, level) => {
  const b = two0(rnd, 101, 999), a = dd(rnd, 0.11, 9.99, 2), P = mul(W(b), a);
  return dq(level, form(rnd, `What is ${b} ${X} ${F(a)}?`, `Multiply: ${F(a)} ${X} ${b}. What is the product?`), P, [...s3(a, b), ...sP(P)], how(W(b), a));
};
const mmBig: Gen = (rnd, level) => {
  const b = two0(rnd, 101, 999), a = dd(rnd, 1.01, 9.99, 2), P = mul(W(b), a);
  return dq(level, form(rnd, `What is ${b} ${X} ${F(a)}?`, `Multiply: ${F(a)} ${X} ${b}. What is the product?`), P, [...s3(a, b), ...sP(P)], how(W(b), a));
};
const mmUse: Gen = (rnd, level) => {
  const b = two0(rnd, 12, 98), n = two0(rnd, 12, 98), p = int(rnd, 1, 2), a: Dn = [n, p], P = mul(W(b), a);
  return dq(level, form(rnd, `${b} ${X} ${n} = ${cm(b * n)}. Use it: what is ${b} ${X} ${F(a)}?`, `Use ${b} ${X} ${n} = ${cm(b * n)}: what is ${b} ${X} ${F(a)}?`), P,
    [...sP(P), [sh(P, 2), "The decimal point is two places too far to the right."], [sh(P, -2), "The decimal point is two places too far to the left."]],
    `${F(a)} is ${n} with ${p} decimal place${s(p)}, so the product ${cm(b * n)} gets ${p} decimal place${s(p)}: ${F(P)}.`);
};
const ERR2 = ["It is right", "The tens row is missing its zero", "The decimal point is in the wrong place", "Only the ones row was used"];
const mmErr: Gen = (rnd, level) => {
  const b = two0(rnd, 21, 89), a = dd(rnd, 1.1, 9.9, 1), P = mul(W(b), a), N = who(rnd), r = s2(a, b), g = [P, r[0][0] as Dn, sh(P, 1), r[1][0] as Dn].map(F), c = int(rnd, 0, 3);
  if (new Set(g).size < 4) return mmErr(rnd, level);
  return cat(level, `${N} worked out ${b} ${X} ${F(a)} and got ${g[c]}. Which is true?`, ERR2, c, g, how(W(b), a));
};

// ======================= 4.4.3 word problems (Metric and US) =======================
const UN = () => (US ? { d: "miles", m: "pounds", m1: "pound", l: "gallons" } : { d: "kilometers", m: "kilograms", m1: "kilogram", l: "liters" });
const wwOne: Gen = (rnd, level) => {
  const u = UN(), m = int(rnd, 3, 9), a = re(() => { const a = dd(rnd, 1.5, 9.9, 1); return regroups(a, m) ? a : undefined; }), N = who(rnd), P = mul(W(m), a);
  return dq(level, form(rnd, `${N} runs ${F(a)} ${u.d} each day. How many ${u.d} does ${N} run in ${m} days?`, `Each bag of rice weighs ${F(a)} ${u.m}. How many ${u.m} do ${m} bags weigh?`, `A fish tank holds ${F(a)} ${u.l} of water. How many ${u.l} do ${m} such tanks hold?`), P,
    [sNC(a, m), ...sP(P), sAdd(W(m), a)], how(W(m), a));
};
const wwCost: Gen = (rnd, level) => {
  const u = UN(), N = who(rnd), [p, q] = re((): [Dn, Dn] | undefined => { const p = md(rnd, 0.85, 5.95), q = dd(rnd, 1.5, 9.5, 1); return cents(mul(p, q)) ? [p, q] : undefined; }), P = mul(p, q);
  return mq(level, form(rnd, `Apples cost ${M(p)} per ${u.m1}. How much do ${F(q)} ${u.m} of apples cost?`, `Carrots cost ${M(p)} per ${u.m1}. ${N} buys ${F(q)} ${u.m}. How much does ${N} pay?`), P,
    [...sP(P), [mul(p, W(fl(q))), `That pays for ${fl(q)} ${u.m} only.`], sAdd(p, q)], howM(q, p));
};
const wwTwo: Gen = (rnd, level) => {
  const u = UN(), crate = rnd() < 0.5, k = int(rnd, 6, 16), a = dd(rnd, 0.5, 1.9, 1), m = int(rnd, 3, 9), P = mul(W(k * m), a);
  return dq(level, crate ? `A crate holds ${k} bottles of ${F(a)} ${u.l} each. How many ${u.l} are in ${m} crates?` : `A truck carries ${m} boxes. Each box has ${k} bags of ${F(a)} ${u.m}. How many ${u.m} does the truck carry?`, P,
    [[mul(W(k), a), `That is one ${crate ? "crate" : "box"} only.`], [W(k * m), `That counts the ${crate ? "bottles" : "bags"}: multiply by ${F(a)} too.`], ...sP(P)],
    `${k} ${X} ${m} = ${k * m}; ${how(W(k * m), a)}`);
};
const wwMore: Gen = (rnd, level) => {
  const u = UN(), [k1, a, k2, b] = re((): [number, Dn, number, Dn] | undefined => { const k1 = int(rnd, 12, 30), a = dd(rnd, 1.5, 9.5, 1), k2 = int(rnd, 6, k1 - 1), b = dd(rnd, 1.5, 9.5, 1); return mul(W(k1), a)[0] / 10 ** mul(W(k1), a)[1] > mul(W(k2), b)[0] / 10 ** mul(W(k2), b)[1] + 1 ? [k1, a, k2, b] : undefined; });
  const A = mul(W(k1), a), B = mul(W(k2), b), D = sub(A, B);
  return dq(level, form(rnd, `A truck carries ${k1} bags of ${F(a)} ${u.m} each. A van carries ${k2} bags of ${F(b)} ${u.m} each. How many more ${u.m} does the truck carry?`, `A truck carries ${k1} bags of ${F(a)} ${u.m} each, and a van carries ${k2} bags of ${F(b)} ${u.m} each. How many more ${u.m} does the truck carry than the van?`), D,
    [[add(A, B), "That adds; how much more is a difference."], [A, "That is the truck's load only."], ...sP(D)],
    `${mx(W(k1), a)} = ${F(A)} and ${mx(W(k2), b)} = ${F(B)}; ${F(A)} − ${F(B)} = ${F(D)}.`);
};
const wwLeft: Gen = (rnd, level) => {
  const u = UN(), N = who(rnd), [t, m, a] = re((): [Dn, number, Dn] | undefined => { const t = dd(rnd, 40.1, 95.9, 1), m = int(rnd, 3, 9), a = dd(rnd, 1.5, 4.9, 1), r = sub(t, mul(W(m), a)); return r[0] > 0 ? [t, m, a] : undefined; }), U = mul(W(m), a), L = sub(t, U);
  return dq(level, form(rnd, `A tank holds ${F(t)} ${u.l} of water. ${N} fills ${m} buckets with ${F(a)} ${u.l} each from it. How many ${u.l} are left in the tank?`, `A tank has ${F(t)} ${u.l} of water. ${N} fills ${m} buckets from the tank, ${F(a)} ${u.l} in each. How many ${u.l} are left?`), L,
    [[sub(t, a), "That takes away one bucket only."], [U, "That is the water used, not what is left."], [add(t, U), "That adds the water used."]],
    `${mx(W(m), a)} = ${F(U)}, and ${F(t)} − ${F(U)} = ${F(L)}.`);
};
const wwTimes: Gen = (rnd, level) => {
  const u = UN(), a = dd(rnd, 1.5, 9.5, 1), b = int(rnd, 12, 25), B = mul(W(b), a), D = mul(W(b - 1), a);
  return dq(level, form(rnd, `A small tank holds ${F(a)} ${u.l}. A big tank holds ${b} times as much. How many more ${u.l} does the big tank hold?`, `A small rock weighs ${F(a)} ${u.m}. A big rock weighs ${b} times as much. How many more ${u.m} does the big rock weigh?`), D,
    [[B, "That is the big one's amount; subtract the small one's."], [add(B, a), "That adds the small one's amount; subtract it."], ...sP(D)],
    `${mx(W(b), a)} = ${F(B)}, and ${F(B)} − ${F(a)} = ${F(D)}.`);
};

// ======================= 4.4.4 the Distributive Property =======================
const dSplit = (rnd: Rnd): Dn => dd(rnd, 2.1, 9.9, 1);
const dpSplit: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), a = dSplit(rnd), w = fl(a), f = fr(a);
  return dq(level, form(rnd, `What number makes this true? ${m} ${X} ${F(a)} = ${m} ${X} ${w} + ${m} ${X} ___`, `Find the missing number: ${m} ${X} ${F(a)} = ${m} ${X} ${w} + ${m} ${X} ___`), f,
    [[mul(W(m), f), `That is ${m} ${X} ${F(f)}, not the missing factor.`], [sh(f, 1), `${F(a)} is ${w} and ${F(f)}, not ${w} and ${F(sh(f, 1))}.`], [sh(f, -1), `The part after ${w} is ${F(f)}.`]],
    `${F(a)} = ${w} + ${F(f)}, so ${m} ${X} ${F(a)} = ${m} ${X} ${w} + ${m} ${X} ${F(f)}.`);
};
const dpProd: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), a = dSplit(rnd), w = fl(a), f = fr(a), P = mul(W(m), a);
  return dq(level, form(rnd, `Use ${m} ${X} (${w} + ${F(f)}): what is ${m} ${X} ${F(a)}?`, `Split ${F(a)} into ${w} + ${F(f)}. Then what is ${m} ${X} ${F(a)}?`), P,
    [[add(W(m * w), f), `That multiplies only ${w}; multiply ${F(f)} by ${m} too.`], [W(m * w), `That leaves out ${m} ${X} ${F(f)}.`], ...sP(P)],
    `${m} ${X} ${w} = ${m * w} and ${m} ${X} ${F(f)} = ${F(mul(W(m), f))}; ${m * w} + ${F(mul(W(m), f))} = ${F(P)}.`);
};
const dpWhich: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), a = dSplit(rnd), w = fl(a), f = fr(a);
  return tq(level, form(rnd, `Which expression is equal to ${m} ${X} ${F(a)}?`, `Which expression is equal to ${F(a)} ${X} ${m}?`), `${m} ${X} ${w} + ${m} ${X} ${F(f)}`,
    shuffled(rnd, [[`${m} ${X} ${w} + ${F(f)}`, `Multiply both parts by ${m}.`], [`${m} ${X} ${w} + ${m} ${X} ${f[0]}`, `The part after ${w} is ${F(f)}, not ${f[0]}.`], [`${m} ${X} ${w} ${X} ${F(f)}`, "The two parts are added, not multiplied."]] as TCand[]),
    `${F(a)} = ${w} + ${F(f)}, so ${m} ${X} ${F(a)} = ${m} ${X} ${w} + ${m} ${X} ${F(f)}.`);
};
const dpSub: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), w = int(rnd, 3, 9), c = T(int(rnd, 1, 2)), a = sub(W(w), c);
  return dq(level, form(rnd, `What number makes this true? ${m} ${X} ${F(a)} = ${m} ${X} ${w} − ${m} ${X} ___`, `Find the missing number: ${m} ${X} ${F(a)} = ${m} ${X} ${w} − ${m} ${X} ___`), c,
    [[fr(a), `That is the part after the point of ${F(a)}; ${w} minus the blank must be ${F(a)}.`], [mul(W(m), c), `That is ${m} ${X} ${F(c)}, not the missing factor.`], [sh(c, -1), `${w} − ${F(sh(c, -1))} is not ${F(a)}.`]],
    `${F(a)} = ${w} − ${F(c)}, so ${m} ${X} ${F(a)} = ${m} ${X} ${w} − ${m} ${X} ${F(c)}.`);
};
const dpThree: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), a = re(() => { const a = dd(rnd, 1.11, 9.99, 2); return Math.floor(a[0] / 10) % 10 ? a : undefined; }), w = fl(a), t = T(Math.floor(a[0] / 10) % 10), h: Dn = [a[0] % 10, 2], P = mul(W(m), a);
  return dq(level, form(rnd, `Use ${m} ${X} ${w} + ${m} ${X} ${F(t)} + ${m} ${X} ${F(h)}: what is ${m} ${X} ${F(a)}?`, `${F(a)} = ${w} + ${F(t)} + ${F(h)}. Use it: what is ${m} ${X} ${F(a)}?`), P,
    [[add(add(W(m * w), mul(W(m), t)), h), `That leaves ${F(h)} without multiplying it by ${m}.`], [add(W(m * w), add(t, h)), "That multiplies only the whole part."], sNC(a, m), ...sP(P)],
    `${m * w} + ${F(mul(W(m), t))} + ${F(mul(W(m), h))} = ${F(P)}.`);
};
const dpComp: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), w = int(rnd, 3, 9), c: Dn = [int(rnd, 1, 4), 2], a = sub(W(w), c), P = mul(W(m), a);
  return dq(level, form(rnd, `Use ${m} ${X} ${w} − ${m} ${X} ${F(c)}: what is ${m} ${X} ${F(a)}?`, `${F(a)} = ${w} − ${F(c)}. Use it: what is ${m} ${X} ${F(a)}?`), P,
    [[sub(W(m * w), c), `That subtracts only ${F(c)}; subtract ${m} ${X} ${F(c)}.`], [W(m * w), `That forgets to subtract ${m} ${X} ${F(c)}.`], [add(W(m * w), mul(W(m), c)), `That adds; ${F(a)} is less than ${w}.`], ...sP(P)],
    `${m} ${X} ${w} = ${m * w} and ${m} ${X} ${F(c)} = ${F(mul(W(m), c))}; ${m * w} − ${F(mul(W(m), c))} = ${F(P)}.`);
};

// ======================= 4.5.1 decimals less than one on grids =======================
const g2 = (rnd: Rnd) => re((): [number, number] | undefined => { const a = int(rnd, 2, 9), b = int(rnd, 2, 9); return a !== b ? [a, b] : undefined; });
const grid = (a: number, b: number): CountPic => ({ kind: "mgrid", a, b });
const grPic: Gen = (rnd, level) => {
  const [a, b] = g2(rnd), P: Dn = nm([a * b, 2]);
  return dq(level, form(rnd, `The blue columns show ${F(T(a))} and the yellow rows show ${F(T(b))}. What is ${mx(T(a), T(b))}?`, `Use the grid: what is ${mx(T(a), T(b))}?`), P,
    [[sh(P, 1), "That counts the green squares as tenths: each small square is one hundredth."], [T(a + b), "That adds the factors."], [[a + b, 2], "That adds the columns and the rows; count the green squares."], [sh(P, -1), "The decimal point is one place too far to the left."]],
    `The green overlap has ${a} ${X} ${b} = ${a * b} small squares: ${F(P)}.`, { pic: grid(a, b) });
};
const grWhich: Gen = (rnd, level) => {
  const [a, b] = g2(rnd);
  return tq(level, form(rnd, "Which multiplication does the grid show?", "The grid shows which multiplication?"), mx(T(a), T(b)),
    shuffled(rnd, [[`${F(T(a))} + ${F(T(b))}`, "The green overlap shows a product, not a sum."], [`${a} ${X} ${b}`, `The columns and rows are tenths of one whole: ${F(T(a))} and ${F(T(b))}.`], [mx(T(a), [b, 2]), `Each yellow row is one tenth, so ${b} rows are ${F(T(b))}.`]] as TCand[]),
    `${a} blue columns are ${F(T(a))}, ${b} yellow rows are ${F(T(b))}: ${mx(T(a), T(b))}.`, { pic: grid(a, b) });
};
const grCount: Gen = (rnd, level) => {
  const [a, b] = g2(rnd);
  return nq(level, form(rnd, `A grid shows ${mx(T(a), T(b))}. How many small squares are in the green overlap?`, `How many small squares are in the green overlap of a grid for ${mx(T(a), T(b))}?`), a * b,
    [[a + b, "That adds the columns and the rows."], [10 * a, `That is all of the ${a} blue columns.`], [10 * b, `That is all of the ${b} yellow rows.`]],
    `${a} columns and ${b} rows overlap in ${a} ${X} ${b} = ${a * b} small squares.`);
};
const grMiss: Gen = (rnd, level) => {
  const [a, b] = g2(rnd), P: Dn = nm([a * b, 2]);
  return dq(level, form(rnd, `Use the grid. What number makes this true? ${F(T(a))} ${X} ___ = ${F(P)}`, `Use the grid to find the missing factor: ${F(T(a))} ${X} ___ = ${F(P)}`), T(b),
    [[[b, 2], `Each yellow row is one tenth, so ${b} rows are ${F(T(b))}.`], [W(b), `${b} rows of the grid are ${F(T(b))}, not ${b}.`], [P, "That is the product, not the missing factor."]],
    `${mx(T(a), T(b))} = ${F(P)}.`, { pic: grid(a, b) });
};
const grCmp: Gen = (rnd, level) => {
  const [a, b, c, d] = re(() => { const [a, b] = g2(rnd), [c, d] = g2(rnd); return a * b > c * d && a * b - c * d < 40 && a !== c && a !== d ? [a, b, c, d] : undefined; }), D: Dn = nm([a * b - c * d, 2]);
  return dq(level, form(rnd, `How much greater is ${mx(T(a), T(b))} than ${mx(T(c), T(d))}?`, `How much more is ${mx(T(a), T(b))} than ${mx(T(c), T(d))}?`), D,
    [[nm([a * b + c * d, 2]), "That adds the products; find the difference."], [nm([a * b, 2]), "That is the first product only."], ...sP(D)],
    `${mx(T(a), T(b))} = ${F(nm([a * b, 2]))} and ${mx(T(c), T(d))} = ${F(nm([c * d, 2]))}; the difference is ${F(D)}.`);
};
const grMost: Gen = (rnd, level) => {
  const most = rnd() < 0.5, l = re(() => { const l = [0, 1, 2, 3].map(() => g2(rnd)); return new Set(l.map(([a, b]) => a * b)).size === 4 ? l : undefined; });
  const k = l.map(([a, b]) => a * b).indexOf((most ? Math.max : Math.min)(...l.map(([a, b]) => a * b))), o = l.map(([a, b]) => mx(T(a), T(b)));
  return tq(level, `Which product is the ${most ? "greatest" : "least"}?`, o[k], l.map(([a, b], i): TCand => [o[i], `${o[i]} = ${F(nm([a * b, 2]))}.`]).filter((_, i) => i !== k),
    `${o[k]} = ${F(nm([l[k][0] * l[k][1], 2]))}, the ${most ? "greatest" : "least"} of the four.`);
};

// ======================= 4.6.1 multiply decimals using grids (a factor greater than 1) =======================
const g1 = (rnd: Rnd): [number, number] => [re(() => { const a = int(rnd, 11, 19); return a % 10 ? a : undefined; }), int(rnd, 2, 9)];
const gdPic: Gen = (rnd, level) => {
  const [a, b] = g1(rnd), P: Dn = nm([a * b, 2]);
  return dq(level, form(rnd, `Each square is one whole. The grids show ${mx(T(a), T(b))}. What is the product?`, `Each square is one whole. Use the grids: what is ${mx(T(a), T(b))}?`), P,
    [[T(b), "That is only the first square: add the green part of the second square."], [nm([(a - 10) * b, 2]), "That is only the second square."], ...sP(P), sAdd(T(a), T(b))],
    `The first square gives ${F(T(b))} and the second ${F(nm([(a - 10) * b, 2]))}: ${a * b} hundredths in all, ${F(P)}.`, { pic: grid(a, b) });
};
const gdWhich: Gen = (rnd, level) => {
  const [a, b] = g1(rnd);
  return tq(level, form(rnd, "Each square is one whole. Which multiplication do the grids show?", "Each square is one whole. The grids show which multiplication?"), mx(T(a), T(b)),
    shuffled(rnd, [[mx(T(a - 10), T(b)), "That leaves out the whole blue square."], [`${F(T(a))} + ${F(T(b))}`, "The green overlap shows a product, not a sum."], [`${F(T(a))} ${X} ${b}`, `${b} yellow rows are ${F(T(b))}.`]] as TCand[]),
    `${a} blue columns are ${F(T(a))}, and ${b} yellow rows are ${F(T(b))}.`, { pic: grid(a, b) });
};
const gdParts: Gen = (rnd, level) => {
  const [a, b] = g1(rnd), p: Dn = nm([(a - 10) * b, 2]);
  return dq(level, `In the grids for ${mx(T(a), T(b))}, the green part of the first square is ${F(T(b))}. How much is the green part of the second square?`, p,
    [[T(a - 10), "That is the blue part of the second square."], [nm([a * b, 2]), "That is both squares."], ...sP(p)],
    `The second square has ${a - 10} blue column${s(a - 10)} and ${b} yellow rows: ${(a - 10) * b} hundredths, ${F(p)}.`, { pic: grid(a, b) });
};
const gdMiss: Gen = (rnd, level) => {
  const [a, b] = g1(rnd), P: Dn = nm([a * b, 2]);
  return dq(level, form(rnd, `Each square is one whole. What number makes this true? ${F(T(a))} ${X} ___ = ${F(P)}`, `Each square is one whole. Find the missing factor: ${F(T(a))} ${X} ___ = ${F(P)}`), T(b),
    [[[b, 2], `Each yellow row is one tenth, so ${b} rows are ${F(T(b))}.`], [W(b), `${b} rows are ${F(T(b))}, not ${b}.`], [sub(P, T(a - 10)), "That subtracts; the blank is a factor."]],
    `${mx(T(a), T(b))} = ${F(P)}.`, { pic: grid(a, b) });
};
const gdNo: Gen = (rnd, level) => {
  const a = re(() => { const a = int(rnd, 11, 39); return a % 10 ? a : undefined; }), b = int(rnd, 2, 9), A = T(a), B = T(b), P = mul(A, B);
  return dq(level, form(rnd, `What is ${mx(A, B)}?`, `Multiply: ${mx(A, B)}. What is the product?`), P,
    [[mul(W(fl(A)), B), `That multiplies only the whole part, ${fl(A)}.`], ...sP(P), sAdd(A, B)], how(A, B));
};
const gdMore: Gen = (rnd, level) => {
  const [a, b] = g1(rnd), D: Dn = nm([(a - 10) * b, 2]);
  return dq(level, `How much more is ${mx(T(a), T(b))} than ${F(T(b))}?`, D,
    [[nm([a * b, 2]), `That is the whole product; subtract ${F(T(b))}.`], [T(a - 10), `That is ${F(T(a - 10))}, not ${F(T(a - 10))} ${X} ${F(T(b))}.`], ...sP(D)],
    `${mx(T(a), T(b))} is ${F(T(b))} and ${mx(T(a - 10), T(b))} more: ${F(D)}.`);
};

// ======================= 4.6.3 multiply two decimals: products up to hundredths =======================
const t1 = (rnd: Rnd, lo = 1.1, hi = 9.9) => dd(rnd, lo, hi, 1);
const ddGen = (fa: (rnd: Rnd) => Dn, fb: (rnd: Rnd) => Dn): Gen => (rnd, level) => {
  const A = fa(rnd), B = fb(rnd), P = mul(A, B);
  return dq(level, form(rnd, `What is ${mx(A, B)}?`, `Multiply: ${mx(A, B)}. What is the product?`), P, [sX(A, B), ...sP(P), sAdd(A, B)], how(A, B));
};
const ddEst: Gen = (rnd, level) => {
  const A = t1(rnd), B = t1(rnd), P = mul(A, B), e = R1(A) * R1(B);
  return dq(level, form(rnd, `Which is the product of ${mx(A, B)}? Estimate first.`, `Estimate first: which is the product of ${mx(A, B)}?`), P,
    [[sh(P, 1), `That is about 10 times too great: the estimate is ${e}.`], [sh(P, -1), `That is about 10 times too small: the estimate is ${e}.`], [sh(P, 2), `That is about 100 times too great: the estimate is ${e}.`], [sh(P, -2), `That is about 100 times too small: the estimate is ${e}.`]],
    `${mx(A, B)} is about ${R1(A)} ${X} ${R1(B)} = ${e}, and ${F(P)} is close to it.`, {}, false);
};
const ERR3 = ["It is right", "The product needs two decimal places", "The cross parts were left out", "The factors were added"];
const ddErr: Gen = (rnd, level) => {
  const [A, B] = re((): [Dn, Dn] | undefined => { const A = t1(rnd), B = t1(rnd); return pl(mul(A, B)) === 2 ? [A, B] : undefined; }), P = mul(A, B), N = who(rnd), g = [P, sh(P, 1), sX(A, B)[0] as Dn, add(A, B)].map(F), c = int(rnd, 0, 3);
  if (new Set(g.map(Number)).size < 4) return ddErr(rnd, level);
  return cat(level, `${N} worked out ${mx(A, B)} and got ${g[c]}. Which is true?`, ERR3, c, g, how(A, B));
};
const ddMost: Gen = (rnd, level) => {
  const most = rnd() < 0.5, l = re(() => { const l = [0, 1, 2, 3].map((): [Dn, Dn] => [t1(rnd, 1.1, 4.9), t1(rnd, 1.1, 4.9)]); const v = l.map(([a, b]) => F(mul(a, b))); return new Set(v).size === 4 ? l : undefined; });
  const v = l.map(([a, b]) => mul(a, b)), n = v.map((d) => d[0] / 10 ** d[1]), k = n.indexOf((most ? Math.max : Math.min)(...n)), o = l.map(([a, b]) => mx(a, b));
  return tq(level, `Which product is the ${most ? "greatest" : "least"}?`, o[k], o.map((x, i): TCand => [x, `${x} = ${F(v[i])}.`]).filter((_, i) => i !== k), `${o[k]} = ${F(v[k])}, the ${most ? "greatest" : "least"} of the four.`);
};

// ======================= 4.7.1 multiply two decimals: products up to thousandths (properties) =======================
const th3 = (fa: (rnd: Rnd) => Dn, fb: (rnd: Rnd) => Dn) => (rnd: Rnd): [Dn, Dn] => re(() => { const A = fa(rnd), B = fb(rnd); return pl(mul(A, B)) === 3 ? [A, B] : undefined; });
const dtGen = (pair: (rnd: Rnd) => [Dn, Dn]): Gen => (rnd, level) => {
  const [A, B] = pair(rnd), P = mul(A, B);
  return dq(level, form(rnd, `What is ${mx(A, B)}?`, `Multiply: ${mx(A, B)}. What is the product?`), P, [...sP(P), sX(A, B), sAdd(A, B)], how(A, B));
};
const PAIRS: [Dn, Dn][] = [[[5, 1], W(2)], [[25, 2], W(4)], [[2, 1], W(5)], [[25, 1], [4, 1]], [[125, 2], W(8)], [[4, 1], [25, 1]], [[5, 1], W(4)]];
const dtAssoc: Gen = (rnd, level) => {
  const [p, q] = pick(rnd, PAIRS), c = dd(rnd, 1.101, 9.999, 3), P = mul(mul(p, c), q);
  return dq(level, form(rnd, `What is ${F(p)} ${X} ${F(c)} ${X} ${F(q)}?`, `Use properties to multiply: ${F(p)} ${X} ${F(c)} ${X} ${F(q)}. What is the product?`), P,
    [[mul(p, c), `That leaves out the factor ${F(q)}.`], ...sP(P), [mul(c, add(p, q)), `That adds ${F(p)} and ${F(q)}; multiply them.`]],
    `Multiply ${F(p)} ${X} ${F(q)} first: it is ${F(mul(p, q))}. Then ${F(c)} ${X} ${F(mul(p, q))} = ${F(P)}.`);
};
const dtWhich: Gen = (rnd, level) => re(() => {
  const A = t1(rnd, 0.2, 4.9), B = dd(rnd, 0.11, 4.99, 2), C = t1(rnd, 0.2, 4.9), v = (d: Dn) => d[0] / 10 ** d[1], R = v(mul(mul(A, B), C));
  const w: [string, number, string][] = [[`(${F(A)} + ${F(B)}) ${X} ${F(C)}`, v(mul(add(A, B), C)), "The factors are multiplied, not added."], [`${mx(A, B)} + ${F(C)}`, v(add(mul(A, B), C)), `${F(C)} is a factor too, not a number to add.`], [`${F(A)} ${X} (${F(B)} + ${F(C)})`, v(mul(A, add(B, C))), "The factors are multiplied, not added."]];
  if (w.some(([, x]) => Math.abs(x - R) < 1e-9)) return undefined;
  return tq(level, form(rnd, `Which expression is equal to (${mx(A, B)}) ${X} ${F(C)}?`, `Which expression is equal to ${F(A)} ${X} ${F(B)} ${X} ${F(C)}?`), `${F(A)} ${X} (${mx(B, C)})`,
    shuffled(rnd, w.map(([o, , t]): TCand => [o, t])), "The Associative Property: the factors can be grouped in any way, and the product stays the same.");
});
const ERR4 = ["It is right", "It needs one more decimal place", "It has one decimal place too many", "The factors were added"];
const dtErr: Gen = (rnd, level) => {
  const [A, B] = th3((r) => dd(r, 0.11, 4.99, 2), (r) => t1(r, 0.2, 9.9))(rnd), P = mul(A, B), N = who(rnd), g = [P, sh(P, 1), sh(P, -1), add(A, B)].map(F), c = int(rnd, 0, 3);
  if (new Set(g.map(Number)).size < 4) return dtErr(rnd, level);
  return cat(level, `${N} worked out ${mx(A, B)} and got ${g[c]}. Which is true?`, ERR4, c, g, how(A, B));
};

// ======================= 4.8.1 where does the decimal point go? =======================
const two2 = (rnd: Rnd) => re((): [number, number] | undefined => { const x = int(rnd, 12, 98), y = int(rnd, 12, 98); return x % 10 && y % 10 && (x * y) % 10 ? [x, y] : undefined; });
const npUse: Gen = (rnd, level) => {
  const [x, y] = two2(rnd), p = int(rnd, 1, 2), q = int(rnd, 1, 3 - p), A: Dn = [x, p], B: Dn = [y, q], P = mul(A, B);
  return dq(level, form(rnd, `${x} ${X} ${y} = ${cm(x * y)}. What is ${mx(A, B)}?`, `Use ${x} ${X} ${y} = ${cm(x * y)}: what is ${mx(A, B)}?`), P,
    [...sP(P), [sh(P, 2), "The decimal point is two places too far to the right."], [sh(P, -2), "The decimal point is two places too far to the left."]],
    `The factors have ${p + q} decimal places in all, so ${cm(x * y)} becomes ${F(P)}.`);
};
const npPoint: Gen = (rnd, level) => {
  const [x, y] = two2(rnd), A: Dn = [x, 1], B: Dn = [y, 1], P = mul(A, B), dg = String(x * y).split("");
  return dq(level, form(rnd, `The digits of ${mx(A, B)} are ${dg.slice(0, -1).join(", ")} and ${dg[dg.length - 1]}. Which is the product? Estimate first.`, `${mx(A, B)} has the digits ${dg.slice(0, -1).join(", ")} and ${dg[dg.length - 1]}. Which is the product? Estimate first.`), P,
    [...sP(P), [sh(P, 2), "The decimal point is two places too far to the right."], [sh(P, -2), "The decimal point is two places too far to the left."]],
    `${mx(A, B)} is about ${R1(A)} ${X} ${R1(B)} = ${R1(A) * R1(B)}, so the product is ${F(P)}.`, {}, false);
};
const npMore: Gen = (rnd, level) => {
  const big = rnd() < 0.5, A = big ? t1(rnd, 1.1, 4.9) : dd(rnd, 0.11, 0.99, pick(rnd, [1, 2])), B = t1(rnd, 2.1, 99.9);
  const o = big ? ["Greater: the first factor is greater than 1", "Less: the first factor is less than 1", "Less: multiplying by a decimal always makes a number less", "The same: the second factor does not change"]
    : ["Less: the first factor is less than 1", "Greater: the first factor is greater than 1", "Greater: multiplying always makes a number greater", "The same: the second factor does not change"];
  return tq(level, form(rnd, `Without multiplying: is ${mx(A, B)} greater or less than ${F(B)}?`, `Is ${mx(A, B)} greater or less than ${F(B)}? Answer without multiplying.`), o[0],
    o.slice(1).map((x): TCand => [x, `${F(A)} is ${big ? "greater" : "less"} than 1.`]), `Multiplying ${F(B)} by a number ${big ? "greater" : "less"} than 1 gives ${big ? "more" : "less"} than ${F(B)}.`);
};
const npPlaces: Gen = (rnd, level) => {
  const [x, y] = two2(rnd), p = int(rnd, 1, 2), q = int(rnd, 1, 3 - p), A: Dn = [x, p], B: Dn = [y, q];
  return nq(level, form(rnd, `How many decimal places does the product ${mx(A, B)} have?`, `${mx(A, B)}: how many decimal places does the product have?`), p + q,
    [[Math.max(p, q), "That counts the places of one factor only."], [p + q + 1, "That is one place too many."], [p + q - 1, "That is one place too few."], [p + q + 2, "That is two places too many."]],
    `${F(A)} has ${p} and ${F(B)} has ${q}: ${p + q} places, ${F(mul(A, B))}.`);
};
const npRight: Gen = (rnd, level) => {
  const [x, y] = two2(rnd), A: Dn = [x, 1], B: Dn = [y, 1], P = mul(A, B), e = (a: Dn, b: Dn, c: Dn) => `${mx(a, b)} = ${F(c)}`;
  return tq(level, form(rnd, "Which equation is right?", "Which equation is true?"), e(A, B, P),
    shuffled(rnd, [[e(A, B, sh(P, 1)), "The decimal point is one place too far to the right."], [e(sh(A, -1), B, P), `${mx(sh(A, -1), B)} = ${F(mul(sh(A, -1), B))}.`], [e(A, sh(B, 1), P), `${mx(A, sh(B, 1))} = ${F(mul(A, sh(B, 1)))}.`]] as TCand[]),
    `${mx(A, B)} is about ${R1(A) * R1(B)}: ${F(P)}.`);
};
const npWhich: Gen = (rnd, level) => {
  const [x, y] = two2(rnd), t = int(rnd, 2, 3), Pv: Dn = [x * y, t], f = (p: number, q: number) => mx([x, p], [y, q]);
  const sp = (k: number): [number, number] => (k <= 1 ? [k, 0] : k === 2 ? [1, 1] : k === 3 ? [2, 1] : k === 4 ? [2, 2] : [3, 2]);
  const o = [t - 1, t + 1, t + 2].map((k): TCand => { const [p, q] = sp(k); return [f(p, q), `${f(p, q)} = ${F([x * y, k])}.`]; });
  const [p, q] = t === 2 ? [1, 1] : rnd() < 0.5 ? [2, 1] : [1, 2];
  return tq(level, form(rnd, `${x} ${X} ${y} = ${cm(x * y)}. Which product is ${F(Pv)}?`, `${x} ${X} ${y} = ${cm(x * y)}. Which multiplication has a product of ${F(Pv)}?`), f(p, q), shuffled(rnd, o),
    `${F(Pv)} has ${t} decimal places, so the factors have ${t} in all: ${f(p, q)}.`);
};

// ======================= 4.8.2 multiply money amounts =======================
/** the cents not regrouped into dollars */
const sCt = (m: number, a: Dn): DC => { const c = nm(a)[0] * 10 ** (2 - pl(a)), d = Math.floor(c / 100), r = c % 100; return [add(W(m * d), [(m * r) % 100, 2]), `That forgets the dollars in ${m * r} cents.`]; };
const ctOK = (m: number, a: Dn) => { const c = nm(a)[0] * 10 ** (2 - pl(a)); return m * (c % 100) >= 100; };
const moOne: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), a = re(() => { const a = md(rnd, 1.05, 49.95); return ctOK(m, a) ? a : undefined; }), P = mul(W(m), a);
  return mq(level, form(rnd, `What is ${m} ${X} ${M(a)}?`, `Multiply: ${M(a)} ${X} ${m}. What is the product?`), P, [sCt(m, a), sNC(a, m), ...sP(P), sAdd(W(m), a)], howM(W(m), a));
};
const moHalf: Gen = (rnd, level) => {
  const [t, a] = re((): [Dn, Dn] | undefined => { const t = pick(rnd, [T(5), T(15), T(25)]), a = md(rnd, 2.1, 49.9); return cents(mul(t, a)) ? [t, a] : undefined; }), P = mul(t, a);
  return mq(level, form(rnd, `What is ${mm(t, a)}?`, `Multiply: ${mm(t, a)}. What is the product?`), P,
    [[mul(W(t[0]), a), `That multiplies by ${t[0]}, not by ${F(t)}.`], [mul(W(fl(t)), a), `That multiplies by ${fl(t)} only.`], ...sP(P)], howM(t, a));
};
const moFrom: Gen = (rnd, level) => {
  const b = two0(rnd, 12, 49), n = re(() => { const n = int(rnd, 105, 995); return n % 10 && n % 100 ? n : undefined; }), a: Dn = [n, 2], P = mul(W(b), a);
  return mq(level, form(rnd, `${b} ${X} ${n} = ${cm(b * n)}. What is ${b} ${X} ${M(a)}?`, `Use ${b} ${X} ${n} = ${cm(b * n)}: what is ${b} ${X} ${M(a)}?`), P,
    [...sP(P), [sh(P, 2), "The decimal point is two places too far to the right."], [sh(P, -2), "The decimal point is two places too far to the left."]],
    `${M(a)} is ${n} cents, so ${cm(b * n)} cents: ${M(P)}.`);
};
const moDec: Gen = (rnd, level) => {
  const [t, a] = re((): [Dn, Dn] | undefined => { const t = t1(rnd, 1.1, 4.9), a = md(rnd, 2.05, 29.95); return t[0] % 5 && cents(mul(t, a)) ? [t, a] : undefined; }), P = mul(t, a);
  return mq(level, form(rnd, `What is ${mm(t, a)}?`, `Multiply: ${mm(t, a)}. What is the product?`), P, [[mul(W(fl(t)), a), `That multiplies by ${fl(t)} only.`], ...sP(P), sAdd(t, a)], howM(t, a));
};
const ERR5 = ["It is right", "The cents were not regrouped into dollars", "The decimal point is in the wrong place", "The numbers were added"];
const moErr: Gen = (rnd, level) => {
  const m = int(rnd, 3, 9), a = re(() => { const a = md(rnd, 1.05, 19.95); return ctOK(m, a) && cents(sh(mul(W(m), a), 1)) ? a : undefined; }), P = mul(W(m), a), N = who(rnd), g = [P, sCt(m, a)[0] as Dn, sh(P, 1), add(W(m), a)].map(M), c = int(rnd, 0, 3);
  if (new Set(g).size < 4) return moErr(rnd, level);
  return cat(level, `${N} worked out ${m} ${X} ${M(a)} and got ${g[c]}. Which is true?`, ERR5, c, g, howM(W(m), a));
};
const moCmp: Gen = (rnd, level) => {
  const [t, a, m, b] = re((): [Dn, Dn, number, Dn] | undefined => { const t = t1(rnd, 1.1, 3.9), a = md(rnd, 2.05, 19.95), m = int(rnd, 2, 6), b = md(rnd, 1.05, 9.95), d = sub(mul(t, a), mul(W(m), b)); return cents(mul(t, a)) && d[0] > 0 ? [t, a, m, b] : undefined; });
  const A = mul(t, a), B = mul(W(m), b), D = sub(A, B);
  return mq(level, form(rnd, `How much more is ${mm(t, a)} than ${m} ${X} ${M(b)}?`, `How much greater is ${mm(t, a)} than ${m} ${X} ${M(b)}?`), D,
    [[add(A, B), "That adds; find the difference."], [A, "That is the first product only."], ...sP(D)],
    `${mm(t, a)} = ${M(A)} and ${m} ${X} ${M(b)} = ${M(B)}; ${M(A)} − ${M(B)} = ${M(D)}.`);
};

// ======================= 4.9.1 money word problems =======================
const mwOne: Gen = (rnd, level) => {
  const m = int(rnd, 4, 9), a = re(() => { const a = md(rnd, 3.05, 49.95); return ctOK(m, a) ? a : undefined; }), [o, ms] = goods(rnd, a), N = who(rnd), P = mul(W(m), a);
  return mq(level, form(rnd, `${N} buys ${m} ${ms} at ${M(a)} each. How much does ${N} spend?`, `One ${o} costs ${M(a)}. What is the cost of ${m} ${ms}?`), P, [sCt(m, a), sNC(a, m), sAdd(W(m), a)], howM(W(m), a));
};
const hoursPay = (rnd: Rnd, lo: number, hi: number) => re((): [Dn, Dn] | undefined => { const r = md(rnd, lo, hi), h = dd(rnd, 1.5, 8.5, 1); return cents(mul(r, h)) ? [r, h] : undefined; });
const mwHour: Gen = (rnd, level) => {
  const [r, h] = hoursPay(rnd, 2.05, 14.95), N = who(rnd), P = mul(r, h), work = r[0] / 10 ** r[1] > 7;
  return mq(level, form(rnd, `A bike rents for ${M(r)} an hour. ${N} rents it for ${F(h)} hours. How much does ${N} pay?`, work ? `${N} earns ${M(r)} an hour babysitting and works ${F(h)} hours. How much does ${N} earn?` : `Parking costs ${M(r)} an hour. How much does it cost to park for ${F(h)} hours?`), P,
    [[mul(r, W(fl(h))), `That pays for ${fl(h)} hours only.`], ...sP(P), sAdd(r, h)], howM(h, r));
};
const mwTimes: Gen = (rnd, level) => {
  const [a, t] = re((): [Dn, Dn] | undefined => { const a = md(rnd, 5.05, 24.95), t = dd(rnd, 1.5, 4.5, 1); return cents(mul(a, t)) ? [a, t] : undefined; }), P = mul(t, a), cap = a[0] / 10 ** a[1] > 12;
  return mq(level, cap ? `A cap costs ${M(a)}. A jacket costs ${F(t)} times as much. What does the jacket cost?` : `A small pizza costs ${M(a)}. A party tray costs ${F(t)} times as much. How much is the party tray?`, P,
    [[mul(W(fl(t)), a), `That is only ${fl(t)} times as much.`], sAdd(t, a), ...sP(P)], howM(t, a));
};
const mwTwo: Gen = (rnd, level) => {
  const m1 = int(rnd, 2, 6), a = md(rnd, 8.05, 19.95), m2 = int(rnd, 2, 6), b = md(rnd, 3.05, 7.95), N = who(rnd), A = mul(W(m1), a), B = mul(W(m2), b), S = add(A, B);
  return mq(level, form(rnd, `${N} buys ${m1} adult tickets at ${M(a)} each and ${m2} child tickets at ${M(b)} each. How much is that in all?`, `A team buys ${m1} balls at ${M(a)} each and ${m2} cones at ${M(b)} each. What is the total cost?`), S,
    [[A, "That leaves out the second purchase."], [mul(W(m1 + m2), a), `That uses ${M(a)} for all of them.`], [add(a, b), "That is one of each only."]],
    `${m1} ${X} ${M(a)} = ${M(A)} and ${m2} ${X} ${M(b)} = ${M(B)}; ${M(A)} + ${M(B)} = ${M(S)}.`);
};
const mwChange: Gen = (rnd, level) => {
  const [B, m, a] = re((): [number, number, Dn] | undefined => { const m = int(rnd, 2, 6), a = md(rnd, 3.05, 24.95), c = mul(W(m), a), v = c[0] / 10 ** c[1], B = v < 20 ? 20 : v < 50 ? 50 : 100; return v < 100 && ctOK(m, a) ? [B, m, a] : undefined; });
  const [, ms] = goods(rnd, a), N = who(rnd), U = mul(W(m), a), L = sub(W(B), U);
  return mq(level, form(rnd, `${N} pays with $${B} for ${m} ${ms} at ${M(a)} each. How much change does ${N} get?`, `${N} buys ${m} ${ms} at ${M(a)} each and pays with $${B}. How much change does ${N} get?`), L,
    [[sub(W(B), a), "That subtracts the price of one only."], [U, "That is the cost, not the change."], [sub(W(B), sCt(m, a)[0] as Dn), `That forgets the dollars in the cents of ${m} ${X} ${M(a)}.`]],
    `${m} ${X} ${M(a)} = ${M(U)}, and $${B} − ${M(U)} = ${M(L)}.`);
};
const mwMore: Gen = (rnd, level) => {
  const [N, N2] = two(rnd), [[r1, h1], [r2, h2]] = re((): [Dn, Dn][] | undefined => { const x = hoursPay(rnd, 8.05, 15.95), y = hoursPay(rnd, 8.05, 15.95), d = sub(mul(x[0], x[1]), mul(y[0], y[1])); return d[0] > 0 ? [x, y] : undefined; });
  const A = mul(r1, h1), B = mul(r2, h2), D = sub(A, B);
  return mq(level, `${N} earns ${M(r1)} an hour for ${F(h1)} hours. ${N2} earns ${M(r2)} an hour for ${F(h2)} hours. How much more does ${N} earn?`, D,
    [[add(A, B), "That adds; find the difference."], [A, `That is what ${N} earns.`], ...sP(D)],
    `${N}: ${mm(h1, r1)} = ${M(A)}. ${N2}: ${mm(h2, r2)} = ${M(B)}. ${M(A)} − ${M(B)} = ${M(D)}.`);
};

// ======================= 4.9.2 money: multi-step word problems =======================
const msSave: Gen = (rnd, level) => {
  const m = int(rnd, 4, 9), a = md(rnd, 3.05, 12.95), N = who(rnd), S = mul(W(m), a), c = re(() => { const c = md(rnd, 2.05, S[0] / 10 ** S[1] - 1); return c; }), L = sub(S, c);
  return mq(level, form(rnd, `${N} saves ${M(a)} a week for ${m} weeks, then spends ${M(c)}. How much is left?`, `${N} saves ${M(a)} each week for ${m} weeks and then spends ${M(c)}. How much is left?`), L,
    [[S, `That forgets to subtract ${M(c)}.`], [add(S, c), "That adds what was spent."], [sub(mul(W(m - 1), a), c), `That saves for ${m - 1} weeks only.`]],
    `${m} ${X} ${M(a)} = ${M(S)}, and ${M(S)} − ${M(c)} = ${M(L)}.`);
};
const msDeliv: Gen = (rnd, level) => {
  const m = int(rnd, 2, 6), a = md(rnd, 8.05, 16.95), c = md(rnd, 2.05, 6.95), N = who(rnd), S = mul(W(m), a), Tt = add(S, c);
  return mq(level, form(rnd, `${N} orders ${m} pizzas at ${M(a)} each and pays ${M(c)} for delivery. What is the total?`, `${N} orders ${m} pizzas at ${M(a)} each. Delivery costs ${M(c)}. What is the total?`), Tt,
    [[S, "That leaves out the delivery."], [mul(W(m), add(a, c)), `That pays for delivery ${m} times.`], [add(a, c), "That is one pizza only."]],
    `${m} ${X} ${M(a)} = ${M(S)}, and ${M(S)} + ${M(c)} = ${M(Tt)}.`);
};
const msPack: Gen = (rnd, level) => {
  const [a, m, c] = re((): [Dn, number, Dn] | undefined => { const a = md(rnd, 0.85, 3.95), m = int(rnd, 6, 12), S = mul(W(m), a), v = S[0] / 10 ** S[1], c = md(rnd, v * 0.6, v * 0.9), d = sub(S, c); return d[0] / 10 ** d[1] > 0.5 ? [a, m, c] : undefined; });
  const S = mul(W(m), a), D = sub(S, c);
  return mq(level, `Single pens cost ${M(a)} each. A pack of ${m} pens costs ${M(c)}. How much is saved by buying the pack instead of ${m} single pens?`, D,
    [[S, "That is the cost of the single pens."], [sub(c, a), "That compares the pack with one pen only."], [add(S, c), "That adds; the saving is a difference."]],
    `${m} ${X} ${M(a)} = ${M(S)}, and ${M(S)} − ${M(c)} = ${M(D)}.`);
};
const msHours: Gen = (rnd, level) => {
  const [r, h1, h2] = re((): [Dn, Dn, Dn] | undefined => { const r = md(rnd, 8.05, 15.95), h1 = dd(rnd, 1.5, 6.5, 1), h2 = dd(rnd, 1.5, 6.5, 1); return cents(mul(r, add(h1, h2))) && cents(mul(r, h1)) ? [r, h1, h2] : undefined; }), N = who(rnd), H = add(h1, h2), P = mul(r, H);
  return mq(level, `${N} works ${F(h1)} hours on Saturday and ${F(h2)} hours on Sunday and earns ${M(r)} an hour. How much does ${N} earn in all?`, P,
    [[mul(r, h1), "That is Saturday only."], [add(H, r), "Hours and dollars cannot be added: multiply."], ...sP(P)],
    `${F(h1)} + ${F(h2)} = ${F(H)} hours, and ${mm(H, r)} = ${M(P)}.`);
};
const msClub: Gen = (rnd, level) => {
  const [B, m, a, k, b] = re((): [number, number, Dn, number, Dn] | undefined => { const B = pick(rnd, [100, 150, 200, 250]), m = int(rnd, 3, 9), a = md(rnd, 6.05, 14.95), k = int(rnd, 2, 8), b = md(rnd, 3.05, 8.95), r = sub(sub(W(B), mul(W(m), a)), mul(W(k), b)); return r[0] > 0 ? [B, m, a, k, b] : undefined; });
  const A = mul(W(m), a), C = mul(W(k), b), L = sub(sub(W(B), A), C);
  return mq(level, `A club has $${B}. It buys ${m} shirts at ${M(a)} each and ${k} hats at ${M(b)} each. How much money is left?`, L,
    [[sub(W(B), A), "That forgets the hats."], [add(A, C), "That is the cost, not what is left."], [sub(sub(W(B), a), b), "That pays for one shirt and one hat only."]],
    `${m} ${X} ${M(a)} = ${M(A)} and ${k} ${X} ${M(b)} = ${M(C)}; $${B} − ${M(A)} − ${M(C)} = ${M(L)}.`);
};
const msWeeks: Gen = (rnd, level) => {
  const [r, h] = hoursPay(rnd, 8.05, 15.95), w = int(rnd, 3, 8), N = who(rnd), Wk = mul(r, h), P = mul(Wk, W(w));
  return mq(level, form(rnd, `${N} earns ${M(r)} an hour and works ${F(h)} hours each week. How much does ${N} earn in ${w} weeks?`, `${N} works ${F(h)} hours each week and earns ${M(r)} an hour. How much does ${N} earn in ${w} weeks?`), P,
    [[Wk, "That is one week only."], [mul(r, W(w)), "That leaves out the hours."], ...sP(P)],
    `${mm(h, r)} = ${M(Wk)} a week, and ${w} ${X} ${M(Wk)} = ${M(P)}.`);
};

// ======================= chapters =======================
const T4 = {
  pe: Q6(peStd, peZeros, peExp, peSame, peBig, peSum),
  pt: Q6(ptOne, ptMoney, ptChain, ptWhich, ptPattern, ptErr),
  pm: Q6(pmFactor, pmPow, pmBoth, pmExp, pmChain, pmMix),
  es: Q6(esRound, esTwo, esCost, esBetween, esMore, esReason),
  bk: Q6(bkPic, bkWhich, bkCross, bkCount, bkGroups, bkNo),
  ar: Q6(amProd(AM43), amPart(AM43), amWhich(AM43), amTop(AM43), amWrong(AM43), arNo),
  m1: Q6(m1Gen(1.1, 9.9, 1), m1Gen(1.01, 9.99, 2), m1Gen(0.101, 9.999, 3), m1Box, m1Err, m1Gen(10.01, 99.99, 2, 6)),
  mm: Q6(mmTwo(1, 1.1, 9.9), mmTwo(2, 0.11, 0.99), mmThree, mmUse, mmErr, mmBig),
  ww: Q6(wwOne, wwCost, wwTwo, wwMore, wwLeft, wwTimes),
  dp: Q6(dpSplit, dpProd, dpWhich, dpSub, dpThree, dpComp),
  gr: Q6(grPic, grWhich, grCount, grMiss, grCmp, grMost),
  gd: Q6(gdPic, gdWhich, gdParts, gdMiss, gdNo, gdMore),
  av: Q6(amProd(AM46), amPart(AM46), amWhich(AM46), amTop(AM46), amWrong(AM46), ddGen((r) => t1(r, 2.1, 9.9), (r) => t1(r, 1.1, 9.9))),
  dd: Q6(ddGen((r) => t1(r), (r) => t1(r)), ddGen((r) => t1(r, 0.2, 0.9), (r) => t1(r)), ddGen((r) => t1(r, 10.1, 49.9), (r) => t1(r)), ddEst, ddErr, ddMost),
  dt: Q6(dtGen(th3((r) => t1(r, 0.2, 0.9), (r) => dd(r, 0.11, 0.99, 2))), dtGen(th3((r) => dd(r, 1.01, 9.99, 2), (r) => t1(r, 0.2, 0.9))), dtAssoc, dtWhich, dtGen(th3((r) => dd(r, 1.01, 9.99, 2), (r) => t1(r, 1.1, 9.9))), dtErr),
  np: Q6(npUse, npPoint, npMore, npPlaces, npRight, npWhich),
  mo: Q6(moOne, moHalf, moFrom, moDec, moErr, moCmp),
  mw: Q6(mwOne, mwHour, mwTimes, mwTwo, mwChange, mwMore),
  ms: Q6(msSave, msDeliv, msPack, msHours, msClub, msWeeks),
};
/** No decimal and no whole number of 100 or more written in an introduction is one of the chapter's answers (money
 * and commas left out). */
const ban = (parts: IntroPart[], quiz: GkChapter["quiz"]): GkChapter["quiz"] => {
  const w = new Set(parts.flatMap((p) => [...p.text.replace(/(\d),(?=\d{3})/g, "$1").matchAll(/\d+(?:\.\d+)?/g)].map((x) => x[0]).filter((x) => x.includes(".") || Number(x) >= 100)));
  const bad = (q: Question) => w.has(q.answer.replace(/[$,]/g, ""));
  return (rnd) => re(() => { const qs = quiz(rnd); return qs.some(bad) ? undefined : qs; });
};
const usQuiz = (quiz: GkChapter["quiz"]): GkChapter["quiz"] => (rnd) => { US = true; try { return quiz(rnd); } finally { US = false; } };
let J = 60;
type Key = keyof typeof T4;
/** Each of these makers reads the seed with a stride of its own: with the same one, two questions of a lesson would get the same numbers. */
const one = (intro: IntroPart[], n: number, f: (rnd: Rnd) => Question) => ownOne(intro, (rnd) => mute(f(() => { for (let i = 1; i < n; i++) rnd(); return rnd(); })));
/** A chapter: its introduction (intro04.ts), its questions without those the introduction works out, its extra ones (extra04.ts). */
const CH = (id: string, k: Key): GkChapter => {
  J++;
  const i = INTRO4[k], third = THIRD4[k];
  return { ...C(id, i, own(i, by(J, T4[k]))), extra: one(i, 2 + (J % 7), EXTRA4[k]), ...(third ? { third: Object.fromEntries(Object.entries(third).map(([l, f], n) => [l, one(i, 9 + 3 * n + (J % 3), f)])) } : {}) };
};
/** The same with a US version. */
const CU = (id: string, k: Key): GkChapter => { const m = CH(id, k), i = INTRO4_US; return { ...m, us: { intro: i, quiz: C(id, i, usQuiz(own(i, by(J + 3, T4[k])))).quiz, extra: one(i, 5 + (J % 7), EXTRA4_US) } }; };

export const CHAPTERS: GkChapter[] = [
  CH("4.1.1", "pe"), CH("4.1.2", "pt"), CH("4.1.3", "pm"),
  CH("4.2.1", "es"),
  CH("4.3.1", "bk"), CH("4.3.2", "ar"),
  CH("4.4.1", "m1"), CH("4.4.2", "mm"), CU("4.4.3", "ww"), CH("4.4.4", "dp"),
  CH("4.5.1", "gr"),
  CH("4.6.1", "gd"), CH("4.6.2", "av"), CH("4.6.3", "dd"),
  CH("4.7.1", "dt"),
  CH("4.8.1", "np"), CH("4.8.2", "mo"),
  CH("4.9.1", "mw"), CH("4.9.2", "ms"),
];
// what the next decimal Topics use too (Topic 6)
export { ban };
export { add, cat, type Dn, type DC, dd, dq, F, fl, M, md, mq, mul, nm, pl, sh, sub, W } from "./dec04";
