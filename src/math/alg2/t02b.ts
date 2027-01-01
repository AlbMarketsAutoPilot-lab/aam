// Algebra 2 Topic 2, Lessons 2.4 to 2.7: complex numbers, completing the square, the quadratic formula, lines and parabolas (Common Core N-CN.A.1,
// A.2, A.3, C.7, C.8, A-REI.B.4, C.7, A-SSE.B.3b). Past Algebra 1 (Topic 9): i and every operation with it; solutions with i in all three methods;
// squares with a number in front and with two letters; sum and product of the solutions; ranges for a missing number; two parabolas, and how many points.
import { int, pick, type Rnd } from "../gk";
import { type C2, cq, cs, cx, E0, FT, iR, ld, mul, N, P, pc, qf, sg, ST, VT } from "./quad02";
import { red, sl, su } from "../alg1/t09";
import { abs, form, type Gen, gcd, half, imp, INF, isI, iv, lin, M, nb, pm, pt, pZ, retry, sZ, type TC, two2, u, X, type XY, z } from "./shared";

const askS = (r: Rnd, e: string) => form(r, `What are the solutions of ${e}?`, `Solve ${e}.`);
const SQ = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
/** i² = −1 in words */
const II = `${nb(`i² = ${M}1`)}`;
const F = (e: string, f = "f") => nb(`${f}(x) = ${e}`);

// ======================= 2.4.1 solve a quadratic equation using square roots =======================
const sr: Gen[] = [
  retry((r, l) => {
    const n = int(r, 2, 15), k = pick(r, [1, 1, 2, 3, 4, 5]), e = half(r) ? nb(`${k === 1 ? "" : k}x² = ${sZ(-k * n * n)}`) : nb(`${k === 1 ? "" : k}x² + ${sZ(k * n * n)} = 0`);
    return P(r, l, askS(r, e), cs(0, -n * n), [[`±${n}`, `${nb(`${n}² = ${n * n}`)}, and that is positive. A negative square needs i.`], [`±${n * n}i`, `Take the square root of ${n * n}.`], [nb(`${n}i`), `There are two solutions: ${nb(`(${M}${n}i)²`)} is ${sZ(-n * n)}, too.`], ["No solution", "There is no real solution, but there are two with i."], ...(k > 1 ? [[cs(0, -k * n * n), `Divide by ${k} first.`]] as TC : [])], `${k > 1 ? `Divide by ${k}: ` : ""}x² = ${sZ(-n * n)}. ${II}, so ${nb(`(${n}i)² = ${sZ(-n * n)}`)}. ${nb(`${M}${n}i`)} works, too.`);
  }),
  retry((r, l) => {
    const k = int(r, 2, 9), m = pick(r, SQ), n = k * k * m, big = (a: string, b: number) => nb(`${a}√${b}`); if (n > 700) return undefined;
    return P(r, l, form(r, `What is ${nb(`√(${M}${n})`)} in simplest form?`, `Write ${nb(`√(${M}${n})`)} with i, as simple as possible.`), iR(n), [[big(`${M}${k}`, m), `The square of this number is positive. The root of a negative number needs i.`], [iR(k * k * k * k * m), `${nb(`√${k * k} = ${k}`)}. Take the root before you write it in front.`], [`${m}i√${k}`, `${n} = ${k * k} ${X} ${m}. The root of ${k * k} goes in front, and ${m} stays under the root.`], [big(`${k}`, m), `That is the root of ${n}, without the minus sign.`]], `${nb(`${M}${n} = ${M}1 ${X} ${k * k} ${X} ${m}`)}. The root of ${M}1 is i, and the root of ${k * k} is ${k}.`);
  }),
  retry((r, l) => {
    const h = z(r, 1, 9), n = int(r, 2, 12); if (abs(h) === n) return undefined; const e = nb(`(x ${pm(-h)})² = ${sZ(-n * n)}`);
    return P(r, l, askS(r, e), cs(h, -n * n), [[cs(-h, -n * n), `From ${nb(`x ${pm(-h)} = ±${n}i`)}, ${h > 0 ? "add" : "subtract"} ${abs(h)}.`], [cs(h, -(n ** 4)), `Take the square root of ${n * n}: ${n}.`], [sl(h - n, h + n).t, "A square that is negative needs i."], [cs(0, -((h * n) ** 2)), "A number without i and a number with i cannot be put together."], [cx(h, n), "There are two solutions: one with + and one with −."]], `The root gives ${nb(`x ${pm(-h)} = ±${n}i`)}. Then ${h > 0 ? "add" : "subtract"} ${abs(h)}.`);
  }),
  retry((r, l) => {
    const a = int(r, 2, 6), k = int(r, 1, 5), m = pick(r, [2, 3, 5, 6, 7]), n = k * k * m, c = z(r, 1, 30), d = c - a * n; if (!d || n > 120 || n === a) return undefined; const e = nb(`${a}x² ${pm(c)} = ${sZ(d)}`);
    return P(r, l, askS(r, e), cs(0, -n), [[su(0, n).t, `x² = ${sZ(-n)} is negative, so the solutions need i.`], [cs(0, -a * n), `Divide by ${a} before you take the root.`], [cs(0, -n * n), `That would be the solution of x² = ${sZ(-n * n)}. Take the root of ${n}.`], [k > 1 ? nb(`±${k * k}i√${m}`) : nb(`±${m}i`), `${nb(`√${n}`)} is ${nb(iR(n).replace("i", ""))}.`], ["No solution", "There is no real solution, but there are two with i."]], `${nb(`${a}x² = ${sZ(-a * n)}`)}, so ${nb(`x² = ${sZ(-n)}`)}. The root of ${M}1 is i${k > 1 ? `, and ${nb(`√${n} = ${k}√${m}`)}` : ""}.`);
  }),
  retry((r, l) => {
    const a = int(r, 2, 5), h = z(r, 1, 9), k = int(r, 1, 4), m = pick(r, [2, 3, 5, 6, 7]), n = k * k * m, c = z(r, 1, 20), d = c - a * n; if (!d || n > 90) return undefined; const e = nb(`${a}(x ${pm(-h)})² ${pm(c)} = ${sZ(d)}`);
    return P(r, l, askS(r, e), cs(h, -n), [[cs(-h, -n), `From ${nb(`x ${pm(-h)}`)}, ${h > 0 ? "add" : "subtract"} ${abs(h)}.`], [su(h, n).t, `The square is ${sZ(-n)}, so the solutions need i.`], [cs(h, -a * n), `Divide by ${a} before you take the root.`], [cs(h, -n * n), `Take the root of ${n}. It is no whole number.`], [cs(a * h, -n), `The ${a} stands outside of the parentheses. Divide both sides by it.`]], `${nb(`${a}(x ${pm(-h)})² = ${sZ(-a * n)}`)}, so ${nb(`(x ${pm(-h)})² = ${sZ(-n)}`)} and ${nb(`x ${pm(-h)} = ±${iR(n)}`)}.`);
  }),
  retry((r, l) => {
    const c = int(r, 2, 5), d = z(r, 1, 9), n = int(r, 1, 9); if (gcd(gcd(c, abs(d)), n) > 1 || abs(d) === n) return undefined; const e = nb(`(${lin(c, -d)})² = ${sZ(-n * n)}`);
    return P(r, l, askS(r, e), cs(d, -n * n, c), [[cs(-d, -n * n, c), `From ${nb(`${c}x ${pm(-d)} = ±${n === 1 ? "" : n}i`)}, ${d > 0 ? "add" : "subtract"} ${abs(d)}.`], [cs(d, -n * n), `At the end, divide by ${c}, too.`], [cs(c * d, -n * n, c), `Divide both parts by ${c}, not only the one with i.`], [su(d, n * n, c).t, "A square that is negative needs i."], [cs(d, -n * n * c * c, c), `Divide both parts by ${c}, the one with i, too.`]], `${nb(`${c}x ${pm(-d)} = ±${n === 1 ? "" : n}i`)}, so ${nb(`${c}x = ${sZ(d)} ± ${n === 1 ? "" : n}i`)}. Then divide by ${c}.`);
  }),
];

