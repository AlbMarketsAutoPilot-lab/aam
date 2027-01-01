// Algebra 2 Topic 5, Lessons 5.1 to 5.4: nth roots and rational exponents, radical expressions, domain and range, radical equations (Common
// Core N-RN.A.1-2, A-REI.A.2, F-IF.C.7b). New after Algebra 1: roots of any index with signs, no root in a denominator, conjugates, |x|,
// solutions that do not count, equations with fractions as exponents.
import { int, pick, type Rnd, shuffled } from "../gk";
import { ev, li, type Pl, T, up, WR } from "./poly03";
import { N, P, sg } from "./quad02";
import { fr } from "./rat04";
import { nearR, pull, rad, raw, RS, rs, rt, same5, sol, V, whole } from "./rad05";
import { abs, BR, dec, form, type Gen, gcd, graph, half, imp, INF, isI, iv, M, nb, type NC, pm, REAL, retry, sZ, type TC, two2, u, X, z } from "./shared";

/** "the cube", "the fourth power" */
const PO: Record<number, string> = { 2: "square", 3: "cube", 4: "fourth power", 5: "fifth power", 6: "sixth power" };
const ORD: Record<number, string> = { 2: "square", 3: "cube", 4: "fourth", 5: "fifth", 6: "sixth" }, EXP = "²³⁴⁵⁶⁷⁸⁹", exq = (n: number) => EXP[n - 2];
const pz = (v: number) => (v < 0 ? `(${sZ(v)})` : sZ(v)), val = (r: Rnd, e: string) => form(r, `What is the value of ${e}?`, `Work out ${e}.`), sim = (r: Rnd, e: string) => form(r, `Which expression is equal to ${e} in simplest form?`, `Simplify ${e}.`);
/** n equal factors */
const fac = (b: string, n: number) => nb(Array(n).fill(b).join(` ${X} `));
const BASE: Record<number, number[]> = { 3: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 4: [2, 3, 4, 5, 6, 7, 10], 5: [2, 3, 4, 5, 10], 6: [2, 3, 4, 10] };

// ======================= 5.1.1 roots of integers =======================
const ri: Gen[] = [
  retry((r, l) => {
    const n = pick(r, [4, 4, 5, 6]), b = pick(r, BASE[n]), m = b ** n;
    return N(r, l, val(r, rt(n, m)), b, [[m / n, `Do not divide by ${n}. Look for the number that gives ${sZ(m)} as ${n} equal factors.`], [Math.sqrt(m), `That is the square root. The small ${n} asks for ${n} equal factors.`], [m / 2, "A root is not half of the number."], [b + 1, `${nb(`${b + 1}${exq(n)} = ${sZ((b + 1) ** n)}`)}. That is too much.`], [b - 1, `${nb(`${b - 1}${exq(n)} = ${sZ((b - 1) ** n)}`)}. That is too little.`]], `${nb(`${fac(String(b), n)} = ${sZ(m)}`)}, so ${nb(`${rt(n, m)} = ${b}`)}.`, { below: false });
  }),
  retry((r, l) => {
    const odd = r() < 0.6, n = odd ? pick(r, [3, 5, 5]) : pick(r, [4, 4, 6]), b = pick(r, BASE[n]), m = b ** n; if (b === 2 && n === 3) return undefined;
    return odd ? N(r, l, val(r, rt(n, -m)), -b, [[b, `${nb(`${b}${exq(n)} = ${sZ(m)}`)}, and here the number is negative.`], [-m / n, `Do not divide by ${n}. Look for ${n} equal factors.`], [-b - 1, `${nb(`(${M}${b + 1})${exq(n)} = ${sZ(-((b + 1) ** n))}`)}. That is too far from 0.`], [-b + 1, `${nb(`(${sZ(1 - b)})${exq(n)} = ${sZ((1 - b) ** n)}`)}. That is too close to 0.`]], `An odd number of negative factors gives a negative number: ${nb(`(${M}${b})${exq(n)} = ${sZ(-m)}`)}. So the root is ${M}${b}.`)
      : N(r, l, val(r, M + rt(n, m)), -b, [[b, "The minus sign in front of the root stays."], [-m / n, `Do not divide by ${n}. Look for ${n} equal factors.`], [-Math.sqrt(m), `That is the opposite of the square root. Here you need ${n} equal factors.`], [-b - 1, `${nb(`${b + 1}${exq(n)} = ${sZ((b + 1) ** n)}`)}, not ${sZ(m)}.`]], `The minus sign stands in front of the root, not under it. ${nb(`${rt(n, m)} = ${b}`)}, so the value is ${M}${b}.`);
  }),
  retry((r, l) => {
    const k = r(), n = k < 0.7 ? pick(r, [4, 4, 6]) : pick(r, [3, 5]), b = pick(r, BASE[n].filter((v) => v < 11)), m = b ** n, neg = k >= 0.4, both = `${M}${b} and ${b}`, A = k < 0.4 ? both : k < 0.7 ? "There are none" : `Only ${M}${b}`, v = neg ? -m : m;
    const w: TC = [[both, n % 2 ? `${nb(`${b}${exq(n)} = ${sZ(m)}`)} is positive, so ${b} does not count.` : `The ${PO[n]} of both numbers is ${sZ(m)}, a positive number.`], [`Only ${b}`, neg ? `${nb(`${b}${exq(n)} = ${sZ(m)}`)}, not ${sZ(-m)}.` : `The ${PO[n]} of ${M}${b} is ${sZ(m)}, too.`], [`Only ${M}${b}`, n % 2 ? "" : neg ? `${nb(`(${M}${b})${exq(n)} = ${sZ(m)}`)}, a positive number.` : `The ${PO[n]} of ${b} is ${sZ(m)}, too.`], ["There are none", n % 2 ? `${nb(`(${M}${b})${exq(n)} = ${sZ(-m)}`)}, so there is one.` : `${nb(`${b}${exq(n)} = ${sZ(m)}`)}, so there is at least one.`]];
    return P(r, l, form(r, `Which real numbers x make ${nb(`x${exq(n)} = ${sZ(v)}`)} true?`, `Find all real numbers x with ${nb(`x${exq(n)} = ${sZ(v)}`)}.`), A, w.filter(([t]) => t !== A), n % 2 ? `${n} is odd. So every number has exactly one real ${ORD[n]} root, and ${nb(`(${M}${b})${exq(n)} = ${sZ(-m)}`)}.` : neg ? `${n} is even. So x${exq(n)} is never negative, and no real number fits.` : `${n} is even. So ${b} and ${M}${b} have the same ${PO[n]}, ${sZ(m)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 4, 4, 5]), b = int(r, n === 3 ? 4 : 2, n === 3 ? 9 : n === 4 ? 6 : 3), lo = b ** n, hi = (b + 1) ** n, m = int(r, lo + 1, hi - 1), t = (a: number) => `Between ${sZ(a)} and ${sZ(a + 1)}`, s = Math.floor(Math.sqrt(m)); if (abs(m - lo) < 2 || abs(hi - m) < 2) return undefined;
    return P(r, l, form(r, `Between which two whole numbers does ${rt(n, m)} lie?`, `${rt(n, m)} is not a whole number. Where does it lie?`), t(b), [[t(b - 1), `${nb(`${b}${exq(n)} = ${sZ(lo)}`)} is still less than ${sZ(m)}.`], [t(b + 1), `${nb(`${b + 1}${exq(n)} = ${sZ(hi)}`)} is already more than ${sZ(m)}.`], [t(s), `That is the place of the square root. Here you need ${n} equal factors.`], [t(Math.floor(m / n)), `Do not divide by ${n}. Try ${PO[n]}s.`]], `${nb(`${b}${exq(n)} = ${sZ(lo)}`)} and ${nb(`${b + 1}${exq(n)} = ${sZ(hi)}`)}. ${sZ(m)} lies between them.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 5]), k = pick(r, [4, 4, 6]), a = pick(r, BASE[n].slice(0, 5)), b = pick(r, BASE[k].slice(0, 5)), c = int(r, 2, 9), d = int(r, 2, 9), s = sg(r), A = -c * a + s * d * b, e = nb(`${c}${rt(n, -(a ** n))} ${s < 0 ? M : "+"} ${d}${rt(k, b ** k)}`); if (c === d || !A) return undefined;
    return N(r, l, val(r, e), A, [[c * a + s * d * b, `The ${ORD[n]} root of a negative number is negative.`], [-c * a - s * d * b, `Look at the sign in the middle.`], [-a + s * b, "The numbers in front of the roots multiply them."], [-A, WR], [(c + s * d) * (b - a), "Work out each root alone, then multiply."]], `${nb(`${rt(n, -(a ** n))} = ${M}${a}`)} and ${nb(`${rt(k, b ** k)} = ${b}`)}. So the value is ${nb(`${M}${c * a} ${s < 0 ? M : "+"} ${d * b} = ${sZ(A)}`)}.`);
  }),
  retry((r, l) => {
    if (half(r)) {
      const [a, b, c, d] = shuffled(r, [2, 3, 4, 5]), e = pick(r, [4, 6]), bb = pick(r, [2, 3]), no = rt(e, -(bb ** e)), c3 = pick(r, [6, 7, 10]);
      return P(r, l, form(r, "Which of these is not a real number?", "Which root does not exist in the real numbers?"), no, [[rt(5, -(a ** 5)), `${nb(`(${M}${a})⁵ = ${sZ(-(a ** 5))}`)}, so this root is ${M}${a}.`], [M + rt(4, b ** 4), `The minus sign stands in front of the root. The value is ${M}${b}.`], [half(r) ? rt(3, -(c ** 3)) : rt(3, -(c3 ** 3)), "A cube root of a negative number exists: an odd number of negative factors is negative."], [M + rt(3, -(d ** 3)), `The value is ${d}: two minus signs.`]], `${e} equal factors never give a negative number, because ${e} is even. So ${no} is not real.`);
    }
    const [b, m, n] = pick(r, [[2, 2, 3], [3, 2, 3], [4, 2, 3], [5, 2, 3], [10, 2, 3], [2, 2, 4], [3, 2, 4], [2, 2, 5], [3, 2, 5], [2, 3, 3], [10, 2, 4]]), sw = half(r), v = b ** (m * n), [o, i] = sw ? [m, n] : [n, m], e = `${RS(o)}(${rt(i, v)})`, s = b ** o;
    return N(r, l, val(r, e), b, [[s, `That is only the inner root, ${rt(i, v)}. Take the outer root, too.`], [b ** i, "Take both roots, one after the other."], [b * b, `Two roots, one after the other, ask for ${m * n} equal factors.`], [m + n, "Do not work with the small numbers. Work out the inner root first."], [b + 1, `${nb(`${b + 1}${exq(o)} = ${sZ((b + 1) ** o)}`)}, not ${sZ(s)}.`]], `The inner root is ${nb(`${rt(i, v)} = ${sZ(s)}`)}. Then ${nb(`${rt(o, s)} = ${b}`)}.`, { below: false });
  }),
];

