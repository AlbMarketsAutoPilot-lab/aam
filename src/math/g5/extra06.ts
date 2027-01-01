// Grade 5 Topic 6: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra06.ts works every answer out again.
import { int, pick } from "../gk";
import type { Thirds } from "../gk/shared";
import { type Maker, sys, tt, wn } from "./build";
import { add, dd, type Dn, F, M, md, mul, nm, s, sh, sub, W } from "./dec04";
import { xq } from "./extra04";
import { cm, D, form, P as E, re, type TCand, who, X } from "./shared";

const L = "extra" as const;
const v = (d: Dn) => d[0] / 10 ** d[1];
const q2 = (a: Dn, b: Dn) => `${F(a)} ${D} ${F(b)}`;
const RT = "The decimal point is one place too far to the right.", LT = "The decimal point is one place too far to the left.";
const t2 = (n: number) => cm(10 ** n);
const pc = (n: number, w: string) => `${n} ${w}${s(n)}`;
const even = (rnd: () => number, lo: number, hi: number) => re(() => { const d = int(rnd, lo, hi); return d % 10 ? d : undefined; });

// ======================= the extra hard questions =======================
/** 6.1.1: a secret number, seen through one power of ten, asked through another. */
const de: Maker = (rnd) => {
  const [k, j] = pick(rnd, [[3, 1], [3, 2], [2, 1], [1, 2], [1, 3], [2, 3], [4, 2], [4, 1]]), A = dd(rnd, 0.11, 9.89, 2), n = sh(A, k), R = sh(A, k - j), N = who(rnd);
  return xq(rnd, L, form(rnd, `${N} divides a secret number by ${E(k)} and gets ${F(A)}. What is the same secret number divided by ${E(j)}?`, `A number divided by ${E(k)} is ${F(A)}. What is this number divided by ${E(j)}?`), R, [
    [sh(A, j - k), "The point moved the wrong way: compare the two exponents."], [sh(A, -j), `That divides ${F(A)}, but it is the secret number that is divided by ${E(j)}.`], [n, `That is the secret number itself. Divide it by ${E(j)}.`], [sh(R, 1), RT], [sh(R, -1), LT],
  ], `The secret number is ${F(A)} ${X} ${E(k)} = ${F(n)}, and ${F(n)} ${D} ${E(j)} = ${F(R)}.`);
};
/** 6.1.2: two quotients from one fact, then their difference or sum. */
const dp: Maker = (rnd) => {
  const d = int(rnd, 3, 9), q = re(() => { const q = int(rnd, 3, 12); return q % 10 ? q : undefined; }), i = int(rnd, 0, 1), more = rnd() < 0.5, a: Dn = nm([d * q, i]), b: Dn = nm([d * q, i + 1]), A: Dn = nm([q, i]), B: Dn = [q, i + 1], big = rnd() < 0.4, dv = W(big ? d * 10 : d), x = big ? sh(A, -1) : A, y = big ? sh(B, -1) : B, R = more ? sub(x, y) : add(x, y);
  return xq(rnd, L, `${d * q} ${D} ${d} = ${q}. ${more ? form(rnd, `How much greater is ${q2(a, dv)} than ${q2(b, dv)}?`, `What is the difference between ${q2(a, dv)} and ${q2(b, dv)}?`) : form(rnd, `What is the sum of ${q2(a, dv)} and ${q2(b, dv)}?`, `Find ${q2(a, dv)} and ${q2(b, dv)}. What do the two quotients make together?`)}`, R, [
    [x, "That is only the first quotient."], [y, "That is only the second quotient."], [more ? add(x, y) : sub(x, y), more ? "That adds the two quotients, but the question asks for the difference." : "That subtracts, but the question asks for both together."], [more ? sub(a, b) : add(a, b), "That uses the dividends, not the quotients."], [sh(R, 1), RT], [sh(R, -1), LT],
  ], `${q2(a, dv)} = ${F(x)} and ${q2(b, dv)} = ${F(y)}. Then ${F(x)} ${more ? "−" : "+"} ${F(y)} = ${F(R)}.`);
};
/** 6.1.3: two steps to undo, the last one first. */
const dm: Maker = (rnd) => {
  const k = int(rnd, 1, 3), A = dd(rnd, 1.1, 8.9, 1), c = dd(rnd, 0.11, 0.99, 2), plus = rnd() < 0.5, S = plus ? add(A, c) : sub(A, c), R = sh(A, k);
  return xq(rnd, L, `${form(rnd, "What number makes this true?", "Find the missing number:")} (___ ${D} ${E(k)}) ${plus ? "+" : "−"} ${F(c)} = ${F(S)}`, R, [
    [A, `That is the value in parentheses. The blank is ${t2(k)} times as great.`], [sh(S, k), `The ${F(c)} must be undone first.`], [sh(A, -k), `That divides by ${E(k)} again. Go back with multiplication.`], [sh(plus ? add(S, c) : sub(S, c), k), plus ? `${F(c)} was added, so subtract it to go back.` : `${F(c)} was subtracted, so add it to go back.`], [sh(R, 1), RT], [sh(R, -1), LT],
  ], `Undo the last step first: ${F(S)} ${plus ? "−" : "+"} ${F(c)} = ${F(A)}. Then ${F(A)} ${X} ${E(k)} = ${F(R)}.`);
};
/** 6.1.4: bought in a big box, sold in packs of ten. */
const pd: Maker = (rnd) => {
  const k = int(rnd, 2, 3), c = int(rnd, 3, 25), P: Dn = nm([c * 10 ** k, 2]), ten: Dn = nm([c * 10, 2]), g: Dn = [int(rnd, 5, 45) * 5, 2], S = add(ten, g), [m, one] = pick(rnd, [["paper cups", "cup"], ["balloons", "balloon"], ["envelopes", "envelope"], ["napkins", "napkin"], ["stickers", "sticker"]]);
  return xq(rnd, L, form(rnd, `A shop pays ${M(P)} for ${t2(k)} ${m}. It sells them in packs of 10 for ${M(S)} a pack. How much more does the shop get for one pack than it paid for the 10 ${m}?`, `A box of ${t2(k)} ${m} costs ${M(P)}. In another shop, a pack of 10 of the same ${m} costs ${M(S)}. How much cheaper are 10 ${m} from the box?`), g, [
    [ten, `That is the price of 10 ${m} from the box. Compare it with ${M(S)}.`], [sub(S, sh(ten, -1)), `That takes away the price of only one ${one}.`], [add(S, ten), "That adds the two prices. Subtract to compare them."], [S, "That is the price of one pack. Subtract what 10 from the box cost."], [sh(g, 1), RT],
  ], `10 ${m} from the box cost ${M(P)} ${D} ${t2(k - 1)} = ${M(ten)}. Then ${M(S)} − ${M(ten)} = ${M(g)}.`, M);
};
/** 6.2.1: an estimate, and one more rounded price. */
const es: Maker = (rnd) => {
  const d0 = int(rnd, 3, 9) * 10, d = d0 + pick(rnd, [-2, -1, 1, 2]), q = int(rnd, 5, 12), l = int(rnd, 2, 6), n = d0 * q, N = md(rnd, n - d0 * 0.12, n + d0 * 0.12), S = md(rnd, l - 0.1, l + 0.1), R = q + l;
  const c: TCand[] = ([[W(q), "That is only the first part. Each person pays for the second thing, too."], [W(q * 10 + l), "The first estimate is 10 times too great."], [W(2 * R), "That is twice as much as one person pays."], [W(n + l), "The first price is for all of them. Divide it first."], ...(Math.abs(q - l) < R * 0.6 && q > l ? [[W(q - l), "That subtracts the second price. Each person pays both."]] : []), [W(Math.max(1, Math.round(R * 0.4))), Math.max(1, Math.round(R * 0.4)) === l ? "That is only the second thing. Each person pays for the first one, too." : "That is much too little: look at the first price again."]] as [Dn, string][]).filter(([x]) => Math.abs(v(x) - R) > 0.24 * R).map(([x, t]) => [`$${F(x)}`, t]);
  return tt(rnd, L, form(rnd, `${d} people share the ${M(N)} for a bus trip equally. Each of them also buys a ticket for ${M(S)}. About how much does each person pay in all?`, `A class of ${d} children pays ${M(N)} for a visit to the zoo. Each child also pays ${M(S)} for a snack. About how much is that for each child?`), `$${R}`, c,
    `${M(N)} is close to $${cm(n)} and ${d} is close to ${d0}: ${cm(n)} ${D} ${d0} = ${q}. ${M(S)} is about $${l}, and $${q} + $${l} = $${R}.`);
};
/** two parts of an area model in words: the side, one part inside and the whole quotient; the other part is asked */
const a1: Maker = (rnd) => {
  const d = int(rnd, 3, 9), a = int(rnd, 2, 9), t: Dn = [int(rnd, 1, 9), pick(rnd, [1, 1, 2])], Q = add(W(a), t), R = mul(W(d), t), x = d * a;
  return xq(rnd, L, form(rnd, `An area model for a division has two parts. The side is ${d}, and the left part has ${x} inside. All the numbers on top make ${F(Q)}. What number is inside the right part?`, `A dividend is split into two parts on an area model with ${d} at the side. One part is ${x}, and the whole quotient is ${F(Q)}. What is the other part of the dividend?`), R, [
    [t, `That is the number on top of this part. Multiply it by ${d}.`], [mul(W(d), Q), "That is the whole dividend, both parts together."], [sh(R, 1), RT], [sh(R, -1), LT], [W(a), "That is the number on top of the other part."],
  ], `On top of the first part is ${x} ${D} ${d} = ${a}. So ${F(Q)} − ${a} = ${F(t)} is on top of the other part, and ${d} ${X} ${F(t)} = ${F(R)}.`);
};
/** 6.3.2: one group first, then some of the groups together. */
const bk: Maker = (rnd) => {
  const { d, k, q, N } = re(() => { const d = int(rnd, 4, 9), k = int(rnd, 2, d - 1), q: Dn = [int(rnd, 12, 68), 2], N = mul(W(d), q); return q[0] % 10 ? { d, k, q, N } : undefined; }), R = mul(W(k), q);
  return xq(rnd, L, `Blocks that show ${F(N)} are shared equally among ${d} groups. ${form(rnd, `Then ${k} of the groups put their blocks together. What number do these blocks show?`, `What number do the blocks of ${k} groups show together?`)}`, R, [
    [q, "That is only one group."], [nm([Math.round(N[0] * 10 ** (2 - N[1]) / k), 2]), `That shares the blocks among ${k} groups, but there are ${d}.`], [sub(N, R), `That is what the other groups have.`], [sh(R, 1), RT], [sh(R, -1), LT], [sub(N, q), "That takes only one group away."],
  ], `One group has ${q2(N, W(d))} = ${F(q)}, and ${k} groups have ${k} ${X} ${F(q)} = ${F(R)}.`);
};
/** 6.4.1: nobody says that the side must be found. */
const a2: Maker = (rnd) => {
  const d = even(rnd, 12, 25), a = int(rnd, 2, 9), b: Dn = [int(rnd, 2, 9), 1], i1 = W(d * a), i2 = mul(W(d), b), R = add(i1, i2);
  return xq(rnd, L, form(rnd, `An area model has two parts, and the number at the side is hidden. The left part has ${a} on top and ${d * a} inside. The right part has ${F(b)} on top. What is the whole dividend?`, `On an area model the divisor is hidden. One part has ${a} on top and ${d * a} inside, and the other part has ${F(b)} on top. What number is divided?`), R, [
    [i2, "That is only the part under the second number."], [i1, "That is only the part that was given."], [add(i1, b), `${F(b)} is on top. The part under it is ${d} ${X} ${F(b)}.`], [add(W(a), b), "That is the quotient, not the dividend."], [add(i1, sh(i2, 1)), `${d} ${X} ${F(b)} is ${F(i2)}, not ${F(sh(i2, 1))}.`], [W(d), "That is the divisor."],
  ], `The side is ${d * a} ${D} ${a} = ${d}. The other part is ${d} ${X} ${F(b)} = ${F(i2)}, and ${F(i1)} + ${F(i2)} = ${F(R)}.`);
};
/** 6.4.2: the whole number first, then another divisor. */
const dq: Maker = (rnd) => {
  const { d, e, n, p, q } = re(() => { const ds = [12, 15, 16, 20, 24, 25, 28, 32, 35, 36, 40, 45, 48], d = pick(rnd, ds), e = pick(rnd, ds), n = int(rnd, 14, 198); if (d === e || (n * 100) % d || (n * 100) % e) return undefined; const p = nm([(n * 100) / d, 2]), q = nm([(n * 100) / e, 2]); return p[1] && q[1] ? { d, e, n, p, q } : undefined; });
  return xq(rnd, L, form(rnd, `A whole number divided by ${d} is ${F(p)}. What is the same number divided by ${e}?`, `${who(rnd)} divides a whole number by ${d} and gets ${F(p)}. What is the quotient when the same number is divided by ${e}?`), q, [
    [W(n), `That is the whole number itself. Divide it by ${e}.`], [[Number(`${Math.floor(n / e)}${n % e}`), String(n % e).length], `The remainder cannot simply go behind the point. It must be divided by ${e}, too.`], [W(Math.floor(n / e)), "Something is still left to divide."], [sh(q, 1), RT], [sh(q, -1), LT], [p, `That is the quotient with ${d}. The divisor is ${e} now.`],
  ], `Go back with multiplication: ${d} ${X} ${F(p)} = ${n}. Then ${n} ${D} ${e} = ${F(q)}.`);
};
/** 6.4.3: × was pressed instead of ÷. */
const nz: Maker = (rnd) => {
  const { d, q, n, W1 } = re(() => { const d = int(rnd, 11, 24), q: Dn = [int(rnd, 12, 49), 1], n = mul(W(d), q); return d % 10 && q[0] % 10 && n[1] === 1 ? { d, q, n, W1: mul(W(d), n) } : undefined; }), N = who(rnd);
  return xq(rnd, L, form(rnd, `${N} wants to divide a number by ${d}, but multiplies it by ${d} and gets ${F(W1)}. What is the right answer?`, `On a calculator, ${N} presses ${X} ${d} instead of ${D} ${d}. The display shows ${F(W1)}. What should it show?`), q, [
    [n, `That is the number itself. It still has to be divided by ${d}.`], [mul(W(d), W1), "That multiplies once more. Go back with division."], [sh(q, 1), RT], [sh(q, -1), LT], [sh(n, -1), `That is the number divided by 10, not by ${d}.`],
  ], `The number is ${q2(W1, W(d))} = ${F(n)}. Now divide it: ${q2(n, W(d))} = ${F(q)}.`);
};
/** 6.5.1: small pieces and ten times smaller ones. */
const pv: Maker = (rnd) => {
  const b = int(rnd, 2, 9), q = int(rnd, 3, 12), N: Dn = nm([b * q, 1]), R = 9 * q, x: Dn = [b, 1], y: Dn = [b, 2];
  return wn(rnd, L, form(rnd, `How many more times does ${F(y)} fit into ${F(N)} than ${F(x)} does?`, `${who(rnd)} cuts two strips of paper that are both ${F(N)} units long. One is cut into pieces of ${F(y)} units and the other into pieces of ${F(x)} units. How many more small pieces than big pieces are there?`), R, [
    [10 * q, `That is how many times ${F(y)} fits. Subtract the other number.`], [q, `That is how many times ${F(x)} fits.`], [11 * q, "That adds the two numbers. Subtract to find how many more."], [10 * q - b, "Subtract the other quotient, not the size of a piece."], [90 * q, "That is 10 times too many."],
  ], `${F(N)} ${D} ${F(y)} = ${10 * q} and ${F(N)} ${D} ${F(x)} = ${q}. Then ${10 * q} − ${q} = ${R}.`);
};
/** 6.5.2: the number first, then another divisor. */
const dw: Maker = (rnd) => {
  const { a, n, b, R, p } = re(() => { const a: Dn = [int(rnd, 2, 19), 1], b: Dn = [int(rnd, 2, 15), 2], R = int(rnd, 12, 90), n = mul(W(R), b), p = mul(n, a); return a[0] % 10 && b[0] % 10 && n[1] === 1 && p[1] === 2 && n[0] > 12 && n[0] < 150 ? { a, n, b, R, p } : undefined; });
  return wn(rnd, L, form(rnd, `A number times ${F(a)} is ${F(p)}. What is this number divided by ${F(b)}?`, `${who(rnd)} thinks of a number. The number times ${F(a)} is ${F(p)}. What is the number divided by ${F(b)}?`), R, [
    [R * 10, RT], [R % 10 ? 0 : R / 10, LT], [v(mul(p, a)), `That multiplies by ${F(a)} again. Divide to find the number.`], [v(n), `That is the number. It still has to be divided by ${F(b)}.`], [Math.round(v(p) / v(b)), `That divides ${F(p)}, but ${F(p)} is not the number yet.`],
  ], `The number is ${q2(p, a)} = ${F(n)}. Then ${q2(n, b)}: multiply both by 100, and it is ${R}.`);
};
/** 6.6.1: how many jars, then the price of all of them. */
const wp: Maker = (rnd) => {
  const u = sys.us ? "quarts" : "liters", { c, n, T } = re(() => { const c: Dn = nm(pick(rnd, (sys.us ? [[25, 2], [5, 1], [75, 2], [4, 1]] : [[25, 2], [5, 1], [75, 2], [3, 1], [35, 2]]) as Dn[])), n = int(rnd, sys.us ? 14 : 12, sys.us ? 40 : 36), T = mul(c, W(n)); return T[1] < 2 ? { c, n, T } : undefined; });
  const honey = rnd() < 0.5, price = honey ? md(rnd, v(c) * 12, v(c) * 16) : md(rnd, 1 + v(c) * 2, 1.5 + v(c) * 4), R = mul(W(n), price), [thing, box] = honey ? ["honey", "jar"] : ["lemonade", "bottle"];
  return xq(rnd, L, form(rnd, `${F(T)} ${u} of ${thing} are filled into ${box}s of ${F(c)} ${u}. Each ${box} is sold for ${M(price)}. How much money do all the ${box}s bring in?`, `A farm has ${F(T)} ${u} of ${thing}. One ${box} holds ${F(c)} ${u} and costs ${M(price)}. How much do all the ${box}s cost together?`), R, [
    [mul(T, price), `${M(price)} is the price of one ${box}, not of one of the ${F(T)} ${u}.`], [W(n), `That is the number of ${box}s. Multiply it by the price.`], [mul(mul(T, c), price), `Divide ${F(T)} by ${F(c)} to find the number of ${box}s; do not multiply.`], [sh(R, -1), LT], [sub(R, price), `That is one ${box} too few.`], [add(R, price), `That is one ${box} too many.`],
  ], `There are ${q2(T, c)} = ${n} ${box}s, and ${n} ${X} ${M(price)} = ${M(R)}.`, M);
};
export const EXTRA6 = { de, dp, dm, pd, es, a1, bk, a2, dq, nz, pv, dw, wp };

