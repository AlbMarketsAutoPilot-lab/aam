// Grade 8 Topic 1: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g8/extra01.ts works every answer out again.
import type { CountPic } from "../../render/art-count";
import { int, pick, type Rnd, shuffled } from "../gk";
import { clean, type Cn, dec as F, fra, imp, type Maker, su, xn, xt } from "./build";
import { at, cb, cm, D, dx, eTxt, ex, expo, form, gcd, M, nb, norm, pow10, re, rep, rt, sci, scq, sAdd, sDiv, sMul, sSub, std, type SN, type TCand, who, X } from "./shared";

const NEG = { int: true, below: true } as const, CNT = { int: true } as const;
const fl = (n: number) => Math.floor(Math.sqrt(n) + 1e-9), sq = (n: number) => fl(n) ** 2 === n;
const non = (r: Rnd, lo: number, hi: number) => re(() => { const n = int(r, lo, hi); return sq(n) ? undefined : n; });
const sg = (n: number) => (n < 0 ? `${M}${cm(-n)}` : cm(n)), P = (n: number) => (n < 0 ? `(${sg(n)})` : sg(n));
/** the answer is a number in scientific notation; other numbers are taken until there are three good mistakes */
const xs = (r: Rnd, make: () => [string, SN, [SN | undefined, string][], string] | undefined) => re(() => { const m = make(); return m && scq(r, "extra", m[0], m[1], m[2], m[3]); });
/** p and its powers: [8, 3] is 8 = 2³ */
const BASE: Record<number, [number, number][]> = { 2: [[4, 2], [8, 3], [16, 4], [32, 5]], 3: [[9, 2], [27, 3], [81, 4]], 5: [[25, 2], [125, 3]], 10: [[100, 2], [1000, 3]] };
const two = (r: Rnd) => { const p = pick(r, [2, 2, 3, 3, 5, 10]), [B, C] = shuffled(r, BASE[p]); return { p, B, C }; };
const as = ([N, b]: [number, number], p: number) => `${cm(N)} = ${p}${ex(b)}`;
/** 1,000⁴ with its comma */
const pw = (b: number, k: number) => `${cm(b)}${ex(k)}`;
const N_ = "n", pn = (p: number) => `${p}ⁿ`;