// ======================= 5.1.2 roots of rational numbers =======================
const Fn = (a: number, b: number) => `${sZ(a)}/${sZ(b)}`, UPS = "Take the root above and below the line.";
const frs = (r: Rnd, top: number): [number, number] | undefined => { const a = int(r, 1, top), b = int(r, 2, top); return gcd(a, b) > 1 ? undefined : [a, b]; };
const TOP: Record<number, number> = { 2: 12, 3: 10, 4: 6, 5: 4, 6: 3 };
const rq: Gen[] = [
  retry((r, l) => {
    const n = pick(r, [3, 4, 4, 5]), f = frs(r, TOP[n]); if (!f) return undefined; const [a, b] = f, A = a ** n, B = b ** n;
    return N(r, l, val(r, rt(n, Fn(A, B))), a / b, [[a / B, `${UPS} The denominator is ${sZ(B)}, and its root is ${b}.`], [A / (n * B), `Do not divide by ${n}. Look for ${n} equal factors.`], [A / b, `${UPS} The root of ${sZ(A)} is ${a}.`], [b / a, "That is upside down."], [a / (b + 1), `${nb(`${b + 1}${exq(n)} = ${sZ((b + 1) ** n)}`)}, not ${sZ(B)}.`], [(a + 1) / b, `${nb(`${a + 1}${exq(n)} = ${sZ((a + 1) ** n)}`)}, not ${sZ(A)}.`]], `${nb(`${a}${exq(n)} = ${sZ(A)}`)} and ${nb(`${b}${exq(n)} = ${sZ(B)}`)}. So the root is ${Fn(a, b)}.`, { below: false });
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4, 5]), b = pick(r, n === 3 ? [2, 3, 4, 5, 6, 7, 8, 9, 11, 12] : n === 4 ? [2, 3, 4, 5, 6] : [2, 3]), v = b / 10, m = (b ** n / 10 ** n).toFixed(n).replace(/0+$/, "");
    return N(r, l, val(r, rt(n, m)), v, [[v / 10, `${nb(`${dec(v / 10)}${exq(n)}`)} has ${2 * n} decimal places. That is too little.`], [v * 10, `${nb(`${b}${exq(n)} = ${sZ(b ** n)}`)}, but the number under the root is less than 1.`], [Math.round((Number(m) / n) * 1e6) / 1e6, `Do not divide by ${n}. Look for ${n} equal factors.`], [(b + 1) / 10, `${b + 1} to the power of ${n} is ${sZ((b + 1) ** n)}, not ${sZ(b ** n)}.`], [(b - 1) / 10 || 9, `${b - 1} to the power of ${n} is ${sZ((b - 1) ** n)}, not ${sZ(b ** n)}.`]], `As a fraction, ${m} is ${fr(sZ(b ** n), sZ(10 ** n))}. The roots are ${b} and 10, so the value is ${dec(v)}.`, { below: false, f: dec });
  }),
  retry((r, l) => {
    const n = pick(r, [2, 3, 4, 5]), f = frs(r, TOP[n]); if (!f) return undefined; const [a, b] = f, A = a ** n, B = b ** n, w = Math.floor(A / B), neg = n % 2 === 1 && half(r); if (a <= b || b < 2 || w > 99 || A > 20000) return undefined; const m = `${neg ? M : ""}${w} ${A - w * B}/${B}`, s = neg ? -1 : 1, q = whole(n, w);
    return N(r, l, val(r, `${RS(n)}(${m})`), (s * a) / b, [[s * ((q || w) + (whole(n, A - w * B) || A - w * B) / b), "Do not take the root of each part alone. First write one fraction."], [(s * A) / (n * B), `Do not divide by ${n}. Look for ${n} equal factors.`], [(-s * a) / b, neg ? "The number is negative, and the index is odd. So the root is negative." : "The sign of a root means the positive one."], [(s * b) / a, "That is upside down."], [(s * (a + 1)) / b, `${nb(`${a + 1}${exq(n)} = ${sZ((a + 1) ** n)}`)}, not ${sZ(A)}.`]], `As one fraction, ${nb(m)} is ${nb(`${neg ? M : ""}${Fn(A, B)}`)}. ${nb(`${a}${exq(n)} = ${sZ(A)}`)} and ${nb(`${b}${exq(n)} = ${sZ(B)}`)}, so the root is ${nb(`${neg ? M : ""}${Fn(a, b)}`)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 4, 5]), f = frs(r, n === 3 ? 7 : 5); if (!f) return undefined; const [a, b] = f, o = n === 3 ? 4 : 3, A = a ** n, B = b ** n; if (a < 2 || a > b) return undefined; const t = Fn(a, b);
    return V(r, l, form(r, `Which root is equal to ${t}?`, `${t} is the value of one of these roots. Which one?`), rt(n, Fn(A, B)), [[rt(n, Fn(A, b)), "The denominator needs as many equal factors as the numerator."], [rt(n, Fn(a * n, b * n)), `Under the root stands ${t}. Its ${ORD[n]} root is another number.`], [rt(o, Fn(A, B)), `${Fn(A, B)} has ${n} equal factors, and this root asks for ${o}.`], [rt(n, Fn(a, B)), "The numerator needs as many equal factors as the denominator."]], `${nb(`(${t})${exq(n)} = ${Fn(A, B)}`)}, so ${rt(n, Fn(A, B))} is ${t}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [4, 4, 2]), k = pick(r, [3, 3, 5]), f = frs(r, TOP[n] > 9 ? 9 : 5), g = frs(r, k === 3 ? 6 : 3); if (!f || !g) return undefined; const [a, b] = f, [c, d] = g, A = a / b - c / d, den = (b * d) / gcd(b, d), e = nb(`${rt(n, Fn(a ** n, b ** n))} + ${rt(k, `${M}${Fn(c ** k, d ** k)}`)}`); if (den > 30 || !A || b === d && half(r)) return undefined;
    return N(r, l, val(r, e), A, [[a / b + c / d, "The second root is negative: an odd number of negative factors gives a negative number."], [-A, WR], [(a - c) / (b + d), "Do not subtract numerators and denominators alone. Find a common denominator."], [a / b, "The second root counts, too."]], `The roots are ${Fn(a, b)} and ${nb(`${M}${Fn(c, d)}`)}. ${nb(`${Fn(a, b)} ${M} ${Fn(c, d)} = ${imp(A)}`)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4, 5]), f = frs(r, n === 3 ? 7 : n === 4 ? 5 : 3), s = n % 2 && r() < 0.6 ? -1 : 1, c = pick(r, [1, 2, 3, 4, 5]); if (!f) return undefined; const [a, b] = f, R = (s * a * c) / b, x = (s * a ** n) / b ** n, e = nb(`${c === 1 ? "" : c}${rt(n, "x")} = ${imp(R)}`);
    return N(r, l, form(r, `${e}. What is x?`, `For which x is ${e}?`), x, [[(R * n) / c, `Do not multiply by ${n}. Multiply ${n} equal factors.`], [-x, WR], [R ** n, c > 1 ? `First divide by ${c}.` : ""], [(s * a ** n) / b, "The denominator needs the power, too."], [(s * a * a) / (b * b), n > 2 ? `That is the square. You need ${n} equal factors.` : ""]].filter(([, t]) => t) as NC, `${c > 1 ? `Divide by ${c}: ${nb(`${rt(n, "x")} = ${imp((s * a) / b)}`)}. Then ` : ""}${nb(`x = (${imp((s * a) / b)})${exq(n)} = ${imp(x)}`)}.`);
  }),
];

// ======================= 5.1.3 evaluate rational exponents =======================
const PQ: [number, number][] = [[2, 3], [4, 3], [5, 3], [3, 4], [5, 4], [2, 5], [3, 5], [4, 5], [3, 2], [5, 2]], ptx = (p: number, q: number) => `^(${p}/${q})`;
const TOP2: Record<number, number> = { 2: 9, 3: 6, 4: 5, 5: 3 };
const two1 = (p: number, q: number) => `The denominator ${q} means the ${ORD[q]} root, and the numerator ${p} means the power.`;
const rx: Gen[] = [
  retry((r, l) => {
    const [p, q] = pick(r, PQ), b = int(r, 2, TOP2[q]), m = b ** q, A = b ** p; if (A > 1100) return undefined;
    return N(r, l, val(r, `${sZ(m)}${ptx(p, q)}`), A, [[(m * p) / q, `Do not multiply by ${p}/${q}. It is an exponent.`], [b, `That is only the ${ORD[q]} root. The numerator ${p} asks for a power, too.`], [b * p, `${nb(`${b}${exq(p)}`)} means ${p} equal factors, not ${nb(`${b} ${X} ${p}`)}.`], [b ** (p + 1), `Count the factors: there are ${p}.`], [b ** q * 1, "That is the base itself."]], `${two1(p, q)} ${nb(`${rt(q, m)} = ${b}`)} and ${nb(`${b}${exq(p)} = ${sZ(A)}`)}.`, { below: false });
  }),
  retry((r, l) => {
    const [p, q] = pick(r, PQ), f = frs(r, TOP2[q]); if (!f) return undefined; const [a, b] = f, A = a ** p / b ** p; if (b ** p > 1100 || a ** p > 1100) return undefined; const e = `(${Fn(a ** q, b ** q)})${ptx(p, q)}`;
    return N(r, l, val(r, e), A, [[a / b, `That is only the ${ORD[q]} root. Then comes the power with ${p}.`], [a ** p / b, "The denominator needs the power, too."], [1 / A, "That is upside down. The exponent is positive."], [a ** p / b ** q, "Take the root below the line, too."], [a ** (p + 1) / b ** (p + 1), `Count the factors: there are ${p}.`]].filter(([, t]) => t) as NC, `${two1(p, q)} The root is ${Fn(a, b)}, and ${nb(`(${Fn(a, b)})${exq(p)} = ${imp(A)}`)}.`, { below: false });
  }),
  retry((r, l) => {
    const [p, q] = pick(r, PQ), f = frs(r, TOP2[q]); if (!f) return undefined; const [a, b] = f, A = b ** p / a ** p; if (b ** p > 1100 || a ** p > 1100) return undefined; const one = a === 1 && half(r), e = `${one ? sZ(b ** q) : `(${Fn(a ** q, b ** q)})`}^(${M}${p}/${q})`, R = one ? 1 / b ** p : A;
    return N(r, l, val(r, e), R, [[1 / R, "The minus sign in the exponent turns the number upside down."], [-R, "A minus sign in the exponent does not make the number negative."], [one ? 1 / b : b / a, `That is only the root. Then comes the power with ${p}.`], [-1 / R, "A minus sign in the exponent does not make the number negative. It means one divided by the power."]], `The minus sign means: one divided by the power. ${one ? `${nb(`${sZ(b ** q)}${ptx(p, q)} = ${sZ(b ** p)}`)}, so the value is ${imp(R)}.` : `So turn the fraction upside down: ${nb(`${a === 1 ? sZ(b ** q) : `(${Fn(b ** q, a ** q)})`}${ptx(p, q)} = ${a === 1 ? b : `(${imp(b / a)})`}${exq(p)} = ${imp(A)}`)}.`}`);
  }),
  retry((r, l) => {
    const k = r(), [p, q] = pick(r, k < 0.7 ? [[2, 3], [4, 3], [5, 3], [2, 5], [3, 5], [4, 5]] as [number, number][] : [[3, 4], [5, 4], [3, 2], [5, 2]] as [number, number][]), b = int(r, 2, TOP2[q]), m = b ** q, A = (k < 0.7 ? (p % 2 ? -1 : 1) : -1) * b ** p; if (abs(A) > 1100) return undefined;
    const e = k < 0.7 ? `(${M}${sZ(m)})${ptx(p, q)}` : `${M}${sZ(m)}${ptx(p, q)}`;
    return N(r, l, val(r, e), A, [[-A, k < 0.7 ? (p % 2 ? "An odd power of a negative number is negative." : "An even power of a negative number is positive.") : "The exponent belongs only to the number, not to the minus sign. So the minus sign stays."], [(-m * p) / q, `Do not multiply by ${p}/${q}. It is an exponent.`], [-b, `That is only the root. Then comes the power with ${p}.`], [-b * p, `The power means ${p} equal factors, not ${p} times.`], [A * b, `Count the factors: there are ${p}.`]], k < 0.7 ? `The ${ORD[q]} root of ${M}${sZ(m)} is ${M}${b}. Then ${nb(`(${M}${b})${exq(p)} = ${sZ(A)}`)}.` : `First the power: ${nb(`${sZ(m)}${ptx(p, q)} = ${sZ(-A)}`)}. The minus sign in front stays.`);
  }),
  retry((r, l) => {
    const [d, p, q] = pick(r, [["1.5", 3, 2], ["2.5", 5, 2], ["0.75", 3, 4], ["1.25", 5, 4], ["0.4", 2, 5], ["0.6", 3, 5], ["0.8", 4, 5], ["1.2", 6, 5], ["1.4", 7, 5]] as [string, number, number][]), b = int(r, 2, TOP2[q]), m = b ** q, A = b ** p, neg = r() < 0.35; if (A > (neg ? 1000 : 2200)) return undefined;
    return N(r, l, val(r, `${sZ(m)}^(${neg ? M : ""}${d})`), neg ? 1 / A : A, neg ? [[A, "The minus sign in the exponent means: one divided by the power."], [-A, "A minus sign in the exponent does not make the number negative."], [-1 / A, "A minus sign in the exponent does not make the number negative."], [1 / b, `That is one divided by the root. The power with ${p} is still missing.`]] : [[Math.round(m * Number(d) * 100) / 100, `Do not multiply by ${d}. It is an exponent.`], [b, `That is only the ${ORD[q]} root. The power with ${p} is still missing.`], [b * p, `The power means ${p} equal factors, not ${p} times.`], [A * b, `Count the factors: there are ${p}.`]], `${d} is ${p}/${q}. So take the ${ORD[q]} root, ${b}, and then the power: ${nb(`${b}${exq(p)} = ${sZ(A)}`)}.${neg ? " The minus sign means one divided by it." : ""}`);
  }),
  retry((r, l) => {
    const [p, q] = pick(r, PQ), [s, t] = pick(r, PQ), a = int(r, 2, TOP2[q]), b = int(r, 2, TOP2[t]), A = a ** p, B = b ** s, k = pick(r, ["+", M, "÷"]), R = k === "+" ? A + B : k === M ? A - B : A / B; if (A > 250 || B > 250 || a === b || !R || k === "÷" && gcd(A, B) === 1) return undefined;
    const e = nb(`${sZ(a ** q)}${ptx(p, q)} ${k === "÷" ? X : k} ${sZ(b ** t)}^(${k === "÷" ? M : ""}${s}/${t})`), o = (x: number, y: number) => (k === "+" ? x + y : k === M ? x - y : x / y);
    return N(r, l, val(r, e), R, [[k === "÷" ? A * B : o(B, A), k === "÷" ? "The minus sign in the exponent means: divide by the power." : "Look at the sign in the middle and at the order."], [o(a, b), "Those are only the roots. Each one needs its power, too."], [o(a, B), `The first number needs the power with ${p}, too.`], [o(A, b), `The second number needs the power with ${s}, too.`], [o(a * p, b * s), "A power means equal factors. Do not multiply by the exponent."]], `${nb(`${sZ(a ** q)}${ptx(p, q)} = ${sZ(A)}`)} and ${nb(`${sZ(b ** t)}${ptx(s, t)} = ${sZ(B)}`)}. So the value is ${nb(`${sZ(A)} ${k} ${sZ(B)}${k === "÷" && !isI(R) ? "" : ` = ${sZ(R)}`}`)}${k === "÷" && !isI(R) ? `, that is ${imp(R)}` : ""}.`);
  }),
];

// ======================= 5.2.1 multiply radical expressions =======================
const ROOTS = `Factors under the same kind of root go under one root.`;
const free = (n: number, m: number) => pull(n, m)[0] === 1;
/** a and b that only together give something to take out */
const pair = (r: Rnd, n: number, hi: number): [number, number, number, number] | undefined => { const a = int(r, 2, hi), b = int(r, 2, hi), [s, q] = pull(n, a * b); return a === b || s < 2 || !free(n, a) || !free(n, b) ? undefined : [a, b, s, q]; };
const how = (n: number, m: number) => { const [s, q] = pull(n, m); return q === 1 ? nb(`${rt(n, m)} = ${s}`) : nb(`${rt(n, m)} = ${rt(n, `${s ** n} ${X} ${q}`)} = ${s}${rt(n, q)}`); };
const mr: Gen[] = [
  retry((r, l) => {
    const n = pick(r, [3, 3, 4, 5]), t = pair(r, n, n === 3 ? 40 : 30); if (!t) return undefined; const [a, b, s, q] = t;
    return V(r, l, sim(r, nb(`${rt(n, a)} ${X} ${rt(n, b)}`)), rad(1, n, a * b), [[free(n, a + b) ? rt(n, a + b) : "", "Multiply the numbers under the roots. Do not add them."], [rad(s ** n, n, q), `${s ** n} leaves the root as ${s}.`], [n < 5 ? rad(1, 2 * n, a * b) : "", `The index stays ${n}. Do not double it.`], [q > 1 ? rad(q, n, s) : "", `${s} comes out of the root, and ${q} stays under it.`]], `${ROOTS} ${nb(`${a} ${X} ${b} = ${sZ(a * b)}`)}, and ${how(n, a * b)}.`, nearR(1, n, a * b));
  }),
  retry((r, l) => {
    const n = pick(r, [3, 4, 4, 5]), s = int(r, 2, n === 3 ? 6 : n === 4 ? 4 : 3), q = int(r, 2, n === 3 ? 12 : 9), c = pick(r, [1, 2, 3, 5]), m = s ** n * q; if (!free(n, q) || m > 2000) return undefined;
    return V(r, l, sim(r, raw(c, n, m)), rad(c, n, m), [[rad(c * s ** n, n, q), `${sZ(s ** n)} leaves the root as ${s}, not as ${sZ(s ** n)}.`], [rad(c * q, n, s), `${s} comes out of the root, and ${q} stays under it.`], [c > 1 ? rad(c + s, n, q) : rad(s * n, n, q), c > 1 ? `Multiply ${c} by ${s}. Do not add.` : `The ${ORD[n]} root of ${sZ(s ** n)} is ${s}.`], [rad(c * s * s, n, q), `Take the ${ORD[n]} root of ${sZ(s ** n)}: it is ${s}.`]], `The greatest ${PO[n]} in ${sZ(m)} is ${sZ(s ** n)}: ${nb(`${sZ(m)} = ${sZ(s ** n)} ${X} ${q}`)}. Its root ${s} comes out${c > 1 ? ` and multiplies ${c}` : ""}.`, nearR(c, n, m));
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4]), t = pair(r, n, 30), c = z(r, 2, 6), d = int(r, 2, 6); if (!t) return undefined; const [a, b, s, q] = t;
    return V(r, l, sim(r, nb(`${raw(c, n, a)} ${X} ${raw(d, n, b)}`)), rad(c * d, n, a * b), [[rad(c + d, n, a * b), `Multiply the numbers in front: ${nb(`${sZ(c)} ${X} ${d}`)}. Do not add them.`], [rad(c * d, n, q), `The factor ${s} that comes out of the root counts, too.`], [rad(c * d * s ** n, n, q), `${s ** n} leaves the root as ${s}.`], [free(n, a + b) ? rad(c * d, n, a + b) : "", "Multiply the numbers under the roots. Do not add them."]], `In front: ${nb(`${sZ(c)} ${X} ${d} = ${sZ(c * d)}`)}. Under the root: ${nb(`${a} ${X} ${b} = ${sZ(a * b)}`)}, and ${how(n, a * b)}. So the product is ${rad(c * d, n, a * b)}.`, nearR(c * d, n, a * b));
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4]), a = int(r, 2, 20), b = int(r, 2, 40), s = whole(n, a * b), c = int(r, 2, 9), g = sg(r), d = int(r, 1, 5); if (!s || !free(n, a) || !free(n, b) || a === b) return undefined; const A = (w: number, C: number, q = a) => nb(`${sZ(w)} ${g * C < 0 ? M : "+"} ${abs(C)}${rt(n, q)}`);
    return V(r, l, sim(r, nb(`${rt(n, a)}(${raw(d, n, b)} ${g < 0 ? M : "+"} ${c})`)), A(d * s, c), [[A(d * a * b, c), `${nb(`${rt(n, a * b)} = ${s}`)}. Do not forget the root.`], [nb(`${d * s} ${g < 0 ? M : "+"} ${c}`), `Multiply ${c} by ${rt(n, a)}, too.`], [A(d * s, -c), "Keep the sign in the middle."], [d > 1 ? A(s, c) : A(s, c, b), d > 1 ? `The factor ${d} counts, too.` : `The number ${c} gets the root in front of the parentheses.`], [A(d * s, c * a, a), `${rt(n, a)} stays as it is. Do not write ${a} in front of it, too.`]], `Multiply both terms: ${nb(`${rt(n, a)} ${X} ${rt(n, b)} = ${rt(n, a * b)} = ${s}`)}${d > 1 ? `, times ${d}` : ""}, and ${nb(`${rt(n, a)} ${X} ${c} = ${c}${rt(n, a)}`)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4]), s = int(r, 2, n === 3 ? 10 : 5), a = int(r, 2, 60), m = s ** n / a; if (!isI(m) || m < 2 || m > 250 || a === m || whole(n, a)) return undefined;
    return N(r, l, `${nb(`${rt(n, "x")} ${X} ${rt(n, a)} = ${s}`)}. ${form(r, "What is x?", "Find x.")}`, m, [[s / a, `Work with the ${PO[n]}s: ${nb(`${s}${exq(n)} = ${sZ(s ** n)}`)}.`], [(s * s) / a, `Take the ${PO[n]} of ${s}, not the square.`], [s ** n - a, `The number under the root is a product. Divide ${sZ(s ** n)} by ${a}.`], [s ** n, `That is the whole number under the root. Divide it by ${a}.`], [(s * n) / a, `${nb(`${s}${exq(n)}`)} means ${n} equal factors.`]], `Under one root stands ${nb(`${a}x`)}, and it must be ${nb(`${s}${exq(n)} = ${sZ(s ** n)}`)}. So ${nb(`x = ${sZ(s ** n)} ÷ ${a} = ${m}`)}.`, { below: false });
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4]), k = pick(r, [2, 3, 4, 5].filter((v) => v !== n)), c = pick(r, [2, 3, -2, -3, 2]), m = int(r, 2, 12), q = m ** k; if (!free(n, m) || abs(c) ** k > 100 || q > 5000 || free(n, q)) return undefined; const A = rad(c ** k, n, q);
    return V(r, l, sim(r, `(${raw(c, n, m)})${exq(k)}`), A, [[rad(c, n, q), `The power belongs to ${sZ(c)}, too.`], [rad(c * k, n, q), `${nb(`${pz(c)}${exq(k)}`)} means ${k} equal factors, not ${nb(`${pz(c)} ${X} ${k}`)}.`], [rad(-(c ** k), n, q), c < 0 ? "Count the minus signs." : "All factors are positive."], [rad(c ** k, n, m), `The power belongs to ${m}, too.`]], `The power belongs to both factors: ${nb(`${pz(c)}${exq(k)} = ${sZ(c ** k)}`)}, and ${nb(`${m}${exq(k)} = ${sZ(q)}`)} stands under the root. ${how(n, q)[0] ? `Then ${how(n, q)}.` : ""}`, nearR(c ** k, n, q));
  }),
];

