// Algebra 1 Topic 6: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra06.ts works every answer out again.
import { int, pick } from "../gk";
import type { Question } from "../course";
import { abs, fT, lin, type Maker, nb2, pm, pZ, sZ, whole, xn, xr } from "./build";
import { D, ex, gcd, half, M, type R, re, u, X, z } from "./shared";
import { curves, tab } from "./pics";

const SI = { int: true, below: true } as const, IN = { int: true } as const, WR = "The number is right, but its sign is wrong.";
const mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
/** x^(2/3), x³, x */
const pw = (b: string, [n, d]: R): string => { const g = gcd(abs(n), d) || 1; return d / g > 1 ? `${b}^(${fT([n, d])})` : n / g === 1 ? b : `${b}${ex(n / g)}`; };
const pl = ([a, b]: R, [c, d]: R): R => [a * d + b * c, b * d], mi = (a: R, [c, d]: R): R => pl(a, [-c, d]), ti = ([a, b]: R, [c, d]: R): R => [a * c, b * d], ov = ([a, b]: R, [c, d]: R): R => (c < 0 ? [-a * d, -b * c] : [a * d, b * c]), dn = ([n, d]: R) => d / (gcd(abs(n), d) || 1), F = fT;
/** a fraction in simplest form that is no whole number */
const fr = (r: () => number, ds: number[], hi = 2): R => { for (;;) { const d = pick(r, ds), n = int(r, 1, hi * d); if (gcd(n, d) === 1) return [n, d]; } };
const gw = (b: number) => (b < 1 ? `1/${Math.round(1 / b)}` : sZ(b)), eB = (a: number, b: number, v = "x") => `${a === 1 ? "" : `${sZ(a)} ${X} `}${b < 1 && !whole(1 / b) ? "" : ""}${b < 1 ? `(${gw(b)})` : sZ(b)}^(${v})`;