// ======================= 2.4.2 add and subtract complex numbers =======================
const c9 = (r: Rnd, n = 9): C2 => [z(r, 1, n), z(r, 1, n)];
const ask = (r: Rnd, e: string) => form(r, `What is ${e}?`, `Write ${e} in the form a + bi. What do you get?`);
const ca: Gen[] = [
  retry((r, l) => {
    const a = c9(r, 15), b = c9(r, 15), s: C2 = [a[0] + b[0], a[1] + b[1]]; if (!s[0] || !s[1]) return undefined;
    return P(r, l, ask(r, nb(`${pc(...a)} + ${pc(...b)}`)), cx(...s), [[cx(s[0], a[1] - b[1]), `Add the parts with i: ${nb(`${sZ(a[1])} ${pm(b[1])} = ${sZ(s[1])}`)}.`], [cx(a[0] - b[0], s[1]), `Add the parts without i: ${nb(`${sZ(a[0])} ${pm(b[0])} = ${sZ(s[0])}`)}.`], [cx(0, s[0] + s[1]), "A number without i and a number with i cannot be put together."], [cx(a[0] + b[1], a[1] + b[0]), "Put the parts without i together, and the parts with i."], [cx(s[1], s[0]), "The two parts have changed places."]], `Without i: ${nb(`${sZ(a[0])} ${pm(b[0])} = ${sZ(s[0])}`)}. With i: ${nb(`${sZ(a[1])} ${pm(b[1])} = ${sZ(s[1])}`)}.`);
  }),
  retry((r, l) => {
    const a = c9(r, 15), b = c9(r, 15), s: C2 = [a[0] - b[0], a[1] - b[1]]; if (!s[0] || !s[1]) return undefined;
    return P(r, l, ask(r, nb(`${pc(...a)} ${M} ${pc(...b)}`)), cx(...s), [[cx(s[0], a[1] + b[1]), `The minus sign counts for the part with i, too.`], [cx(a[0] + b[0], a[1] + b[1]), "That is the sum. Here the second number is subtracted."], [cx(a[0] + b[0], s[1]), "Subtract the parts without i, too."], [cx(-s[0], -s[1]), "That is the second number minus the first."], [cx(0, s[0] + s[1]), "A number without i and a number with i cannot be put together."]], `Without i: ${nb(`${sZ(a[0])} ${pm(-b[0])} = ${sZ(s[0])}`)}. With i: ${nb(`${sZ(a[1])} ${pm(-b[1])} = ${sZ(s[1])}`)}.`);
  }),
  retry((r, l) => {
    const a = c9(r), b = c9(r), k = int(r, 2, 6), m = int(r, 2, 6), s: C2 = k === m ? [0, 0] : [k * a[0] - m * b[0], k * a[1] - m * b[1]]; if (!s[0] || !s[1]) return undefined;
    return P(r, l, ask(r, nb(`${k}${pc(...a)} ${M} ${m}${pc(...b)}`)), cx(...s), [[cx(s[0], k * a[1] + m * b[1]), `The ${M}${m} multiplies the part with i, too: watch its sign.`], [cx(k * a[0] - m * b[0], a[1] - b[1]), `Multiply the parts with i by ${k} and ${m}, too.`], [cx(k * a[0] + m * b[0], k * a[1] + m * b[1]), `Subtract the second product.`], [cx(a[0] - b[0], a[1] - b[1]), "First multiply each number by the one in front of it."]], `${nb(`${k}${pc(...a)} = ${cx(k * a[0], k * a[1])}`)} and ${nb(`${m}${pc(...b)} = ${cx(m * b[0], m * b[1])}`)}. Subtract both parts.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 12), b = z(r, 1, 12), x = z(r, 1, 12), y = z(r, 1, 12), mi = half(r), s = mi ? -1 : 1, R: C2 = [x + s * a, b + s * y]; if (!R[0] || !R[1]) return undefined; const w = half(r), e = nb(`(x ${pm(b, "i")}) ${mi ? M : "+"} (${sZ(a)} + yi)`);
    return N(r, l, `x and y are real numbers. ${nb(`${e} = ${cx(...R)}`)}. ${form(r, `What is ${w ? "x" : "y"}?`, `Find ${w ? "x" : "y"}.`)}`, w ? x : y, w ? [[R[0] + s * a, `The parts without i give ${nb(`x ${pm(s * a)} = ${sZ(R[0])}`)}.`], [y, "That is y. It stands beside i."], [R[0], `That is the whole part without i. ${sZ(s * a)} is in it, too.`], [-x, "Look at the sign."], [R[1] - b, "Compare the parts without i."]] : [[R[1] + b, `The parts with i give ${nb(`${sZ(b)} ${mi ? M : "+"} y = ${sZ(R[1])}`)}.`], [x, "That is x. It is the part without i."], [R[1], `That is the whole number beside i. ${sZ(b)} is in it, too.`], [-y, mi ? "The minus sign counts for y, too." : "Look at the sign."], [R[0] - s * a, "Compare the parts with i."]], `Two complex numbers are equal when both parts are. ${w ? `Without i: ${nb(`x ${pm(s * a)} = ${sZ(R[0])}`)}` : `With i: ${nb(`${sZ(b)} ${mi ? M : "+"} y = ${sZ(R[1])}`)}`}, so ${w ? `x = ${sZ(x)}` : `y = ${sZ(y)}`}.`, { int: true });
  }),
  retry((r, l) => {
    const a = z(r, 1, 12), c = z(r, 1, 12), p = int(r, 2, 10), q = int(r, 2, 10), mi = half(r) ? -1 : 1, s: C2 = [a + mi * c, p + mi * q]; if (p === q || !s[0] || !s[1]) return undefined; const e = nb(`(${sZ(a)} + √(${M}${p * p})) ${mi < 0 ? M : "+"} (${sZ(c)} + √(${M}${q * q}))`);
    return P(r, l, ask(r, e), cx(...s), [[sZ(s[0] + s[1]), "The roots of negative numbers need i."], [cx(s[0], p * p + mi * q * q), `Take the roots: ${nb(`√${p * p} = ${p}`)} and ${nb(`√${q * q} = ${q}`)}.`], [cx(a - mi * c, p - mi * q), `Look at the sign between the two numbers: it is ${mi < 0 ? M : "+"}.`], [cx(s[0], p - mi * q), mi < 0 ? "The minus sign counts for the second root, too." : "Add the two parts with i."], [cx(s[0] - p - mi * q, 0) === "0" ? "" : cx(s[0], -s[1]), `The root of ${M}${p * p} is ${p}i, not ${M}${p}i.`]], `${nb(`√(${M}${p * p}) = ${p}i`)} and ${nb(`√(${M}${q * q}) = ${q}i`)}. Without i: ${nb(`${sZ(a)} ${pm(mi * c)} = ${sZ(s[0])}`)}. With i: ${nb(`${p} ${pm(mi * q)} = ${sZ(s[1])}`)}.`);
  }),
  retry((r, l) => {
    const w = c9(r), a = c9(r), k = pick(r, [2, 3, 4, 5]), b: C2 = [k * w[0] + a[0], k * w[1] + a[1]]; if (!b[0] || !b[1]) return undefined; const e = nb(`${k}z + ${pc(...a)} = ${cx(...b)}`);
    return P(r, l, form(r, `Which number z solves ${e}?`, `${e}. What is z?`), cx(...w), [[cx(k * w[0], k * w[1]), `That is ${k}z. Divide both parts by ${k}.`], [cx(w[0], k * w[1]), `Divide the part with i by ${k}, too.`], [cq(b[0] + a[0], b[1] + a[1], k), `Subtract ${pc(...a)} from both sides.`], [cx(w[0], -w[1]), "Look at the sign of the part with i."], [cx(w[1], w[0]), "The two parts have changed places."]], `${nb(`${k}z = ${cx(...b)} ${M} ${pc(...a)} = ${cx(k * w[0], k * w[1])}`)}. Divide both parts by ${k}.`);
  }),
];

// ======================= 2.4.3 multiply complex numbers =======================
const m4 = ([a, b]: C2, [c, d]: C2) => `${sZ(a * c)} ${pm(a * d, "i")} ${pm(b * c, "i")} ${pm(b * d, "i²")}`;
const cm: Gen[] = [
  retry((r, l) => {
    const b = z(r, 2, 9), w = c9(r), s: C2 = [-b * w[1], b * w[0]];
    return P(r, l, ask(r, nb(`${cx(0, b)}${pc(...w)}`)), cx(...s), [[cx(b * w[1], b * w[0]), `${II}. So ${nb(`${sZ(b * w[1])}i²`)} is ${sZ(-b * w[1])}.`], [cx(0, b * w[0] + b * w[1]), `i times i is i², not i. And ${II}.`], [cx(b * w[0], b * w[1]), `Multiply by i, too, not only by ${sZ(b)}.`], [cx(s[0], -s[1]), "Look at the sign of the part with i."], [cx(-b * w[1], w[0]), `Multiply both parts by ${cx(0, b)}.`]], `${nb(`${cx(0, b)} ${X} ${pZ(w[0])} = ${cx(0, b * w[0])}`)}, and ${nb(`${cx(0, b)} ${X} ${w[1] < 0 ? `(${cx(0, w[1])})` : cx(0, w[1])} = ${sZ(b * w[1])}i²`).replace(/(^|\s)(−?)1i²/, "$1$2i²")} = ${sZ(-b * w[1])}.`);
  }),
  retry((r, l) => {
    const n = int(r, 10, 99), k = n % 4, v = ["1", "i", `${M}1`, `${M}i`], w = `${n} ${nb("÷ 4")} leaves the remainder ${k}`, e = nb("i") + [...String(n)].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join("");
    return P(r, l, form(r, `What is ${e}?`, `Which number is equal to ${e}?`), v[k], v.map((t, j): [string, string] => [t, `That is ${nb(["i⁴", "i¹", "i²", "i³"][j])}. ${w}.`]).filter((_, j) => j !== k), `The powers of i repeat after 4 steps: i, ${M}1, ${M}i, 1. ${w}, so it is equal to ${["i⁴", "i", "i²", "i³"][k]}.`);
  }),
  retry((r, l) => {
    const a = c9(r), b = c9(r), s = mul(a, b), [A, B, C0, D] = [a[0] * b[0], a[0] * b[1], a[1] * b[0], a[1] * b[1]]; if (!s[0] || !s[1]) return undefined;
    return P(r, l, ask(r, nb(pc(...a) + pc(...b))), cx(...s), [[cx(A + D, B + C0), `${II}, so the last product changes its sign.`], [cx(A, D), "Multiply each part of the first number by each part of the second one: four products."], [cx(s[0], B - C0), `Add the two middle products: ${nb(`${sZ(B)} ${pm(C0)} = ${sZ(s[1])}`)}.`], [cx(A - D, 0) === "0" ? "" : cx(A, B + C0), `The product of the two parts with i is missing: ${nb(`${ld(D)}i²`)} = ${sZ(-D)}.`], [cx(s[1], s[0]), "The two parts have changed places."]], `${nb(m4(a, b))}. With ${II}: ${nb(`${sZ(A)} ${pm(-D)} = ${sZ(s[0])}`)}. With i: ${nb(`${sZ(B)} ${pm(C0)} = ${sZ(s[1])}`)}.`);
  }),
  retry((r, l) => {
    const [a, b] = c9(r), s = mul([a, b], [a, b]); if (abs(a) === abs(b) || abs(b) === 1 && half(r)) return undefined;
    return P(r, l, ask(r, nb(`${pc(a, b)}²`)), cx(...s), [[cx(a * a + b * b, 2 * a * b), `${II}, so the square of ${cx(0, b)} is ${sZ(-b * b)}.`], [sZ(a * a - b * b), `The middle part is missing: ${nb(`2 ${X} ${pZ(a)} ${X} ${b < 0 ? `(${cx(0, b)})` : cx(0, b)}`)}.`], [cx(s[0], a * b), `The middle product is there twice: ${cx(0, 2 * a * b)}.`], [sZ(a * a + b * b), `A square has a middle part, and ${II}.`], [cx(s[0], -s[1]), "Look at the sign of the middle part."]], `${nb(`${a * a} ${pm(2 * a * b, "i")} + ${b * b === 1 ? "" : b * b}i²`)}, and ${nb(`${a * a} ${M} ${b * b} = ${sZ(s[0])}`)}.`);
  }),
  retry((r, l) => {
    const a = c9(r, 6), b = c9(r, 6), c = z(r, 2, 6), d = c9(r, 6), p = mul(a, b), q = mul([0, c], d), s: C2 = [p[0] + q[0], p[1] + q[1]]; if (!s[0] || !s[1]) return undefined; const A = a[0] * b[0], D = a[1] * b[1];
    return P(r, l, ask(r, nb(`${pc(...a)}${pc(...b)} ${pm(c, "i")}${pc(...d)}`)), cx(...s), [[cx(A + D - q[0], s[1]), `${II}. Both products with i² change their sign.`], [cx(p[0] - q[0], s[1]), `The last product has an i², too: ${nb(`${ld(c * d[1])}i²`)} = ${sZ(q[0])}.`], [cx(A + D + q[0], s[1]), `${nb(`${ld(D)}i²`)} is ${sZ(-D)}.`], [cx(p[0] - q[0], p[1] - q[1]), `Look at the sign in front of ${cx(0, abs(c))}.`], [cx(...p), `Then ${nb(`${cx(0, c)}${pc(...d)}`)} is still missing.`]], `The first product is ${cx(...p)}, and ${nb(`${cx(0, c)}${pc(...d)} = ${cx(...q)}`)}. Add both.`);
  }),
  retry((r, l) => {
    const a = c9(r, 6), m = int(r, 1, 4), g = gcd(abs(a[0]), abs(a[1])), c = (a[0] / g) * m * sg(r), k = (-a[1] * c) / a[0], re = half(r), [x, kk] = re ? [c, k] : [c, (a[0] * c) / a[1]]; if (!isI(kk) || abs(a[0]) === abs(a[1]) || abs(kk) > 20 || kk === a[1]) return undefined;
    return N(r, l, `k is a real number, and ${nb(`${pc(...a)}(${sZ(x)} + ki)`)} ${re ? "has no part with i" : `has only a part with i`}. ${form(r, "What is k?", "Find k.")}`, kk, [[-kk, re ? `The two products with i must add up to 0: ${nb(`${lin(a[0], a[1] * x, "k")} = 0`)}.` : `${II}: the part without i is ${nb(`${sZ(a[0] * x)} ${pm(-a[1], "k")}`)}.`], [re ? (a[0] * x) / a[1] : (-a[1] * x) / a[0], re ? "Then the part without i would be 0. The part with i must be 0." : "Then the part with i would be 0. The part without i must be 0."], [-a[1], `That fits only if the other part is ${sZ(a[0])}, too.`], [0, "Then both parts are still there. Multiply it out."], [x, `Multiply out, and look at the part ${re ? "with" : "without"} i.`]], re ? `The part with i is ${nb(`${lin(a[0], a[1] * x, "k")}`)}. It must be 0, so k = ${sZ(kk)}.` : `The part without i is ${nb(`${sZ(a[0] * x)} ${pm(-a[1], "k")}`)}, because ${II}. It must be 0, so k = ${sZ(kk)}.`, { int: true });
  }),
];

// ======================= 2.4.4 divide complex numbers =======================
const conj = ([a, b]: C2): C2 => [a, -b], nn = ([a, b]: C2) => a * a + b * b;
const fr = (a: C2, b: C2) => nb(`${pc(...a)}/${b[1] && b[0] ? pc(...b) : `(${cx(...b)})`}`);
const cd: Gen[] = [
  retry((r, l) => {
    const d = z(r, 2, 9), w = c9(r), t = mul(w, [0, d]), e = nb(`${pc(...t)}/(${cx(0, d)})`);
    return P(r, l, ask(r, e), cx(...w), [[cx(-w[0], -w[1]), `${nb(`1/i = ${M}i`)}. Check: ${nb(`${cx(0, d)}${pc(...w)}`)} must be ${cx(...t)}.`], [cx(t[0] / d, t[1] / d), `Divide by i, too, not only by ${sZ(d)}.`], [cx(w[0], -w[1]), `Check: ${nb(`${cx(0, d)} ${X} ${pc(w[0], -w[1])}`)} is not ${cx(...t)}.`], [cx(w[1], w[0]), "The two parts have changed places."]], `Multiply the top and the bottom by i: ${nb(`${cx(0, d)} ${X} i = ${sZ(-d)}`)}, and the top becomes ${cx(...mul(t, [0, 1]))}. Divide both parts by ${sZ(-d)}.`);
  }),
  retry((r, l) => {
    const b = c9(r, 6), k = pick(r, [1, 2, 3, 5]) * sg(r), n = nn(b), g = gcd(abs(b[0]), abs(b[1])); if (g > 1 || n * abs(k) > 400) return undefined; const q = pick(r, [1, 2, 5].filter((v) => n % v === 0)), T0 = (n / q) * k; // the quotient k × conjugate / q
    if (q > 1 && gcd(abs(k), q) > 1) return undefined;
    return P(r, l, ask(r, nb(`${sZ(T0)}/${pc(...b)}`)), cq(k * b[0], -k * b[1], q), [[cq(k * b[0], k * b[1], q), `Multiply by ${cx(...conj(b))}: the sign of the part with i turns around.`], [cq(T0 * b[0], -T0 * b[1], 1), `The bottom becomes ${n}. Divide by it.`], [cq(T0 * b[0], -T0 * b[1], abs(b[0] * b[0] - b[1] * b[1]) || 1), `${nb(`${pc(...b)}${pc(...conj(b))} = ${b[0] * b[0]} + ${b[1] * b[1]}`)}, because ${II}.`], [cq(-k * b[0], -k * b[1], q), "Look at the sign of the part without i."]], `Multiply the top and the bottom by ${cx(...conj(b))}. The bottom becomes ${nb(`${b[0] * b[0]} + ${b[1] * b[1]} = ${n}`)}, and ${nb(`${sZ(T0)}/${n}`)} ${q === 1 ? `is ${sZ(k)}` : `is ${imp(k / q)}`}.`);
  }),
  retry((r, l) => {
    const w = c9(r, 6), b = c9(r, 5), t = mul(w, b), n = nn(b); if (!t[0] || !t[1] || gcd(abs(b[0]), abs(b[1])) > 1) return undefined; const p = mul(t, conj(b)), x = mul(t, b);
    return P(r, l, ask(r, fr(t, b)), cx(...w), [[cq(x[0], x[1], n), `Multiply the top by ${cx(...conj(b))}, not by ${cx(...b)}.`], [cq(t[0] * b[0], t[1] * b[0] === 0 ? 1 : t[1] * -b[1], n), "Multiply each part of the top by each part of the conjugate: four products."], [cx(w[0], -w[1]), "Look at the sign of the part with i."], [cx(-w[0], w[1]), "Look at the sign of the part without i."], [cx(...w.map((v) => v * n) as C2), `The bottom is ${n}. Divide by it.`]], `Multiply the top and the bottom by ${cx(...conj(b))}. The bottom becomes ${n}, and the top ${cx(...p)}. Divide both parts by ${n}.`);
  }),
  retry((r, l) => {
    const a = c9(r, 6), b = c9(r, 4), n = nn(b), p = mul(a, conj(b)), x = mul(a, b); if (n > 20 || gcd(abs(b[0]), abs(b[1])) > 1 || !p[0] || !p[1] || gcd(gcd(abs(p[0]), abs(p[1])), n) === n) return undefined; const D = b[0] * b[0] - b[1] * b[1];
    return P(r, l, ask(r, fr(a, b)), cq(p[0], p[1], n), [[cq(x[0], x[1], n), `Multiply the top by ${cx(...conj(b))}, not by ${cx(...b)}.`], [cq(p[0], p[1], D || n * 2), `${nb(`${pc(...b)}${pc(...conj(b))} = ${b[0] * b[0]} + ${b[1] * b[1]}`)}, because ${II}.`], [cq(a[0] * b[0] - a[1] * b[1], p[1], n), `${nb(`${cx(0, a[1])} ${X} ${b[1] > 0 ? `(${cx(0, -b[1])})` : cx(0, -b[1])} = ${sZ(a[1] * b[1])}`)}.`], [cq(p[0], -p[1], n), "Look at the sign of the part with i."]], `Multiply the top and the bottom by ${cx(...conj(b))}. The top becomes ${cx(...p)}, and the bottom ${nb(`${b[0] * b[0]} + ${b[1] * b[1]} = ${n}`)}.`);
  }),
  retry((r, l) => {
    const w = c9(r, 5), b = c9(r, 4), c = c9(r), t = mul(w, b), s: C2 = [t[0] + c[0], t[1] + c[1]]; if (!s[0] || !s[1] || !t[0] || !t[1]) return undefined; const e = nb(`${pc(...b)}z ${M} ${pc(-c[0], -c[1])} = ${cx(...s)}`), x = mul(t, b), n = nn(b);
    return P(r, l, form(r, `Which number z solves ${e}?`, `${e}. What is z?`), cx(...w), [[cx(...t), `That is ${nb(`${pc(...b)}z`)}. Divide it by ${cx(...b)}.`], [cq(x[0], x[1], n), `To divide, multiply the top by the conjugate ${cx(...conj(b))}.`], [cq(...mul([s[0] + c[0], s[1] + c[1]], conj(b)), n), `Add ${pc(-c[0], -c[1])} on both sides, with its signs.`], [cx(w[0], -w[1]), "Look at the sign of the part with i."], [cx(-w[0], w[1]), "Look at the sign of the part without i."]], `Add ${pc(-c[0], -c[1])}: ${nb(`${pc(...b)}z = ${cx(...t)}`)}. Then divide: multiply the top and the bottom by ${cx(...conj(b))}. The bottom becomes ${n}.`);
  }),
  retry((r, l) => {
    const b = c9(r, 5), g = gcd(abs(b[0]), abs(b[1])), m = z(r, 1, 6), t = half(r), T1 = (b[1] / g) * m, k = (b[0] / g) * m; if (abs(b[0]) === abs(b[1]) || k === b[0]) return undefined; // (k + T1 i)/(b) = m/g
    const q = m / g, w = t ? k : T1;
    return N(r, l, `k is a real number, and ${nb(t ? `(k ${pm(T1, "i")})/${pc(...b)}` : `(${sZ(k)} + ki)/${pc(...b)}`)} is a real number, too. ${form(r, "What is k?", "Find k.")}`, w, [[-w, `The top must be a real number times ${cx(...b)}. Look at the signs.`], [t ? b[0] : b[1], `That is the part of the bottom. The top is ${imp(q)} times as much.`], [t ? T1 : k, `That is the other part of the top.`], [t ? (b[1] * T1) / b[0] : (b[0] * k) / b[1], "Divide the other way around: compare the same parts of the top and the bottom."], [0, "Then the quotient still has a part with i."]], `The quotient is a real number, so the top is that number times ${cx(...b)}. From the other part, the number is ${nb(`${sZ(t ? T1 : k)} ÷ ${pZ(t ? b[1] : b[0])} = ${imp(q)}`)}. So k = ${sZ(w)}.`, { int: true });
  }),
];

// ======================= 2.4.5 complex conjugates =======================
const cj: Gen[] = [
  retry((r, l) => {
    const [a, b] = c9(r, 15), w = half(r); if (abs(a) === abs(b)) return undefined;
    return P(r, l, form(r, `What is the complex conjugate of ${w ? nb(`${cx(0, b)} ${pm(a)}`) : cx(a, b)}?`, `Which number is the conjugate of ${w ? nb(`${cx(0, b)} ${pm(a)}`) : cx(a, b)}?`), cx(a, -b), [[cx(-a, b), "Only the part with i changes its sign."], [cx(-a, -b), "That is the opposite number. Only the part with i changes its sign."], [cx(b, a), "The two parts do not change places."], [cx(b, -a), "The two parts do not change places. Only the part with i changes its sign."]], `Only the part with i changes its sign: ${cx(0, b)} becomes ${cx(0, -b)}.`);
  }),
  retry((r, l) => {
    const [a, b] = c9(r, 12), pr = r() < 0.7, A = pr ? a * a + b * b : 2 * a; if (abs(a) === abs(b)) return undefined; const e = pr ? nb(`${pc(a, b)}${pc(a, -b)}`) : nb(`${pc(a, b)} + ${pc(a, -b)}`);
    return N(r, l, form(r, `What is ${e}?`, `Work out ${e}. Which real number is it?`), A, pr ? [[a * a - b * b, `${II}, so ${nb(`${M}${b * b === 1 ? "" : b * b}i²`)} is + ${b * b}.`], [2 * a, "That is the sum of both numbers, not the product."], [(a + b) ** 2, `There is no middle part: ${cx(0, a * b)} and ${cx(0, -a * b)} add up to 0.`], [-a * a - b * b, `${nb(`${pZ(a)}²`)} is positive.`]] : [[0, "Only the parts with i add up to 0."], [a * a + b * b, "That is the product of both numbers, not the sum."], [2 * b, "The parts with i add up to 0. Add the others."], [a, `${sZ(a)} is there twice.`]], pr ? `The middle parts add up to 0: ${nb(`${a * a} ${M} ${b * b === 1 ? "" : b * b}i² = ${a * a} + ${b * b} = ${A}`)}.` : `The parts with i add up to 0, and ${nb(`${sZ(a)} ${pm(a)} = ${sZ(A)}`)}.`, { int: true });
  }),
  retry((r, l) => {
    const a = pick(r, [1, 1, 2, 3, 4, 5]), b = int(r, 2, 12), v = pick(r, ["x", "x", "t", "n"]), T = nb(`${a * a === 1 ? "" : a * a}${v}² + ${b * b}`), A = ld(a) + v; if (gcd(a, b) > 1) return undefined;
    return P(r, l, form(r, `Factor ${T} with complex numbers.`, `Which product is equal to ${T}?`), nb(`(${A} + ${b}i)(${A} ${M} ${b}i)`), [[nb(`(${A} + ${b})(${A} ${M} ${b})`), `That is ${nb(`${a * a === 1 ? "" : a * a}${v}² ${M} ${b * b}`)}. With i, the sign turns around.`], [nb(`(${A} + ${b}i)²`), `A square has a middle part: ${2 * a * b}${v}i.`], [nb(`(${A} + ${b * b}i)(${A} ${M} ${b * b}i)`), `Take the root of ${b * b}: ${b}.`], [nb(`(${A} + ${b})²`), `A square has a middle part: ${2 * a * b}${v}.`], ...(a > 1 ? [[nb(`(${a * a}${v} + ${b}i)(${a * a}${v} ${M} ${b}i)`), `Take the root of ${a * a}, too: ${a}.`]] as TC : [])], `${nb(`(${A} + ${b}i)(${A} ${M} ${b}i) = ${a * a === 1 ? "" : a * a}${v}² ${M} ${b * b}i²`)}, and ${II}.`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 7), q = z(r, 1, 7), b = -2 * p, c = p * p + q * q; if (abs(p) === abs(q) && half(r)) return undefined;
    return P(r, l, `A quadratic equation with real numbers in front has the solution ${cx(p, q)}. ${form(r, "Which equation can it be?", "Which equation is it?")}`, E0(1, b, c), [[E0(1, -b, c), `The sum of ${cx(p, q)} and its conjugate is ${sZ(2 * p)}. In the equation, its sign turns around.`], [E0(1, b, p * p - q * q || -c), `The product is ${nb(`${p * p} + ${q * q}`)}, because ${II}.`], [E0(1, b, -c), "This equation has two real solutions."], [E0(1, -p, c), `The two solutions add up to ${sZ(2 * p)}, not to ${sZ(p)}.`]], `The other solution is the conjugate ${cx(p, -q)}. Their sum is ${sZ(2 * p)}, and their product is ${nb(`${p * p} + ${q * q} = ${c}`)}.`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 9), q = int(r, 1, 9), S = 2 * p, T1 = p * p + q * q; if (abs(p) === q) return undefined;
    return P(r, l, `z and its conjugate have the sum ${sZ(S)} and the product ${T1}. The part of z with i is ${half(r) ? "positive" : "greater than 0"}. ${form(r, "What is z?", "Find z.")}`, cx(p, q), [[cx(S, q), `The sum is twice the part without i.`], [cx(-p, q), `The sum is ${sZ(S)}, so the part without i is ${sZ(p)}.`], [cx(p, T1 - p * p === q ? q + 1 : T1 - p * p), `That is the square of the number beside i. Take its root.`], [cx(p, -q), "That is the conjugate of z."], [cx(q, abs(p)), "The two parts have changed places."]], `The sum is 2a = ${sZ(S)}, so a = ${sZ(p)}. The product is ${nb(`a² + b² = ${T1}`)}, so ${nb(`b² = ${T1} ${M} ${p * p} = ${q * q}`)}, and b is positive.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5, -2, -3]), p = z(r, 1, 6), q = int(r, 1, 6), w = half(r), A = w ? a * (p * p + q * q) : -2 * a * p; if (abs(p) === q) return undefined;
    return N(r, l, `${nb(`${a < 0 ? M : ""}${abs(a)}x² + bx + c = 0`)} has the solution ${cx(p, q * sg(r))}, and b and c are real numbers. ${form(r, `What is ${w ? "c" : "b"}?`, `Find ${w ? "c" : "b"}.`)}`, A, w ? [[p * p + q * q, `That is the product of the two solutions. Multiply it by ${sZ(a)}.`], [a * (p * p - q * q), `The product of the solutions is ${nb(`${p * p} + ${q * q}`)}, because ${II}.`], [-A, "Look at the sign."], [-2 * a * p, "That is b."], [a * 2 * p, "That is made from the sum of the solutions. c comes from their product."]] : [[2 * p, `That is the sum of the two solutions. In the equation it gets a minus sign and the factor ${sZ(a)}.`], [-2 * p, `Multiply by ${sZ(a)}, too.`], [-A, "The sum of the solutions gets a minus sign."], [a * (p * p + q * q), "That is c."], [-a * p, `The second solution is the conjugate. Their sum is ${sZ(2 * p)}.`]], `The other solution is the conjugate. Sum: ${sZ(2 * p)}, product: ${p * p + q * q}. So the left side is ${nb(`${sZ(a)}(${ST(1, -2 * p, p * p + q * q)})`)}, and ${w ? "c" : "b"} = ${sZ(A)}.`, { int: true });
  }),
];