// ======================= 5.2.2 radical expressions with fractions =======================
/** c/ⁿ√m without a root below the line: [c, what stands under the root, the denominator] */
const over = (n: number, m: number): [number, number] => { for (let k = 1; ; k++) { const w = whole(n, m * k); if (w) return [k, w]; } };
const NOR = "No root may stand in the denominator.";
const qr: Gen[] = [
  retry((r, l) => {
    const n = pick(r, [2, 3, 3, 4]), b = int(r, 2, 9), q = int(r, 2, 120), a = b * q, c = pick(r, [1, 1, 2, 3]), [s, k] = pull(n, q); if (s < 2 || a > 600 || !free(n, b) || k === 1 && c === 1) return undefined;
    return V(r, l, sim(r, fr(nb(raw(c, n, a)), rt(n, b))), rad(c, n, q), [[free(n, a - b) ? rad(c, n, a - b) : "", "Divide the numbers under the roots. Do not subtract them."], [rad(c * s ** n, n, k), `${s ** n} leaves the root as ${s}.`], [c > 1 ? rad(1, n, q) : rad(s * n, n, k), c > 1 ? `The factor ${c} stays.` : `The ${ORD[n]} root of ${s ** n} is ${s}.`], [rad(c * s, n, k * b), `Divide by ${b} under the root, too.`]], `Divide under one root: ${nb(`${sZ(a)} ÷ ${b} = ${q}`)}. Then ${how(n, q)}.`, nearR(c, n, q));
  }),
  retry((r, l) => {
    const n = pick(r, [2, 3, 3, 4]), d = int(r, 2, n === 4 ? 5 : 9), m = int(r, 2, n === 2 ? 99 : 150), [s, q] = pull(n, m); if (q === 1 || gcd(m, d) > 1 || d ** n > 1300 || (n > 2 ? false : s < 2)) return undefined;
    return V(r, l, sim(r, rt(n, Fn(m, d ** n))), rad(1, n, m, d), [[rad(1, n, m, d ** n), `Take the root of the denominator, too: ${nb(`${rt(n, d ** n)} = ${d}`)}.`], [s > 1 ? nb(`(${s ** n === 1 ? "" : s ** n}${rt(n, q)})/${d}`) : rad(1, 2, m, d), s > 1 ? `${s ** n} leaves the root as ${s}.` : `The index stays ${n}.`], [rt(n, Fn(m, d)), "Above the line, the root stays. Below the line, it is gone."], [rad(m, n, d, d ** n), "Look at which number stays under the root."]], `${UPS} Below it, ${nb(`${rt(n, d ** n)} = ${d}`)}.${s > 1 ? ` Above it, ${how(n, m)}.` : ` Above it, ${rt(n, m)} stays.`}`, nearR(1, n, m, d));
  }),
  retry((r, l) => {
    const b = pick(r, [2, 3, 5, 6, 7, 10, 11, 8, 12, 18, 20]), c = int(r, 2, 30), [s, q] = pull(2, b); if (gcd(c, q) < 2 && half(r)) return undefined;
    return V(r, l, sim(r, nb(`${c}/${rt(2, b)}`)), rad(c, 2, q, s * q), [[rad(c, 2, q), `You multiply below the line, too. So the denominator is ${s * q > 1 ? s * q : q}.`], [rad(c, 2, q, s * q * q), `${nb(`√${q} ${X} √${q} = ${q}`)}, not ${q * q}.`], [imp(c / b), `${rt(2, b)} is not ${b}.`], [rad(1, 2, c * q, s * q), `The number ${c} does not stand under the root.`]], `${s > 1 ? `First simplify: ${how(2, b)}. ` : ""}Multiply above and below the line by √${q}: ${fr(nb(`${c}√${q}`), sZ(s * q))}${gcd(c, s * q) > 1 ? `. Then divide both by ${gcd(c, s * q)}` : ""}.`, nearR(c, 2, q, s * q / gcd(c, s * q)));
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 3, 4]), b = pick(r, n === 3 ? [2, 3, 4, 5, 6, 7, 9, 10, 25, 49] : [2, 3, 5, 8, 27]), c = int(r, 1, 24), [k, w] = over(n, b), g = gcd(c, w); if (g < 2 && half(r)) return undefined;
    return V(r, l, sim(r, nb(`${c}/${rt(n, b)}`)), rad(c, n, k, w), [[rad(c, n, b, b), `${nb(`${rt(n, b)} ${X} ${rt(n, b)}`)} is not ${b}. For this root, ${b} must become a full ${PO[n]}.`], [rad(c, n, k), `You multiply below the line, too: the denominator becomes ${w}.`], [rad(c, n, k, w * b), `${nb(`${rt(n, b * k)} = ${w}`)}, not ${w * b}.`], [rad(c, 2, free(2, b) ? b : k, w), `Look at the index: it is ${n}, not 2.`]], `Multiply above and below the line by ${rt(n, k)}, because ${nb(`${b} ${X} ${k} = ${b * k}`)} is a ${PO[n]}: ${nb(`${rt(n, b * k)} = ${w}`)}.${g > 1 ? ` Then divide ${c} and ${w} by ${g}.` : ""}`, nearR(c / g, n, k, w / g));
  }),
  retry((r, l) => {
    const n = pick(r, [2, 3, 3, 4]), b = int(r, 2, n === 2 ? 24 : 12), a = int(r, 1, 11), [k, w] = over(n, b), [s] = pull(n, a * k), g = gcd(s, w); if (gcd(a, b) > 1 || !free(n, a) || n === 2 && free(2, b) && b < 6 || whole(n, b)) return undefined;
    return V(r, l, sim(r, rt(n, Fn(a, b))), rad(1, n, a * k, w), [[a > 1 ? rad(1, n, a, b) : rad(1, n, b), `The root of ${b} is not ${b}.`], [rad(1, n, a * k), `The denominator does not disappear. It becomes ${w}.`], [rad(1, n, a * k, w * b), `${nb(`${rt(n, b * k)} = ${w}`)}, not ${w * b}.`], [n > 2 ? rad(1, n, a * b, b) : rad(1, 2, k, w), n > 2 ? `For this root, the denominator must become a full ${PO[n]}.` : a > 1 ? `Multiply the numerator: ${nb(`${a} ${X} ${k}`)}.` : ""], [rad(1, n, a * w, w), "Above the line, multiply by the same number as below."]], `${NOR} Multiply above and below under the root by ${k}: ${nb(`${rt(n, Fn(a * k, b * k))}`)}. Now ${nb(`${rt(n, b * k)} = ${w}`)}.${s > 1 && g > 1 ? " Simplify at the end." : ""}`, nearR(s / g, n, pull(n, a * k)[1], w / g));
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4]), p = pick(r, n === 3 ? [2, 3, 5, 7, 11] : [2, 3, 5]), e = pick(r, n === 3 ? [1, 2] : [1, 3]), b = p ** e, k = p ** (n - e), c = int(r, 2, 15); if (c % p === 0) return undefined;
    return P(r, l, form(r, `By which root do you multiply above and below the line, so that no root stands in the denominator of ${nb(`${c}/${rt(n, b)}`)}?`, `You want no root in the denominator of ${nb(`${c}/${rt(n, b)}`)}. By which root do you multiply above and below the line?`), rt(n, k), [[rt(n, b), `${nb(`${b} ${X} ${b} = ${b * b}`)} is not a ${PO[n]}.`], [rt(2, p), `A root with another index does not help here. The index is ${n}.`], [rt(n, b * k * p), `${nb(`${b} ${X} ${sZ(b * k * p)} = ${sZ(b * b * k * p)}`)} is not a ${PO[n]}.`], [rt(n, p * (p === 2 ? 3 : 2) * (n === 4 ? p : 1)), `The product under the root must be a ${PO[n]}.`]], `${nb(`${b} ${X} ${k} = ${sZ(b * k)}`)}, and ${nb(`${rt(n, b * k)} = ${p}`)}. So the root in the denominator is gone.`);
  }),
];

