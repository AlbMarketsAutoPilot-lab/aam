// Grade 5 Topic 9: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. Then the levels' own third questions. test/g5/extra09.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import type { Thirds } from "../gk/shared";
import type { Question } from "../course";
import { type Maker, sys, wn } from "./build";
import { fq } from "./frac07";
import { add, den, F, gcd, grid, K, mul, type R, type RC, S, sub, v, whole } from "./frac08";
import { D, form, re, who, X } from "./shared";

const L = "extra" as const;
const f2 = (rnd: Rnd, level: Question["level"], q: string, a: R, c: RC[], why: string, extra: Partial<Question> = {}) => fq(rnd, level, q, a, c, why, extra, S);
const U = (n: number): R => [1, n];
const u = (m: string, us: string) => (sys.us ? us : m);
const fine = (r: R, lim = 60) => r[0] > 0 && !whole(r) && den(r) <= lim;

/** 9.1.1: two groups put everything together. Metric and US. */
const fd: Maker = (rnd) => {
  const { a, n, b, m, A } = re(() => { const n = int(rnd, 3, 9), m = int(rnd, 3, 9), a = int(rnd, 1, n - 1), b = int(rnd, 1, m - 1), A: R = [a + b, n + m]; return a + b > 2 && n !== m && a !== b && Math.abs(a / n - b / m) > 0.1 ? { a, n, b, m, A } : undefined; });
  const [x, one, all] = pick(rnd, [[u("liter", "quart"), "juice", "pour all the juice together"], [u("kilogram", "pound"), "clay", "put all the clay together"], ["pie", "", "put all the pies together"]]), am = (k: number) => `${k} ${x}${k > 1 ? "s" : ""}${one ? ` of ${one}` : ""}`;
  return f2(rnd, L, `One group has ${am(a)} for ${n} children. Another group has ${am(b)} for ${m} children. The two groups ${all} and share equally. ${form(rnd, `What part of a ${x} does each child get?`, `How much is one share? Give it as a part of a ${x}.`)}`, A, [
    [add([a, n], [b, m]), "That adds the two shares. Add the amounts and the children instead."], [[a, n], "That is a share in the first group alone."], [[b, m], "That is a share in the second group alone."], [[a + b, n], "All the children share, not only the first group."], [[a + b, m], "All the children share, not only the second group."], [U(n + m), `That is the share of 1 ${x}. There are ${a + b}.`],
  ], `Together: ${a} + ${b} = ${a + b} ${x}s and ${n} + ${m} = ${n + m} children. ${a + b} ${D} ${n + m} = ${a + b}/${n + m}${gcd(a + b, n + m) > 1 ? ` = ${S(A)}` : ""}.`);
};
/** 9.2.1: two divisions with the same quotient. */
const rd: Maker = (rnd) => {
  const { a, n, b, r } = re(() => { const p = int(rnd, 1, 7), q = int(rnd, 2, 12), i = int(rnd, 2, 6), j = int(rnd, 2, 9); return p !== q && gcd(p, q) === 1 && i !== j && q * j < 100 ? { a: p * i, n: q * i, b: p * j, r: q * j } : undefined; }), g = gcd(a, n);
  return wn(rnd, L, form(rnd, `Both divisions have the same quotient. ${a} ${D} ${n} = ${b} ${D} ___. Which number is missing?`, `Which number makes this true? ${a} ${D} ${n} = ${b} ${D} ___`), r, [
    [n + b - a, `That adds or subtracts the same number. The fractions ${a}/${n} and ${b}/${n + b - a} are not equal.`], [n, `Then both divisors are the same, but ${a} and ${b} are not.`], [a, `That is the first number of the other division.`], [b, "Then the quotient is 1."], [n * b, `Do not forget to divide by ${a}.`], [n / g, `That is the denominator of the quotient in simplest form.`],
  ], `${a}/${n} = ${S([a, n])}. ${b} is ${b / (a / g)} ${X} ${a / g}, so the divisor is ${b / (a / g)} ${X} ${n / g} = ${r}.`, { u: 1 });
};
/** 9.2.2: something is added after the sharing. Metric and US. */
const md: Maker = (rnd) => {
  const ds = sys.us ? [2, 3, 4, 8] : [2, 4, 5, 10], { T, n, e, A } = re(() => { const n = int(rnd, 4, 12), T = int(rnd, 2 * n, 6 * n), e = add(K(int(rnd, 0, 2)), F(rnd, ds)), A = add([T, n], e); return !whole([T, n]) && fine(A, 40) ? { T, n, e, A } : undefined; }), q: R = [T, n];
  const [x, s1, s2] = pick(rnd, [[u("kilogram", "pound"), `${T} ${u("kilogram", "pound")}s of soil are shared equally by ${n} flower pots.`, "pot"], [u("liter", "quart"), `${T} ${u("liter", "quart")}s of water are poured equally into ${n} buckets.`, "bucket"]]);
  return f2(rnd, L, `${s1} Then ${S(e)} ${x}${v(e) > 1 ? "s" : ""} more ${v(e) > 1 ? "are" : "is"} put into every ${s2}. ${form(rnd, `How many ${x}s are in each ${s2} now?`, `How many ${x}s does each ${s2} hold now?`)}`, A, [
    [q, `That is before the ${S(e)} ${x}${v(e) > 1 ? "s" : ""} came.`], [mul(add(K(T), e), U(n)), `Every ${s2} gets ${S(e)} more, not all of them together.`], [[T + n * e[0], n * (e[1] + 1)], "Add with a common denominator."], [add(K(Math.floor(T / n)), e), `The ${T % n} left over must be shared, too.`], [sub(q, e), "That takes it away. It is added."], [add(q, add(e, e)), `The ${S(e)} is added once to every ${s2}.`],
  ], `${T} ${D} ${n} = ${S(q)}. Then ${S(q)} + ${S(e)} = ${S(A)}.`);
};
/** 9.3.1: the hops change on the way. */
const wm: Maker = (rnd) => {
  const { n, m, a, b } = re(() => { const n = int(rnd, 2, 10), m = int(rnd, 2, 10), a = int(rnd, 2, 6), b = a + int(rnd, 1, 6); return n !== m && b - a !== a ? { n, m, a, b } : undefined; }), w = pick(rnd, ["A rabbit", "A frog", "A beetle", "A robot"]), r = a * n + (b - a) * m;
  return wn(rnd, L, `${w} starts at 0. It moves in hops of 1/${n} up to ${a} and then in hops of 1/${m} up to ${b}. ${form(rnd, "How many hops does it make in all?", "How many hops are that?")}`, r, [
    [a * n + b * m, `The second part starts at ${a}, so it is ${b - a} long, not ${b}.`], [a * n, "That is only the first part."], [(b - a) * m, "That is only the second part."], [b * n, `That takes hops of 1/${n} all the way.`], [b * m, `That takes hops of 1/${m} all the way.`], [b * (n + m), "Each kind of hop goes only a part of the way."],
  ], `First part: ${a} ${D} 1/${n} = ${a * n}. Second part: ${b} − ${a} = ${b - a}, and ${b - a} ${D} 1/${m} = ${(b - a) * m}. ${a * n} + ${(b - a) * m} = ${r}.`, { u: 1 });
};
/** 9.3.2: a part of all the small parts. */
const wa: Maker = (rnd) => {
  const { w, n, f, r } = re(() => { const w = int(rnd, 2, 9), n = pick(rnd, [4, 6, 8, 9, 10, 12, 15]), f = F(rnd, [3, 4, 5, 6, 8]), r = (w * n * (f[1] - f[0])) / f[1]; return Number.isInteger(r) && f[0] * 2 !== f[1] ? { w, n, f, r } : undefined; }), t = w * n, c = pick(rnd, ["blue", "red", "green"]);
  return wn(rnd, L, `${w} squares are cut into equal parts, and each part is 1/${n} of a square. ${S(f)} of all the parts are ${c}, and the others are white. ${form(rnd, "How many parts are white?", "How many white parts are there?")}`, r, [
    [t - r, `That is the number of ${c} parts.`], [t, "That is the number of all the parts."], [(f[1] - f[0]), `That is the numerator of the white part ${S([f[1] - f[0], f[1]])}. Take it of ${t}.`], [t / f[1], `That is only 1/${f[1]} of all the parts.`], [Math.round((n * (f[1] - f[0])) / f[1]), "That is for one square only."], [w, "That is the number of squares."],
  ], `${w} ${D} 1/${n} = ${t} parts. White: ${S([f[1] - f[0], f[1]])} of ${t} is ${r}.`, { u: 1 });
};
/** 9.4.1: the quotient is D greater than the number. */
const wu: Maker = (rnd) => {
  const { n, x } = re(() => { const n = int(rnd, 3, 12), x = int(rnd, 3, 25); return x !== n ? { n, x } : undefined; }), d = x * (n - 1);
  return wn(rnd, L, form(rnd, `You divide a secret number by 1/${n}. The quotient is ${d} greater than the secret number. What is the secret number?`, `A number gets ${d} greater when it is divided by 1/${n}. What is the number?`), x, [
    [x * n, "That is the quotient, not the number."], [Math.round(d / n), `That divides ${d} by ${n}. But one of the ${n} parts only takes the place of the whole.`], [d, `That is how much greater the quotient is.`], [n, "That is the number of parts in one whole."], [d * n, `That divides ${d} by 1/${n}.`], [d - n, `That subtracts ${n}. Every whole gives ${n - 1} more.`],
  ], `Every whole becomes ${n} parts, that is ${n - 1} more. ${d} ${D} ${n - 1} = ${x}. Check: ${x} ${D} 1/${n} = ${x * n}, and ${x * n} − ${x} = ${d}.`, { u: 1 });
};
/** 9.5.1: a part of two columns that are cut in different ways. */
const um: Maker = (rnd) => {
  const { n, k, m, A } = re(() => { const n = int(rnd, 2, 9), k = int(rnd, 2, 6), m = int(rnd, 2, 6), A = add(U(n * k), U(n * m)); return k < m && fine(A, 72) ? { n, k, m, A } : undefined; }), [a, b] = rnd() < 0.5 ? [k, m] : [m, k];
  return f2(rnd, L, `A square is cut into ${n} equal columns. The first column is cut into ${a} equal parts, and the second one into ${b} equal parts. ${form(rnd, "One part of each of these two columns is red. What part of the square is red?", "You color one part of the first column and one part of the second column. What part of the square is colored?")}`, A, [
    [U(n * a), "That is only the part in the first column."], [U(n * b), "That is only the part in the second column."], [add(U(a), U(b)), "That adds parts of a column. They must be parts of the square."], [U(n * (a + b)), "That adds the numbers of parts. Add the two fractions instead."], [[2, n * (a + b)], "The two parts do not have the same size. Use a common denominator."], [add(U(n + a), U(n + b)), "Every column is cut, so the denominators are multiplied, not added."],
  ], `The parts are 1/${n} ${D} ${a} = 1/${n * a} and 1/${n} ${D} ${b} = 1/${n * b}. Together: ${S(A)}.`);
};
/** 9.5.2: both sides have the same quotient. */
const uw: Maker = (rnd) => {
  const { a, b, c, r } = re(() => { const a = int(rnd, 2, 12), b = int(rnd, 2, 12), c = int(rnd, 2, 12), r = (a * b) / c; return a !== c && b !== c && Number.isInteger(r) && r > 1 && r < 50 ? { a, b, c, r } : undefined; });
  return wn(rnd, L, form(rnd, `Which whole number is missing? 1/${a} ${D} ${b} = 1/${c} ${D} ___`, `Both sides have the same value: 1/${a} ${D} ${b} = 1/${c} ${D} ___. What number goes in the blank?`), r, [
    [a * b, `That is the denominator of the left side. Now divide it by ${c}.`], [b, `1/${c} is not equal to 1/${a}, so the whole numbers are not equal.`], [a, `Then the right side is 1/${c * a}, not 1/${a * b}.`], [a + b - c > 1 ? a + b - c : a + b, "The numbers must be multiplied, not added."], [a * b * c, "That multiplies all three numbers."], [c, `Then the right side is 1/${c * c}, not 1/${a * b}.`],
  ], `The left side is 1/${a * b}. ${c} ${X} ${r} = ${a * b}, so the missing number is ${r}.`, { u: 1 });
};
/** 9.6.1: both kinds of division, from one rectangle to the next. */
const am: Maker = (rnd) => {
  const { w, n, m, r } = re(() => { const w = int(rnd, 2, 6), n = int(rnd, 2, 9), m = int(rnd, 2, 9), r = w * n * m; return n !== m && r <= 240 ? { w, n, m, r } : undefined; }), [a, b] = pick(rnd, [["rectangle", "rectangle"], ["strip", "strip"]]);
  return f2(rnd, L, `A ${a} has an area of ${w} square units and is 1/${n} unit wide. Another ${b} has the same length, but its area is only 1/${m} square unit. ${form(rnd, "How wide is it, in units?", "What is its width in units?")}`, U(r), [
    [U(w * m), `That is 1/${m} ${D} ${w}. But ${w} is the area of the first ${a}, not its length.`], [U(n * m), `That leaves out the area ${w}.`], [U(w * n), `That divides 1 by the length. The area is 1/${m}.`], [[w * n, m], `That multiplies 1/${m} by the length. Divide by it.`], [U(w * n + m), "The denominators must be multiplied, not added."], [U(n), `That is the width of the first ${a}.`], [U(2 * r), "That is only half as wide as it must be."], [U(r + w * n), `That divides by ${m + 1} instead of ${m}.`],
  ], `The length is ${w} ${D} 1/${n} = ${w * n} units. The width is 1/${m} ${D} ${w * n} = 1/${r} unit.`);
};
/** 9.6.2: the hops of two lines compared. */
const nb: Maker = (rnd) => {
  const { n, k, m, j, A } = re(() => { const n = int(rnd, 2, 9), k = int(rnd, 2, 6), m = int(rnd, 2, 9), j = int(rnd, 2, 6), A = sub(U(n * k), U(m * j)); return n !== m && k !== j && fine(A, 72) ? { n, k, m, j, A } : undefined; });
  return f2(rnd, L, `On one number line ${k} equal hops lead from 0 to 1/${n}. On another one ${j} equal hops lead from 0 to 1/${m}. ${form(rnd, "How much longer is one hop on the first line than one on the second line?", "What is the difference between the lengths of one hop on each line?")}`, A, [
    [U(n * k), "That is one hop on the first line."], [U(m * j), "That is one hop on the second line."], [add(U(n * k), U(m * j)), "That adds the two lengths. The question asks for the difference."], [sub(U(n), U(m)), "That compares the two ends, not the hops."], [U(Math.abs(m * j - n * k)), "Do not subtract the denominators. Use a common denominator."], [sub(U(n + k), U(m + j)), "The denominators must be multiplied by the number of hops, not added to it."],
  ], `One hop is 1/${n} ${D} ${k} = 1/${n * k} on the first line and 1/${m} ${D} ${j} = 1/${m * j} on the second line. 1/${n * k} − 1/${m * j} = ${S(A)}.`);
};
/** 9.6.3: divided by the unit fraction instead of by the whole number. */
const bo: Maker = (rnd) => {
  const n = int(rnd, 2, 9), r = int(rnd, 2, n > 7 ? 11 : 15), x = r * n, q = x * n, P = who(rnd);
  return wn(rnd, L, form(rnd, `${P} should divide a number by ${n}, but divides it by 1/${n} and gets ${q}. What is the right answer?`, `A number divided by 1/${n} is ${q}. What is the same number divided by ${n}?`), r, [
    [x, `That is the number itself. Now divide it by ${n}.`], [q, `That is the number divided by 1/${n}.`], [q * n, `That multiplies by ${n} instead of dividing.`], [x * n + n, `Do not add. Every whole had ${n} parts.`], [x + n, `That adds ${n}. Divide by it.`], [x - n, `That subtracts ${n}. Divide by it.`],
  ], `The number is ${q} ${D} ${n} = ${x}, because every whole gave ${n} parts. ${x} ${D} ${n} = ${r}.`, { u: 1 });
};
/** 9.7.1: bought in one piece, sold in small ones. Metric and US. */
const wp: Maker = (rnd) => {
  const { w, n, p, c, r } = re(() => { const w = int(rnd, 2, 8), n = int(rnd, 2, 8), p = int(rnd, 2, 5), c = w * int(rnd, 2, 9), r = w * n * p - c; return r > 5 && c > 6 ? { w, n, p, c, r } : undefined; }), t = w * n, P = who(rnd);
  const [x, g, one, many] = pick(rnd, [[u("meter", "yard"), "ribbon", "piece", "pieces"], [u("kilogram", "pound"), "honey candy", "bag", "bags"], [u("liter", "quart"), "lemonade", "cup", "cups"]]);
  return wn(rnd, L, `${P} pays $${c} for ${w} ${x}s of ${g}, makes ${many} of 1/${n} ${x} and sells every ${one} for $${p}. ${form(rnd, `How many dollars does ${P} get more than ${P} paid?`, `All the ${many} are sold. How many dollars has ${P} earned, after taking away what ${P} paid?`)}`, r, [
    [t * p, `That is the money for all the ${many}. ${P} paid $${c} before.`], [t * p + c, "That adds what was paid. Take it away."], [t, `That is the number of ${many}, not the money.`], [Math.abs(t - c), `Every ${one} brings $${p}, not $1.`], [Math.abs(w * p - c), `There are ${t} ${many}, not ${w}.`], [c, `That is what ${P} paid.`],
  ], `${w} ${D} 1/${n} = ${t} ${many}. ${t} ${X} $${p} = $${t * p}. $${t * p} − $${c} = $${r}.`, { u: 1, f: (k) => String(k) });
};
/** 9.8.1: a part is used, and the rest is shared. Metric and US. */
const al: Maker = (rnd) => {
  const { W, f, n, A, rest } = re(() => { const f = F(rnd, sys.us ? [3, 4, 6, 8] : [3, 4, 5, 10]), W = f[1] * int(rnd, 2, 8), rest = (W * (f[1] - f[0])) / f[1], n = int(rnd, 3, 9), A: R = [rest, n]; return W <= 60 && f[0] * 2 !== f[1] && fine(A, 12) && v(A) > 0.4 ? { W, f, n, A, rest } : undefined; }), g = W - rest;
  const [x, s1, s2, one] = pick(rnd, [[u("kilogram", "pound"), `A kitchen has ${W} ${u("kilogram", "pound")}s of rice. The cook uses ${S(f)} of it and fills the rest equally into ${n} boxes.`, "box", "box"], [u("liter", "quart"), `A tank holds ${W} ${u("liter", "quart")}s of water. ${S(f)} of it goes to the garden, and the rest is poured equally into ${n} buckets.`, "bucket", "bucket"], [u("meter", "yard"), `A roll has ${W} ${u("meter", "yard")}s of cloth. ${S(f)} of it is used for curtains, and the rest is cut into ${n} equal pieces.`, "piece", "piece"]]);
  return f2(rnd, L, `${s1} ${form(rnd, `How many ${x}s are that for each ${s2}?`, `How many ${x}s does one ${one} get?`)}`, A, [
    [[g, n], "That shares the part that is used. Share the rest."], [[W, n], "That shares everything. A part is already used."], [K(rest), "That is the whole rest. Now share it."], [mul(sub(K(W), f), U(n)), `${S(f)} of it is a part of ${W}, not ${S(f)} ${x}.`], [[rest, n + 1], `There are ${n} equal parts, not ${n + 1}.`], [[n, rest], "The two numbers are swapped: the rest is what is shared."],
  ], `Used: ${S(f)} of ${W} is ${g}. Rest: ${W} − ${g} = ${rest}. ${rest} ${D} ${n} = ${S(A)}.`);
};
export const EXTRA9 = { fd, rd, md, wm, wa, wu, um, uw, am, nb, bo, wp, al };