// ======================= 2.5.1 complete the square =======================
const csq: Gen[] = [
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5]), d = z(r, 1, 11), b = 2 * a * d; if (gcd(a, abs(d)) > 1) return undefined;
    return N(r, l, `${nb(`${a * a}x² ${pm(b, "x")} + c`)} is a perfect square. ${form(r, "What is c?", "Find c.")}`, d * d, [[(b / 2) ** 2, `The square is ${nb(`(${a}x ${pm(d)})²`)}. Half of ${sZ(b)} is ${nb(`${a} ${X} ${pZ(d)}`)}.`], [abs(d), `Square it: ${nb(`(${a}x ${pm(d)})²`)} ends with ${nb(`${pZ(d)}²`)}.`], [abs(b) / 2, `Divide by ${a}, too, and square the result.`], [4 * d * d, `The middle part is twice the product of both parts.`], [-d * d, "A square is never negative."]], `The square is ${nb(`(${a}x + d)²`)} with the middle part ${nb(`2 ${X} ${a}dx = ${sZ(b)}x`)}. So d = ${sZ(d)}, and c = ${nb(`${pZ(d)}²`)}.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const h = z(r, 1, 9), k = z(r, 1, 30), b = 2 * h, c = -h * h + k; if (!c || abs(h) === abs(k)) return undefined;
    return P(r, l, form(r, `What is ${F(ST(-1, b, c))} in vertex form?`, `Complete the square for ${F(ST(-1, b, c))}. Which vertex form do you get?`), VT(-1, h, k), [[VT(-1, -h, k), `Take the minus sign out first: ${nb(`${M}(x² ${pm(-b, "x")}) ${pm(c)}`)}.`], [VT(-1, h, c - h * h), `Inside the parentheses you add ${h * h}. With the minus sign in front, you have subtracted it. So add it at the end.`], [VT(-1, h, c), `You have added ${h * h} in the parentheses. Balance that at the end.`], [VT(1, h, k), "The number in front of x² is negative."]], `${nb(`${M}(x² ${pm(-b, "x")} + ${h * h}) ${pm(c)} + ${h * h}`)}. So the vertex is ${pt([h, k])}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5, -2, -3]), h = z(r, 1, 7), k = z(r, 1, 25), b = -2 * a * h, c = a * h * h + k; if (!c || abs(h) === abs(k)) return undefined;
    return P(r, l, form(r, `What is ${F(ST(a, b, c))} in vertex form?`, `Complete the square for ${F(ST(a, b, c))}. Which vertex form do you get?`), VT(a, h, k), [[VT(a, h, c - h * h), `The ${h * h} stands in the parentheses, so it counts ${sZ(a)} times.`], [VT(a, h, c), `You have added ${h * h} in the parentheses. Balance that at the end.`], [VT(a, -h, k), `Half of ${sZ(-2 * h)} is ${sZ(-h)}. Its sign stays.`], [VT(a, 2 * h, k), `Take half of ${sZ(-2 * h)} into the parentheses.`], [VT(a, h, c + a * h * h), `What you add in the parentheses, you must take away at the end.`]], `${nb(`${sZ(a)}(x² ${pm(-2 * h, "x")}) ${pm(c)}`)}. Add ${h * h} in the parentheses. That is ${nb(`${sZ(a)} ${X} ${h * h} = ${sZ(a * h * h)}`)}, so take it away at the end: ${nb(`${sZ(c)} ${pm(-a * h * h)} = ${sZ(k)}`)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5, 6, 7]), d = int(r, 2, 11), po = half(r), A = 2 * a * d * (po ? 1 : -1); if (gcd(a, d) > 1) return undefined;
    return N(r, l, `${nb(`${a * a}x² + bx + ${d * d}`)} is the square of a sum or a difference, and b is ${po ? "positive" : "negative"}. ${form(r, "What is b?", "Find b.")}`, A, [[A / 2, `The middle part is twice the product of both parts.`], [-A, `b is ${po ? "positive" : "negative"}.`], [2 * a * a * d * (po ? 1 : -1), `Take the root of ${a * a}, too: ${a}.`], [2 * a * d * d * (po ? 1 : -1), `Take the root of ${d * d}: ${d}.`], [(a + d) * 2 * (po ? 1 : -1), "Multiply the two roots, do not add them."]], `The roots are ${a}x and ${d}. The middle part is ${nb(`2 ${X} ${a}x ${X} ${d} = ${2 * a * d}x`)}${po ? "." : ", and b is negative."}`, { int: true });
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 2, 3, 4]), n = pick(r, [1, 3, 5, 7]) * sg(r), h = -n / 2, b = a * n, c = z(r, 1, 15), q = (a * n * n) / 4, k = c - q; if (!k) return undefined;
    return P(r, l, form(r, `What is ${F(ST(a, b, c))} in vertex form?`, `Complete the square for ${F(ST(a, b, c))}. Which vertex form do you get?`), VT(a, h, k), [[VT(a, h, c + q), `What you add in the parentheses, you must take away at the end.`], [VT(a, -h, k), `Half of ${sZ(n)} is ${imp(n / 2)}. Its sign stays.`], [VT(a, h, c - (n * n) / 2), `${a === 1 ? "" : `Multiply by ${a}, too: `}${nb(`(${imp(n / 2)})² = ${imp((n * n) / 4)}`)}.`.replace(/^\(/, "Look: (")], [VT(a, 2 * h, c - a * n * n), `Take half of ${sZ(n)}, and square that.`], ...(a > 1 ? [[VT(a, h, c - (n * n) / 4), `The ${imp((n * n) / 4)} stands in the parentheses, so it counts ${a} times.`]] as TC : [])], `Half of ${sZ(n)} is ${imp(n / 2)}, squared ${imp((n * n) / 4)}. ${a > 1 ? `It counts ${a} times: ${imp(q)}. ` : ""}${nb(`${sZ(c)} ${M} ${imp(q)} = ${imp(k)}`)}.`);
  }),
  retry((r, l) => {
    const V = pick(r, [["x", "y"], ["a", "b"], ["m", "n"]]), d = z(r, 1, 7), e = int(r, 1, 5), a = pick(r, [1, 1, 2, 3]), c = d * d + e * e, t = (n: number, s: string) => `${n === 1 ? "" : n}${s}`, T = nb(`${t(a * a, V[0])}² ${pm(2 * a * d, V[0] + V[1])} + ${t(c, V[1])}²`), f = (p: number, q: number, s = "+") => nb(`(${t(a, V[0])} ${pm(p, V[1])})² ${s} ${t(q, V[1])}²`); if (gcd(a, abs(d)) > 1) return undefined;
    return P(r, l, form(r, `Complete the square with ${V[0]} in ${T}. What do you get?`, `Which expression is equal to ${T}?`), f(d, e * e), [[f(-d, e * e), `The middle part is ${sZ(2 * a * d)}${V[0]}${V[1]}. Look at the sign.`], [f(d, c), `The square already has ${d * d === 1 ? "" : d * d}${V[1]}² in it. Take it away.`], [f(2 * d, e * e), `Half of ${sZ(2 * d)} goes into the parentheses.`], [f(d, e * e, M), `${c} is greater than ${d * d}, so something is left to add.`], [f(d, c + d * d), `Take ${d * d === 1 ? "" : d * d}${V[1]}² away, do not add it again.`]], `${nb(`(${t(a, V[0])} ${pm(d, V[1])})²`)} gives the first two parts and ${d * d === 1 ? "" : d * d}${V[1]}². ${nb(`${c} ${M} ${d * d} = ${e * e}`)}, so ${t(e * e, V[1])}² is left.`);
  }),
];

// ======================= 2.5.2 solve a quadratic equation by completing the square =======================
const sc: Gen[] = [
  retry((r, l) => {
    const p = z(r, 1, 9), q = int(r, 1, 9), b = -2 * p, c = p * p + q * q, e = E0(1, b, c); if (abs(p) === q) return undefined;
    return P(r, l, `Complete the square. ${askS(r, e)}`, cs(p, -q * q), [[cs(-p, -q * q), `From ${nb(`(x ${pm(-p)})²`)}, x is ${sZ(p)} plus or minus the root.`], [sl(p - q, p + q).t, `${nb(`(x ${pm(-p)})²`)} is ${sZ(-q * q)}, a negative number. So the root needs i.`], [cs(p, -c), `First take ${c} to the other side, and add ${p * p} on both sides.`], [cs(2 * p, -q * q), `Take half of ${sZ(b)} into the parentheses.`], [cs(p, -(q ** 4)), q > 1 ? `Take the root of ${q * q}: ${q}.` : "Take the root."]], `${nb(`x² ${pm(b, "x")} + ${p * p} = ${sZ(-c)} + ${p * p}`)}, so ${nb(`(x ${pm(-p)})² = ${sZ(-q * q)}`)} and ${nb(`x ${pm(-p)} = ±${q === 1 ? "" : q}i`)}.`);
  }),
  retry((r, l) => {
    const d = z(r, 1, 12), n = int(r, 1, 30), c = d * d + n, e = (x: number, y: number) => nb(`(x ${pm(x)})² = ${sZ(y)}`);
    return P(r, l, form(r, `You solve ${E0(1, 2 * d, c)} by completing the square. Which equation do you get?`, `Which equation is ${E0(1, 2 * d, c)} after completing the square?`), e(d, -n), [[e(d, n), `${nb(`${d * d} ${M} ${c} = ${sZ(-n)}`)}. Look at the sign.`], [e(d, -c), `You have to add ${d * d} on the right side, too.`], [e(2 * d, -n), `Take half of ${sZ(2 * d)}.`], [e(d, -c - d * d), `Add ${d * d} on both sides, do not subtract it.`], [e(-d, -n), `The middle part is ${nb(pm(2 * d, "x"))}, so the sign in the parentheses is ${d > 0 ? "+" : M}.`]], `Take ${c} to the other side and add ${d * d}: ${nb(`x² ${pm(2 * d, "x")} + ${d * d} = ${sZ(-c)} + ${d * d}`)}.`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 9), k = int(r, 1, 4), m = pick(r, [2, 3, 5, 6, 7]), n = k * k * m, c = p * p + n, b = -2 * p; if (n > 90) return undefined;
    return P(r, l, `Complete the square. ${askS(r, E0(1, b, c))}`, cs(p, -n), [[cs(-p, -n), `From ${nb(`(x ${pm(-p)})²`)}, x is ${sZ(p)} plus or minus the root.`], [su(p, n).t, `The square is ${sZ(-n)}, so the root needs i.`], [cs(p, -c), `Add ${p * p} on both sides before you take the root.`], [cs(p, -n * n), `Take the root of ${n}. It is no whole number.`], [cs(2 * p, -n), `Take half of ${sZ(b)} into the parentheses.`]], `${nb(`(x ${pm(-p)})² = ${sZ(-c)} + ${p * p} = ${sZ(-n)}`)}, so ${nb(`x ${pm(-p)} = ±${iR(n)}`)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5]), p = z(r, 1, 7), i = half(r), n = i ? int(r, 1, 7) ** 2 : pick(r, [2, 3, 5, 6, 7, 8, 10, 11, 12]), s = r() < 0.75 ? -1 : 1, c = a * (p * p - s * n), b = -2 * a * p, A = cs(p, s * n); if (!c || s > 0 && i) return undefined;
    return P(r, l, `Complete the square. ${askS(r, E0(a, b, c))}`, A, [[cs(-p, s * n), `From ${nb(`(x ${pm(-p)})²`)}, x is ${sZ(p)} plus or minus the root.`], [cs(p, -s * n), s < 0 ? `The square is ${sZ(-n)}, so the root needs i.` : `The square is ${n}. That is positive, so there is no i.`], [cs(p, s * n * a), `Divide the whole equation by ${a} first.`], [cs(a * p, s * n), `Divide the part with x by ${a}, too.`], [cs(p, s * n * n), `Take the root of ${n}.`]], `Divide by ${a}: ${E0(1, -2 * p, c / a)}. Then ${nb(`(x ${pm(-p)})² = ${sZ(-c / a)} + ${p * p} = ${sZ(s * n)}`)}.`);
  }),
  retry((r, l) => {
    const b = pick(r, [1, 3, 5, 7, 9]) * sg(r), c = int(r, 1, 25), D = b * b - 4 * c; if (D >= 0) return undefined;
    return P(r, l, `Complete the square. ${askS(r, E0(1, b, c))}`, cs(-b, D, 2), [[cs(b, D, 2), `From ${nb(`(x ${b > 0 ? "+" : M} ${abs(b)}/2)²`)}, the sign turns around.`], [su(-b, -D, 2).t, "The square is negative, so the root needs i."], [cs(-b, D), `The root of ${nb(`${-D}/4`)} is the root of ${-D}, divided by 2.`], [cs(-b, -(4 * c + b * b), 2), `Add ${nb(`${b * b}/4`)} on both sides: ${nb(`${b * b}/4 ${M} ${c}`)}.`], [cs(-b, -c * 4, 2), `Add ${nb(`${b * b}/4`)} on the right side, too.`]], `Half of ${sZ(b)}, squared, is ${nb(`${b * b}/4`)}. So ${nb(`(x ${b > 0 ? "+" : M} ${abs(b)}/2)² = ${b * b}/4 ${M} ${c} = ${sZ(D)}/4`)}. Take the root of both sides.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 5]), b = z(r, 1, 11), c = int(r, 1, 15), D = b * b - 4 * a * c; if (D >= 0 || gcd(gcd(a, abs(b)), c) > 1 || red(-D)[1] > 60) return undefined;
    return P(r, l, `Complete the square. ${askS(r, E0(a, b, c))}`, cs(-b, D, 2 * a), [[cs(b, D, 2 * a), `From ${nb(`(x ${b > 0 ? "+" : M} ${imp(abs(b) / (2 * a))})²`)}, the sign turns around.`], [su(-b, -D, 2 * a).t, "The square is negative, so the root needs i."], [cs(-b, D, 2), `Divide the whole equation by ${a} first.`], [cs(-b, D, a), `Half of ${imp(b / a)} goes into the parentheses: ${imp(b / (2 * a))}.`], [cs(-b, -(4 * a * c), 2 * a), `Add ${imp((b * b) / (4 * a * a))} on the right side, too.`]], `Divide by ${a}. Half of ${imp(b / a)} is ${imp(b / (2 * a))}, squared ${imp((b * b) / (4 * a * a))}. So ${nb(`(x ${b > 0 ? "+" : M} ${imp(abs(b) / (2 * a))})² = ${imp(D / (4 * a * a))}`)}.`);
  }),
];

// ======================= 2.6.1 solve a quadratic equation using the quadratic formula =======================
const qfm: Gen[] = [
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5, 6]), b = z(r, 2, 11), c = z(r, 1, 9), f = (x: number, s: string, y: string) => nb(`x = (${sZ(x)} ± √(${s}))/${y}`), R = `${b * b} ${pm(-4 * a * c)}`; if (b * b - 4 * a * c === 0 || abs(b) === 2) return undefined;
    return P(r, l, form(r, `Put a, b and c of ${E0(a, b, c)} into the quadratic formula. What do you get?`, `${E0(a, b, c)}. Which line is the quadratic formula with these numbers?`), f(-b, R, String(2 * a)), [[f(b, R, String(2 * a)), `The formula starts with ${M}b. Here that is ${sZ(-b)}.`], [f(-b, `${b * b} ${pm(4 * a * c)}`, String(2 * a)), `Under the root stands ${nb(`b² ${M} 4ac`)}. Here ${M}4ac is ${sZ(-4 * a * c)}.`], [f(-b, R, String(a)), `Divide by 2a = ${2 * a}.`], [f(-b, `${M}${b * b} ${pm(-4 * a * c)}`, String(2 * a)), "b² is never negative."], [f(-b, R, "2"), `Divide by 2a = ${2 * a}, not by 2.`]], `a = ${a}, b = ${sZ(b)}, c = ${sZ(c)}: ${nb(`${M}b = ${sZ(-b)}`)}, ${nb(`b² = ${b * b}`)}, ${nb(`4ac = ${sZ(4 * a * c)}`)} and ${nb(`2a = ${2 * a}`)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 5, 10, 13, 4, 8]), b = z(r, 2, 16), c = int(r, 1, 15), D = b * b - 4 * a * c, w = Math.sqrt(-D); if (D >= 0 || !isI(w) || gcd(gcd(a, abs(b)), c) > 1) return undefined;
    return P(r, l, `Use the quadratic formula. ${askS(r, E0(a, b, c))}`, qf(a, b, c), [[cs(b, D, 2 * a), `The formula starts with ${M}b.`], [su(-b, -D, 2 * a).t, `${nb(`b² ${M} 4ac = ${sZ(D)}`)} is negative, so the root needs i.`], [cs(-b, D, a), `Divide by 2a = ${2 * a}.`], [cs(-b, D), `Then divide both parts by 2a = ${2 * a}.`], [cs(-b, -D * D, 2 * a), `Take the root of ${-D}: ${w}.`]], `${nb(`b² ${M} 4ac = ${b * b} ${M} ${4 * a * c} = ${sZ(D)}`)}. Its root is ${w === 1 ? "" : w}i. ${nb(`x = (${sZ(-b)} ± ${w === 1 ? "" : w}i)/${2 * a}`)}, in simplest form.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, 4, 5]), b = z(r, 1, 9), c = int(r, 1, 9), D = b * b - 4 * a * c, [, m] = red(Math.max(1, -D)); if (D >= 0 || m === 1 || gcd(gcd(a, abs(b)), c) > 1) return undefined;
    return P(r, l, `Use the quadratic formula. ${askS(r, E0(a, b, c))}`, qf(a, b, c), [[cs(b, D, 2 * a), `The formula starts with ${M}b.`], [su(-b, -D, 2 * a).t, `${nb(`b² ${M} 4ac = ${sZ(D)}`)} is negative, so the root needs i.`], [a === 1 ? cs(-b, D) : cs(-b, D, 2), `Divide by 2a = ${2 * a}.`], [su(-b, b * b + 4 * a * c, 2 * a).t, `Under the root stands ${nb(`b² ${M} 4ac`)}, not b² + 4ac.`]], `${nb(`b² ${M} 4ac = ${b * b} ${M} ${4 * a * c} = ${sZ(D)}`)}. Its root is ${iR(-D)}. Divide by 2a = ${2 * a}.`);
  }),
  retry((r, l) => {
    const a = int(r, 1, 6), b = z(r, 1, 9), c = int(r, 1, 12), D = b * b - 4 * a * c; if (D >= 0 || gcd(gcd(a, abs(b)), c) > 1 || red(-D)[1] > 60) return undefined; const e = half(r) ? nb(`${ld(a)}x² = ${lin(-b, -c)}`) : nb(`${ld(a)}x² + ${c} = ${ld(-b)}x`);
    return P(r, l, askS(r, e), qf(a, b, c), [[cs(b, D, 2 * a), `Bring everything to one side first: ${E0(a, b, c)}. So b = ${sZ(b)}.`], [su(-b, -D, 2 * a).t, `${nb(`b² ${M} 4ac = ${sZ(D)}`)} is negative, so the root needs i.`], [su(-b, b * b + 4 * a * c, 2 * a).t, `With everything on one side, c is ${c}, not ${sZ(-c)}.`], [cs(-b, D, a === 1 ? 1 : 2), `Divide by 2a = ${2 * a}.`]], `Everything on one side: ${E0(a, b, c)}. ${nb(`b² ${M} 4ac = ${b * b} ${M} ${4 * a * c} = ${sZ(D)}`)}, and its root is ${iR(-D)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5, 6]), b = z(r, 1, 15), c = z(r, 1, 15), w = half(r), A = w ? -b / a : c / a; if (abs(b) === abs(c) || abs(b) === a) return undefined;
    return N(r, l, `Do not solve the equation ${E0(a, b, c)}. ${form(r, `What is the ${w ? "sum" : "product"} of its two solutions?`, `Find the ${w ? "sum" : "product"} of its two solutions.`)}`, A, [[-A, w ? `The sum is ${M}b/a, with a minus sign.` : "The product is c/a, without a minus sign."], [w ? c / a : -b / a, `That is the ${w ? "product" : "sum"} of the solutions.`], [A / 2, w ? "Each solution is divided by 2a, but there are two of them." : "The product is c/a."], [A * a, `Divide by a = ${a}, too.`], [w ? -a / b : a / c, `Divide by a = ${a}, not the other way around.`]], w ? `In the formula, the two roots add up to 0. What is left is ${nb(`${M}2b/(2a) = ${M}b/a`)}: ${nb(`${sZ(-b)} ÷ ${a} = ${imp(A)}`)}.` : `For solutions p and q, ${nb("a(x − p)(x − q)")} ends with a × p × q. So p × q = c/a: ${nb(`${sZ(c)} ÷ ${a} = ${imp(A)}`)}.`, { int: false });
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, 4]), b = z(r, 1, 9), c = int(r, 1, 9), D = b * b - 4 * a * c; if (D >= 0 || gcd(gcd(a, abs(b)), c) > 1) return undefined;
    return P(r, l, form(r, `Which equation has the solutions ${qf(a, b, c)}?`, `${qf(a, b, c)} are the solutions of an equation. Which one is it?`), E0(a, b, c), [[E0(a, -b, c), `The formula starts with ${M}b. Look at the sign.`], [E0(a, b, -c), `With this c, ${nb(`b² ${M} 4ac`)} is positive, and there is no i.`], [E0(c === a ? a + 1 : c, b, c === a ? c + 1 : a), "a stands in the denominator. Here a and c have changed places."], [E0(a, b, c + 1), `Here ${nb(`b² ${M} 4ac`)} would be ${sZ(D - 4 * a)}.`]], `${nb(`b² ${M} 4ac = ${b * b} ${M} ${4 * a * c} = ${sZ(D)}`)}, ${nb(`${M}b = ${sZ(-b)}`)} and ${nb(`2a = ${2 * a}`)} give these solutions.`);
  }),
];