// ======================= 5.2.3 add and subtract radical expressions =======================
const LIKE = "Only equal roots can be put together, like equal letters.";
const g2 = (c: number, s: string) => `${c < 0 ? M : "+"} ${abs(c) === 1 ? "" : abs(c)}${s}`;
const ar: Gen[] = [
  retry((r, l) => {
    const q = pick(r, [2, 3, 5, 6, 7, 10]), n = pick(r, [3, 3, 4]), a = z(r, 2, 9), b = z(r, 1, 9), c = z(r, 1, 9), d = z(r, 1, 9), A = a + c, B = b + d, S = (x: number, y: number) => nb(`${x < 0 ? M : ""}${abs(x) === 1 ? "" : abs(x)}√${q} ${g2(y, rt(n, q))}`); if (!free(n, q) || !A || !B || A + B === 0) return undefined;
    return V(r, l, sim(r, nb(`${S(a, b)} ${g2(c, `√${q}`)} ${g2(d, rt(n, q))}`)), S(A, B), [[raw(A + B, 2, q), `√${q} and ${rt(n, q)} are different roots. ${LIKE}`], [S(A, b - d || b + 1), "Look at the signs in front of the second kind of root."], [S(a - c || a + 1, B), "Look at the signs in front of the square roots."], [S(A, -B), "Look at the signs in front of the second kind of root."], [S(B, A), "Each number belongs to its own root."]], `${LIKE} √${q}: ${nb(`${sZ(a)} ${pm(c)} = ${sZ(A)}`)}. ${rt(n, q)}: ${nb(`${sZ(b)} ${pm(d)} = ${sZ(B)}`)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4]), q = int(r, 2, 10), s = int(r, 2, n === 3 ? 5 : 3), t = int(r, 1, n === 3 ? 5 : 3), k = sg(r), A = s + k * t, [a, b] = [s ** n * q, t ** n * q]; if (!free(n, q) || s === t || !A || a > 1300 || b > 1300) return undefined;
    return V(r, l, sim(r, nb(`${rt(n, a)} ${k < 0 ? M : "+"} ${rt(n, b)}`)), rad(A, n, q), [[a + k * b > 0 ? (pull(n, a + k * b)[0] === 1 ? rt(n, a + k * b) : "") : "", "Do not add or subtract under the root. Simplify each root first."], [rad(s - k * t || s + 1, n, q), "Look at the sign in the middle."], [rad(s ** n + k * t ** n, n, q), `Each ${PO[n]} leaves the root as its ${ORD[n]} root.`], [rad(A, n, 2 * q), "The number under the root stays. Only the numbers in front are put together."], [rad(A, 2, q), `The index stays ${n}.`]], `${how(n, a)}${t > 1 ? ` and ${how(n, b)}` : ""}. So it is ${nb(`${s}${rt(n, q)} ${k < 0 ? M : "+"} ${t === 1 ? "" : t}${rt(n, q)} = ${rad(A, n, q)}`)}.`, nearR(A, n, q));
  }),
  retry((r, l) => {
    const q = pick(r, [2, 3, 5, 6, 7]), o = pick(r, [2, 3, 5, 6, 7, 10].filter((v) => v !== q)), [s, t, w] = [int(r, 2, 6), int(r, 2, 6), int(r, 2, 4)], c = int(r, 2, 5), d = z(r, 1, 5), e = z(r, 1, 3), A = c * s + d * t, S = (x: number, y: number) => rs([[x, q], [y, o]]); if (s === t || !A || c * s > 30) return undefined;
    return V(r, l, sim(r, nb(`${raw(c, 2, s * s * q)} ${g2(d, rt(2, t * t * q))} ${g2(e, rt(2, w * w * o))}`)), S(A, e * w), [[rad(A + e * w, 2, q), `√${q} and √${o} are different roots. ${LIKE}`], [S(c * s - d * t || 1, e * w), "Look at the sign in front of the second root."], [S(c + d || 1, e * w), "The factors that come out of the roots count, too."], [S(A, e), `${how(2, w * w * o)}. Its factor ${w} counts, too.`], [S(A, -e * w), "Look at the sign in front of the last root."]], `${[s, t].map((v) => how(2, v * v * q)).join(", ")} and ${how(2, w * w * o)}. The first two can be put together: ${nb(`${c * s}√${q} ${g2(d * t, `√${q}`)} = ${rad(A, 2, q)}`)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4, 2]), q = pick(r, [2, 3, 5, 6, 7]), s = int(r, 2, n === 2 ? 8 : n === 3 ? 5 : 3), c = int(r, 2, 9), m = s ** n * q, w = s ** n; if (m > 900 || !free(n, q)) return undefined; const good = (v: number) => pull(n, v)[1] === q;
    return P(r, l, form(r, `Which root can you add to ${raw(c, n, q)} so that the sum is one single root term?`, `The sum of ${raw(c, n, q)} and one of these roots can be written as one root term. Which root is it?`), rt(n, m), ([[good(w) ? "" : rt(n, w + q), `${w + q} is a sum. You need a factor that is a ${PO[n]}.`], [n === 2 ? rt(3, s ** 3 * q) : rt(2, s * s * q), `The index is different. ${LIKE}`], [rt(n, n * w * (q === n ? 2 : 1)), `Look at what stays under the root: it must be ${q}.`], [good(q * q) || whole(n, q * q) ? "" : rt(n, q * q), `${q * q} has no ${PO[n]} as a factor that leaves ${q}.`], [rt(n, w * (q === 2 ? 3 : 2)), `${w} comes out as ${s}, but then another number stays under the root.`]] as TC).filter(([t]) => t && !["√", "∛", "⁴√"].some((g) => g === RS(n) && t === rt(n, m))), `${how(n, m)}. So the sum is ${nb(`${c}${rt(n, q)} + ${s}${rt(n, q)} = ${c + s}${rt(n, q)}`)}.`);
  }),
  retry((r, l) => {
    const q = pick(r, [2, 3, 5, 6, 7]), a = int(r, 1, 6), c = a * q, s = int(r, 2, 6), k = sg(r), d = int(r, 1, 3), A = a + k * d * s; if (!A || a === d * s) return undefined; const B = (x: number) => rad(x, 2, q);
    return V(r, l, sim(r, nb(`${c}/√${q} ${k < 0 ? M : "+"} ${raw(d, 2, s * s * q)}`)), B(A), [[B(c + k * d * s), `${nb(`${c}/√${q}`)} is not ${nb(`${c}√${q}`)}. Multiply above and below the line by √${q}.`], [B(a - k * d * s), "Look at the sign in the middle."], [B(a + k * d * s * s), `${s * s} leaves the root as ${s}.`], [B(a + k * d), `The factor ${s} that comes out of the root counts, too.`]], `${nb(`${c}/√${q} = (${c}√${q})/${q} = ${B(a)}`)}, and ${nb(`${raw(d, 2, s * s * q)} = ${d * s}√${q}`)}. Now put them together.`, nearR(A, 2, q));
  }),
  retry((r, l) => {
    const q = pick(r, [2, 3, 5, 6, 7]), s = int(r, 2, 7), t = int(r, 2, 8), k = sg(r), A = t + k * s, x = t * t * q; if (A < 2 || s === t || A === t) return undefined;
    return N(r, l, `${nb(`√x ${k < 0 ? M : "+"} ${rt(2, s * s * q)} = ${A}√${q}`)}. ${form(r, "What is x?", "Find x.")}`, x, [[abs(A * A * q - k * s * s * q), "Do not work under the roots. Simplify the second root first."], [t, `${nb(`√x = ${t}√${q}`)}, so x is not ${t}.`], [t * q, `${t} goes back under the root as ${t * t}.`], [(A - k * s * s) ** 2 * q, `${how(2, s * s * q)}. Look at the number in front.`], [(A + k * s) ** 2 * q, k < 0 ? "The second root is subtracted, so bring it back with plus." : "Subtract the second root."], [t * t, `The ${q} under the root counts, too.`]], `${how(2, s * s * q)}. So ${nb(`√x = ${A}√${q} ${k < 0 ? "+" : M} ${s}√${q} = ${t}√${q}`)}, and ${nb(`x = ${t * t} ${X} ${q} = ${x}`)}.`, { below: false });
  }),
];