// ======================= the levels' own third questions =======================
/** 9.3.2 easy: the columns (or rows), not the small parts. */
const waE: Maker = (rnd) => {
  const { w, c, r } = re(() => { const w = int(rnd, 2, 5), c = int(rnd, 2, 5), r = int(rnd, 2, 4); return c !== r && w * c <= 20 ? { w, c, r } : undefined; });
  return wn(rnd, "easy", form(rnd, `Each big square is 1 whole. One column is 1/${c} of a square. How many columns do all the squares have together?`, `Each big square is 1 whole, and every column is 1/${c} of it. What is ${w} ${D} 1/${c}?`), w * c, [
    [w * c * r, "That counts the small parts, not the columns."], [w * r, "That counts the rows of all the squares."], [c, "That is only one square."], [c * r, "That is the number of small parts in one square."], [w + c, "That adds. Every square has the same number of columns."],
  ], `Every square has ${c} columns: ${w} ${D} 1/${c} = ${w} ${X} ${c} = ${w * c}.`, { u: 1, pic: grid([w * c, c], [r, r]).pic });
};
const PAIR = [[2, 3], [2, 4], [3, 4], [3, 6], [4, 5], [4, 6], [5, 6], [4, 8], [6, 12], [2, 6], [6, 8], [6, 9], [8, 12], [5, 10], [6, 10], [4, 12], [3, 12]].filter(([a, b]) => (a * b) % (b - a) === 0);
/** 9.6.2 hard: the way between two unit fractions. */
const nbH: Maker = (rnd) => {
  const [a, b] = pick(rnd, PAIR), k = int(rnd, 2, 9), d = (a * b) / (b - a), A = U(d * k);
  return f2(rnd, "hard", form(rnd, `Point A is at 1/${b}, and point B is at 1/${a}. The way from A to B is divided into ${k} equal hops. How long is one hop?`, `${k} equal hops lead from 1/${b} to 1/${a} on a number line. What is the length of one hop?`), A, [
    [U(d), "That is the whole way from A to B."], [U(a * k), `That starts at 0, not at 1/${b}.`], [U(b * k), `That is the way from 0 to 1/${b}, divided by ${k}.`], [add(U(b), A), "That is the point where the first hop ends, not its length."], [U(d + k), "The denominator must be multiplied by the number of hops."], [U(d * (k + 1)), `There are ${k} hops, not ${k + 1}.`], [U(d * k * 2), "That is only half of one hop."], [U((b - a) * k), "Do not subtract the denominators. Use a common denominator."],
  ], `1/${a} − 1/${b} = 1/${d}. 1/${d} ${D} ${k} = 1/${d * k}.`);
};
export const THIRD9: Partial<Record<keyof typeof EXTRA9, Thirds>> = { wa: { easy: waE }, nb: { hard: nbH } };