/** 6.1.1: two powers of one unknown number */
const cre: Maker = mk((r) => {
  const c = pick(r, [2, 3, 4, 5, 6, 7, 10]), k = int(r, 2, 5), p = int(r, 1, 7), s = int(r, 1, 7), V = c ** p, w = c ** s; if (p === s || gcd(p, k) > 1 || gcd(s, k) > 1 || V < 4 || V > 2500 || w > 2500 || c ** k > 100000) return undefined;
  return xn(r, `n is a positive number, and ${pw("n", [p, k])} = ${sZ(V)}. What is ${pw("n", [s, k])}?`, w, [
    [c ** k, `That is n.`], [c, `That is the ${k === 2 ? "square" : k === 3 ? "cube" : `${k}th`} root of n. Raise it to the power ${s}, too.`], [(V * s) / p, "The value does not grow like the exponent. Find the root of n first."], [c * s, `Raise ${c} to the power ${s}. Do not multiply by ${s}.`], [V * s, `Do not multiply the value by ${s}.`], [c ** (s + 1), `That is one factor ${c} too many.`], [c ** (s - 1), `That is one factor ${c} too few.`],
  ], `${pw("n", [p, k])} is the ${k === 2 ? "square" : k === 3 ? "cube" : `${k}th`} root of n${p > 1 ? `, raised to the power ${p}` : ""}. ${p > 1 ? `${sZ(V)} = ${c}${ex(p)}, so this root is ${c}.` : `So this root is ${c}.`} Then ${pw("n", [s, k])} = ${s > 1 ? `${c}${ex(s)} = ` : ""}${sZ(w)}.`, IN);
});
/** 6.1.2: three different bases */
const seqn: Maker = mk((r) => {
  const c = pick(r, [2, 3, 5]), T = c === 2 ? 5 : c === 3 ? 4 : 3, i = int(r, 1, T), k = int(r, 1, T), j = int(r, 1, T + 1), a = z(r, 1, 7), x = (j - i * a) / (i - k); if (i === k || !whole(x) || !x || abs(x) > 20 || i === 1 && k === 1) return undefined; const B = (n: number) => sZ(c ** n);
  return xn(r, `Solve ${B(i)}^(${lin(1, a)}) = ${B(j)} ${X} ${B(k)}^(x). What is x?`, x, [
    [(j - a) / (i - k), `Multiply the whole exponent, also the ${abs(a)}, by ${i}.`], [-x, WR], [(j + i * a) / (i - k), `Watch the sign when ${sZ(i * a)} goes to the other side.`], [-i * a / (i - k), `${B(j)} is a power of ${c}, too. Its exponent ${j} is missing.`], [(j * 1 - i * a) / (i + k), `Bring the x to one side: ${sZ(i)}x ${M} ${sZ(k)}x.`], [j - a, "The bases are different, so first write all of them with the same base."], [x + 1, "Put it into the equation: the two sides are not equal."], [x - 1, "Put it into the equation: the two sides are not equal."],
  ], `Everything is a power of ${c}: ${nb2(`${lin(i, i * a)} = ${j} + ${k === 1 ? "" : k}x`)}. On the right, the exponents are added. So ${i - k === 1 ? "" : `${nb2(`${lin(i - k, 0)} = ${sZ(j - i * a)}`)}, and `}x = ${sZ(x)}.`, SI);
});
/** 6.1.3: the same factor twice, beside a root */
const mrx: Maker = mk((r) => {
  const n = pick(r, [2, 3, 4, 5]), p = int(r, 1, 4), s = int(r, 1, 4), v = pick(r, ["x", "a", "y"]); if (gcd(n, p) > 1 || n === p) return undefined; const q: R = [p, n], t: R = mi([s, 1], q), a = ov(t, [2, 1]); if (!a[0]) return undefined;
  const root = `${n === 2 ? "√" : n === 3 ? "∛" : `${ex(n)}√`}${p > 1 ? `(${v}${ex(p)})` : v}`;
  return xr(r, `${root} ${X} ${v}^(k) ${X} ${v}^(k) = ${pw(v, [s, 1])}. What is k?`, a, [
    [t, "That is k + k. The factor stands there two times, so divide by 2."], [ov(mi([s, 1], [n, p]), [2, 1]), `The number at the root goes under the line: ${root} = ${pw(v, q)}.`], [ov(pl([s, 1], q), [2, 1]), `Subtract ${F(q)}. Do not add it.`], [mi([s, 1], ti(q, [2, 1])), "Each step has its own order: first subtract, then divide by 2."], [ti(t, [2, 1]), "Divide by 2 at the end. Do not multiply."], [ov(mi([s, 1], [p, 1]), [2, 1]), "The root is missing in the exponent."],
  ], `${root} = ${pw(v, q)}. Add the exponents: ${nb2(`${F(q)} + 2k = ${s}`)}. So ${nb2(`2k = ${F(t)}`)}, and k = ${F(a)}.`);
});
/** 6.1.4: one base behind two numbers */
const drx: Maker = mk((r) => {
  const c = pick(r, [2, 3, 5, 10]), n = int(r, 2, c === 2 ? 6 : c === 10 ? 3 : 4), m = int(r, 1, c === 2 ? 7 : 4), e = fr(r, [2, 3, 4, 5], 1), N = c ** n, V = c ** m; if (m === n) return undefined; const a = pl([m, n], e);
  return xr(r, `${sZ(N)}^(k) ${D} ${sZ(N)}^(${F(e)}) = ${sZ(V)}. What is k?`, a, [
    [pl([m, 1], e), `${sZ(N)} is ${c}${ex(n)}, not ${c}. So the exponent for ${sZ(V)} is ${F([m, n])}.`], [[m, n], `That is the difference of the two exponents. Add ${F(e)}.`], [mi([m, n], e), `k ${M} ${F(e)} is known. So add ${F(e)}, do not subtract it.`], [pl([n, m], e), `${F([n, m])} is turned upside down: ${sZ(N)}^(${F([m, n])}) = ${sZ(V)}.`], [ti([m, n], e), "For a division, the exponents are subtracted, not divided."], [m > n ? pl([m - n, 1], e) : pl([n - m, 1], e), `${sZ(V)} is a power of ${sZ(N)} with the exponent ${F([m, n])}.`],
  ], `The exponents are subtracted: ${nb2(`${sZ(N)}^(k ${M} ${F(e)}) = ${sZ(V)}`)}. With the base ${c}: ${sZ(N)} = ${c}${ex(n)}${m === 1 ? "" : ` and ${sZ(V)} = ${c}${ex(m)}`}, so ${nb2(`k ${M} ${F(e)} = ${F([m, n])}`)}. And ${nb2(`k = ${F([m, n])} + ${F(e)} = ${F(a)}`)}.`);
});
/** 6.1.5: a number and an exponent are missing inside */
const prx: Maker = mk((r) => {
  const c = int(r, 2, 10), q = pick(r, [2, 3, 4]), p = pick(r, [1, 2, 3, 5]), m = z(r, 1, 9), k = c ** q, V = c ** p, E = (m * p) / q, v = pick(r, ["x", "a", "y"]); if (gcd(p, q) > 1 || !whole(E) || V > 2000 || k > 2000 || E === 1 || m === 1) return undefined;
  return xn(r, `k is positive, and (k${v}^(m))^(${p}/${q}) = ${sZ(V)}${v}${ex(E)}. What is k + m?`, k + m, [
    [k, "That is only k."], [V + m, `The exponent ${p}/${q} belongs to k, too. So k is not ${sZ(V)}.`], [k + E, `The exponents are multiplied: m ${X} ${p}/${q} = ${sZ(E)}.`], [c + m, `${c} is the ${q === 2 ? "square" : q === 3 ? "cube" : "4th"} root of k.`], [k - m, "That is k minus m."], [(V * q) / p + m, `To get ${sZ(V)}, k is not multiplied by ${p}/${q}. Take a root${p > 1 ? " and a power" : ""}.`], [k + m + 1, "Put your k and m into the left side and test them."],
  ], `The outer exponent belongs to both parts. For ${v}: ${nb2(`m ${X} ${p}/${q} = ${sZ(E)}`)}, so m = ${sZ(m)}. For the number: ${p > 1 ? `${sZ(V)} = ${c}${ex(p)}, so the ${q === 2 ? "square" : q === 3 ? "cube" : "4th"} root of k is ${c}` : `the ${q === 2 ? "square" : q === 3 ? "cube" : "4th"} root of k is ${c}`}, and k = ${c}${ex(q)} = ${sZ(k)}. So ${nb2(`k + m = ${sZ(k)} + ${pZ(m)} = ${sZ(k + m)}`)}.`, SI);
});
/** 6.1.6: an unknown outer exponent */
const sim: Maker = mk((r) => {
  const v = pick(r, ["x", "a", "y"]), a = fr(r, [2, 3, 4, 5], 1), c = fr(r, [2, 3, 4, 6], 1), e = fr(r, [2, 3, 4, 6], 3), dv = half(r), m = dv ? pl(e, c) : mi(e, c), k = ov(m, a); if (!k[0] || dn(k) > 12 || dn(m) > 6) return undefined;
  return xr(r, `(${pw(v, a)})^(k) ${dv ? D : X} ${pw(v, c)} = ${pw(v, e)}. What is k?`, k, [
    [m, `That is the exponent of (${pw(v, a)})^(k). Divide it by ${F(a)}.`], [ov(dv ? mi(e, c) : pl(e, c), a), `For a ${dv ? "division, the exponent is subtracted. So add" : "multiplication, the exponent is added. So subtract"} ${F(c)} on the other side.`], [mi(m, a), `In a power of a power, the exponents are multiplied. So divide by ${F(a)}, do not subtract it.`], [ti(m, a), `k ${X} ${F(a)} is known. So divide by ${F(a)}, do not multiply.`], [ov(a, m), "That is turned upside down."], [ov(e, a), `The part with ${pw(v, c)} is missing.`], [ov(ti(e, c), a), "Exponents are added or subtracted here, not multiplied."],
  ], `The exponents: ${nb2(`${F(a)} ${X} k ${dv ? M : "+"} ${F(c)} = ${F(e)}`)}. So ${nb2(`${F(a)} ${X} k = ${F(m)}`)}, and ${nb2(`k = ${F(m)} ${D} ${F(a)} = ${F(k)}`)}.`);
});
/** 6.2.1: two points, and then to the left */
const gex: Maker = mk((r) => {
  const c = pick(r, [2, 3, 4, 5]), up = half(r), a0 = int(r, 1, 9), n = pick(r, [2, 3]), m = int(r, 1, 3), A = a0 * c ** n * (half(r) ? 1 : -1), P2 = A / c ** n, t = up ? n + m : -m, w = up ? P2 * c ** (n + m) : A * c ** m, S = up ? P2 : A, E = up ? A : P2; if (abs(w) > 9000) return undefined;
  return xn(r, `The graph of ${nb2("f(x) = a × b^(x)")} with b > 0 goes through ${nb2(`(0, ${sZ(S)})`)} and ${nb2(`(${n}, ${sZ(E)})`)}. What is f(${sZ(t)})?`, w, [
    [up ? E + (m * (E - S)) / n : S - (m * (E - S)) / n, "The height is multiplied in each step. It does not change by the same number."], [up ? E * c ** (m * n) : S * c ** (m * n), `${c ** n} is the factor for ${n} steps. Find the factor for one step.`], [up ? E * c * m : S * c * m, `That is not a power: ${m} steps mean ${m} factors.`], [up ? S * c ** m : A / c ** m, up ? `Count the steps from x = 0: ${n + m}.` : "To the left, each step divides by b."], [-w, `All values have the same sign as f(0) = ${sZ(S)}.`], [w * c, "That is one step too many."], [w / c, "That is one step too few."],
  ], `From x = 0 to x = ${n}, the height is multiplied by ${up ? sZ(c ** n) : `1/${sZ(c ** n)}`}, so one step to the right multiplies it by ${up ? c : `1/${c}`}. ${up ? `From x = ${n} to x = ${t}, ${m === 1 ? "there is 1 more step" : `there are ${m} more steps`}: ${sZ(E)} ${X} ${m === 1 ? c : `${c}${ex(m)}`}` : `To the left, each step multiplies it by ${c}: ${sZ(S)} ${X} ${m === 1 ? c : `${c}${ex(m)}`}`} = ${sZ(w)}.`, SI);
});
/** 6.2.2: a table with unequal steps */
const wlt: Maker = mk((r) => {
  const c = pick(r, [2, 3, 4, 5]), d = pick(r, [2, 3]), m = int(r, 1, 4), dw = half(r), a = int(r, 1, 9), p = int(r, 0, 3), L = a * c ** (d + m); if (m === d || L > 9000) return undefined; const v = dw ? [L, L / c ** d, a] : [a, a * c ** d, L], w = v[2];
  return xn(r, `f is exponential. Which number is missing in the table?`, w, [
    [v[1] + ((v[1] - v[0]) * m) / d, "That adds the same number in each step. Here each step multiplies."], [dw ? v[1] / c ** d : v[1] * c ** d, `Look at the x-values: the last step goes ${m} further, not ${d}.`], [dw ? v[1] / c : v[1] * c, `${m} steps mean ${m} factors, not one.`], [dw ? w * c : w / c, "That is one step too few."], [dw ? w / c : w * c, "That is one step too many."], [v[1] * c * m, `${m} equal factors make a power, not a product with ${m}.`], [v[1] + w, "Multiply the last value by the factor. Do not add it again."],
  ], `From x = ${p} to x = ${p + d}, the value is ${dw ? "divided" : "multiplied"} by ${sZ(c ** d)} = ${c}${ex(d)}. So one step ${dw ? "divides" : "multiplies"} by ${c}. From x = ${p + d} to x = ${p + d + m}, ${m === 1 ? "there is 1 step" : `there are ${m} steps`}: ${sZ(v[1])} ${dw ? D : X} ${m === 1 ? c : `${c}${ex(m)}`} = ${sZ(w)}.`, { ...IN, pic: tab([p, p + d, p + d + m], [sZ(v[0]), sZ(v[1]), "?"], ["x", "f(x)"]) });
});
/** 6.2.3: read the rule, then build a new function with it */
const mat: Maker = mk((r) => {
  const a = pick(r, [1, 2, 3, 4, 5]), b = pick(r, [2, 3, 4]), sy = pick(r, [1, 2, 4, 5, 10]), hi = a * b > 8 * sy ? 0 : 8 * sy, t = int(r, 2, 5), m = int(r, 1, 3), w = a * b ** (t + m) - a * b ** t; if (!hi || a % sy || (a * b) % sy || a * b < 2 * sy || w > 5000) return undefined;
  return xn(r, `The graph shows an exponential function f. What is f(${t + m}) ${M} f(${t})?`, w, [
    [a * b ** (t + m), `That is f(${t + m}). Subtract f(${t}).`], [a * b ** t, `That is f(${t}).`], [a * b ** m, "The difference of two powers is not the power of the difference."], [a * m * (b - 1) * b, "The height is multiplied in each step. It does not grow by the same number."], [b ** (t + m) - b ** t, `At x = 0, the height is ${a}, not 1.`], [a * b ** (t + m) + a * b ** t, "That is the sum. Subtract the two values."], [a * b ** (t + m - 1) - a * b ** (t - 1), `Count the steps from x = 0. f(${t}) is ${a === 1 ? "" : `${a} ${X} `}${b}${ex(t)}.`],
  ], `The graph goes through ${nb2(`(0, ${a})`)} and ${nb2(`(1, ${a * b})`)}, so f(x) = ${eB(a, b)}. Then f(${t + m}) = ${sZ(a * b ** (t + m))} and f(${t}) = ${sZ(a * b ** t)}. The difference is ${sZ(w)}.`, { ...IN, pic: curves([(x) => a * b ** x], [-3, 3], [0, hi], { ...(sy > 1 ? { sy } : {}), pts: [[0, a], [1, a * b]] }) });
});
/** 6.2.4: a line and a curve through the same two points */
const cle: Maker = mk((r) => {
  const a = int(r, 1, 9), b = pick(r, [2, 3, 4, 5]), n = pick(r, [2, 3]), t = n + int(r, 1, 2), E = a * b ** n, s = (E - a) / n, f = a + s * t, g = a * b ** t, w = g - f; if (!whole(s) || g > 9000) return undefined;
  return xn(r, `f is linear and g is exponential. ${nb2(`f(0) = g(0) = ${a}`)}, and ${nb2(`f(${n}) = g(${n}) = ${sZ(E)}`)}. How much greater is g(${t}) than f(${t})?`, w, [
    [g, `That is g(${t}). Subtract f(${t}).`], [f, `That is f(${t}).`], [g - E, `f goes on growing, too. f(${t}) is more than ${sZ(E)}.`], [E * (b ** n) ** (t - n) - f, `${sZ(b ** n)} is the factor for ${n} steps. Find the factor for one step.`], [g - (E + (E - a) * (t - n)), `${sZ(E - a)} is the change in ${n} steps. Find the change for one step.`], [g + f, "That is the sum. Subtract the two values."], [0, `They are equal for x = 0 and x = ${n} only.`],
  ], `f grows by ${nb2(`(${sZ(E)} ${M} ${a}) ${D} ${n} = ${sZ(s)}`)} in each step: f(${t}) = ${a} + ${t} ${X} ${sZ(s)} = ${sZ(f)}. g is multiplied by ${b} in each step, because ${b}${ex(n)} = ${sZ(E)} ${D} ${a}: g(${t}) = ${sZ(g)}. And ${sZ(g)} ${M} ${sZ(f)} = ${sZ(w)}.`, IN);
});
/** 6.2.5: the same table, read in two ways */
const ile: Maker = mk((r) => {
  const a = int(r, 1, 12), q = int(r, 2, 7), dw = half(r), A = a, C = a * q * q, k = a * q, l = (A + C) / 2, w = l - k; if (!whole(l) || C > 900) return undefined; const v = dw ? [C, A] : [A, C];
  return xn(r, `k is positive. For one number k, this function is linear. For another one, it is exponential. What is the difference of the two numbers?`, w, [
    [l, "That is k for the linear function only."], [k, "That is k for the exponential function only."], [l + k, "That is the sum of the two numbers. Subtract them."], [q, "That is the factor for one step."], [(C - A) / 2, "That is the change for one step of the linear function."], [l - q, `${q} is the factor for one step. k is ${v[0]} ${dw ? D : X} ${q}.`], [w + 1, `Test both numbers: ${v[0]}, k, ${v[1]}.`], [w - 1, `Test both numbers: ${v[0]}, k, ${v[1]}.`],
  ].filter(([n]) => (n as number) > 0) as [number, string][], `Linear: k is in the middle of ${v[0]} and ${v[1]}, so k = ${sZ(l)}. Exponential: ${sZ(C)} ${D} ${A} = ${q * q} = ${q}${ex(2)}, so each step ${dw ? "divides" : "multiplies"} by ${q}, and k = ${sZ(k)}. The difference is ${sZ(l)} ${M} ${sZ(k)} = ${sZ(w)}.`, { ...IN, pic: tab([0, 1, 2], [sZ(v[0]), "k", sZ(v[1])], ["x", "f(x)"]) });
});
/** 6.2.6: two starts, two speeds of doubling */
const wew: Maker = mk((r) => {
  const c = pick(r, [["bacteria", "hours", 2, 9], ["rabbits", "months", 3, 12], ["followers", "days", 3, 14], ["ants", "weeks", 2, 10]] as [string, string, number, number][]), p = int(r, c[2], c[3]), q = int(r, p + 1, c[3] * 2), k = int(r, 1, 3), t = (k * p * q) / (q - p), s = 5 * int(r, 4, 40), b = s * 2 ** k; if (!whole(t) || t > 70 || t < 2) return undefined;
  return xn(r, `Group A starts with ${s} ${c[0]} and doubles every ${p} ${c[1]}. Group B starts with ${sZ(b)} and doubles every ${q} ${c[1]}. After how many ${c[1]} do both groups have the same number?`, t, [
    [k * p, `Then A has ${sZ(b)}. But B has grown, too.`], [(k * p * q) / (q + p), `Subtract the two fractions: t/${p} ${M} t/${q}.`], [p * q, `Test it: A has doubled ${q} times and B ${p} times.`], [2 ** k * p, `B is ${2 ** k} times as large at the start. That is ${k === 1 ? "one doubling" : `${k} doublings`}, not ${2 ** k}.`], [k * q, `Then B has doubled ${k === 1 ? "one time" : `${k} times`}, and A is not as large yet.`], [t + p, "That is one doubling of A too many."], [t / 2, "That is half of the time. Test it in both rules."],
  ].filter(([v]) => v !== t) as [number, string][], `After t ${c[1]}, A has ${nb2(`${s} ${X} 2^(t/${p})`)} and B has ${nb2(`${sZ(b)} ${X} 2^(t/${q})`)}. ${sZ(b)} is ${s} ${X} ${k === 1 ? 2 : `2${ex(k)}`}. So the exponents must fit: ${nb2(`t/${p} = ${k} + t/${q}`)}. Multiply by ${(p * q) / gcd(p, q)}: ${nb2(`${q / gcd(p, q) === 1 ? "" : q / gcd(p, q)}t = ${sZ((k * p * q) / gcd(p, q))} + ${p / gcd(p, q) === 1 ? "" : p / gcd(p, q)}t`)}, so t = ${t}.`, IN);
});
/** 6.3.1: back to the start, then the part that is gone */
const gdw: Maker = mk((r) => {
  const h = int(r, 2, 15), c = pick(r, [["hours", 1], ["days", 1], ["minutes", 2]] as [string, number][]), n = int(r, 3, 5), m = int(r, 1, n - 1), e = u(int(r, 3, 30), int(r, 1, 12)), S = e * 2 ** n, w = S - S / 2 ** m, U = u("grams", "ounces"), H = h * c[1];
  return xn(r, `Half of a substance breaks down every ${H} ${c[0]}. After ${n * H} ${c[0]}, ${u(e === 1 ? "1 gram is" : `${e} grams are`, e === 1 ? "1 ounce is" : `${e} ounces are`)} left. How many ${U} broke down in the first ${m * H} ${c[0]}?`, w, [
    [S, "That is how much there was at the start."], [S / 2 ** m, `That is what is left after ${m * H} ${c[0]}.`], [S - e, `That is what broke down in all ${n * H} ${c[0]}.`], [e * 2 ** m - e, `Start at the beginning, with ${sZ(S)} ${U}, not at the end.`], [(S * m) / n, "It does not lose the same amount in each step. It loses half of what is left."], [e * n * 2, `Going back ${n} steps means doubling ${n} times.`], [S / 2, `That broke down in the first ${H} ${c[0]}.`],
  ], `${n * H} ${D} ${H} = ${n} half-lives. Go back by doubling ${n} times: ${e} ${X} 2${ex(n)} = ${sZ(S)} ${U} at the start. After ${m * H} ${c[0]}, ${m === 1 ? "one half-life has" : `${m} half-lives have`} passed, and ${sZ(S / 2 ** m)} ${U} are left. So ${sZ(S)} ${M} ${sZ(S / 2 ** m)} = ${sZ(w)} ${U} broke down.`, IN);
});
/** 6.3.2: the rate is hidden in two amounts */
const cin: Maker = mk((r) => {
  const p = pick(r, [2, 3, 4, 5, 6, 8, 10]), P = 500 * int(r, 1, 24), A = (P * (100 + p)) / 100, B = (A * (100 + p)) / 100; if (!whole(A) || !whole(B)) return undefined;
  return xn(r, `An account earns compound interest, added once a year. After 1 year, it holds $${sZ(A)}, and after 2 years $${sZ(B)}. How many dollars were saved at the start?`, P, [
    [A - (B - A), `The interest of the first year was less than $${sZ(B - A)}, because the amount was smaller.`], [(A * (100 - p)) / 100, `Going back means dividing by ${1 + p / 100}. Do not take ${p}% of $${sZ(A)} away.`], [B - 2 * (B - A) - 10, "Each year has its own interest."], [B - A, "That is the interest of the second year."], [A, "That is the amount after 1 year."], [P - 100, `Test it: with ${p}% interest, it must become $${sZ(A)}.`], [P + 100, `Test it: with ${p}% interest, it must become $${sZ(A)}.`],
  ], `The second year brings $${sZ(B)} ${M} $${sZ(A)} = $${sZ(B - A)}, and that is ${p}% of $${sZ(A)}. So the factor is ${1 + p / 100}. Go one year back: ${sZ(A)} ${D} ${1 + p / 100} = ${sZ(P)}.`, IN);
});
/** 6.3.3: two changes after each other */
const egd: Maker = mk((r) => {
  const p = 5 * int(r, 1, 30), q = 5 * int(r, 1, 18), up = half(r), a = up ? 100 + p : 100 - q, b = up ? 100 - q : 100 + p, t = (a * b) / 100, w = t - 100; if (!whole(t) || !w) return undefined; const o = pick(r, ["A price", "The number of visitors", "The number of members", "The value of a house"]);
  return xn(r, `${o} first ${up ? `rises by ${p}%` : `falls by ${q}%`} and then ${up ? `falls by ${q}%` : `rises by ${p}%`}. By how many percent is it ${w > 0 ? "greater" : "less"} than at the start?`, abs(w), [
    [abs(p - q), "The second percent is taken from a new number, so the percents do not just add up."], [p + q, "One change goes up and the other one down."], [t, "That is the new value in percent. The change is its difference to 100%."], [(p * q) / 100, "Multiply the two factors, not the two percents."], [abs(w) + 5, `Work out ${a / 100} ${X} ${b / 100} again.`], [abs(w) + 1, `Work out ${a / 100} ${X} ${b / 100} again.`], [abs(w) - 1, `Work out ${a / 100} ${X} ${b / 100} again.`],
  ].filter(([v]) => (v as number) > 0) as [number, string][], `The factors are ${a / 100} and ${b / 100}. Together: ${a / 100} ${X} ${b / 100} = ${t / 100}. That is ${t}% of the start, so it is ${abs(w)}% ${w > 0 ? "greater" : "less"}.`, IN);
});
/** 6.3.4: a percent against a fixed number */
const dle: Maker = mk((r) => {
  const A = 1000 * int(r, 2, 20), p = pick(r, [5, 10, 20, 30]), B = 500 * int(r, 2, 30), d = 50 * int(r, 1, 12), up = half(r), n = pick(r, [2, 2, 3]), f = 1 + (up ? p : -p) / 100, a = Math.round(A * f ** n * 1000) / 1000, b = B + (up ? -d : d) * n, w = a - b; if (!whole(a) || w < 50 || b < 300) return undefined;
  const c = pick(r, [["Town", "people"], ["Library", "books"], ["Channel", "followers"]]);
  return xn(r, `${c[0]} A has ${sZ(A)} ${c[1]} and ${up ? "gains" : "loses"} ${p}% each year. ${c[0]} B has ${sZ(B)} ${c[1]} and ${up ? "loses" : "gains"} ${d} each year. How many more ${c[1]} does A have than B after ${n} years?`, w, [
    [A * (1 + ((up ? p : -p) * n) / 100) - b, `The ${p}% are taken from a new number each year, not always from ${sZ(A)}.`], [a, `That is the number for A. Subtract the number for B.`], [b, "That is the number for B."], [a - (B + (up ? -d : d)), `B changes ${n} times, not one time.`], [a + b, "That is the sum. Subtract the two numbers."], [A - B, "That is the difference at the start."], [a - (B - (up ? -d : d) * n), `B ${up ? "loses" : "gains"} ${d} each year. Look at the direction.`], [Math.round(A * f) - (B + (up ? -d : d)), "That is the difference after 1 year."],
  ], `A changes by the factor ${f} each year: ${sZ(A)} ${X} ${f}${ex(n)} = ${sZ(a)}. B changes by the same number each year: ${sZ(B)} ${up ? M : "+"} ${n} ${X} ${d} = ${sZ(b)}. And ${sZ(a)} ${M} ${sZ(b)} = ${sZ(w)}.`, IN);
});
/** 6.3.5: equal after one year */
const wlw: Maker = mk((r) => {
  const p = pick(r, [10, 20, 30, 40, 50, 60, 100]), S = 100 * int(r, 1, 30), d = (S * p) / 100, n = pick(r, [2, 3]), g = Math.round(S * (1 + p / 100) ** n * 1000) / 1000, f = S + d * n, w = g - f; if (!whole(d) || !whole(g) || g > 90000) return undefined;
  const c = pick(r, [["club", "members"], ["website", "readers"], ["game", "players"], ["magazine", "readers"]]);
  return xn(r, `Two ${c[0]}s both have ${sZ(S)} ${c[1]}, and one year later both have ${sZ(S + d)}. ${c[0][0].toUpperCase() + c[0].slice(1)} A gains the same number each year, and ${c[0]} B the same percent. How many more ${c[1]} does B have after ${n} years?`, w, [
    [g, `That is the number for B. Subtract the number for A.`], [f, "That is the number for A."], [g - S - d, `A goes on growing after the first year, too.`], [d, "That is the change in the first year."], [(d * p) / 100 * (n - 1), n === 2 ? "Work out both numbers, and then subtract them." : "B gains more in each year than in the year before."], [g - S, `That is what B has gained. A has gained ${sZ(d * n)}.`], [w + d, "A gains its number in every year, also in the last one."], [w / 2, "Work out both numbers, and then subtract them."],
  ].filter(([v]) => v !== w) as [number, string][], `A gains ${sZ(d)} each year: ${sZ(S)} + ${n} ${X} ${sZ(d)} = ${sZ(f)}. B gains ${p}% each year, because ${sZ(S + d)} ${D} ${sZ(S)} = ${1 + p / 100}: ${sZ(S)} ${X} ${1 + p / 100}${ex(n)} = ${sZ(g)}. So ${sZ(g)} ${M} ${sZ(f)} = ${sZ(w)}.`, IN);
});
/** 6.4.1: the differences of a geometric sequence */
const iag: Maker = mk((r) => {
  const q = pick(r, [2, 3, 4, 5, -2, -3]), k = z(r, 1, 30), a = k * (q - 1), b = k * (q * q - 1); if (abs(b) > 400) return undefined;
  return xn(r, `${nb2(`k, k ${pm(a)}, k ${pm(b)}`)} are the first three terms of a geometric sequence. What is k?`, k, [
    [q, "That is the ratio, not k."], [k * q, "That is the second term, not the first one."], [a, `That is the change from the first term to the second one.`], [b / a, `Compare the two steps: first ${sZ(a)}, then ${sZ(b)} ${M} ${pZ(a)} = ${sZ(b - a)}.`], [-k, WR], [a / q, `The first step is k ${X} ratio ${M} k. So divide ${sZ(a)} by ${sZ(q - 1)}, not by ${sZ(q)}.`], [k + 1, "Put it in, and compare the two quotients."], [k - 1, "Put it in, and compare the two quotients."],
  ].filter(([v]) => v !== 0) as [number, string][], `The changes are ${sZ(a)} and ${sZ(b)} ${M} ${pZ(a)} = ${sZ(b - a)}. Each term is multiplied by the ratio, and so is each change: ${sZ(b - a)} ${D} ${pZ(a)} = ${sZ(q)}. So the second term is ${sZ(q)}k, and ${nb2(`${sZ(q)}k = k ${pm(a)}`)}. That gives k = ${sZ(k)}: ${sZ(k)}, ${sZ(k * q)}, ${sZ(k * q * q)}.`, SI);
});
/** 6.4.2: the first term past a limit */
const wvg: Maker = mk((r) => {
  const a = int(r, 2, 15), q = pick(r, [2, 3, 4, 5]), L = pick(r, [200, 300, 500, 800, 1000, 2000, 3000, 5000, 8000]), m = int(r, 1, 3); let n = 1; while (a * q ** (n - 1) <= L) n++; const s = a * q ** (n - 1), b = a * q ** (n - 2); if (b === L || n < 4 || s > 50000 || a * q ** m > L / 2) return undefined;
  return xn(r, `A geometric sequence has ${nb2(`a${"₁₂₃₄"[m - 1]} = ${sZ(a * q ** (m - 1))}`)} and ${nb2(`a${"₁₂₃₄"[m]} = ${sZ(a * q ** m)}`)}. What is the least n for which aₙ is greater than ${sZ(L)}?`, n, [
    [n - 1, `The exponent is n ${M} 1, so add 1 to it. And a term with n = ${n - 1} is ${sZ(b)}.`], [n + 1, `For n = ${n}, the term is ${sZ(s)}. That is enough.`], [n - 2, `For n = ${n - 2}, the term is only ${sZ(b / q)}.`], [s, "That is the term. The question asks for its place n."], [Math.ceil((L - a) / (a * q - a)) + 1, "The terms do not grow by the same number. Each one is multiplied."], [n + 2, `For n = ${n}, the term is ${sZ(s)}. That is enough.`], [n + 3, `For n = ${n}, the term is ${sZ(s)}. That is enough.`],
  ], `The ratio is ${sZ(a * q ** m)} ${D} ${sZ(a * q ** (m - 1))} = ${q}${m > 1 ? `, and a₁ is ${a}` : ""}. So aₙ = ${eB(a, q, `n ${M} 1`)}. The ${n - 1}th term is ${sZ(b)}${b < L ? ", too small" : ""}, and the ${n}th term is ${sZ(s)}.`, IN);
});
/** 6.4.3: a recursive rule with a hidden factor */
const rcg: Maker = mk((r) => {
  const a = int(r, 1, 9), k = int(r, 2, 6), c = z(r, 1, 12), f = (x: number) => k * x + c, s = [a, f(a), f(f(a)), f(f(f(a)))], w = s[3]; if (s[1] === a || abs(w) > 9000 || !s[1] || !s[2] || !w) return undefined;
  return xn(r, `A sequence has the rule ${nb2(`aₙ = k ${X} aₙ₋₁ ${pm(c)}`)}. Its first two terms are ${nb2(`a₁ = ${a}`)} and ${nb2(`a₂ = ${sZ(s[1])}`)}. What is a₄?`, w, [
    [s[2], "That is a₃. Use the rule one more time."], [f(w), "That is a₅, one step too far."], [k, "That is k."], [s[1] * k * k, `The ${c > 0 ? "+" : M} ${abs(c)} comes in every step.`], [a + 3 * (s[1] - a), "The terms do not change by the same number."], [k ** 3 * a + c, `The ${c > 0 ? "+" : M} ${abs(c)} comes in every step, not only at the end.`], [k * (k * s[1] - c) - c, `Look at the sign of the ${abs(c)}.`],
  ], `a₂: ${nb2(`${a === 1 ? "" : a}k ${pm(c)} = ${sZ(s[1])}`)}, so k = ${k}. Then a₃ = ${k} ${X} ${pZ(s[1])} ${pm(c)} = ${sZ(s[2])}, and a₄ = ${k} ${X} ${pZ(s[2])} ${pm(c)} = ${sZ(w)}.`, SI);
});
/** 6.4.4: two sequences of powers of the same number */
const cer: Maker = mk((r) => {
  const c = pick(r, [2, 3, 5]), T = c === 2 ? 4 : 2, j = int(r, 1, T), l = int(r, 1, T), i = int(r, 0, c === 2 ? 9 : 5), k = int(r, 0, 4), t = (i - k) / (l - j), n = t + 1; if (j === l || !whole(t) || t < 1 || t > 9 || c ** i > 6000) return undefined; const a = c ** i, b = c ** k, q = c ** j, s = c ** l;
  return xn(r, `One sequence has ${nb2(`a₁ = ${sZ(a)}`)} and ${nb2(`aₙ = ${q} ${X} aₙ₋₁`)}. Another one is ${nb2(`bₙ = ${eB(b, s, `n ${M} 1`)}`)}. For which n are aₙ and bₙ equal?`, n, [
    [t, `That is n ${M} 1. Add 1.`], [n + 1, "Put it into both formulas: the terms are not equal."], [n + 2, "Put it into both formulas: the terms are not equal."], [i + k, `Write all numbers as powers of ${c}, and compare the exponents.`], [(a - b) / (s - q), "These are not lines. The ratios are multiplied in each step."], [n - 2, "Put it into both formulas: the terms are not equal."], [n + 3, "Put it into both formulas: the terms are not equal."],
  ], `The first one is ${nb2(`aₙ = ${eB(a, q, `n ${M} 1`)}`)}. As powers of ${c}, with m for ${nb2(`n ${M} 1`)}, the exponents are ${nb2(`${i ? `${i} + ` : ""}${j === 1 ? "" : j}m`)} and ${nb2(`${k ? `${k} + ` : ""}${l === 1 ? "" : l}m`)}. They are equal for m = ${t}, so n = ${n}.`, IN);
});
/** 6.4.5: a sum instead of a term */
const gsq: Maker = mk((r) => {
  const q = pick(r, [2, 3, 4, 5, -2, -3]), a = int(r, 1, 12), S = a * (1 + q + q * q), n = int(r, 4, 6), w = a * q ** (n - 1), g = "₁₂₃₄₅₆"[n - 1]; if (abs(w) > 9000) return undefined;
  return xn(r, `The ratio of a geometric sequence is ${sZ(q)}, and the sum of its first three terms is ${S}. What is a${g}?`, w, [
    [a, "That is a₁."], [S * q ** (n - 3), `${S} is the sum of three terms, not the third term.`], [S * q ** (n - 1), `${S} is the sum of three terms, not the first one.`], [a * q ** n, `From a₁ to a${g}, there are ${n - 1} steps, not ${n}.`], [a * q ** (n - 2), `From a₁ to a${g}, there are ${n - 1} steps, not ${n - 2}.`], [-w, WR], [a * q * (n - 1), `${n - 1} equal factors make a power, not a product with ${n - 1}.`],
  ], `The first three terms are ${nb2(`a₁, ${sZ(q)}a₁ and ${q * q}a₁`)}. Their sum is ${nb2(`${1 + q + q * q === 1 ? "" : 1 + q + q * q}a₁ = ${S}`)}, so a₁ = ${a}. Then a${g} = ${a} ${X} ${pZ(q)}${ex(n - 1)} = ${sZ(w)}.`, SI);
});
/** 6.5.1: the level of a moved graph */
const ma2: Maker = mk((r) => {
  const b = pick(r, [2, 3, 4]), k = z(r, 1, 9), a = z(r, 1, 6), t = int(r, 2, 4), f = (x: number) => a * b ** x + k, w = f(t); if (!f(0) || !f(1) || abs(w) > 999) return undefined;
  return xn(r, `The graph of ${nb2(`f(x) = a ${X} b^(x) + k`)} comes close to y = ${sZ(k)} on the left. It goes through ${nb2(`(0, ${sZ(f(0))})`)} and ${nb2(`(1, ${sZ(f(1))})`)}. What is f(${t})?`, w, [
    [f(0) + t * (f(1) - f(0)), "The graph is a curve. It does not change by the same number in each step."], [a * b ** t, `The whole graph is moved ${k > 0 ? "up" : "down"} by ${abs(k)}. Do not forget it at the end.`], [f(0) * b ** t, `Measure the heights from the level y = ${sZ(k)}, not from the x-axis.`], [f(0) * b ** t + k, `At x = 0, the distance from the level is ${sZ(a)}, not ${sZ(f(0))}.`], [f(t - 1), `That is f(${t - 1}).`], [f(t + 1), `That is f(${t + 1}).`], [-w, WR],
  ], `The level is k = ${sZ(k)}. At x = 0, the graph is ${abs(a)} ${a > 0 ? "above" : "below"} it, so a = ${sZ(a)}. At x = 1, it is ${abs(a * b)} ${a > 0 ? "above" : "below"} it, so b = ${b}. Then f(${t}) = ${sZ(a)} ${X} ${b}${ex(t)} ${pm(k)} = ${sZ(w)}.`, SI);
});
export const EXTRA6 = { cre, seqn, mrx, drx, prx, sim, gex, wlt, mat, cle, ile, wew, gdw, cin, egd, dle, wlw, iag, wvg, rcg, cer, gsq, ma2 };