// ======================= 5.2.4 conjugates =======================
const CJ = (r: Rnd): [number, number] => re2(() => { const a = int(r, 2, 8), b = pick(r, [2, 3, 5, 6, 7, 10, 11, 13, 14, 15]); return a * a === b ? undefined : [a, b]; });
function re2<V1>(f: () => V1 | undefined): V1 { for (;;) { const v = f(); if (v !== undefined) return v; } }
const pS = (a: number, k: number, b: number) => rs([[a, 1], [k, b]]);
const cj: Gen[] = [
  retry((r, l) => {
    const [a, b] = CJ(r), c = pick(r, [1, 2, 3, 4]), A = a * a - c * c * b, f = half(r), e = nb(`(${pS(a, c, b)})(${pS(a, -c, b)})`); if (!A || abs(A) > 120) return undefined;
    return N(r, l, f ? sim(r, e) : val(r, e), A, [[a * a + c * c * b, "The signs are different, so the last product is negative."], [a * a - c * b, c > 1 ? `Square ${c}, too: ${nb(`(${c}√${b})² = ${c * c * b}`)}.` : ""], [a * a - b * b * c * c, `${nb(`√${b} ${X} √${b} = ${b}`)}.`], [2 * a, "Multiply the two expressions. Do not add them."], [-A, WR]].filter(([, t]) => t) as NC, `The middle terms cancel. ${nb(`${a}² = ${a * a}`)} and ${nb(`(${raw(c, 2, b)})² = ${c * c * b}`)}, so the product is ${nb(`${a * a} ${M} ${c * c * b} = ${sZ(A)}`)}.`);
  }),
  retry((r, l) => {
    const [a, b] = CJ(r), c = pick(r, [1, 1, 2, 3]), k = sg(r), n = int(r, 2, 12), d = pS(a, k * c, b), t = half(r);
    return V(r, l, t ? `By which expression do you multiply above and below the line, so that no root stands in the denominator of ${nb(`${n}/(${d})`)}?` : `What is the conjugate of ${d}?`, pS(a, -k * c, b), [[d, `${nb(`(${d})²`)} still has a term with √${b}.`], [raw(c, 2, b), `Then ${a} gets a root. Both terms must be part of it.`], [nb(`${a * a} ${k < 0 ? "+" : M} ${c * c}√${b}`), "Only the sign in the middle changes."], [pS(-a, -k * c, b), "That only changes both signs. In the product, a root would stay."]], `The conjugate has the other sign in the middle. The product ${nb(`(${d})(${pS(a, -k * c, b)})`)} has no root.`);
  }),
  retry((r, l) => {
    const [a, b] = CJ(r), k = sg(r), D = a * a - b, c = half(r) ? abs(D) * int(r, 1, 3) : int(r, 1, 12), A = rs([[c * a, 1], [-k * c, b]], D); if (abs(D) > 40 || c > 40 || abs(D) === 1 && c === 1) return undefined; const w = (x: number, y: number, d: number) => rs([[x, 1], [y, b]], d);
    return V(r, l, sim(r, nb(`${c}/(${pS(a, k, b)})`)), A, [[w(c * a, k * c, D), "Multiply by the conjugate: the sign in the middle changes."], [w(c * a, -k * c, a * a + b), `The denominator is ${nb(`${a * a} ${M} ${b}`)}, not a sum.`], [w(c * a, -k * c, 1), `The denominator ${sZ(D)} must not get lost.`], [w(c * a, -k, D), `Multiply √${b} by ${c}, too.`], [w(-c * a, k * c, D), `Look at the sign of the denominator: ${nb(`${a * a} ${M} ${b} = ${sZ(D)}`)}.`]], `Multiply above and below the line by ${nb(`(${pS(a, -k, b)})`)}. The denominator becomes ${nb(`${a * a} ${M} ${b} = ${sZ(D)}`)}${abs(D) > 1 && c % D === 0 ? `, and ${nb(`${c} ÷ ${pz(D)} = ${sZ(c / D)}`)}` : ""}.`);
  }),
  retry((r, l) => {
    const [a, b] = shuffled(r, [2, 3, 5, 6, 7, 10, 11, 13, 14, 15]), k = sg(r), D = a - b, c = half(r) ? abs(D) * int(r, 1, 4) : int(r, 1, 12), w = (x: number, y: number, d: number) => rs([[x, a], [y, b]], d); if (D < 0 || c > 40) return undefined;
    return V(r, l, sim(r, nb(`${c}/(√${a} ${k < 0 ? M : "+"} √${b})`)), w(c, -k * c, D), [[w(c, k * c, D), "Multiply by the conjugate: the sign in the middle changes."], [w(c, -k * c, a + b), `The denominator is ${nb(`${a} ${M} ${b}`)}, not a sum.`], [w(c, -k * c, D * (a + b)), `${nb(`√${a} ${X} √${a} = ${a}`)}, not ${a * a}.`], [D > 1 ? w(c, -k * c, 1) : w(c, k, 1), D > 1 ? `The denominator ${D} must not get lost.` : "Multiply both roots by the numerator."], [rad(c, 2, D, D), `${nb(`√${a} ${M} √${b}`)} is not ${nb(`√${D}`)}.`]], `Multiply above and below the line by ${nb(`(√${a} ${k < 0 ? "+" : M} √${b})`)}. The denominator becomes ${nb(`${a} ${M} ${b} = ${D}`)}.`);
  }),
  retry((r, l) => {
    const b = pick(r, [2, 3, 5, 6, 7]), a = int(r, 1, 7), c = int(r, 2, 7), s = sg(r), t = sg(r), D = c * c - b, w = (x: number, y: number, d: number) => rs([[x, 1], [y, b]], d), x = a * c + s * t * b, y = a * t + s * c; if (!D || abs(D) > 30 || !y || a === c) return undefined; // (a + s√b)/(c − t√b) = (a + s√b)(c + t√b)/D
    return V(r, l, sim(r, nb(`(${pS(a, s, b)})/(${pS(c, -t, b)})`)), w(x, y, D), [[w(a * c - s * t * b, -a * t + s * c || 1, D), "Multiply by the conjugate of the denominator: its sign in the middle changes."], [w(a * c, s * t, D), "Multiply each term by each term: there are four products."], [w(x, y, c * c + b), `The denominator is ${nb(`${c * c} ${M} ${b}`)}.`], [w(a * c + s * t * b * b, y, D), `${nb(`√${b} ${X} √${b} = ${b}`)}.`], [w(x, -y, D), "Look at the signs of the terms with the root."]], `Multiply above and below the line by ${nb(`(${pS(c, t, b)})`)}. Above the line: ${nb(`${a * c} ${g2(a * t, `√${b}`)} ${g2(s * c, `√${b}`)} ${pm(s * t * b)} = ${w(x, y, 1)}`)}. Below the line: ${nb(`${c * c} ${M} ${b} = ${sZ(D)}`)}.`);
  }),
  retry((r, l) => {
    const [a, b] = CJ(r), c = pick(r, [1, 1, 2]), k = a * a - c * c * b, s = sg(r), f = half(r) ? 1 : -1; if (abs(k) > 60 || abs(k) < 1) return undefined; const e = nb(`x ${f * k < 0 ? M : "+"} ${abs(k)}/x`), A = f > 0 ? String(2 * a) : raw(2 * c * s, 2, b), why = `Multiply above and below the line by the conjugate: ${nb(`${abs(k)}/x = ${k < 0 ? M : ""}(${pS(a, -s * c, b)})`)}. Then `;
    return V(r, l, `x = ${pS(a, s * c, b)}. ${form(r, `What is the value of ${e}?`, `Find the value of ${e}.`)}`, nb(A), [[f > 0 ? raw(2 * c * s, 2, b) : sZ(2 * a), `Look at which terms cancel when you ${f * k > 0 ? "add" : "subtract"}.`], [pS(2 * a, 2 * c * s, b), `${nb(`${abs(k)}/x`)} is not equal to x. Use the conjugate.`], [f > 0 ? sZ(a) : raw(c * s, 2, b), "This term stands there two times."], [f > 0 ? sZ(2 * a + k) : raw(-2 * c * s, 2, b), f > 0 ? `The ${abs(k)} is used up when you remove the root below the line.` : "Look at the signs."]], `${why}${f > 0 ? `the roots cancel, and ${nb(`2 ${X} ${a}`)} is left.` : `the whole numbers cancel, and the root stands there two times.`}`);
  }),
];