// ======================= third questions =======================
/** 6.1.3, medium: the same hidden number in two divisions. */
const dmSame: Maker = (rnd) => {
  const k = int(rnd, 1, 3), a = dd(rnd, 11, 989, 1), b = dd(rnd, 101, 989, 0), R = sh(b, -k);
  return xq(rnd, "medium", `The same number is missing in both divisions. ${F(a)} ${D} ___ = ${F(sh(a, -k))} and ${F(b)} ${D} ___ = ? ${form(rnd, "What is the second quotient?", "What must stand in place of the question mark?")}`, R, [
    [sh(b, k), "The point moved the wrong way: dividing makes the number smaller."], [sh(R, 1), RT], [sh(R, -1), LT], [W(10 ** k), "That is the missing divisor. Now use it in the second division."],
  ], `In the first division the point moves ${pc(k, "place")} to the left, so the missing number is ${t2(k)}. Then ${F(b)} ${D} ${t2(k)} = ${F(R)}.`);
};
/** 6.2.1, hard: is the exact quotient more or less than the estimate, and why? */
const esSide: Maker = (rnd) => {
  const d = int(rnd, 4, 9), q = int(rnd, 4, 9), up = rnd() < 0.5, n = d * q, N = dd(rnd, up ? n - d * 0.3 : n + 0.2, up ? n - 0.2 : n + d * 0.3, 1), o = (more: boolean, gt: boolean) => `${more ? "More" : "Less"} than ${q}, because ${F(N)} is ${gt ? "greater" : "less"} than ${n}`, gt = !up;
  return tt(rnd, "hard", form(rnd, `${who(rnd)} estimates ${F(N)} ${D} ${d} with ${n} ${D} ${d} = ${q}. Is the exact quotient more or less than ${q}?`, `For ${F(N)} ${D} ${d} the estimate is ${n} ${D} ${d} = ${q}. What is true of the exact quotient?`), o(gt, gt), [
    [o(!gt, gt), "The comparison is right, but a greater dividend makes a greater quotient."], [o(gt, !gt), `Compare ${F(N)} and ${n} again.`], [o(!gt, !gt), `Compare ${F(N)} and ${n} again.`],
  ], `The divisor stays the same, so ${gt ? "a greater" : "a smaller"} dividend makes ${gt ? "a greater" : "a smaller"} quotient.`);
};
/** 6.3.1, medium: a part inside is asked. */
const amIn: Maker = (rnd) => {
  const d = int(rnd, 3, 9), top: Dn[] = [W(int(rnd, 1, 4) * 10), W(int(rnd, 1, 9)), [int(rnd, 1, 9), 1]], i = int(rnd, 1, 2), t = top[i], R = mul(W(d), t);
  return { ...xq(rnd, "medium", form(rnd, "One part inside this area model is missing. What number belongs there?", "Find the number that is missing inside the area model."), R, [
    [t, `That is the number on top. Multiply it by ${d}.`], [add(W(d), t), `Multiply ${d} by ${F(t)}; do not add.`], [sh(R, 1), RT], [sh(R, -1), LT], [mul(W(d), top[3 - i]), "That belongs under another number on top."],
  ], `The part inside is the side times the top: ${d} ${X} ${F(t)} = ${F(R)}.`), pic: { kind: "amodel", top: top.map(v), side: d, show: top.map((x, j) => (j === i ? null : v(mul(W(d), x)))), wide: true } };
};
const cubes = (r: number, c: number) => `${pc(r, "rod")} and ${pc(c, "small cube")}`;
/** 6.3.2, easy: what one group gets, in blocks. */
const bkGet: Maker = (rnd) => {
  const { d, r, c } = re(() => { const d = int(rnd, 2, 4), r = int(rnd, 1, Math.floor(9 / d)), c = int(rnd, 1, Math.floor(9 / d)); return r !== c ? { d, r, c } : undefined; }), N: Dn = [d * (r * 10 + c), 2];
  return tt(rnd, "easy", `${F(N)} is shown with ${cubes(d * r, d * c)}. The blocks are shared equally among ${d} groups. ${form(rnd, "Which blocks does each group get?", "What is in one group?")}`, cubes(r, c), [
    [cubes(c, r), "The rods and the small cubes are switched."], [cubes(r, d * c), `The small cubes are shared among ${d} groups, too.`], [cubes(d * r, c), `The rods are shared among ${d} groups, too.`], [cubes(r + 1, c), `${d} groups with ${r + 1} rods need ${d * (r + 1)} rods.`],
  ], `${d * r} rods ${D} ${d} = ${pc(r, "rod")}, and ${d * c} small cubes ${D} ${d} = ${pc(c, "small cube")}.`);
};
/** 6.3.2, medium: what happens with the rods that are left? */
const bkNext: Maker = (rnd) => {
  const { d, t, k, l } = re(() => { const d = int(rnd, 4, 8), t = int(rnd, 11, 49), k = Math.floor(t / d), l = t % d; return l > 1 && k > 0 ? { d, t, k, l } : undefined; }), o = (n: number) => `Trade them for ${n} small cubes`;
  return tt(rnd, "medium", form(rnd, `${t} rods are shared equally among ${d} groups. Each group gets ${pc(k, "rod")}, and ${l} rods are left. What is the next step?`, `To find ${F([t, 1])} ${D} ${d}, ${who(rnd)} gives ${pc(k, "rod")} to each of ${d} groups. ${l} rods are left. What comes next?`), o(l * 10), [
    [o(l), "A rod is worth 10 small cubes, not 1."], [o(l * 100), "A flat is worth 100 small cubes. A rod is worth only 10."], [`Give the ${l} rods to the first ${l} groups`, "Then the groups do not all get the same."], [`Trade them for ${l * 10} flats`, "A flat is greater than a rod. Trade for smaller blocks."],
  ], `Each rod is 10 small cubes: ${l} ${X} 10 = ${l * 10}. They can be shared among the ${d} groups.`);
};
/** 6.3.2, hard: share with all the trades. */
const bkAll: Maker = (rnd) => {
  const { d, r, c, n } = re(() => { const d = int(rnd, 3, 9), r = int(rnd, 1, 9), c = int(rnd, 1, 9), n = d * (r * 10 + c); return r !== c && n > 110 && n % 10 && Math.floor(n / 10) % 10 && Math.floor(n / 100) < d && (Math.floor(n / 10) % d) ? { d, r, c, n } : undefined; }), f = Math.floor(n / 100), a = Math.floor(n / 10) % 10, b = n % 10, t = f * 10 + a, l = t - d * r;
  return tt(rnd, "hard", `${pc(f, "flat")}, ${pc(a, "rod")} and ${pc(b, "small cube")} are shared equally among ${d} groups. Blocks are traded where it is needed. ${form(rnd, "Which blocks does each group get?", "What does each group have at the end?")}`, cubes(r, c), [
    [cubes(c, r), "The rods and the small cubes are switched."], [cubes(r + 1, c), `${d} groups with ${r + 1} rods need ${d * (r + 1)} rods, but there are only ${t}.`], [cubes(r, c + 1), `That needs ${d} small cubes more than there are.`], ...(r > 1 ? [[cubes(r - 1, c), `There are enough rods for ${r} in each group.`] as TCand] : []), ...(c > 1 ? [[cubes(r, c - 1), "Then some small cubes are left that can still be shared."] as TCand] : []),
  ], `${pc(f, "flat")} and ${pc(a, "rod")} make ${t} rods: ${r} for each group, and ${l} left. ${pc(l, "rod")} and ${pc(b, "small cube")} make ${l * 10 + b} small cubes: ${c} for each group.`);
};
/** 6.4.1, hard: the side is hidden, and so is a part inside. */
const amTwo: Maker = (rnd) => {
  const d = even(rnd, 12, 25), top: Dn[] = [W(int(rnd, 2, 4) * 10), W(int(rnd, 2, 9)), [int(rnd, 1, 9), 1]], i = int(rnd, 1, 2), t = top[i], R = mul(W(d), t), o = top[i === 1 ? 2 : 1], k = i === 1 ? top[2] : top[1], K = mul(W(d), k);
  return { ...xq(rnd, "hard", form(rnd, "The side and one part inside this area model are missing. What is the missing part inside?", "Two numbers are missing on this area model. Which number belongs inside?"), R, [
    [W(d), "That is the side. Now multiply it by the number on top of the missing part."], [t, `That is the number on top. Multiply it by the side, ${d}.`], [sh(R, 1), RT], [sh(R, -1), LT], [mul(W(d), o), "That belongs under another number on top."],
  ], `The side is ${q2(K, k)} = ${d}. The missing part is ${d} ${X} ${F(t)} = ${F(R)}.`), pic: { kind: "amodel", top: top.map(v), side: d, show: top.map((x, j) => (j === i ? null : v(mul(W(d), x)))), wide: true, askSide: true } };
};
export const THIRD6: Partial<Record<keyof typeof EXTRA6, Thirds>> = {
  dm: { medium: dmSame }, es: { hard: esSide }, a1: { medium: amIn }, bk: { easy: bkGet, medium: bkNext, hard: bkAll }, a2: { hard: amTwo },
};