// ======================= 2.6.2 using the discriminant (Metric and US) =======================
const DI = nb(`b² ${M} 4ac`), KIND = ["Two real solutions, both rational", "Two real solutions, both irrational", "One real solution", "Two solutions with i"];
const me = () => u("meters", "feet"), gv = () => u(5, 16);
/** a throw: height(t) = −g t² + v t + c with its greatest height a whole number */
const ball = (r: Rnd) => { const g = gv(), p = int(r, 1, 3), v = 2 * g * p, c = int(r, 1, u(9, 20)), H = c + g * p * p; return { g, p, v, c, H, t: nb(`h(t) = ${M}${g}t² + ${v}t + ${c}`) }; };
const thr = (r: Rnd) => pick(r, ["A ball is thrown up", "A player throws a ball up", "A toy rocket flies up"]);
const di: Gen[] = [
  retry((r, l) => {
    const a = z(r, 1, 6), b = z(r, 1, 14), c = z(r, 1, 12), D = b * b - 4 * a * c, w = Math.sqrt(Math.max(D, 0)), k = D < 0 ? 3 : D === 0 ? 2 : isI(w) ? 0 : 1, want = int(r, 0, 3); if (k !== want) return undefined; const T = [`For rational solutions, ${DI} must be a square such as 25.`, `For irrational solutions, ${DI} must be positive and no square.`, `For one solution, ${DI} must be 0.`, `For solutions with i, ${DI} must be negative.`];
    return P(r, l, form(r, `What kind of solutions does ${E0(a, b, c)} have?`, `Use the discriminant of ${E0(a, b, c)}. What kind of solutions are there?`), KIND[k], KIND.map((t, j): [string, string] => [t, `${T[j]} Here it is ${sZ(D)}.`]).filter((_, j) => j !== k), `${nb(`${DI} = ${b * b} ${pm(-4 * a * c)} = ${sZ(D)}`)}. That is ${["positive and a square", "positive, but no square", "0", "negative"][k]}.`);
  }),
  retry((r, l) => {
    const a = int(r, 1, 6), b = z(r, 1, 11), c = z(r, 1, 9), D = b * b - 4 * a * c, e = nb(`${ld(a)}x² = ${lin(-b, -c)}`); if (!D) return undefined;
    return N(r, l, form(r, `What is the discriminant of ${e}?`, `Bring ${e} to the form ${nb("ax² + bx + c = 0")} with a = ${a}. What is its discriminant?`), D, [[b * b + 4 * a * c, `With everything on one side, c is ${sZ(c)}.`], [-b * b - 4 * a * c, "b² is never negative."], [b * b - a * c, "Multiply ac by 4."], [-4 * a * c, `Add b² = ${b * b}, too.`], [2 * b - 4 * a * c, `b² is ${nb(`${pZ(b)} ${X} ${pZ(b)}`)}, not twice b.`]], `${E0(a, b, c)}. ${nb(`${DI} = ${b * b} ${M} 4 ${X} ${a} ${X} ${pZ(c)} = ${sZ(D)}`)}.`, { int: true });
  }),
  retry((r, l) => {
    const a = pick(r, [1, 1, 2, 3, 4, 5]), b = 2 * z(r, 1, 9), k = (b * b) / (4 * a), no = half(r); if (!isI(k)) return undefined; const e = nb(`${ld(a)}x² ${pm(b, "x")} + k = 0`), t = (s: string, n: number) => nb(`k ${s} ${sZ(n)}`);
    return P(r, l, form(r, `For which k does ${e} have ${no ? "no real solution" : "two real solutions"}?`, `${e} has ${no ? "no real solution" : "two different real solutions"}. What is true for k?`), t(no ? ">" : "<", k), [[t(no ? "<" : ">", k), no ? `For k less than ${sZ(k)}, the discriminant is positive.` : `For k greater than ${sZ(k)}, the discriminant is negative.`], [t(no ? ">" : "<", -k), `${nb(`${b * b} ${M} ${4 * a}k`)}: look at the sign.`], [t(no ? "≥" : "≤", k), `For k = ${sZ(k)}, the discriminant is 0, and there is one solution.`], [t(no ? ">" : "<", b * b), `Divide by ${4 * a}, too.`]], `The discriminant is ${nb(`${b * b} ${M} ${4 * a}k`)}. It is ${no ? "negative" : "positive"} for ${t(no ? ">" : "<", k)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 1, 4, 9]), d = int(r, 1, 9), q = Math.sqrt(a) * d, K = 2 * q, e = nb(`${ld(a)}x² + kx + ${d * d} = 0`), no = half(r), A = no ? iv(-K, true, K, true) : two2(-K, true, K, true); if (a * d * d === 1) return undefined;
    return P(r, l, form(r, `For which real k does ${e} have two ${no ? "solutions with i" : "different real solutions"}?`, `${e} has two ${no ? "solutions with i" : "different real solutions"}. What is true for the real number k?`), A, [[no ? two2(-K, true, K, true) : iv(-K, true, K, true), `There the discriminant is ${no ? "positive" : "negative"}.`], [no ? iv(-INF, true, K, true) : iv(K, true, INF, true), no ? `A number such as ${sZ(-K - 1)} has a great square, too.` : `k can be negative, too: its square is positive.`], [no ? iv(-K * K, true, K * K, true) : two2(-K * K, true, K * K, true), `k² is compared with ${sZ(K * K)}. Take the root.`], [no ? iv(-q, true, q, true) : two2(-q, true, q, true), `${nb(`4ac = ${4 * a * d * d}`)}, and its root is ${K}.`]], `The discriminant is ${nb(`k² ${M} ${sZ(K * K)}`)}. It is ${no ? "negative" : "positive"} ${no ? "between" : "outside of"} its zeros ${sZ(-K)} and ${K}.`);
  }),
  retry((r, l) => {
    const { g, c, v, H, t } = ball(r), x = [1, 2, 3, 4, 5].map((i) => H - i * u(1, 3)).filter((y) => y > c), up = H + int(r, 1, u(4, 9)); if (x.length < 3) return undefined; const T = (n: number) => `${n} ${me()}`, D = (h: number) => v * v - 4 * g * (h - c);
    return P(r, l, `${thr(r)}. After t seconds, its height in ${me()} is ${t}. ${form(r, "Which of these heights does it not reach?", "One of these heights is too high for it. Which one?")}`, T(up), x.map((y): [string, string] => [T(y), `For this height, the discriminant is ${sZ(D(y))}. That is positive, so it gets there.`]), `${nb(`${M}${g}t² + ${v}t + ${c} = ${up}`)} gives ${nb(`${M}${g}t² + ${v}t ${M} ${up - c} = 0`)}. Its discriminant is ${nb(`${sZ(v * v)} ${M} ${sZ(4 * g * (up - c))} = ${sZ(D(up))}`)}, so there is no real solution.`);
  }),
  retry((r, l) => {
    if (half(r)) {
      const b = 2 * z(r, 1, 6), c = pick(r, [1, 2, 3, 4, 9]), K = (b * b) / (4 * c); if (!isI(K)) return undefined; const e = nb(`kx² ${pm(b, "x")} + ${c} = 0`);
      return P(r, l, form(r, `For which k does ${e} have two different real solutions?`, `${e} has two different real solutions. What is true for k?`), `${nb(`k < ${K}`)}, but not ${nb("k = 0")}`, [[nb(`k < ${K}`), "For k = 0, this is no quadratic equation. Then it has only one solution."], [nb(`k > ${K}`), `For k greater than ${K}, the discriminant is negative.`], [nb(`0 < k < ${K}`), "k can be negative, too. Then the discriminant is positive."], [nb(`k ≤ ${K}`), `For k = ${K}, there is only one solution.`]], `The discriminant is ${nb(`${b * b} ${M} ${4 * c}k`)}. It is positive for ${nb(`k < ${K}`)}. And k = 0 would leave no x².`);
    }
    const { g, p, v, c, H, t } = ball(r);
    return N(r, l, `${thr(r)}. After t seconds, its height in ${me()} is ${t}. For one height H, the equation h(t) = H has exactly one solution. ${form(r, "What is H?", "Find H.")}`, H, [[H - c, `The start height ${c} must be added, too.`], [c, "At this height, the ball is twice: at the start and on its way down."], [p, "That is the time. Put it into the rule."], [v, "That is only the number in front of t."], [c + v * p, `Take away ${nb(`${g} ${X} ${p * p}`)}, too.`], [c + 2 * g * p * p - g, "Set the discriminant equal to 0."]], `The discriminant of ${nb(`${M}${g}t² + ${v}t + ${c} ${M} H = 0`)} must be 0: ${nb(`${sZ(v * v)} + ${4 * g}(${c} ${M} H) = 0`)}. So H = ${H}, the greatest height.`, { f: (n) => `${imp(n)} ${me()}`, int: true, below: false });
  }),
];

// ======================= 2.7.1 solve a linear-quadratic system of equations: lines and parabolas =======================
const PP = (a: XY, b: XY) => (a[0] < b[0] ? `${pt(a)} and ${pt(b)}` : `${pt(b)} and ${pt(a)}`), yy = (e: string) => nb(`y = ${e}`), AB = (a: string, b: string) => `\nA: ${yy(a)}\nB: ${yy(b)}\n`;
const lq: Gen[] = [
  retry((r, l) => {
    const a = pick(r, [1, 2, -1, -2, 3]), p = z(r, 1, 5), q = z(r, 1, 6), m = z(r, 1, 5), n = z(r, 1, 9); if (abs(p) === abs(q)) return undefined; const b = -a * (p + q) + m, c = a * p * q + n, f = (x: number) => m * x + n, A: XY = [p, f(p)], B: XY = [q, f(q)]; if (!b || !c || A[1] === B[1]) return undefined;
    return P(r, l, `Here are a parabola and a line.${AB(ST(a, b, c), lin(m, n))}${form(r, "At which points do they meet?", "Which points lie on both?")}`, PP(A, B), [[PP([-p, f(-p)], [-q, f(-q)]), "Look at the signs when you factor."], [PP([p, B[1]], [q, A[1]]), "Each x has its own y. The two heights have changed places."], [PP([p, 0], [q, 0]), "Put x into the line to find y. It is not 0."], [PP([p, m * p], [q, m * q]), `Put x into ${yy(lin(m, n))}, with the ${sZ(n)}, too.`]], `Both right sides are equal: ${E0(a, -a * (p + q), a * p * q)}. So x = ${sZ(Math.min(p, q))} or x = ${sZ(Math.max(p, q))}. The line gives the heights.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, -1, -2]), m = z(r, 1, 6), n = z(r, 1, 9), B = z(r, 1, 7), k = int(r, 0, 2), C0 = k === 1 ? (B * B) / (4 * a) : int(r, -9, 9), D = B * B - 4 * a * C0; if (!isI(C0) || !C0 || Math.sign(D) + 1 !== k || !(B + m) || !(C0 + n)) return undefined;
    return P(r, l, `Here are a parabola and a line.${AB(ST(a, B + m, C0 + n), lin(m, n))}${form(r, "At how many points do they meet?", "How many points do they have in common?")}`, String(k), ["0", "1", "2", "3"].filter((t) => t !== String(k)).map((t): [string, string] => [t, t === "3" ? "A line meets a parabola at most twice." : `The discriminant of ${E0(a, B, C0)} is ${sZ(D)}.`]), `Both right sides are equal: ${E0(a, B, C0)}. Its discriminant is ${sZ(D)}, so there ${k === 0 ? "is no real solution" : k === 1 ? "is one solution" : "are two real solutions"}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, -1]), d = pick(r, [-1, -2, 1, 2]), k = a - d, p = z(r, 1, 6), q = z(r, 1, 6), b2 = z(r, 1, 6), c2 = z(r, 1, 9), b = b2 - d * (p + q), c = c2 + d * p * q; if (!k || abs(p) === abs(q) || !b || !c) return undefined;
    return P(r, l, `Here are two parabolas.${AB(ST(a, b, c), ST(k, b2, c2))}${form(r, "At which x do they meet?", "Which x-values do their common points have?")}`, sl(p, q).t, [[sl(-p, -q).t, "Look at the signs when you factor."], [sl(p, -q).t, `Put x = ${sZ(-q)} into both rules. The heights are different.`], [sl(-p, q).t, `Put x = ${sZ(-p)} into both rules. The heights are different.`], [sl(p).t, "The second factor can be 0, too."]], `Both right sides are equal: ${E0(d, -d * (p + q), d * p * q)}. That is ${nb(`${FT(d, p, q)} = 0`)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3]), B = z(r, 1, 7), C0 = z(r, 1, 9), D = B * B - 4 * a * C0, m = z(r, 1, 6), n = z(r, 1, 9), w = Math.sqrt(Math.max(D, 0)); if (D <= 0 || isI(w) && a === 1 || gcd(gcd(a, abs(B)), abs(C0)) > 1 || !(B + m) || !(C0 + n)) return undefined;
    return P(r, l, `Here are a parabola and a line.${AB(ST(a, B + m, C0 + n), lin(m, n))}${form(r, "At which x do they meet?", "Which x-values do their common points have?")}`, qf(a, B, C0), [[qf(a, -B, C0), `The formula starts with ${M}b.`], [qf(a, B, -C0), `Look at the signs: the equation is ${E0(a, B, C0)}.`], [cs(-B, D, a), `Divide by 2a = ${2 * a}.`], [qf(a, B + m, C0 + n), `Those are the zeros of the parabola. Take ${lin(m, n)} away first.`]], `Both right sides are equal: ${E0(a, B, C0)}. ${nb(`${DI} = ${D}`)}. Then use the quadratic formula.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, -1, -2]), B = 2 * z(r, 1, 4) * (abs(a) === 2 ? 2 : 1), m = z(r, 1, 6), c = z(r, 1, 12), K = c - (B * B) / (4 * a), b = B + m, no = half(r), lt = (a > 0) === no; if (!b || !K || K === c) return undefined; const t = (s: string, n: number) => nb(`k ${s} ${sZ(n)}`), s = lt ? "<" : ">";
    return P(r, l, `Here are a parabola and a line.${AB(ST(a, b, c), `${ld(m)}x + k`)}${no ? form(r, "For which k do they have no point in common?", "They never meet. What is true for k?") : form(r, "For which k do they meet at two points?", "They meet at two points. What is true for k?")}`, t(s, K), [[t(lt ? ">" : "<", K), no ? "There the line cuts the parabola twice." : "There the line does not meet the parabola."], [t(s, c), `${sZ(c)} is the height of the parabola on the y-axis. Use the discriminant.`], [t(`${s === "<" ? "≤" : "≥"}`, K), `For k = ${sZ(K)}, the line touches the parabola at one point.`], [t(s, c + (B * B) / (4 * a)), "Look at the signs when you solve for k."]], `Both right sides are equal: ${nb(`${ST(a, B, c)} ${M} k = 0`)}. The discriminant ${nb(`${B * B} ${M} ${sZ(4 * a).replace(M, "(−")}${a < 0 ? ")" : ""}(${sZ(c)} ${M} k)`)} is ${no ? "negative" : "positive"} for ${t(s, K)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, -1, -2]), p = z(r, 1, 7), q = p + int(r, 2, 9), m = z(r, 1, 6), n = z(r, 1, 9), b = -a * (p + q) + m, c = a * p * q + n, ab = half(r), inn = (a > 0) !== ab; if (!q || p === -q || !b || !c) return undefined; const I = iv(p, true, q, true), O = two2(p, true, q, true);
    return P(r, l, `Here are a parabola and a line.${AB(ST(a, b, c), lin(m, n))}${form(r, `For which x is the parabola ${ab ? "above" : "below"} the line?`, `Where does the graph of A lie ${ab ? "above" : "below"} the line?`)}`, inn ? I : O, [[inn ? O : I, `There the parabola is ${ab ? "below" : "above"} the line.`], [inn ? iv(-q, true, -p, true) : two2(-q, true, -p, true), "Look at the signs when you factor."], [inn ? iv(-INF, true, q, true) : iv(q, true, INF, true), "The line cuts the parabola twice. Look at both sides."], [inn ? iv(p, false, q, false) : two2(p, false, q, false), "At the two common points, the heights are equal."]], `They meet where ${E0(a, -a * (p + q), a * p * q)}: at x = ${sZ(p)} and x = ${sZ(q)}. The parabola opens ${a > 0 ? "up" : "down"}, so it is ${inn ? (ab ? "above" : "below") : ab ? "above" : "below"} the line ${inn ? "between" : "outside of"} them.`);
  }),
];

export const QB = { sr, ca, cm, cd, cj, csq, sc, qfm, di, lq };