// ======================= 5.2.5 radical expressions with variables =======================
/** c·ⁿ√(…) with letters: what came out, what stays; `bars`: these letters need |…| */
const lt = (v: string, e: number, bar = false) => (e <= 0 ? "" : bar && e % 2 ? `|${up(e, v)}|` : up(e, v));
const vT = (c: number, a: number, b: number, n: number, m: number, p: number, q: number, bar = false, v = "xy") => {
  const o = `${lt(v[0], a, bar)}${lt(v[1], b, bar)}`, f = `${c === 1 && o ? "" : sZ(c)}${o}`, i = `${m === 1 && (p || q) ? "" : m}${lt(v[0], p)}${lt(v[1], q)}`;
  if (i === "1") return f; const R = rt(n, i); return nb(f === "1" ? R : n > 3 && /[⁰¹²³⁴-⁹]$/.test(f) ? `${f} · ${R}` : f + R);
};
const inn = (m: number, p: number, q: number, v = "xy") => `${m === 1 ? "" : sZ(m)}${lt(v[0], p)}${lt(v[1], q)}`;
const POS = "x and y are positive.", ANY = "x can be any real number.";
const evx = (n: number, e: number, v: string) => { const k = Math.floor(e / n), m = e % n; return nb(`${up(e, v)} = ${k === 1 && n ? up(n, v) : `(${up(k, v)})${exq(n)}`}${m ? ` ${X} ${up(m, v)}` : ""}`); };
const vr: Gen[] = [
  retry((r, l) => {
    const n = pick(r, [3, 3, 4, 5]), c = int(r, 2, n === 3 ? 6 : n === 4 ? 4 : 3), a = int(r, 1, 4), b = int(r, 1, 4), C = c ** n; if (a === b) return undefined;
    return V(r, l, `${POS} ${sim(r, rt(n, inn(C, a * n, b * n)))}`, vT(c, a, b, n, 1, 0, 0), [[vT(C, a, b, n, 1, 0, 0), `Take the root of ${sZ(C)}, too: it is ${c}.`], [n * (a + b) < 30 ? vT(c, a * n - n || a + 1, b * n - n || b + 1, n, 1, 0, 0) : "", `Divide the exponents by ${n}. Do not subtract ${n}.`], [vT(c, a * n, b * n, n, 1, 0, 0), `The root belongs to the letters, too. Divide the exponents by ${n}.`], [vT(c, b, a, n, 1, 0, 0), "Look at which exponent belongs to which letter."], [C % n === 0 ? vT(C / n, a, b, n, 1, 0, 0) : "", `The ${ORD[n]} root of ${sZ(C)} is ${c}.`]], `${nb(`${c}${exq(n)} = ${sZ(C)}`)}. For the letters, divide the exponents by ${n}: ${nb(`${a * n} ÷ ${n} = ${a}`)} and ${nb(`${b * n} ÷ ${n} = ${b}`)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [2, 4, 4, 6]), c = int(r, 2, n === 2 ? 11 : n === 4 ? 5 : 3), k = pick(r, [1, 1, 2, 3, 5]), C = c ** n, odd = k % 2 === 1, t = (s: string) => nb(s), pw = up(k, "x");
    return P(r, l, `${ANY} ${form(r, `What is ${rt(n, inn(C, k * n, 0))}?`, `Simplify ${rt(n, inn(C, k * n, 0))}.`)}`, t(odd ? `${c}|${pw}|` : `${c}${pw}`), [[odd ? t(`${c}${pw}`) : t(`${M}${c}${pw}`), odd ? `For x = ${M}1, this would be negative. A root with an even index is never negative.` : "A root with an even index is never negative."], [odd ? t(`${M}${c}${pw}`) : t(`${c}|${up(k + 1, "x")}|`), odd ? "For x = 1, this would be negative." : `Divide the exponent by ${n}: ${nb(`${k * n} ÷ ${n} = ${k}`)}.`], [t(`${sZ(C)}|${pw}|`.replace(odd ? "" : /[|]/g, "")), `Take the root of ${sZ(C)}, too: it is ${c}.`], [t(odd ? `${c}|${up(k + 1, "x")}|` : `${c}|${up(k - 1, "x")}|`), `Divide the exponent by ${n}: ${nb(`${k * n} ÷ ${n} = ${k}`)}.`]], odd ? `The index ${n} is even, so the result is never negative. But ${pw} is negative for negative x. So it needs the bars.` : `${nb(`${k * n} ÷ ${n} = ${k}`)}. ${pw} is never negative, so no bars are needed.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4]), c = int(r, 2, n === 3 ? 5 : 3), m = pick(r, [2, 3, 4, 5, 6, 7]), e = int(r, n + 1, 3 * n - 1), g = int(r, n, 3 * n - 1), C = c ** n * m; if (!free(n, m) || C > 900 || e % n === 0 || e === g) return undefined; const [a, p, b, q] = [Math.floor(e / n), e % n, Math.floor(g / n), g % n];
    return V(r, l, `${POS} ${sim(r, rt(n, inn(C, e, g)))}`, vT(c, a, b, n, m, p, q), [[vT(c ** n, a, b, n, m, p, q), `${c ** n} leaves the root as ${c}.`], [vT(c, p, q, n, m, a, b), `Divide the exponent by ${n}: the quotient goes out, and the remainder stays.`], [vT(c, a, b, n, m, 0, q), `${nb(`${e} ÷ ${n}`)} has a remainder. So a power of x stays under the root.`], [vT(c, e - n, b, n, m, p, q), `Every group of ${n} factors x comes out as one x.`], [vT(m, a, b, n, c, p, q), `${c} comes out, and ${m} stays.`]], `${nb(`${sZ(C)} = ${c ** n} ${X} ${m}`)}, ${evx(n, e, "x")} and ${evx(n, g, "y")}. Each ${PO[n]} comes out.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4]), t = pair(r, n, 30), e = int(r, 1, n - 1), g = int(r, 1, n + 2), E = e + g; if (!t || E < n || E > 2 * n + 1) return undefined; const [a, b, s, q] = t, A = Math.floor(E / n), p = E % n;
    return V(r, l, `x is positive. ${sim(r, nb(`${rt(n, inn(a, e, 0))} ${X} ${rt(n, inn(b, g, 0))}`))}`, vT(s, A, 0, n, q, p, 0), [[vT(s, A, 0, n, q, (p + 1) % n, 0), `Add the exponents: ${nb(`${e} + ${g} = ${E}`)}.`], [(() => { const F = e * g; return vT(s, Math.floor(F / n), 0, n, q, F % n, 0); })(), `Add the exponents. Do not multiply them.`], [vT(s ** n, A, 0, n, q, p, 0), `${s ** n} leaves the root as ${s}.`], [vT(s, E, 0, n, q, 0, 0), "The root belongs to the letter, too."], [vT(1, A, 0, n, s * q, p, 0), `The root of ${s ** n} is ${s}, and it stands in front.`]], `Under one root: ${nb(`${a} ${X} ${b} = ${a * b}`)}, and the exponents give ${nb(`${e} + ${g} = ${E}`)}. ${how(n, a * b)}${p ? ` and ${evx(n, E, "x")}` : `, and the root of ${up(E, "x")} is ${up(A, "x")}`}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 2]), q = pick(r, [2, 3, 5, 6, 7]), [s, t] = [int(r, 2, n === 3 ? 4 : 7), int(r, 2, n === 3 ? 4 : 7)], p = int(r, 1, n - 1), k = sg(r), a = int(r, 1, 3), b = int(r, 1, 3), m = Math.max(a, b), sgn = k < 0 ? M : "+", A = s + k * t; if (s === t || !A || a === b && m > 2) return undefined; // s xᵃ… both terms end with x^m: one of them shows part of it in front
    const o = (c: number, d: number) => { const out = pick(r, [0, d]), i = d - out; return `${lt("x", out)}${rt(n, inn(c ** n * q, i * n + p, 0))}`; }, e1 = o(s, m), e2 = o(t, m), R = (c: number, x = m, y = p) => (c < 0 ? M : "") + vT(abs(c), x, 0, n, q, y, 0);
    return V(r, l, `x is positive. ${sim(r, nb(`${e1} ${sgn} ${e2}`))}`, R(A), [[R(s - k * t || s + 2), "Look at the sign in the middle."], [R(A, 2 * m), "Put equal terms together: the powers of x stay as they are."], [R(s ** n + k * t ** n), `The numbers leave the root as their ${ORD[n]} roots.`], [R(A, m + 1), "Look at which power of x comes out of the root."], [R(A, m, 0), `Under the root, ${up(p, "x")} stays, too.`]], `Simplify both terms: ${vT(s, m, 0, n, q, p, 0)} and ${vT(t, m, 0, n, q, p, 0)}. They have the same root and the same power of x, so work out ${nb(`${s} ${sgn} ${t} = ${sZ(A)}`)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [2, 2, 4]), c = int(r, 2, n === 2 ? 7 : 3), m = pick(r, n === 2 ? [2, 3, 5, 6, 7, 10] : [2, 3, 5, 6, 7]), a = int(r, 1, 4), b = int(r, 1, 4); if (a % 2 === b % 2) return undefined; const t = (A: boolean, B: boolean, C = c, x = a, y = b) => { const f = nb(`${C}${lt("x", x, A)}${lt("y", y, B)}`), R = rt(n, m); return nb(n > 3 && /[⁰¹²³⁴-⁹]$/.test(f) ? `${f} · ${R}` : f + R); }, oa = a % 2 === 1, bad = oa ? "x" : "y", ok = oa ? "y" : "x";
    return P(r, l, `x and y can be any real numbers. ${sim(r, rt(n, inn(c ** n * m, a * n, b * n)))}`, t(oa, !oa), [[t(false, false), `For negative ${bad}, this is negative. A root with an even index never is.`], [t(oa, !oa, c ** n), `${c ** n} leaves the root as ${c}.`], [nb((oa ? `${c}${up(a, "x")}|${up(b, "y")}|` : `${c}|${up(a, "x")}|${up(b, "y")}`) + rt(n, m)), `The bars belong to the odd power: ${up(oa ? a : b, bad)} can be negative. ${up(oa ? b : a, ok)} cannot.`], [t(oa, !oa, c, oa ? a + 2 : a, oa ? b : b + 2), `Divide the exponents by ${n}.`]], `Take the root of each factor: ${c}, ${up(a, "x")} and ${up(b, "y")}, and ${m} stays. ${up(oa ? a : b, bad)} can be negative, so it needs the bars.`);
  }),
];

// ======================= 5.3.1 domain and range of radical functions =======================
/** a · ⁿ√(bx + c) + k */
type Rf = { a: number; n: number; b: number; c: number; k: number };
const In = ({ b, c }: Rf) => (b < 0 && c > 0 ? nb(`${c} ${M} ${b === -1 ? "" : -b}x`) : T([b, c])), rfT = (f: Rf) => nb(`f(x) = ${abs(f.a) === 1 ? (f.a < 0 ? M : "") : sZ(f.a)}${rt(f.n, In(f))}${f.k ? ` ${pm(f.k)}` : ""}`);
const zero = (f: Rf) => -f.c / f.b + 0, dm = (f: Rf, z0 = zero(f), turn = false) => (f.n % 2 ? REAL : f.b > 0 !== turn ? iv(z0, false, INF, true) : iv(-INF, true, z0, false)), rg = (f: Rf, k = f.k, turn = false) => (f.n % 2 ? REAL : f.a > 0 !== turn ? iv(k, false, INF, true) : iv(-INF, true, k, false));
const mkF = (r: Rnd, ns: number[], bs: number[]): Rf => { const b = pick(r, bs), h = z(r, 1, 9); return { a: z(r, 1, 6), n: pick(r, ns), b, c: -b * h, k: z(r, 1, 12) }; };
const opn = (v: number, up1: boolean) => (up1 ? iv(v, true, INF, true) : iv(-INF, true, v, true));
const dr: Gen[] = [
  retry((r, l) => {
    const f = mkF(r, [4, 4, 6, 3, 5], [2, 3, 4, 5, -1, -2, -3]), h = zero(f), e = f.n % 2 === 0, up1 = f.b > 0; if (!e && r() < 0.5) return undefined;
    return P(r, l, form(r, `What is the domain of ${rfT(f)}?`, `Which x can you put into ${rfT(f)}?`), dm(f), e ? [[dm(f, h, true), up1 ? `Try x = ${sZ(h - 1)}: the number under the root is negative there.` : "Dividing by a negative number turns the sign around."], [opn(h, up1), `At x = ${sZ(h)}, the root is 0. That is allowed. ${BR}`], [REAL, `The index ${f.n} is even, so the number under the root cannot be negative.`], [dm(f, -h), `Look at the sign: where is ${In(f)} equal to 0?`]] : [[iv(h, false, INF, true), `The index ${f.n} is odd. So the number under the root can be negative, too.`], [iv(-INF, true, h, false), `The index ${f.n} is odd. So the number under the root can be positive, too.`], [iv(0, false, INF, true), `The index ${f.n} is odd. So every x is allowed.`], [iv(f.k, false, INF, true), `${sZ(f.k)} belongs to the heights. And the index ${f.n} is odd.`]], e ? `The index ${f.n} is even, so ${nb(`${In(f)} ≥ 0`)}. That is true for ${nb(`x ${up1 ? "≥" : "≤"} ${sZ(h)}`)}.` : `The index ${f.n} is odd, so every real number has a root. Every x is allowed.`);
  }),
  retry((r, l) => {
    const f = mkF(r, [2, 4, 4, 6, 3, 5], [1, 2, 3, -1, -2]), h = zero(f), e = f.n % 2 === 0, up1 = f.a > 0; if (!e && r() < 0.5 || h === f.k) return undefined;
    return P(r, l, form(r, `What is the range of ${rfT(f)}?`, `Which values does ${rfT(f)} have?`), rg(f), e ? [[rg(f, f.k, true), `The root is never negative, and ${sZ(f.a)} stands in front of it. So the values go ${up1 ? "up" : "down"} from ${sZ(f.k)}.`], [rg(f, -f.k), `Look at the sign of the last number: it is ${sZ(f.k)}.`], [dm(f), "That is the domain. The range is the set of the values f(x)."], [REAL, `The index ${f.n} is even, so the root itself is never negative.`], [rg(f, 0), `The ${sZ(f.k)} at the end moves every value.`]] : [[iv(f.k, false, INF, true), `The index ${f.n} is odd. So the root can be negative, too.`], [iv(-INF, true, f.k, false), `The index ${f.n} is odd. So the root has positive and negative values.`], [iv(0, false, INF, true), `The index ${f.n} is odd. So the root can be negative, too.`], [iv(h, false, INF, true), `${sZ(h)} belongs to x. And the index ${f.n} is odd.`]], e ? `The index ${f.n} is even, so the root has all values from 0 up. Times ${sZ(f.a)}${up1 ? "" : ", they go down"}, and then ${pm(f.k)}: the values ${up1 ? "start" : "end"} at ${sZ(f.k)}.` : `The index ${f.n} is odd. So the root has every real number as a value, and so does f.`);
  }),
  retry((r, l) => {
    const h = z(r, 0, 3), k = z(r, 0, 3), b = sg(r), a = sg(r), c = half(r) ? 1 : 2, t = (H: number, B: number, K: number, A: number) => `Domain ${B > 0 ? iv(H, false, INF, true) : iv(-INF, true, H, false)}, range ${A > 0 ? iv(K, false, INF, true) : iv(-INF, true, K, false)}`; if (b > 0 && a > 0) return undefined;
    return P(r, l, form(r, "The graph goes on without an end. What are the domain and the range of the function?", "This graph goes on without an end. Which domain and range does the function have?"), t(h, b, k, a), [[t(h, -b, k, a), `From the starting point, the graph goes to the ${b > 0 ? "right" : "left"}.`], [t(h, b, k, -a), `From the starting point, the graph goes ${a > 0 ? "up" : "down"}.`], [h === k ? "" : t(k, b, h, a), "The domain belongs to x, and the range belongs to y."], [t(h, -b, k, -a), `The graph goes to the ${b > 0 ? "right" : "left"} and ${a > 0 ? "up" : "down"}.`]], `The graph starts at (${sZ(h)}, ${sZ(k)}). It goes to the ${b > 0 ? "right" : "left"}, so ${nb(`x ${b > 0 ? "≥" : "≤"} ${sZ(h)}`)}. It goes ${a > 0 ? "up" : "down"}, so ${nb(`y ${a > 0 ? "≥" : "≤"} ${sZ(k)}`)}.`, { pic: graph([(x) => (b * (x - h) >= -1e-9 ? k + a * c * Math.sqrt(Math.max(0, b * (x - h))) : NaN)], { pts: [[h, k]] }) });
  }),
  retry((r, l) => {
    const f = mkF(r, [2, 4, 4, 6], [1, 2, -1, -2, -3]), h = zero(f); if (abs(h) === abs(f.k)) return undefined; const key = (g: Rf) => dm(g) + rg(g), S = (g: Rf) => rfT(g), w: [Rf, string][] = [[{ ...f, a: -f.a }, `The number in front of the root decides if the values go up or down.`], [{ ...f, b: -f.b, c: -f.c }, `Its domain is ${dm({ ...f, b: -f.b, c: -f.c })}.`], [{ ...f, k: -f.k }, `Its range is ${rg({ ...f, k: -f.k })}.`], [{ ...f, c: -f.c }, `Its domain is ${dm({ ...f, c: -f.c })}.`], [{ ...f, n: f.n - 1 || 3 }, `The index is odd, so its domain and its range are ${REAL}.`]];
    return P(r, l, form(r, `Which function has the domain ${dm(f)} and the range ${rg(f)}?`, `f has the domain ${dm(f)} and the range ${rg(f)}. What can f(x) be?`), S(f), w.filter(([g]) => key(g) !== key(f) && g.n !== 1).map(([g, t]): [string, string] => [S(g), t]), `${nb(`${In(f)} ≥ 0`)} gives ${dm(f)}. The number in front of the root is ${f.a > 0 ? "positive, so the values start" : "negative, so the values end"} at ${sZ(f.k)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [2, 2, 4]), a = z(r, 1, 9), c = half(r), b = c ? -a : z(r, 1, 9), up1 = half(r), [p, q] = [Math.min(a, b), Math.max(a, b)], e: Pl = [1, -p - q, p * q]; if (p === q || abs(p * q) > 60) return undefined; const E = up1 ? T(e) : c ? nb(`${p * p} ${M} x²`) : T(e.map((v) => -v)), I = iv(p, false, q, false), O = two2(p, false, q, false);
    return P(r, l, form(r, `What is the domain of f(x) = ${rt(n, E)}?`, `For which x does f(x) = ${rt(n, E)} have a real value?`), up1 ? O : I, [[up1 ? I : O, `Try ${p < 0 && q > 0 ? `x = 0: the number under the root is ${sZ(ev(up1 ? e : e.map((v) => -v), 0))} there` : "a number between the two zeros"}.`], [iv(q, false, INF, true), up1 ? `Below ${sZ(p)}, the number under the root is positive, too.` : `Above ${sZ(q)}, the number under the root is negative.`], [up1 ? two2(p, true, q, true) : iv(p, true, q, true), `At the zeros, the root is 0. That is allowed. ${BR}`], [REAL, `The index ${n} is even, so the number under the root cannot be negative.`]], `${E} is 0 for ${li([p, q])}. Its graph opens ${up1 ? "up, so it is not negative outside of the two zeros" : "down, so it is not negative between the two zeros"}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [2, 2, 4]), h = z(r, 1, 9), k = half(r), c = h + int(r, 1, 7), m = z(r, 1, 9), lo = rt(n, T([1, -h])), on = (o: boolean) => iv(h, o, INF, true), ex = (o: boolean, p = c) => nb(`${iv(h, o, p, true)} or ${iv(p, true, INF, true)}`); if (k && !c || m === 1 && !k) return undefined;
    return k ? P(r, l, form(r, `What is the domain of ${nb(`f(x) = ${lo}/(${T([1, -c])})`)}?`, `Which x can you put into ${nb(`f(x) = ${lo}/(${T([1, -c])})`)}?`), ex(false), [[on(false), `At x = ${sZ(c)}, the denominator is 0.`], [two2(c, true, c, true), `The number under the root cannot be negative.`], [ex(true), `At x = ${sZ(h)}, the root is 0. The numerator may be 0.`], [iv(c, true, INF, true), `Between ${sZ(h)} and ${sZ(c)}, both conditions are true, too.`]], `The root needs ${nb(`x ≥ ${sZ(h)}`)}. The denominator must not be 0, so x = ${sZ(c)} is left out.`)
      : P(r, l, form(r, `What is the domain of ${nb(`f(x) = ${sZ(m)}/${lo}`)}?`, `Which x can you put into ${nb(`f(x) = ${sZ(m)}/${lo}`)}?`), on(true), [[on(false), `At x = ${sZ(h)}, the denominator is 0.`], [iv(-INF, true, h, true), "For these x, the number under the root is negative."], [two2(h, true, h, true), "The number under the root cannot be negative."], [iv(-h, true, INF, true), `Look at the sign: where is ${T([1, -h])} equal to 0?`]], `The number under the root must not be negative, and the denominator must not be 0. So ${nb(`${T([1, -h])} > 0`)}, that is ${nb(`x > ${sZ(h)}`)}.`);
  }),
];

// ======================= 5.4.1 solve radical equations =======================
const eqS = (r: Rnd, e: string) => form(r, `What are the solutions of ${e}?`, `Solve ${e}.`), solX = (r: Rnd, e: string) => form(r, `Solve ${e}.`, `Which number solves ${e}?`);
const tl = (k: number) => (k ? ` ${pm(k)}` : "");
const se: Gen[] = [
  retry((r, l) => {
    const n = pick(r, [2, 2, 3, 4]), a = pick(r, [1, 2, 3, 4, 5]), x = z(r, 1, 15), v = int(r, 1, n === 2 ? 9 : n === 3 ? 5 : 3), b = v ** n - a * x, c = int(r, 1, 6), d = z(r, 1, 12), R = c * v + d; if (!b || abs(b) > 99 || c === 1 && a === 1 && half(r)) return undefined;
    return N(r, l, solX(r, nb(`${c === 1 ? "" : c}${rt(n, T([a, b]))} ${pm(d)} = ${sZ(R)}`)), x, [[(v - b) / a, `Take the ${PO[n]} of both sides, not only of the left one.`], [(R * R - d * d - b) / a, `First leave the root alone: bring ${sZ(d)} to the other side.`], [(v ** n + b) / a, `Bring ${sZ(b)} to the other side with the other sign.`], [-x, WR], [(v * n - b) / a, `${nb(`${v}${exq(n)}`)} means ${n} equal factors.`]], `Leave the root alone: ${nb(`${rt(n, T([a, b]))} = ${v}`)}. Take the ${PO[n]}: ${nb(`${T([a, b])} = ${v ** n}`)}. So ${nb(`x = ${sZ(x)}`)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 5]), a = pick(r, [1, 2, 3, 4, 5, 7]), x = z(r, 1, 20), v = -int(r, 1, n === 3 ? 6 : 3), b = v ** n - a * x; if (!b || abs(b) > 200) return undefined;
    return N(r, l, solX(r, nb(`${rt(n, T([a, b]))} = ${sZ(v)}`)), x, [[(-(v ** n) - b) / a, `${nb(`(${sZ(v)})${exq(n)} = ${sZ(v ** n)}`)}. An odd power of a negative number is negative.`], [(v * n - b) / a, `${nb(`(${sZ(v)})${exq(n)}`)} means ${n} equal factors.`], [(v ** n + b) / a, `Bring ${sZ(b)} to the other side with the other sign.`], [-x, WR], [(v - b) / a, `Take the ${PO[n]} of the right side, too.`]], `A root with an odd index can be negative. Take the ${PO[n]}: ${nb(`${T([a, b])} = ${sZ(v ** n)}`)}. So ${nb(`x = ${sZ(x)}`)}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [2, 2, 4]), no = r() < 0.55, v = int(r, 2, n === 2 ? 9 : 3), a = pick(r, [1, 2, 3]), x = z(r, 1, 12), b = v ** n - a * x, d = int(r, 2, 15), c = pick(r, [1, 1, 2, 3]), R = d + (no ? -1 : 1) * c * v, x2 = (v - b) / a, x3 = (-(v ** n) - b) / a; if (!b || abs(b) > 99) return undefined;
    return P(r, l, eqS(r, nb(`${c === 1 ? "" : c}${rt(n, T([a, b]))} + ${d} = ${sZ(R)}`)), no ? sol() : sol(x), [[no ? sol(x) : sol(), no ? `For x = ${sZ(x)}, the root is ${v}, not ${M}${v}.` : `The root must be ${v}, a positive number. So there is a solution.`], [isI(x2) ? sol(x2) : sol(-x), `Take the ${PO[n]} of the number on the right side, too.`], [isI(x3) ? sol(x3) : sol(x + 1), isI(x3) ? "Look at the signs. And put the number into the equation." : "Put the number into the equation: the two sides are not equal."], ["Every number", `The equation is not true for x = ${sZ(x + 1)}, for example.`]], no ? `Leave the root alone: ${nb(`${rt(n, T([a, b]))} = ${M}${v}`)}. But a root with an even index is never negative. So no number fits.` : `Leave the root alone: ${nb(`${rt(n, T([a, b]))} = ${v}`)}. So ${nb(`${T([a, b])} = ${v ** n}`)}, and ${nb(`x = ${sZ(x)}`)}. It fits.`);
  }),
  retry((r, l) => {
    const n = pick(r, [2, 3, 3]), x = z(r, 1, 12), m = pick(r, [1, 2, 3]), a = int(r, 1, 9), c = z(r, 1, 9), v = z(r, 1, n === 2 ? 12 : 20), b = m ** n * v - a * x, d = v - c * x, D = a - m ** n * c; if (n === 2 && v < 1 || !b || !d || D === 0 || abs(b) > 90 || abs(d) > 90 || m === 1 && r() < 0.6) return undefined;
    return N(r, l, solX(r, nb(`${rt(n, T([a, b]))} = ${m === 1 ? "" : m}${rt(n, T([c, d]))}`)), x, [[m > 1 ? (d - b) / (a - c) : (d + b) / (a - c), m > 1 ? `The ${m} in front of the root needs the power, too.` : "Look at the signs when you collect the numbers."], [m > 1 ? (m * d - b) / (a - m * c) : (d - b) / (a + c), m > 1 ? `Under the root, ${m} becomes ${m ** n}.` : "Look at the signs when you collect the terms with x."], [-x, WR], [(m ** n * d + b) / D, "Look at the signs when you collect the numbers."]], `Take the ${PO[n]} of both sides: ${nb(`${T([a, b])} = ${m === 1 ? T([c, d]) : `${m ** n}(${T([c, d])})`}`)}. So ${nb(`x = ${sZ(x)}`)}. Both sides are equal there.`);
  }),
  retry((r, l) => {
    if (half(r)) {
      const t = int(r, 2, u(9, 12)), k = u(5, 16), h = k * t * t, f = u("t = √(h/5)", "t = √h/4"), m = u("meters", "feet"), w = pick(r, ["A ball", "A stone", "An acorn"]), sh = (v: number) => `${sZ(v)} ${m}`; if (w === "An acorn" && h > u(30, 100)) return undefined; const back = r() < 0.3 && h <= u(405, 1300), sec = (v: number) => `${imp(v)} ${v === 1 ? "second" : "seconds"}`;
      const q = `${w} falls h ${m} in about ${f} seconds.`.replace("√h/4", "(√h)/4");
      if (h > u(400, 1200)) return undefined;
      return back ? N(r, l, `${q} ${form(r, `How long does a fall of ${sh(h)} take?`, `How many seconds does a fall of ${sh(h)} take?`)}`, t, [[h / k, "Take the square root, too."], [Math.sqrt(h), `Look at the number ${u(5, 4)} in the formula.`], [2 * t, "Put the height into the formula and work it out step by step."], [t * t, "Take the square root, too."]], `${u(`${nb(`${sZ(h)} ÷ 5 = ${t * t}`)}, and ${nb(`√${t * t} = ${t}`)}`, `${nb(`${rt(2, h)} = ${4 * t}`)}, and ${nb(`${4 * t} ÷ 4 = ${t}`)}`)}.`, { f: sec, below: false })
        : N(r, l, `${q} ${form(r, `How deep is a fall of ${t} seconds?`, `How far does it fall in ${t} seconds?`)}`, h, [[u(5 * t, 4 * t), "Square both sides to remove the root."], [u(25 * t * t, 4 * t * t), u("Square first, and then multiply by 5.", "Square the 4, too.")], [u(t * t, 16 * t), u("Multiply by 5 at the end.", "Square the time, too.")], [2 * k * t, `${nb(`${t}²`)} is ${nb(`${t} ${X} ${t}`)}, not ${nb(`2 ${X} ${t}`)}.`]], u(`Square both sides: ${nb(`h/5 = ${t}² = ${t * t}`)}. So ${nb(`h = 5 ${X} ${t * t} = ${sZ(h)}`)}.`, `Multiply by 4: ${nb(`√h = ${4 * t}`)}. Square both sides: ${nb(`h = ${4 * t}² = ${sZ(h)}`)}.`), { f: sh, below: false });
    }
    const k = int(r, 1, u(5, 7)), d = u(13, 3) * k, h = u(13, 6) * k * k, [a, b] = u(["meters", "kilometers"], ["feet", "miles"]), F = u("√(13h)", "√(1.5h)"), sh = (v: number) => `${imp(v)} ${a}`, w = pick(r, ["a lighthouse", "a cliff", "a tower by the sea"]), C = u(13, 1.5);
    return N(r, l, `From a height of h ${a} above the sea, you can see about ${F} ${b} far. ${form(r, `How high above the sea must you stand on ${w} to see ${d} ${b} far?`, `From ${w}, you see ${d} ${b} far. How high above the sea are you?`)}`, h, [[d / C, `Square ${d} first.`], [d * d, `That is ${u("13", "1.5")} times the height. Divide by ${C}.`], [d * C, `Square both sides, and then divide by ${C}.`], [(2 * d) / C, `${nb(`${d}²`)} means ${nb(`${d} ${X} ${d}`)}.`], [h * 2, "Square both sides, and then divide."]], `${nb(`${F} = ${d}`)}. Square both sides: ${nb(`${C}h = ${sZ(d * d)}`)}. Divide by ${C}: ${nb(`h = ${sZ(h)}`)}.`, { f: sh, below: false });
  }),
  retry((r, l) => {
    const b = z(r, 1, 9), s = b + int(r, 1, 7), t = half(r) ? b - int(r, 1, 7) : b + int(r, 0, 7), p = s + t - 2 * b, q = b * b - s * t; if (s === t || !p || !q || abs(q) > 99) return undefined; const two = t >= b, e = nb(`${rt(2, T([p, q]))}${tl(b)} = x`), A = two ? sol(s, t) : sol(s);
    return P(r, l, eqS(r, e), A, [[two ? sol(Math.max(s, t)) : sol(s, t), two ? `Put x = ${sZ(Math.min(s, t))} in: it fits, too.` : `For x = ${sZ(t)}, the root is ${b - t}, but ${nb(`x ${pm(-b)}`)} is ${sZ(t - b)}. This number does not fit.`], [two ? sol(Math.min(s, t)) : sol(t), two ? `Put x = ${sZ(Math.max(s, t))} in: it fits, too.` : `For x = ${sZ(t)}, the two sides are not equal. The other number is the solution.`], [sol(), `Put x = ${sZ(s)} in: both sides are equal.`], [two ? sol(-s, -t) : sol(-s), "Look at the signs: where are the factors 0?"]], `${nb(`${rt(2, T([p, q]))} = x ${pm(-b)}`)}. Square both sides: ${nb(`${T([p, q])} = ${T([1, -2 * b, b * b])}`)}. So ${nb(`${T([1, -s - t, s * t])} = 0`)}, and x can be ${li([Math.min(s, t), Math.max(s, t)]).replace(" and ", " or ")}. ${two ? "Both numbers fit in the first equation." : `Only ${sZ(s)} fits in the first equation.`}`);
  }),
];

// ======================= 5.4.2 equations with rational exponents =======================
const ODD: [number, number][] = [[3, 2], [3, 4], [5, 2], [3, 5], [5, 3]], EVN: [number, number][] = [[2, 3], [4, 3], [2, 5], [4, 5]];
const rev = (p: number, q: number) => `Take both sides to the power of ${q}/${p}`;
const ep: Gen[] = [
  retry((r, l) => {
    const [p, q] = pick(r, ODD), b = int(r, 2, TOP2[q] ?? 4), v = b ** p, x = b ** q; if (v > 1100 || p === 3 && q === 2 && b > 9) return undefined;
    return N(r, l, `x is positive. ${solX(r, nb(`x${ptx(p, q)} = ${sZ(v)}`))}`, x, [[(v * q) / p, `Do not multiply by ${q}/${p}. Use it as an exponent.`], [b, `That is only the ${ORD[p]} root of ${sZ(v)}. Then comes the power with ${q}.`], [b * q, `${nb(`${b}${q > 1 ? exq(q) : ""}`)} means ${q} equal factors.`], [(v * p) / q, "Use the exponent that is turned upside down."], [b ** (q + 1), `Count the factors: there are ${q}.`]], `${rev(p, q)}. The ${ORD[p]} root of ${sZ(v)} is ${b}, and ${nb(`${b}${exq(q)} = ${sZ(x)}`)}.`, { below: false });
  }),
  retry((r, l) => {
    const [p, q] = pick(r, EVN), b = int(r, 2, q === 5 ? 3 : p === 2 ? 7 : 4), v = b ** p, x = b ** q;
    return P(r, l, eqS(r, nb(`x${ptx(p, q)} = ${sZ(v)}`)), sol(-x, x), [[sol(x), `${M}${sZ(x)} is a solution, too: the numerator ${p} is even, so the minus sign disappears.`], [sol(-b, b), `Those are only the ${ORD[p]} roots of ${sZ(v)}. Then comes the power with ${q}.`], [isI((v * q) / p) ? sol((v * q) / p) : sol(b * q), isI((v * q) / p) ? `Do not multiply by ${q}/${p}. Use it as an exponent.` : `The power means ${q} equal factors.`], [sol(), `Put x = ${sZ(x)} in: it fits.`]], `The ${ORD[q]} root of x is ${b} or ${M}${b}, because the numerator ${p} is even. So x is ${nb(`${b}${exq(q)} = ${sZ(x)}`)} or ${M}${sZ(x)}.`);
  }),
  retry((r, l) => {
    const [p, q] = pick(r, ODD), b = int(r, 2, TOP2[q]), v = b ** p, x = b ** q, a = int(r, 2, 6), c = z(r, 1, 20), R = a * v + c; if (v > 260 || R > 1500) return undefined;
    return N(r, l, `x is positive. ${solX(r, nb(`${a}x${ptx(p, q)} ${pm(c)} = ${sZ(R)}`))}`, x, [[v, `That is ${nb(`x${ptx(p, q)}`)}. Now ${rev(p, q)[0].toLowerCase()}${rev(p, q).slice(1)}.`], [(v * q) / p, `Do not multiply by ${q}/${p}. Use it as an exponent.`], [b, `That is only the root. Then comes the power with ${q}.`], [b * q, `The power means ${q} equal factors.`], [b ** (q + 1), `Count the factors: there are ${q}.`]], `First leave the power alone: ${nb(`x${ptx(p, q)} = ${sZ(v)}`)}. ${rev(p, q)}: the ${ORD[p]} root is ${b}, and ${nb(`${b}${exq(q)} = ${sZ(x)}`)}.`, { below: false });
  }),
  retry((r, l) => {
    const k = r(), [p, q] = k < 0.75 ? pick(r, EVN) : pick(r, [[3, 5], [5, 3]] as [number, number][]), b = int(r, 1, q === 5 ? 2 : 4), v = b ** p, x = b ** q, h = z(r, 1, 12), no = k > 0.5 && k < 0.75, one = k >= 0.75; if (v > 300 || b === 1 && half(r)) return undefined; const e = nb(`(x ${pm(-h)})${ptx(p, q)} = ${sZ(no ? -v : one ? -v : v)}`), A = no ? sol() : one ? sol(h - x) : sol(h - x, h + x);
    return P(r, l, eqS(r, e), A, [[no ? sol(h - x, h + x) : sol(h + x), no ? `The numerator ${p} is even, so the left side is never negative.` : one ? "An odd power keeps the minus sign." : `The numerator ${p} is even, so there are two solutions.`], [one ? sol(h - x, h + x) : sol(-h - x, -h + x), one ? `The numerator ${p} is odd, so there is only one solution.` : no ? "An even power is never negative." : `Bring ${sZ(-h)} to the other side with the other sign.`], [one || no ? sol(no ? h + x : -h - x) : sol(h - b, h + b), one ? `Bring ${sZ(-h)} to the other side with the other sign.` : no ? "Put the number in: the two sides are not equal." : `${b} is only the root. Then comes the power with ${q}.`], [no ? sol(h - x) : sol(), no ? "Put the number in: the two sides are not equal." : `Put x = ${sZ(one ? h - x : h + x)} in: it fits.`]], no ? `${nb(`(x ${pm(-h)})${ptx(p, q)}`)} is the power with ${p} of a root, and ${p} is even. So it is never negative, and no number fits.` : one ? `${nb(`x ${pm(-h)} = (${M}${b})${exq(q)} = ${sZ(-x)}`)}. So ${nb(`x = ${sZ(h - x)}`)}.` : `The ${ORD[q]} root of ${nb(`(x ${pm(-h)})`)} is ${b} or ${M}${b}. So ${nb(`x ${pm(-h)}`)} is ${x} or ${M}${x}, and x is ${li([h - x, h + x]).replace(" and ", " or ")}.`);
  }),
  retry((r, l) => {
    const [p, q] = pick(r, [[3, 2], [3, 4], [3, 5], [5, 2], [1, 3], [1, 4]] as [number, number][]), b = int(r, 2, p === 1 ? (q === 3 ? 6 : 4) : TOP2[q]), v = b ** p, x = 1 / b ** q; if (v > 300) return undefined; const up1 = half(r), R = up1 ? sZ(v) : `1/${sZ(v)}`, S = up1 ? x : 1 / x, m = `${M}${p}/${q}`, root = p === 1 ? "" : `the ${ORD[p]} root is ${up1 ? `1/${b}` : b}, and `;
    return N(r, l, `x is positive. ${solX(r, nb(`x^(${m}) = ${R}`))}`, S, [[1 / S, "The minus sign in the exponent turns the number upside down."], [-S, "A minus sign in the exponent does not make the number negative."], [p > 1 ? (up1 ? 1 / b : b) : up1 ? 1 / (b * q) : b * q, p > 1 ? `That is only the root. Then comes the power with ${q}.` : `The power means ${q} equal factors.`], [up1 ? 1 / (b * q) : b * q, `The power means ${q} equal factors.`], [up1 ? 1 / b ** (q + 1) : b ** (q + 1), `Count the factors: there are ${q}.`]], `Turn both sides upside down: ${nb(`x^(${p}/${q}) = ${up1 ? `1/${sZ(v)}` : sZ(v)}`)}. Then ${p === 1 ? `take the power with ${q}` : `${rev(p, q)[0].toLowerCase()}${rev(p, q).slice(1)}: ${root}the power with ${q} is ${imp(S)}`}${p === 1 ? `: ${nb(`x = ${imp(S)}`)}` : ""}.`, { below: true });
  }),
  retry((r, l) => {
    const [p, q] = pick(r, [[3, 2], [3, 2], [3, 4], [5, 2]] as [number, number][]), b = int(r, 2, q === 4 ? 4 : 6), v = b ** p, w = b ** q, a = int(r, 2, 7), x = z(r, 1, 25), c = w - a * x; if (!c || v > 260 || abs(c) > 99) return undefined; const k = r() < 0.4 ? int(r, 2, 5) : 1;
    return N(r, l, solX(r, nb(`${k > 1 ? k : ""}(${T([a, c])})${ptx(p, q)} = ${sZ(k * v)}`)), x, [[(v - c) / a, `${rev(p, q)} first.`], [(b - c) / a, `${b} is only the ${ORD[p]} root. Then comes the power with ${q}.`], [(w + c) / a, `Bring ${sZ(c)} to the other side with the other sign.`], [w - c, `Divide by ${a}, too.`], [-x, WR]], `${k > 1 ? `Divide by ${k}. ` : ""}${rev(p, q)}: ${nb(`${T([a, c])} = ${w}`)}. So ${nb(`x = ${sZ(x)}`)}.`);
  }),
];
export const QA = { ri, rq, rx, mr, qr, ar, cj, vr, dr, se, ep };
export { CJ, free, how, ORD, PO, exq, over, pS, pz, same5, eqS, tl, vT, inn, whole };