/** 1.1.1: a quotient of two repeating decimals. */
const rdf: Maker = (r) => {
  const { a, d } = re(() => { const a = int(r, 1, 8), d = int(r, 12, 96); return d % 11 && d / gcd(11 * a, d) <= 30 ? { a, d } : undefined; }), A = rep("0.", String(a)), B = rep("0.", String(d)), v = (11 * a) / d;
  return xn(r, form(r, `What is ${nb(`${A} ${D} ${B}`)}? Give a fraction, a mixed number or a whole number.`, `${A} is divided by ${B}. Which fraction, mixed number or whole number is the quotient?`), v, [
    [(10 * a) / d, `Neither decimal ends, so they are not ${a}/10 and ${d}/100.`], [a / d, `${A} is ${a}/9, and that is ${11 * a}/99, not ${a}/99.`], [1 / v, `That is ${B} ${D} ${A}, the other way around.`], [v * 9, `${A} is ${a}/9, not ${a}.`],
  ], `${A} = ${a}/9 and ${B} = ${d}/99. ${a}/9 ${D} ${d}/99 = ${a}/9 ${X} 99/${d} = ${fra(v)}.`, { f: fra });
};
/** 1.1.2: what is left of the whole after two decimals. */
const fdm: Maker = (r) => {
  const A = who(r), { a, b, n, l } = re(() => {
    const a = pick(r, [[1, 3], [1, 6], [1, 9], [2, 9], [4, 9], [1, 12], [5, 12], [5, 18], [7, 15]]), b = pick(r, [[1, 4], [1, 5], [2, 5], [3, 20], [7, 20], [1, 10], [3, 10], [1, 8]]), n = 10 * int(r, 9, 48), l = n * (1 - a[0] / a[1] - b[0] / b[1]);
    return [l, n * a[0] / a[1], n * b[0] / b[1]].every((v) => Math.abs(v - Math.round(v)) < 1e-7) && l > 20 ? { a, b, n, l: Math.round(l) } : undefined;
  }), x = a[0] / a[1], y = b[0] / b[1], g = clean(x + y);
  return xn(r, `${A} reads ${dx(a[0], a[1])} of a book in the first week and ${F(y)} of the book in the second week. Then ${l} pages are left. How many pages does the book have?`, n, [
    [l / (1 - x), `The second week is missing: ${F(y)} of the book is read, too.`], [l / (1 - y), `The first week is missing: ${dx(a[0], a[1])} of the book is read, too.`], [l / g, `The ${l} pages are left. They are not the part that ${A} has read.`], [n - l, `That is how many pages ${A} has read.`], [l / ((1 - x) * (1 - y)), "Both parts are taken from the whole book, not the second one from the rest."], [l * (1 + g), `The parts are taken from the whole book, not from the ${l} pages.`],
  ], `${dx(a[0], a[1])} = ${fra(x)} and ${F(y)} = ${fra(y)}. Together ${A} has read ${fra(g)} of the book, so ${fra(1 - g)} is left. ${l} ${D} ${fra(1 - g)} = ${n}.`, { u: 10, int: true });
};
/** 1.2.1: two irrational numbers put together. */
const rir: Maker = (r) => {
  const { z, p, q } = re(() => { const z = pick(r, [2, 3, 5, 6, 7, 10]), p = int(r, 1, 6), q = int(r, 1, 6); return p > q && z * p * p < 200 ? { z, p, q } : undefined; }), a = z * p * p, b = z * q * q, A = rt(a), B = rt(b), sum = rnd01(r), j = int(r, 0, 1), k = int(r, 2, 9);
  const good: [string, string][] = [[`x ${X} y`, `${A} ${X} ${B} = ${rt(cm(a * b))} = ${z * p * q}, and that is rational.`], [`x ${D} y`, `${A} ${D} ${B} = ${rt(`${a}/${b}`)} = ${fra(p / q)}, and that is rational.`], ["x²", `x² = ${a}, and that is rational.`], ["y²", `y² = ${b}, and that is rational.`]];
  const many = (m: number) => (m === 1 ? rt(z) : `${m}${rt(z)}`), whole = (m: number, N: string) => (m === 1 ? "" : `${N} = ${many(m)}`);
  const why = [whole(p, A), whole(q, B)].filter(Boolean).join(" and ");
  const bad: TCand[] = [["x + y", `${why}, so the sum is ${many(p + q)}, and that is irrational.`], [`x ${M} y`, `${why}, so the difference is ${many(p - q)}, and that is irrational.`]];
  const more: TCand[] = [[`x + ${k}`, `An irrational number plus ${k} stays irrational.`], [`${k} ${X} y`, `An irrational number times ${k} stays irrational.`]];
  return sum ? xt(r, `x = ${A} and y = ${B}. Which result is irrational?`, bad[j][0], good, bad[j][1]) : xt(r, `x = ${A} and y = ${B}. Which result is rational?`, good[j][0], [...bad, ...more], good[j][1]);
};
const rnd01 = (r: Rnd) => r() < 0.5;
/** 1.2.2: how many numbers make the product under the root a square number. */
const rsr: Maker = (r) => {
  const z = pick(r, [2, 3, 5, 6, 7, 10]), N = re(() => { const N = 50 * int(r, 2, 12); return fl(N / z) >= 3 && !sq(N / z) ? N : undefined; }), a = Math.floor(Math.sqrt(N / z));
  const L = Array.from({ length: a }, (_, i) => z * (i + 1) ** 2);
  return xn(r, `n is a whole number from 1 to ${N}. For how many of these n is √(${z}n) a rational number?`, a, [
    [fl(N), `That counts the square numbers up to ${N}. But ${z}n must be a square number, not n.`], [fl(N * z), `That counts all square numbers up to ${cm(N * z)}. Only the ones that can be divided by ${z} give a whole number n.`], [Math.floor(N / z), `Not every number that can be divided by ${z} fits: ${z} ${X} ${2 * z} is not a square number.`], [a + 1, `The next n is ${z * (a + 1) ** 2}, and that is more than ${N}.`], [a - 1, `The greatest n is missing: ${z} ${X} ${z * a * a} = ${z * a}².`],
  ], `Here ${z}n is a square number only if n is ${z} times a square number: ${L.map(cm).join(", ")}.`, CNT);
};
/** 1.3.1: a sum of two roots between two whole numbers. */
const esr: Maker = (r) => {
  const { a, b, s, k } = re(() => { const a = non(r, 5, 150), b = non(r, 5, 150), s = Math.sqrt(a) + Math.sqrt(b), k = Math.floor(s); return a !== b && s - k > 0.12 && s - k < 0.88 && Math.floor(Math.sqrt(a + b)) < k - 1 ? { a, b, s, k } : undefined; }), two = (x: number) => `${x} and ${x + 1}`, t = (n: number) => F(Math.round(Math.sqrt(n) * 10) / 10), m = fl(a + b), low = fl(a) + fl(b);
  return xt(r, `The value of ${nb(`${rt(a)} + ${rt(b)}`)} lies between two whole numbers in a row. Which ones?`, two(k), [
    [two(m), sq(a + b) ? `That adds under the root: ${rt(a + b)} = ${m}. Take each root first.` : `That is ${rt(a + b)}. Take each root first, then add.`], low < k ? [two(low), "The whole numbers alone are not enough: the parts after the decimal points add up to more than 1."] : [two(k + 1), "Both roots are rounded up here, and that is too much."], [two(k + 2), `The roots are only about ${t(a)} and ${t(b)}.`], [two(k - 2), `The roots are already about ${t(a)} and ${t(b)}.`], low < k ? [two(k + 1), "Both roots are rounded up here, and that is too much."] : [two(k - 1), `The roots are already about ${t(a)} and ${t(b)}.`],
  ], `${rt(a)} is about ${t(a)}, and ${rt(b)} is about ${t(b)}. Together that is about ${F(Math.round(s * 10) / 10)}.`);
};
/** 1.3.2: how many whole numbers have their root between two points. */
const inl: Maker = (r) => {
  const { p, q } = re(() => { const p = int(r, 21, 92), q = p + int(r, 4, 12), lo = Math.floor(p / 10); return p % 10 && q % 10 && q / 10 < lo + 2 ? { p, q } : undefined; }), lo = Math.floor(p / 10), a = (p * p) / 100, b = (q * q) / 100, n = Math.floor(b) - Math.floor(a);
  const pic = { kind: "iline", lo: lo * 10, hi: lo * 10 + 20, st: 1, lab: 5, den: 10, pts: [[p, "P"], [q, "Q"]] } as CountPic;
  return xn(r, form(r, "P and Q stand on marks for tenths. How many whole numbers have their square root between P and Q?", "P and Q stand on marks for tenths. For how many whole numbers n is √n between P and Q?"), n, [
    [Math.floor(q / 10) - Math.floor(p / 10), "That counts the whole numbers between P and Q, not the numbers under the root."], [q - p, "Those are the tenths from P to Q. Square both numbers first."], [n + 1, `Here ${Math.floor(a)} does not fit: ${rt(Math.floor(a))} is less than ${F(p / 10)}.`], [n - 1, `Count the first and the last number, too: ${Math.floor(a) + 1} and ${Math.floor(b)}.`], [n + 2, `${Math.floor(a)} is too small, and ${Math.floor(b) + 1} is too great.`], [Math.round(2 * (q - p) / 10), "A number is squared, not doubled, to find what stands under the root."],
  ], `P is at ${F(p / 10)} and Q at ${F(q / 10)}. ${F(p / 10)}² = ${F(a)} and ${F(q / 10)}² = ${F(b)}. The numbers from ${Math.floor(a) + 1} to ${Math.floor(b)} are between them.`, { int: true, pic });
};
/** 1.3.3: the integers between a negative root and a product with a root. */
const cmpr: Maker = (r) => {
  const { a, b, c } = re(() => { const a = non(r, 5, 140), b = int(r, 2, 5), c = non(r, 2, 15); return fl(b * b * c) !== b * fl(c) ? { a, b, c } : undefined; }), x = fl(a), y = fl(b * b * c), n = x + y + 1;
  return xn(r, `How many integers are between ${M}${rt(a)} and ${b}${rt(c)}?`, n, [
    [x + y, "The integer 0 is between them, too."], [x + b * fl(c) + 1, `${rt(c)} is more than ${fl(c)}, so do not round before you multiply by ${b}.`], [y, `That counts only from 1 to ${y}. The negative integers and 0 belong to them, too.`], [Math.abs(y - x), `From ${M}${x} up to ${y} the line passes 0: add, do not subtract.`], [x + fl(c) + 1, `That goes only up to ${rt(c)}, without the factor ${b}.`], [n + 2, `${M}${x + 1} and ${y + 1} are already outside.`],
  ], `${M}${rt(a)} is between ${M}${x + 1} and ${M}${x}. ${b}${rt(c)} = ${rt(b * b * c)} is between ${y} and ${y + 1}. From ${M}${x} to ${y} there are ${x} + 1 + ${y} = ${n} integers.`, CNT);
};
/** 1.4.1: from the area of a square to a rectangle with the same perimeter. */
const sqr: Maker = (r) => {
  const s = int(r, 11, 30), w = re(() => { const w = int(r, 4, s - 2); return w ? w : undefined; }), l = 2 * s - w;
  return xn(r, `A square has an area of ${cm(s * s)} square units. A rectangle has the same perimeter as the square, and it is ${w} units wide. How many square units is the area of the rectangle?`, w * l, [
    [s * s, "The perimeters are equal, but the areas are not."], [w * s, `The rectangle is longer than the side of the square: the width ${w} is shorter.`], [w * (4 * s - w), `${4 * s} is the whole perimeter. Length and width together are only half of it.`], [l, "That is the length of the rectangle. Multiply it by the width."], [w * (4 * s - 2 * w), "That counts both long sides. The area needs one length and one width."],
  ], `${rt(s * s)} = ${s}, so the perimeter is 4 ${X} ${s} = ${4 * s}. Length and width together are ${2 * s}, so the length is ${2 * s} ${M} ${w} = ${l}. ${w} ${X} ${l} = ${cm(w * l)}.`);
};
/** 1.4.2: a cube whose edges grow. */
const cbr: Maker = (r) => {
  const { a, d } = re(() => { const a = int(r, 2, 11), d = int(r, 1, 5); return a + d <= 13 ? { a, d } : undefined; }), V = a ** 3, e = a + d;
  return xn(r, `A cube has a volume of ${cm(V)} cubic units. The edges of a second cube are ${d} unit${d > 1 ? "s" : ""} longer. What is the volume of the second cube, in cubic units?`, e ** 3, [
    [V + d, `The edges get ${d} longer, not the volume.`], ...(d > 1 ? [[V + d ** 3, `Add ${d} to the edge first, then find the cube of the sum.`] as Cn] : []), [e, "That is the edge of the second cube."], [e * e, "That is one face. The volume needs three equal factors."], [3 * e, "An exponent 3 does not mean times 3."], [(a * Math.max(2, d)) ** 3, "The edges get longer by adding, not by multiplying."], [V + 3 * d, "All three edges grow together, so find the new edge first."],
  ], `${cb(cm(V))} = ${a}, so the first edge is ${a} and the second one ${a} + ${d} = ${e}. ${e}³ = ${cm(e ** 3)}.`);
};
/** 1.4.3: first the root, then two multiples of it. */
const rsq: Maker = (r) => {
  const k = int(r, 3, 12), plus = rnd01(r), a = int(r, 2, plus ? 15 : k - 1), [m, n] = re(() => { const m = int(r, 2, 6), n = int(r, 2, 6); return m !== n ? [m, n] : undefined; });
  const q = plus ? { t: `√x + ${a} = ${k + a}`, w: `√x = ${k + a} ${M} ${a} = ${k}`, s: k + a } : { t: `√x ${M} ${a} = ${k - a}`, w: `√x = ${k - a} + ${a} = ${k}`, s: k - a };
  return xn(r, `${q.t}. What is the value of ${nb(`√(${m * m}x) + √(${n * n}x)`)}?`, (m + n) * k, [
    [(m * m + n * n) * k, `The square numbers stand under the root, too: √${m * m} = ${m} and √${n * n} = ${n}.`], [(m + n) * q.s, "First get √x alone."], [m * n * k, `Here ${m}√x and ${n}√x are added: that makes ${m + n}√x.`], [k * k, "That is x, not the value of the sum."], [(m + n) * k * k, "Use √x, not x."], [(m + n) * k - k, `Count again: ${m} + ${n} = ${m + n}.`],
  ], `${q.w}. Then √(${m * m}x) = ${m}√x = ${m * k} and √(${n * n}x) = ${n}√x = ${n * k}. ${m * k} + ${n * k} = ${(m + n) * k}.`);
};
/** 1.5.1: the two solutions put together. */
const esq: Maker = (r) => {
  const { a, h, k, c, s } = re(() => { const a = int(r, 1, 9), h = int(r, 2, 11), k = int(r, 2, 6), c = int(r, 3, 40), s = pick(r, [1, -1]); return a !== h ? { a, h, k, c, s } : undefined; }), A = s * a, T = k * h * h + c, u = A + h, v = A - h;
  return xn(r, `The equation ${nb(`${k}(x ${A > 0 ? M : "+"} ${a})² + ${c} = ${T}`)} has two solutions. What is their product?`, u * v, [
    [-h * h, `${h} and ${sg(-h)} are the values of the parentheses, not of x.`], [u + v, "That is the sum of the solutions. Multiply them."], [u, `The second solution is missing: ${sg(v)}.`], [v, `The second solution is missing: ${sg(u)}.`], [-u * v, `Check the signs: ${sg(u)} ${X} ${P(v)}.`], [a * a + h * h, `The parentheses can also be ${sg(-h)}.`],
  ], `${k}(x ${A > 0 ? M : "+"} ${a})² = ${T - c}, so (x ${A > 0 ? M : "+"} ${a})² = ${h * h}. The parentheses are ${h} or ${sg(-h)}, so x = ${sg(u)} or x = ${sg(v)}. ${sg(u)} ${X} ${P(v)} = ${sg(u * v)}.`, NEG);
};
/** 1.5.2: a cube of a sum or difference. */
const ecu: Maker = (r) => {
  const { a, h, k, c, s } = re(() => { const h = int(r, 2, 9), s = pick(r, [1, -1]), a = int(r, 1, s > 0 ? 9 : h - 1), k = int(r, 2, 5), c = int(r, 3, 60); return h ** 3 * k <= 2000 && k * h ** 3 > c + 4 && a !== h ? { a, h, k, c, s } : undefined; }), x = h + s * a, T = k * h ** 3 - c, o = s > 0 ? M : "+";
  return xn(r, form(r, `What is x if ${nb(`${k}(x ${o} ${a})³ ${M} ${c} = ${cm(T)}`)}?`, `${nb(`${k}(x ${o} ${a})³ ${M} ${c} = ${cm(T)}`)}. Which number is x?`), x, [
    [h, `That is the value of the parentheses. Then ${s > 0 ? "add" : "subtract"} ${a}.`], [h - s * a, `${s > 0 ? `Add ${a}, because it is subtracted` : `Subtract ${a}, because it is added`} in the parentheses.`], [h ** 3 + s * a, `Take the cube root of ${cm(h ** 3)} first.`], [h ** 3, `${cm(h ** 3)} is the cube of the parentheses.`], [k * h + s * a, `Divide by ${k} before you take the cube root.`], [h * h + s * a, `${h * h} is the square of ${h}, not the cube root.`],
  ], `${k}(x ${o} ${a})³ = ${cm(T + c)}, so (x ${o} ${a})³ = ${cm(h ** 3)}. The cube root is ${h}: x ${o} ${a} = ${h}, so x = ${x}.`, CNT);
};
/** 1.5.3: which roots to choose. */
const pns: Maker = (r) => {
  const { a, b } = re(() => { const a = int(r, 3, 20), b = int(r, 3, 20); return Math.abs(a - b) > 1 ? { a, b } : undefined; }), k = int(r, 0, 2), ans = k ? -(a + b) : a + b, q = ["greatest possible value of x − y", "least possible value of x − y", "least possible value of x + y"][k], [x, y] = k === 0 ? [a, -b] : k === 1 ? [-a, b] : [-a, -b], w = (u: number, v: number) => (k === 2 ? `${sg(u)} + ${P(v)}` : `${sg(u)} ${M} ${P(v)}`);
  return xn(r, `x² = ${a * a} and y² = ${b * b}. What is the ${q}?`, ans, [
    [a - b, "Both numbers can also be negative: try all four pairs of roots."], [b - a, "Both numbers can also be negative: try all four pairs of roots."], [-ans, `That is the ${k ? "greatest" : "least"} value.`], [k ? -(a * a + b * b) : a * a + b * b, "Those are the squares. Take the roots first."], [k ? -Math.max(a, b) : Math.max(a, b), "Use both numbers, x and y."],
  ], `The number x is ${a} or ${sg(-a)}, and y is ${b} or ${sg(-b)}. Take x = ${sg(x)} and y = ${sg(y)}: ${w(x, y)} = ${sg(ans)}.`, NEG);
};
/** 1.5.4: an expression under a cube root. */
const pnc: Maker = (r) => {
  const { k, c, m, x } = re(() => { const k = int(r, 2, 5), c = pick(r, [1, -1]) * int(r, 1, 20), m = int(r, 2, 7), x = (-(m ** 3) - c) / k; return Number.isInteger(x) ? { k, c, m, x } : undefined; }), C = `${k}x ${c < 0 ? M : "+"} ${Math.abs(c)}`;
  return xn(r, `∛(${nb(C)}) = ${sg(-m)}. Which number is x?`, x, [
    [(m ** 3 - c) / k, `The cube of ${sg(-m)} is negative.`], [(-(m ** 3) + c) / k, `To get ${k}x alone, ${c < 0 ? `add ${-c}` : `subtract ${c}`}.`], [(-m - c) / k, `First undo the cube root: find (${sg(-m)})³.`], [(-3 * m - c) / k, `A cube has three equal factors. It is not 3 times ${sg(-m)}.`], [-(m ** 3) - c, `That is ${k}x. Divide by ${k}.`], [(m * m - c) / k, `(${sg(-m)})² is only the square. The cube has one more factor.`], [-(m ** 3), `That is the value of ${nb(C)}, not x.`],
  ], `${C} = (${sg(-m)})³ = ${sg(-(m ** 3))}. So ${k}x = ${sg(-(m ** 3) - c)} and x = ${sg(x)}.`, NEG);
};
/** 1.6.1: three bases, one of them under the others. */
const mpo: Maker = (r) => {
  const { p, B, C, a, n } = re(() => { const { p, B, C } = two(r), a = int(r, 2, 4), n = int(r, 2, 9); return n !== a ? { p, B, C, a, n } : undefined; }), T = n + a * B[1] + C[1];
  return xn(r, form(r, `Find n: ${nb(`${pn(p)} ${X} ${pw(B[0], a)} ${X} ${cm(C[0])} = ${p}${ex(T)}`)}.`, `${nb(`${pn(p)} ${X} ${pw(B[0], a)} ${X} ${cm(C[0])} = ${p}${ex(T)}`)}. Which number is ${N_}?`), n, [
    [T - a - C[1], `${cm(B[0])} is not ${p}: ${as(B, p)}, so ${pw(B[0], a)} = ${p}${ex(a * B[1])}.`], [T - a * B[1], `The factor ${cm(C[0])} is missing: ${as(C, p)}.`], [T - a * B[1] - 1, `${cm(C[0])} is not one factor ${p}: ${as(C, p)}.`], [T - a - B[1] - C[1], `${pw(B[0], a)}: multiply the exponents ${B[1]} and ${a}, do not add them.`], [T - C[1], `The factor ${pw(B[0], a)} is missing.`], [a * B[1] + C[1], `That is the exponent of ${pw(B[0], a)} ${X} ${cm(C[0])}. Subtract it from ${T}.`],
  ], `${pw(B[0], a)} = ${p}${ex(a * B[1])} and ${as(C, p)}. So ${N_} + ${a * B[1]} + ${C[1]} = ${T}, and ${N_} = ${n}.`, CNT);
};
/** 1.6.2: both sides need the same base. */
const dpo: Maker = (r) => {
  const { p, B, C, a, d, n } = re(() => { const { p, B, C } = two(r), a = int(r, 2, 6), d = int(r, 2, 5), n = a * B[1] - d * C[1]; return n > 1 && n < 15 && n !== a ? { p, B, C, a, d, n } : undefined; }), E = nb(`${pw(B[0], a)} ${D} ${pn(p)} = ${pw(C[0], d)}`);
  return xn(r, form(r, `Find n: ${E}.`, `${E}. Which number is ${N_}?`), n, [
    [a - d, `The bases are different. First write both as powers of ${p}.`], [a * B[1] - d, `${as(C, p)}, so ${pw(C[0], d)} = ${p}${ex(C[1] * d)}.`], [a * B[1] + C[1] * d, "Dividing subtracts the exponents."], [C[1] * d, `That is the exponent on the right side. Find out how many factors ${p} are taken away.`], [a * B[1], "That is the exponent on the left side, before the division."], [Math.abs(a + B[1] - C[1] - d), "A power of a power: multiply the exponents, do not add them."], [a + B[1] - C[1] - d, "A power of a power: multiply the exponents, do not add them."],
  ], `${pw(B[0], a)} = ${p}${ex(a * B[1])} and ${pw(C[0], d)} = ${p}${ex(C[1] * d)}. So ${a * B[1]} ${M} ${N_} = ${C[1] * d}, and ${N_} = ${n}.`, CNT);
};
/** 1.6.3: a power of a power with a missing exponent, and a second base. */
const por: Maker = (r) => {
  const { p, B, C, a, d, n } = re(() => { const { p, B, C } = two(r), a = int(r, 2, 4), d = int(r, 2, 4), n = int(r, 3, 9); return B[0] <= 27 && n * a * B[1] <= 40 ? { p, B, C, a, d, n } : undefined; }), b = B[1], T = b * a * n + C[1] * d, E = nb(`(${cm(B[0])}ⁿ)${ex(a)} ${X} ${pw(C[0], d)} = ${p}${ex(T)}`);
  return xn(r, form(r, `Find n: ${E}.`, `${E}. Which number is ${N_}?`), n, [
    [(T - C[1] * d) / a, `${as(B, p)}, so each ${N_} counts ${b} times.`], [(T - C[1] * d) / b, `The outer exponent ${a} multiplies, too.`], [T - C[1] * d, `That is ${a * b} times ${N_}. Divide by ${a * b}.`], [T / (a * b), `The second factor ${pw(C[0], d)} has ${C[1] * d} factors ${p}. Subtract them first.`], [(T - d) / (a * b), `${as(C, p)}, so ${pw(C[0], d)} = ${p}${ex(C[1] * d)}.`], [T - C[1] * d - a - b, "A power of a power: multiply the exponents, do not add them."], [n + 2, `Then the exponent on the left side is ${a * b * (n + 2) + C[1] * d}, not ${T}.`],
  ], `(${cm(B[0])}ⁿ)${ex(a)} has the exponent ${b} ${X} ${a} ${X} ${N_} = ${a * b}n, and ${pw(C[0], d)} = ${p}${ex(C[1] * d)}. So ${a * b}n + ${C[1] * d} = ${T}, and ${N_} = ${n}.`, CNT);
};
/** 1.7.1: which exponent turns the fraction around. */
const une: Maker = (r) => {
  const { a, b, k } = re(() => { const [a, b] = pick(r, [[1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7], [1, 10], [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [3, 10], [2, 7]]), k = int(r, 2, a > 1 ? 4 : 6); return b ** k <= 1300 ? { a, b, k } : undefined; }), t = `${cm(b ** k)}${a > 1 ? `/${cm(a ** k)}` : ""}`;
  return xn(r, form(r, `(${a}/${b})ⁿ = ${t}. Which integer is n?`, `Which exponent n makes (${a}/${b})ⁿ = ${t} true?`), -k, [
    [k, `(${a}/${b})${ex(k)} is ${cm(a ** k)}/${cm(b ** k)}. The fraction must be turned around.`], [-k - 1, `That is one factor too many: ${b}${ex(k)} = ${cm(b ** k)}.`], [-k + 1, `That is one factor too few: ${b}${ex(k - 1)} = ${cm(b ** (k - 1))}.`], [-b, `${b} is the denominator of the base, not the exponent.`], ...(a === 1 ? [[-(b ** (k - 1)), `An exponent counts factors. Do not divide ${cm(b ** k)} by ${b}.`] as Cn] : []),
  ], `${cm(b ** k)}${a > 1 ? ` = ${b}${ex(k)} and ${cm(a ** k)} = ${a}${ex(k)}` : ` = ${b}${ex(k)}`}. The base ${a}/${b} is turned around, so the exponent is negative.`, NEG);
};
/** 1.7.2: three rules in one sum. */
const evn: Maker = (r) => {
  const a = int(r, 2, 6), j = int(r, 2, a < 5 ? 3 : 2), b = re(() => { const b = int(r, 2, 7); return b !== a ? b : undefined; }), k = b > 4 ? int(r, 1, 2) : int(r, 1, 3), m = int(r, 11, 60), s = k % 2 ? -1 : 1, u = a ** j, w = 1 / b ** k, v = u + s * w, B = `(${M}${b})${ex(-k)}`;
  return xn(r, `What is the value of ${nb(`(1/${a})${ex(-j)} + ${B} ${X} ${m}⁰`)}?`, v, [
    [u - s * w, s < 0 ? `${k === 1 ? "One negative factor makes" : "Three negative factors make"} the second part negative.` : "Two negative factors make the second part positive."], [u, `${m}⁰ is 1, not 0.`], [1 / u + s * w, `(1/${a})${ex(-j)} turns the fraction around: it is ${a}${ex(j)}.`], [u + s * b ** k, `${B} is the reciprocal: ${s < 0 ? M : ""}1/${b ** k}.`], [a * j + s * w, `An exponent counts factors: ${a}${ex(j)} is ${u}, not ${a * j}.`], [-u + s * w, "A negative exponent does not make the value negative."], [s * w, `The first part is ${u}, not 0.`],
  ], `(1/${a})${ex(-j)} = ${a}${ex(j)} = ${u}. ${B} = ${s < 0 ? M : ""}1/${b ** k}, and ${m}⁰ = 1. ${u} ${s < 0 ? M : "+"} 1/${b ** k} = ${fra(v)}.`, { f: fra, below: true });
};
/** 1.7.3: all three rules for exponents, then the value. */
const evp: Maker = (r) => {
  const { a, m, n, k, j, E } = re(() => { const a = int(r, 2, 10), m = int(r, 3, 9), n = int(r, 1, 8), k = int(r, 2, 4), j = int(r, 2, 5), E = (m - n) * k - 2 * j; return m > n && E && Math.abs(E) <= 3 && a ** Math.abs(E) <= 1000 && (m + n) % 2 ? { a, m, n, k, j, E } : undefined; }), V = (e: number) => a ** e;
  return xn(r, `What is the value of ${nb(`(${a}${ex(m)} ${X} ${a}${ex(-n)})${ex(k)} ${D} (${a}²)${ex(j)}`)}?`, V(E), [
    [V(-E), "Watch the sign of the exponent: the quotient subtracts the second one."], [V(E + 1), `The exponent is ${m - n} ${X} ${k} ${M} ${2 * j} = ${sg(E)}.`], [V(E - 1), `The exponent is ${m - n} ${X} ${k} ${M} ${2 * j} = ${sg(E)}.`], [V(m - n + k - 2 * j), `A power of a power: multiply ${m - n} and ${k}, do not add them.`], [V((m - n) * k - 2 - j), `(${a}²)${ex(j)}: multiply the exponents, do not add them.`], ...(E > 1 ? [[a * E, "An exponent counts factors; it is not a factor."] as Cn] : [[-V(-E), "A negative exponent does not make the value negative."] as Cn]),
  ], `In the parentheses, ${m} + (${M}${n}) = ${m - n}. Then ${m - n} ${X} ${k} = ${(m - n) * k} and 2 ${X} ${j} = ${2 * j}. ${(m - n) * k} ${M} ${2 * j} = ${sg(E)}, and ${a}${ex(E)} = ${imp(V(E))}.`, { f: imp });
};
/** 1.7.4: a missing exponent that can be negative. */
const eq1: Maker = (r) => {
  const { p, B, a, c, n } = re(() => { const { p, B } = two(r), a = int(r, 2, 4), c = int(r, 1, 6), n = a * B[1] - c; return p ** c <= 1000 && n && n !== c && p ** c !== B[0] ? { p, B, a, c, n } : undefined; }), R = `1/${cm(p ** c)}`, b = B[1], E = nb(`${pw(B[0], -a)} ${X} ${pn(p)} = ${R}`);
  return xn(r, form(r, `Find n: ${E}.`, `${E}. Which integer is ${N_}?`), n, [
    [a - c, `The bases are different: ${as(B, p)}, so ${pw(B[0], -a)} = ${p}${ex(-a * b)}.`], [a * b + c, `${R} is ${p}${ex(-c)}, with a negative exponent.`], [-a * b - c, `Check: then the exponent would be ${sg(-a * b)} + (${M}${a * b + c}) = ${sg(-2 * a * b - c)}.`], [-n, `Check the sign: ${sg(-a * b)} + ${N_} must be ${sg(-c)}.`], [-c, `That is the exponent on the right side, not ${N_}.`], [a * b, `That gives ${p}⁰ = 1, not ${R}.`],
  ], `${pw(B[0], -a)} = ${p}${ex(-a * b)} and ${R} = ${p}${ex(-c)}. So ${sg(-a * b)} + ${N_} = ${sg(-c)}, and ${N_} = ${sg(n)}.`, NEG);
};
type Fac = [string, number];
/** 8x⁵/y³ from 8, [x, 5], [y, −3] */
const mono = (c: number, l: Fac[]) => {
  const f = (k: number, m: Fac[]) => `${k === 1 && m.length ? "" : cm(k)}${m.map(([v, e]) => `${v}${Math.abs(e) === 1 ? "" : ex(Math.abs(e))}`).join("")}`, g = l.filter(([, e]) => e > 0), d = l.filter(([, e]) => e < 0);
  return f(c, g) + (d.length ? `/${d.length > 1 ? `(${f(1, d)})` : f(1, d)}` : "");
};
/** 1.7.5: a power of a product divided by a product. */
const eq2: Maker = (r) => {
  const [u, v] = pick(r, [["a", "b"], ["c", "y"], ["m", "n"], ["x", "y"], ["p", "z"], ["h", "k"]]), { k, m, q, i, j, s, t, c, e, f } = re(() => {
    const k = int(r, 2, 6), m = int(r, 2, k > 3 ? 2 : 3), K = k ** m, ds = [2, 3, 4, 6, 8, 9].filter((d) => K % d === 0 && K / d !== 1), q = pick(r, ds), i = int(r, 2, 5), j = int(r, 2, 5), s = int(r, 2, 7), t = int(r, 2, 9), c = K / q, e = -i * m + s, f = j * m - t;
    return q && e && f && e * f < 0 && Math.abs(e) !== Math.abs(f) && c !== (k * m) / q ? { k, m, q, i, j, s, t, c, e, f } : undefined;
  }), raw = (c0: number, a: number, b: number) => `${c0}${u}${ex(a)}${v}${ex(b)}`, A = (c0: number, x: number, y: number) => mono(c0, ([[u, x], [v, y]] as Fac[]).filter(([, z]) => z));
  return re(() => { const q0 = xt(r, `Which expression is equivalent to ${nb(`(${raw(k, -i, j)})${ex(m)} ${D} (${raw(q, -s, t)})`)}? (${u} and ${v} are not 0.)`, A(c, e, f), ([
    ...(Number.isInteger((k * m) / q) ? [[A((k * m) / q, e, f), `The exponent ${m} counts factors: ${k}${ex(m)} is ${k ** m}, not ${k * m}.`]] : []), ...(Number.isInteger(k / q) ? [[A(k / q, e, f), `The exponent ${m} belongs to ${k}, too.`]] : []),
    [A(c, -i * m - s, f), `Subtracting ${M}${s} means adding ${s}.`], [A(c, e, j * m + t), `The exponent of ${v} in the divisor is subtracted.`], [A(c, -i + m + s, f), `For ${u}, multiply ${M}${i} and ${m}, do not add them.`], [A(c, e, j + m - t), `For ${v}, multiply ${j} and ${m}, do not add them.`], [A(c, -e, -f), "Each power stands on the wrong side of the fraction bar."],
  ] as [string, string][]).filter(([o]) => o !== A(c, e, f)), `${k}${ex(m)} ${D} ${q} = ${c}. For ${u}: ${M}${i} ${X} ${m} ${M} (${M}${s}) = ${sg(e)}. For ${v}: ${j} ${X} ${m} ${M} ${t} = ${sg(f)}. A negative exponent goes to the denominator.`); return q0.wrong.length === 3 ? q0 : undefined; });
};
/** 1.8.1: two steps with estimated numbers. */
const est: Maker = (r) => xs(r, () => {
  const [S, lo, hi] = pick(r, [[(T: string, N: string, B: string) => [`A company has to deliver ${T} phones. Its ${N} trucks each bring ${B} phones to the shops every day.`, "About how many days does it take?", "trucks", "phones a day"], 1, 2], [(T: string, N: string, B: string) => [`A library has ${T} old pages to scan. Its ${N} scanners each scan ${B} pages an hour.`, "About how many hours does it take?", "scanners", "pages an hour"], 1, 3], [(T: string, N: string, B: string) => [`A website checks ${T} photos. Its ${N} computers each check ${B} photos a minute.`, "About how many minutes does it take?", "computers", "photos a minute"], 1, 3]] as [(T: string, N: string, B: string) => string[], number, number][]);
  const p = int(r, 2, 9), q = int(r, 2, 9), c = int(r, 1, 9), k = int(r, lo, hi), tot = p * q * c, digs = String(tot).replace(/0+$/, ""); if (digs.length > 1) return undefined;
  const jit = (d: number) => (d === 1 ? int(r, 101, 104) : int(r, 97, 104)), three = (d: number, e: number): number => Math.round((d * jit(d)) / (e === 1 ? 10 : 1)) * (e === 1 ? 1 : 10 ** (e - 2)), eN = 1, eB = 2;
  const N = three(p, eN), B = three(q, eB), d = Number(digs), eT = String(tot).length - 1 + eN + eB + k, T = three(d, eT); if (N === p * 10 || B === q * 100) return undefined;
  const t = S(cm(T), cm(N), cm(B)), a: SN = [c, k], one = (x: number, e: number) => `${x} ${X} 10${ex(e)}`;
  return [`${t[0]} ${t[1]}`, a, [[pow10(a, 1), "The power of 10 is too great: count the places of each number again."], [pow10(a, -1), "The power of 10 is too small: count the places of each number again."], [[c * p, k + 1], `All ${t[2]} work at the same time. Divide by their number, too.`], [[c * q, k + 2], `That divides only by the number of ${t[2]}. Divide by the ${t[3].split(" ")[0]} for each one, too.`], [[c, eT + 3], "Divide: subtract the exponents, do not add them."]], `All ${t[2]} together: about (${one(p, 1)}) ${X} (${one(q, 2)}) = ${sci([p * q, 3])} ${t[3]}. About (${one(d, eT)}) ${D} (${sci([p * q, 3])}) = ${sci(a)}.`];
});
/** 1.9.1: the same number with another first factor. */
const csn: Maker = (r) => {
  const { v, k, n } = re(() => { const d = int(r, 12, 989), v: SN = [d, int(r, -8, 8)], e = expo(v), n = e - int(r, 1, 2), k = n + pick(r, [1, -1]) * int(r, 3, 6); return d % 10 && n && k && Math.abs(k) < 12 && Math.abs(n) < 12 && std([v[0], v[1] - k]).length < 10 ? { v, k, n } : undefined; });
  const f = (j: number) => std([v[0], v[1] - j]), up = n > k, s = Math.abs(n - k);
  return xn(r, form(r, `${at(v, k)} = ${f(n)} ${X} 10ⁿ. Which integer is n?`, `Which integer n makes ${at(v, k)} = ${f(n)} ${X} 10ⁿ true?`), n, [
    [k, "The first factor changes, so the exponent must change, too."], [k - (n - k), `The first factor gets ${up ? "smaller, so the exponent gets greater" : "greater, so the exponent gets smaller"}.`], [n + 1, `Count the places again: the point moves ${s} places.`], [n - 1, `Count the places again: the point moves ${s} places.`], [-n, "The size is right, but the sign is wrong."], [n - k, `That is only how far the point moves. Start from ${sg(k)}.`],
  ], `From ${f(k)} to ${f(n)}, the point moves ${s} places to the ${up ? "left" : "right"}. So the exponent changes by ${s}: ${sg(k)} ${up ? "+" : M} ${s} = ${sg(n)}.`, NEG);
};
/** 1.9.2: the square key. */
const cal: Maker = (r) => re(() => {
  const d = pick(r, [2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 25]), e = pick(r, [1, -1]) * int(r, 5, 11), v: SN = d > 10 ? [d, e - 1] : [d, e], q = sMul(v, v), big = expo(q) !== 2 * e, f = F(d > 10 ? d / 10 : d), q2 = F(clean(Number(f) ** 2)), E = (n: SN | undefined) => (n ? eTxt(n) : "");
  const c: TCand[] = [[E(sMul([2, 0], [norm(v)[0], 2 * e - (d > 10 ? 1 : 0)])), `Squaring is not doubling: ${f} ${X} ${f} is ${q2}.`], [E(pow10(q, e * e > 99 ? 2 : e * e - 2 * e)), "Add the two exponents, do not multiply them."], [E([...pow10(q, 1)] as SN), big ? "The exponent goes up by 1 only once." : `${q2} is less than 10, so the exponent does not go up.`], [E(pow10(q, -1)), big ? `${q2} is more than 10, so the exponent goes up by 1.` : `The exponent is ${sg(e)} + ${P(e)}.`], [E(pow10(q, -e)), "The power of 10 is multiplied by itself, too."], [E(pow10(q, -2 * expo(q))), "Watch the sign of the exponent."]];
  const o = xt(r, form(r, "You press the key x². It multiplies the number by itself. What does the display show then?", "The key x² multiplies the number by itself. You press it once. What does the display show then?"), eTxt(q), c, `${f} ${X} ${f} = ${q2} and ${sg(e)} + ${P(e)} = ${sg(2 * e)}.${big ? ` ${q2} ${X} 10${ex(2 * e)} = ${sci(q)}.` : ""}`, { pic: { kind: "calc", t: eTxt(v) } as CountPic });
  return o.wrong.length === 3 ? o : undefined;
});
/** 1.9.3: four ways to write a number, and a place in their order. */
const cms: Maker = (r) => {
  const e = pick(r, [1, -1]) * int(r, 4, 7), { l } = re(() => { const l = [0, 0, 1, 1].map((k): SN => [int(r, 11, 99), e + k - 1]); return l.every(([d]) => d % 10) && new Set(l.map(([d]) => d)).size === 4 ? { l } : undefined; });
  const up = [...l].sort((a, b) => a[0] * 10 ** (a[1] - e) - b[0] * 10 ** (b[1] - e)), g = rnd01(r), o = g ? [...up].reverse() : up, W = shuffled(r, [(n: SN) => std(n), sci, (n: SN) => at(n, expo(n) + 2), (n: SN) => at(n, expo(n) - 2)]), t = l.map((n, i) => W[i](n)), T = (n: SN) => t[l.indexOf(n)], w = g ? "greatest" : "least", pl = [`the ${w}`, `the second ${w}`, `the second ${g ? "least" : "greatest"}`, `the ${g ? "least" : "greatest"}`];
  const has = (n: SN) => (T(n) === sci(n) ? `It is ${pl[o.indexOf(n)]} number.` : `In scientific notation it is ${sci(n)}. That is ${pl[o.indexOf(n)]} number.`);
  return xt(r, form(r, `Order these four numbers in your mind. Which one is the second ${w}?`, `Which of these numbers is the second ${w}?`), T(o[1]), [o[0], o[2], o[3]].map((n): [string, string] => [T(n), has(n)]), `${T(o[1]) === sci(o[1]) ? "" : `In scientific notation it is ${sci(o[1])}. `}From ${g ? "greatest to least" : "least to greatest"}: ${o.map(sci).join(", ")}.`);
};
const one1 = (r: Rnd, lo: number, hi: number) => re(() => { const d = int(r, lo, hi); return d % 10 ? d : undefined; });
/** 1.10.1: a missing number in a sum with three known ones. */
const ads: Maker = (r) => xs(r, () => {
  const e = pick(r, [1, -1]) * int(r, 4, 12), a: SN = [one1(r, 21, 99), e - 1], b: SN = [one1(r, 11, 49), e], c: SN = [one1(r, 11, 99), e - 1], R = sAdd(b, c), v = sSub(R, a), same = b[0] + c[0] - a[0]; if (v[0] <= 0) return undefined;
  return [`(${sci(a)}) + ? = (${sci(b)}) + (${sci(c)}). Which number is missing?`, v, [[R, "That is the sum on the right side. Now subtract the first number."], [sAdd(R, a), "Subtract the known number from the sum, do not add it."], [same > 0 ? norm([same, e - 1]) : undefined, "The powers of 10 are different, so write all numbers with the same one first."], [pow10(v, 1), "Check the power of 10: it is too great."], [pow10(v, -1), "Check the power of 10: it is too small."], [b[0] * 10 > a[0] ? sSub(b, a) : undefined, `The number ${sci(c)} is missing.`]], `${sci(b)} = ${at(b, e)}. The right side is ${at(R, e)}. ${F(clean((b[0] * 10 + c[0]) / 10))} ${M} ${F(a[0] / 10)} = ${F(clean((b[0] * 10 + c[0] - a[0]) / 10))}, so the missing number is ${at(v, e)}${at(v, e) === sci(v) ? "" : ` = ${sci(v)}`}.`];
});
/** 1.10.2: a power first, then a product. */
const mus: Maker = (r) => xs(r, () => {
  const a = int(r, 2, 9), e = pick(r, [1, -1]) * int(r, 3, 9), k = a < 6 ? int(r, 2, 3) : 2, b = int(r, 2, 9), f = pick(r, [1, -1]) * int(r, 2, 9), A: SN = [a ** k, e * k], v = sMul(A, [b, f]); if (a ** k * b > 999 || !f) return undefined;
  return [`What is (${sci([a, e])})${ex(k)} ${X} (${sci([b, f])}) in scientific notation?`, v, [[sMul([a * k, e * k], [b, f]), `The exponent ${k} counts factors: ${a}${ex(k)} is ${a ** k}, not ${a * k}.`], [sMul([a ** k, e + k], [b, f]), `(10${ex(e)})${ex(k)}: multiply the exponents, do not add them.`], [sMul([a ** k, e], [b, f]), `The exponent ${k} belongs to 10${ex(e)}, too.`], [sMul([a, e * k], [b, f]), `The exponent ${k} belongs to ${a}, too.`], [pow10(v, 1), "The power of 10 is too great by one place."], [pow10(v, -1), "The power of 10 is too small by one place."]], `(${sci([a, e])})${ex(k)} = ${cm(a ** k)}${nb(` ${X} `)}10${ex(e * k)}. ${cm(a ** k)} ${X} ${b} = ${cm(a ** k * b)} and ${sg(e * k)} + ${P(f)} = ${sg(e * k + f)}. ${cm(a ** k * b)}${nb(` ${X} `)}10${ex(e * k + f)}${a ** k * b > 9 ? ` = ${sci(v)}` : " is the result"}.`];
});
/** 1.10.3: first a product, then a quotient. */
const dis: Maker = (r) => xs(r, () => {
  const a = int(r, 2, 9), b = int(r, 2, 9), c = int(r, 2, 9), [e, f, g] = [0, 0, 0].map(() => pick(r, [1, -1]) * int(r, 2, 9)), A: SN = [a, e], B: SN = [b, f], G: SN = [c, g], R = sMul(A, B), v = sDiv(R, G); if (!v || String(norm(v)[0]).length > 2 || c === a || c === b || e === f || e + f - g === 0) return undefined;
  const q = clean((a * b) / c), E = e + f - g;
  return [`The product of ${sci(A)} and ${sci(B)} is divided by ${sci(G)}. What is the result in scientific notation?`, v, [[pow10(v, 2 * g), `Dividing by 10${ex(g)} means subtracting ${P(g)}.`], [pow10(v, 1), "The power of 10 is too great by one place."], [pow10(v, -1), "The power of 10 is too small by one place."], [sMul(R, G), "Divide by the third number, do not multiply by it."], [sDiv(sMul([a, 0], [b, e * f]), G), "In the product, add the exponents, do not multiply them."], [R, "That is only the product. Now divide it."]], `${a} ${X} ${b} ${D} ${c} = ${F(q)} and ${sg(e)} + ${P(f)} ${M} ${P(g)} = ${sg(E)}. ${F(q)}${nb(` ${X} `)}10${ex(E)}${q >= 1 && q < 10 ? " is the result" : ` = ${sci(v)}`}.`];
});
/** 1.10.4: people, an amount for each, days and a larger unit. */
const wsn: Maker = (r) => xs(r, () => {
  const paper = rnd01(r), P0: SN = [int(r, 2, 9), pick(r, [5, 6, 7])], kg = su("{1|2}") === "1", g: SN = paper ? pick(r, kg ? [[4, 1], [5, 1], [6, 1]] : [[2, 2], [3, 2], [4, 2]]) as SN : pick(r, kg ? [[2, 0], [15, -1], [12, -1]] : [[4, 0], [5, 0], [3, 0]]) as SN, d = paper ? int(r, 2, 6) : 10 * int(r, 2, 9), ton: SN = [kg ? 1 : 2, 3], all = sMul(sMul(P0, g), [d, 0]), v = sDiv(all, ton), u = su("{kilograms|pounds}"); if (!v || norm(v)[0] > 999) return undefined;
  const gs = paper ? `${std(g)} ${u} of paper a year` : `${std(g)} ${u} of trash a day`, D0 = `${d} ${paper ? "years" : "days"}`;
  return [`${paper ? `In a region, ${sci(P0)} people each use about` : `In a region, ${sci(P0)} people each throw away about`} ${gs}. A ton is ${su("{1,000 kilograms|2,000 pounds}")}. How many tons is that in ${D0}?`, v, [[all, `That is the number of ${u}. Divide it by ${su("{1,000|2,000}")}.`], [sDiv(sMul(P0, g), ton), `That is only for one ${paper ? "year" : "day"}. Multiply by ${d}, too.`], [sDiv(sMul(P0, [d, 0]), ton), `Each person ${paper ? "uses" : "throws away"} ${std(g)} ${u}, so multiply by it, too.`], [sMul(all, ton), "Tons are large, so there are fewer of them: divide, do not multiply."], [pow10(v, 1), "The power of 10 is too great by one place."], [pow10(v, -1), "The power of 10 is too small by one place."]], `One ${paper ? "year" : "day"}: (${sci(P0)}) ${X} ${std(g)} = ${sci(sMul(P0, g))} ${u}. In ${D0}: ${sci(all)} ${u}. Divided by ${su("{1,000|2,000}")}, that is ${sci(v)} tons.`];
});

export const EXTRA1 = { rdf, fdm, rir, rsr, esr, inl, cmpr, sqr, cbr, rsq, esq, ecu, pns, pnc, mpo, dpo, por, une, evn, evp, eq1, eq2, est, csn, cal, cms, ads, mus, dis, wsn };
