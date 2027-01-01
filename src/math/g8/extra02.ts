// Grade 8 Topic 2: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g8/extra02.ts works every answer out again.
import { int, pick, type Rnd, shuffled } from "../gk";
import { clean, type Cn, dec as F, imp, type Maker, su, sys, usd, xn, xt } from "./build";
import { cm, D, gcd, half, M, minus, nb, nv, plus, type R, re, times, who, X } from "./shared";
import { B, type E, fin, inv1, kF, l4, ln, lnO, num, pG, PS, pt, q4, rf, sgn, sol, T, tab, txt, uneven, z } from "./t02";
import { lat, pg } from "./t02";

const NEG = { f: imp, below: true } as const, INT = { int: true } as const, SI = { int: true, below: true } as const;
const Z = (n: number) => num([n, 1]), W = (v: number) => Number.isInteger(clean(v)), abs = Math.abs;
/** "+ 5" or "− 5" */
const pm = (n: number) => `${n < 0 ? M : "+"} ${cm(abs(n))}`;
const eqt = (e: E) => nb(`${txt(e.L, e.d)} = ${txt(e.R, e.d)}`);
const two = (r: Rnd): [string, string] => { const a = who(r), b = re(() => { const b = who(r); return b !== a ? b : undefined; }); return [a, b]; };
const TIMES = ["", "", "twice", "three times", "four times"];

/** 2.1.1: the angles of a triangle. */
const slt: Maker = (r) => {
  const { k, d, a, s } = re(() => { const k = int(r, 2, 5), a = int(r, 14, 42), s = half(r) ? 1 : -1, d = s * (180 - (k + 2) * a); return d >= 5 && d <= 60 && a + s * d > 9 && a + s * d !== k * a ? { k, d, a, s } : undefined; }), b = k * a, c = a + s * d, g = Math.max(b, c), K = k === 2 ? "twice" : `${k} times`;
  return xn(r, `In a triangle, the second angle is ${K} as large as the first one. The third angle is ${d} degrees ${s > 0 ? "larger" : "smaller"} than the first one. How many degrees does the largest angle have?`, g, [
    [a, "That is the first angle. The question asks for the largest one."], [Math.min(b, c) === a ? b + c : Math.min(b, c), b < c ? "That is the second angle, and the third one is larger." : "That is the third angle, and the second one is larger."], [(k * (180 + s * d)) / (k + 2), `Here the ${d} is on the wrong side: ${s > 0 ? "take it away from" : "add it to"} 180.`], [(k * (360 - s * d)) / (k + 2), "The angles of a triangle add up to 180 degrees, not to 360."], [180 - g, "That is what the other two angles have together."],
  ], `The angles add up to 180: x + ${k}x + x ${pm(s * d)} = 180. So ${k + 2}x = ${180 - s * d} and x = ${a}. The angles are ${a}, ${b} and ${c}.`, INT);
};
/** 2.1.2: one number satisfies two equations; the first one gives k, the second one m. */
const wxe: Maker = (r) => {
  const { s, a, c, d, k, m, n } = re(() => { const s = z(r, 2, 9), a = int(r, 2, 9), c = int(r, 2, 9), d = z(r, 2, 20), k = (c - a) * s + d, m = z(r, 2, 9), n = m * s + k; return a !== c && k !== 0 && n && abs(k) < 50 && abs(m) !== abs(k) && abs(n) < 80 ? { s, a, c, d, k, m, n } : undefined; });
  return xn(r, `x = ${Z(s)} satisfies both equations: ${nb(`${a}x + k = ${c}x ${pm(d)}`)} and ${nb(`mx + k = ${Z(n)}`)}. Which number is m?`, m, [
    [k, "That is k. Now put x and k into the second equation."], [(n + k) / s, `Take k = ${Z(k)} away from ${Z(n)}, do not add it.`], [-m, "The number is right, but its sign is wrong."], [n / s, "The k is missing in the second equation."], [n - k, `That is mx. Divide by x = ${Z(s)}, too.`],
  ], `The first equation gives ${Z(a * s)} + k = ${Z(c * s + d)}, so k = ${Z(k)}. Then ${Z(s)}m ${pm(k)} = ${Z(n)}, so ${Z(s)}m = ${Z(n - k)} and m = ${Z(m)}.`, SI);
};
/** 2.2.1: the opposite sides of a rectangle are equal. */
const vbs: Maker = (r) => {
  const { a, b, c, d, e, f, x } = re(() => { const x = int(r, 4, 14), a = int(r, 4, 9), c = int(r, 2, a - 2), b = int(r, 3, 25), d = (a - c) * x - b, e = int(r, 1, 4), f = int(r, 2, 12); return d > 1 && d < 40 && a * x - b > 6 && a * x - b !== e * x + f ? { a, b, c, d, e, f, x } : undefined; }), p = a * x - b, q = e * x + f;
  return xn(r, `In a rectangle, two opposite sides are ${nb(`${a}x ${M} ${b}`)} and ${nb(`${c}x + ${d}`)} units long. Another side is ${nb(`${e === 1 ? "" : e}x + ${f}`)} units long. What is the perimeter of the rectangle, in units?`, 2 * (p + q), [
    [p + q, "That is only two of the four sides."], [p * q, "That is the area. The perimeter is the way around."], [2 * p + q, "The perimeter has four sides: one of them is missing."], [x, "That is x. Put it into the sides, then find the perimeter."], [4 * p, "Only the opposite sides are equal, not all four."],
  ], `Opposite sides are equal: ${a}x ${M} ${b} = ${c}x + ${d}, so ${a - c === 1 ? "" : `${a - c}x = ${b + d} and `}x = ${x}. The sides are ${p} and ${q}, and 2 ${X} (${p} + ${q}) = ${2 * (p + q)}.`, INT);
};
const FR: R[] = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [5, 4], [4, 3], [3, 2]];
/** 2.2.2: a story about one number, then a part of it. */
const vbf: Maker = (r) => {
  const { a, c, g, n, p, q } = re(() => { const [a, c, g] = shuffled(r, FR), v = minus(c, a), n = 12 * int(r, 1, 12), s = clean(n * nv(v)), p = int(r, 3, 30), q = s - p; return nv(g) < 1 && v[0] > 0 && v[1] <= 12 && W(s) && W(q) && q >= 3 && p !== q && W(n * nv(g)) && W(n * nv(a)) ? { a, c, g, n, p, q } : undefined; }), G = nv(g), v = minus(c, a), A = rf(a), C = rf(c), dn = (p - q) / nv(v);
  return xn(r, `You add ${p} to ${A} of a number. The result is ${q} less than ${C} of the number. What is ${rf(g)} of the number?`, clean(n * G), [
    [n, `That is the whole number. The question asks for ${rf(g)} of it.`], [abs(dn) * G, `${q} less than ${C} of the number means ${C} x ${M} ${q}, not plus ${q}.`], [n / G, `That is the number divided by ${rf(g)}. Multiply it by ${rf(g)}.`], [(p + q) * G, `${p + q} is ${rf(v)} of the number, not the number.`], [n * nv(v), `That is ${rf(v)} of the number.`],
  ], `${A} x + ${p} = ${C} x ${M} ${q}. So ${rf(v)} x = ${p + q}, and x = ${n}. ${rf(g)} of ${n} is ${clean(n * G)}.`, INT);
};
/** 2.2.3: one tank holds two or three times as much as the other. */
const vbw: Maker = (r) => {
  const us = sys.us, { a, b, p, q, k, t } = re(() => { const k = int(r, 2, 3), t = int(r, 6, 24), p = us ? int(r, 2, 6) : int(r, 5, 18), q = us ? int(r, 2, 6) : int(r, 5, 18), a = 10 * (us ? int(r, 9, 24) : int(r, 25, 80)), b = k * (a - p * t) - q * t; return p !== q && b >= (us ? 10 : 20) && b < a && a - p * t > 15 ? { a, b, p, q, k, t } : undefined; }), K = TIMES[k];
  return xn(r, su(`Tank A holds ${a} {liters|gallons} of water, and ${p} {liters|gallons} flow out every minute. Tank B holds ${b} {liters|gallons}, and ${q} {liters|gallons} flow in every minute. After how many minutes does tank B hold ${K} as much as tank A?`), t, [
    [(a - b) / (p + q), `Then both tanks hold the same. Tank B must hold ${K} as much.`], [(k * a - b) / (p + q), `The ${p} that flow out must be multiplied by ${k}, too.`], [(a - b) / (k * p + q), `The ${a} at the start must be multiplied by ${k}, too.`], [(k * b - a) / (p + k * q), `That is for tank A with ${K} as much as tank B.`], [(k * a - b) / (k * p + q) + 1, `One minute later, tank B holds more than ${K} as much.`], [t - 1, `One minute earlier, tank B holds less than ${K} as much.`],
  ], `${b} + ${q}t = ${k}(${a} ${M} ${p}t) gives ${b} + ${q}t = ${cm(k * a)} ${M} ${k * p}t. So ${q + k * p}t = ${cm(k * a - b)} and t = ${t}.`, INT);
};
/** 2.3.1: a square and a triangle with the same perimeter. */
const eds: Maker = (r) => {
  const { a, b, c, x } = re(() => { const b = int(r, 2, 4), c = int(r, 2, 9), a = int(r, 2, 9), x = (4 * a + 3 * c) / (3 * b - 4); return W(x) && x > 1 && x < 22 && a !== c ? { a, b, c, x } : undefined; }), P = 4 * (x + a), w = (a + c) / (3 * b - 4);
  return xn(r, `Each side of a square is ${nb(`x + ${a}`)} units long. Each side of a triangle is ${nb(`${b}x ${M} ${c}`)} units long. Both shapes have the same perimeter. How many units is the perimeter?`, P, [
    [x, "That is x. Put it into a side, then find the perimeter."], [x + a, "That is one side of the square. The perimeter has four of them."], [b * x - c, "That is one side of the triangle. The perimeter has three of them."], [4 * (w + a), "Multiply every term in the parentheses, not only the first one."], [4 * x, `The ${a} in each side of the square is missing.`], [3 * (x + a), "A square has four sides, not three."], [4 * (a + c) / (b - 1) + 4 * a, "Count the sides: four for the square, three for the triangle."],
  ], `4(x + ${a}) = 3(${b}x ${M} ${c}), so 4x + ${4 * a} = ${3 * b}x ${M} ${3 * c}. Then ${3 * b - 4}x = ${4 * a + 3 * c} and x = ${x}. The perimeter is 4 ${X} ${x + a} = ${P}.`, INT);
};
/** 2.3.2: two equations with the same solution; the second one has an unknown number in the parentheses. */
const mse: Maker = (r) => {
  const { e, x, p, c, k, n } = re(() => { const x = z(r, 2, 9), q = int(r, 2, 4), e = fin([B(int(r, 2, 5), [q, "x"], [z(r, 1, 9), ""]), T(-int(r, 1, 7), "x")], [T(z(r, 1, 6), "x")], x), p = int(r, 2, 7), c = int(r, 1, p - 1), k = z(r, 2, 12), n = p * (x + k) - c * x; return e && sol(e) && abs(x) !== abs(k) && n && abs(n) < 90 ? { e, x, p, c, k, n } : undefined; }), s = (p - c) * x;
  return xn(r, `These two equations have the same solution:\n${eqt(e)}\n${nb(`${p}(x + k) ${M} ${c === 1 ? "" : c}x = ${Z(n)}`)}\nWhich number is k?`, k, [
    [x, "That is the solution x of the first equation. Put it into the second one."], [n - s, `The k is multiplied by ${p}, too. So divide by ${p} at the end.`], [(n + s) / p, `Take ${Z(s)} away from ${Z(n)}, do not add it.`], [-k, "The number is right, but its sign is wrong."], [n / p - x, `The term ${c === 1 ? "" : c}x is missing.`], [x + k, `That is x + k. Take x = ${Z(x)} away.`],
  ], `The first equation gives x = ${Z(x)}. The second one is ${p - c === 1 ? "" : p - c}x + ${p}k = ${Z(n)}, so ${p}k = ${Z(n - s)} and k = ${Z(k)}.`, SI);
};
/** 2.3.3: one expression is less than another one. */
const msf: Maker = (r) => {
  const { a, c, p, q, t, x } = re(() => { const a = pick(r, FR.slice(0, 11)), c = pick(r, FR.slice(0, 11)), x = z(r, 2, 24), p = z(r, 1, 12), q = z(r, 1, 12), L = (nv(a) * (x + p)), H = nv(c) * (x + q), t = H - L; return a[1] !== c[1] && W(L) && W(H) && t >= 2 && t <= 15 && L && H ? { a, c, p, q, t, x } : undefined; }), A = nv(a), C = nv(c), d = C - A;
  const e1 = nb(`${rf(a)}(x ${pm(p)})`), e2 = nb(`${rf(c)}(x ${pm(q)})`), L = clean(A * (x + p)), H = clean(C * (x + q));
  return xn(r, `For which number x is ${e1} exactly ${t} less than ${e2}?`, x, [
    [(A * p - C * q - t) / d, `The left one is less. Add ${t} to it, not to the other one.`], [(A * p - C * q) / d, `Then both have the same value. One of them must be ${t} less.`], [(p - q + t) / d, "Multiply every term in the parentheses, not only the first one."], [-x, "The number is right, but its sign is wrong."], [clean((A * p - C * q + t) * d), `Divide by ${rf(minus(c, a))} at the end, do not multiply.`],
  ], `${e1} + ${t} = ${e2}. Check it: for x = ${Z(x)}, the two values are ${Z(L)} and ${Z(H)}, and ${Z(L)} + ${t} = ${Z(H)}.`, SI);
};
/** 2.3.4: two equations of different kinds, and the difference of their solutions. */
const emx: Maker = (r) => {
  const { e, f, a, b } = re(() => {
    const a = pick(r, [10, 20, 30, 40, 50, 60]) * (half(r) ? 1 : -1), p = int(r, 11, 60), q = p - pick(r, [5, 10, 15, 20]), e = fin([T([p, 100], "a"), T(z(r, 2, 12))], [T([q, 100], "a")], a, "a", { d: true });
    const b = z(r, 3, 24), g = pick(r, FR.slice(0, 11)), h = pick(r, FR.slice(0, 11)), f = fin([B(g, [1, "b"], [z(r, 2, 12), ""])], [T(h, "b")], b, "b");
    return q > 0 && e && sol(e) && f && sol(f) && e.R[1].c[1] === 1 && f && f.R[1].c[1] === 1 && W(nv(g) * (f.L[0].in![1][0] as number)) && g[1] !== h[1] && abs(a) !== abs(b) ? { e, f, a, b } : undefined;
  }), v = a - b;
  return xn(r, `Number a is the solution of ${eqt(e)}. Number b is the solution of ${eqt(f)}. What is ${nb(`a ${M} b`)}?`, v, [
    [a + b, "That is the sum of the two solutions, not their difference."], [-v, `That is b ${M} a, the other way around.`], [a, "That is only a. Solve the second equation, too."], [b, "That is only b. Solve the first equation, too."], [a / 10 - b, "Here a is 10 times too small. Watch the decimal point when you divide."],
  ], `The solutions are a = ${Z(a)} and b = ${Z(b)}. ${Z(a)} ${M} ${b < 0 ? `(${Z(b)})` : b} = ${Z(v)}.`, SI);
};
/** 2.3.5: a mistake is known, and the right solution is found from it. */
const mcs: Maker = (r) => {
  const A = who(r), { p, m, q, n, w, x } = re(() => { const p = int(r, 3, 9), m = int(r, 1, 8), q = int(r, 2, 12), w = z(r, 2, 15), n = (p - m) * w + q, x = (n - p * q) / (p - m); return p - m > 1 && W(x) && x && n && abs(n) < 99 && abs(x) < 60 && abs(x) !== abs(w) ? { p, m, q, n, w, x } : undefined; }), mx = m === 1 ? "x" : `${m}x`;
  return xn(r, `One number is missing in ${nb(`${p}(x + ?) = ${mx} ${pm(n)}`)}. ${A} multiplies only the x by ${p}, not the missing number, and gets ${nb(`x = ${Z(w)}`)}. All other steps are right. What is the right solution?`, x, [
    [w, `That is the wrong solution that ${A} finds.`], [q, "That is the missing number. Put it in, and solve the equation."], [(n + p * q) / (p - m), `Subtract ${p * q} on both sides, do not add it.`], [-x, "The number is right, but its sign is wrong."], [x * (p - m), `That is ${p - m}x. Divide by ${p - m}, too.`], [w - q, `The ${q} must be multiplied by ${p}. Then solve the equation again.`],
  ], `${A} solves ${p}x + ? = ${mx} ${pm(n)}. With x = ${Z(w)}, the missing number is ${q}. The right way: ${p}x + ${p * q} = ${mx} ${pm(n)}, so ${p - m}x = ${Z(n - p * q)} and x = ${Z(x)}.`, SI);
};
/** 2.4.1: which change gives no solution or exactly one. */
const nos: Maker = (r) => {
  const { p, q, s } = re(() => { const p = int(r, 2, 9), q = int(r, 2, 9), s = int(r, 2, 12); return new Set([p, q, s, p * q, p * s]).size === 5 ? { p, q, s } : undefined; }), a = p * q, b = p * s, none = half(r), e = nb(`${p}(${q}x + ${s}) = ${a}x + ${b}`);
  const ch = (n: number) => re(() => { const k = n + z(r, 1, 3); return k > 1 ? k : undefined; }), t = (n: number, k = ch(n)) => `Change the ${n} to ${k}`;
  const two2 = `Then the terms with x do not cancel, so there is exactly one solution.`, no = "Then the terms with x still cancel, and what is left is never true: no solution.";
  const A = pick(r, none ? [s, b] : [q, a]), k = ch(A);
  return xt(r, `The equation ${e} is true for every x. One number is changed. Which change makes an equation with ${none ? "no solution" : "exactly one solution"}?`, t(A, k), none ? [[t(q), two2], [t(a), two2], [t(p), two2]] : [[t(s), no], ...[b - int(r, 1, 3), b + int(r, 1, 3)].map((n): [string, string] => [t(b, n), no])],
    none ? `${A === s ? `Now the left side is ${a}x + ${p * k}` : `Now the right side is ${a}x + ${k}`}. The terms with x are equal, but the numbers ${A === s ? `${p * k} and ${b}` : `${b} and ${k}`} are not.` : `Now there is ${A === q ? p * k : a}x on the left side and ${A === q ? a : k}x on the right side. The terms with x do not cancel.`);
};
/** 2.4.2: two missing numbers, and their sum. */
const cns: Maker = (r) => {
  const { a, b, c, d, e } = re(() => { const a = z(r, 2, 9), b = int(r, 2, 6), c = z(r, 2, 9), d = z(r, 2, 9), e = a * b + d; return e && abs(a) !== abs(c) && e !== b && a + a * c !== 0 ? { a, b, c, d, e } : undefined; }), g = a * c;
  return xn(r, `${nb(`a(${b}x ${pm(c)}) ${d < 0 ? M : "+"} ${abs(d)}x = ${e === 1 ? "" : e === -1 ? M : Z(e)}x + b`)} is true for every x. What is ${nb("a + b")}?`, a + g, [
    [a, "That is only a. Find b, too, and add."], [g, "That is only b. Add a to it."], [a - g, `Here b is ${Z(g)}: watch its sign.`], [a + c, `The ${Z(c)} must be multiplied by a, too.`], [e / b + (e / b) * c, `Take ${Z(d)}x away from ${Z(e)}x before you divide by ${b}.`], [a + a + c, `The ${Z(c)} is multiplied by a, not added to it.`],
  ], `The factors of x are equal: ${b}a ${pm(d)} = ${Z(e)}, so a = ${Z(a)}. Then b = ${Z(a)} ${X} ${c < 0 ? `(${Z(c)})` : c} = ${Z(g)}, and a + b = ${Z(a + g)}.`, SI);
};
/** 2.5.1: two speeds in different forms, and the time between two arrivals. */
const cpr: Maker = (r) => {
  const [A, K] = two(r), { v, w, h, d } = re(() => { const v = sys.us ? int(r, 9, 15) : int(r, 12, 24), w = sys.us ? int(r, 6, 12) : int(r, 10, 20), d = int(r, 3, 12) * (sys.us ? 4 : 6); return v > w && W((60 * d) / v) && W((60 * d) / w) && (60 * d) / w - (60 * d) / v <= 90 ? { v, w, h: int(r, 2, 4), d } : undefined; }), a = (60 * d) / v, b = (60 * d) / w;
  return xn(r, su(`${A} cycles ${v * h} {kilometers|miles} in ${h} hours, always at the same speed. ${K}'s distance is ${nb(`d = ${w}h`)}: d {kilometers|miles} after h hours. Both start at the same time and ride ${d} {kilometers|miles}. How many minutes earlier does ${A} arrive?`), b - a, [
    [a, `That is how many minutes ${A} needs.`], [b, `That is how many minutes ${K} needs.`], [v - w, su("That is the difference of the speeds, in {kilometers|miles} an hour.")], [clean(((b - a) * 100) / 60), "An hour has 60 minutes, not 100."], [clean((60 * (v - w)) / w), su(`That is the time for only ${v - w} {kilometers|miles}.`)], [clean((60 * d) / (v - w)), "Find both times first, then subtract them. Do not divide by the difference of the speeds."],
  ], su(`${A} rides ${v * h} ${D} ${h} = ${v} {kilometers|miles} an hour. ${A} needs ${d}/${v} of an hour, or ${a} minutes. ${K} needs ${d}/${w} of an hour, or ${b} minutes. ${b} ${M} ${a} = ${b - a}.`), INT);
};
/** 2.5.2: from a short distance in seconds to a long one in minutes. */
const uni: Maker = (r) => {
  const A = who(r), us = sys.us, { v, T: t } = re(() => { const v = us ? 2 * int(r, 4, 8) : 2 * int(r, 6, 13), T = pick(r, us ? [10, 15, 20, 30, 40, 45, 50] : [12, 15, 18, 24, 30, 36, 45]), o = (v * T) / 60; return W(o * 10) ? { v, T } : undefined; }), s = us ? 15 : 18, m = us ? 22 * v : 5 * v, o = clean((v * t) / 60), per = us ? 5280 : 1000, mm = (m * 60 * t) / s;
  return xn(r, su(`${A} cycles ${m} {meters|feet} in ${s} seconds. At this speed, how many {kilometers|miles} does ${A} ride in ${t} minutes? (1 {kilometer is 1,000 meters|mile is 5,280 feet}.)`), o, [
    [v, su(`That is the distance in one hour. ${A} rides only ${t} minutes.`)], [clean((m * t * 60) / per), `The ${m} are for ${s} seconds, not for 1 second.`], [clean((m * t) / per), `The ${m} are for ${s} seconds, not for 1 minute.`], [clean((v * t) / 100), "An hour has 60 minutes, not 100."], [clean(v / t), "Multiply the distance for each minute by the minutes, do not divide."],
  ], su(`${t} minutes are ${cm(60 * t)} seconds. That is ${cm((60 * t) / s)} times ${s} seconds, and ${cm((60 * t) / s)} ${X} ${m} = ${cm(mm)} {meters|feet}. ${cm(mm)} ${D} ${cm(per)} = ${F(o)}.`), { u: o < 5 ? 0.5 : 1, ok: (x) => W(x * 10) });
};
/** 2.5.3: the constant from two changes. */
const cop: Maker = (r) => {
  const { k, dx: g, x } = re(() => { const k = sgn(r, half(r) ? kF(r) : [int(r, 2, 8), 1]), g = k[1] * int(r, 1, 4), x = k[1] * z(r, 2, 8); return abs(nv(k) * x) < 90 && g > 1 && abs(x) !== g && nv(k) * nv(k) !== 1 && k[1] < 7 ? { k, dx: g, x } : undefined; }), v = nv(k), y = clean(v * x), dy = clean(v * g);
  return xn(r, `y is proportional to x. Each time x grows by ${g}, y ${dy < 0 ? "falls" : "grows"} by ${Z(abs(dy))}. What is y for ${nb(`x = ${Z(x)}`)}?`, y, [
    [-y, `The number is right, but watch the sign: k is ${rf(k)}.`], [x + dy - g, "In a proportional relationship, multiply by k. Do not add the same number."], [x / v, "That is x divided by k. Multiply x by k."], [dy * x, `y ${dy < 0 ? "falls" : "grows"} by ${Z(abs(dy))} for ${g} of x, not for 1.`], [y + dy, `That is y for x = ${Z(x + g)}.`],
  ], `k = ${Z(dy)} ${D} ${g} = ${rf(k)}. So y = ${rf(k)} ${X} ${x < 0 ? `(${Z(x)})` : x} = ${Z(y)}.`, NEG);
};
/** 2.5.4: how far to the right one line is ahead of the other by a given amount. */
const igp: Maker = (r) => {
  const { s, a, pb, kb, n } = re(() => { const s = pick(r, PS), a = pG(r, [[1, 1], [1, 2], [2, 3], [1, 3]], s), b = pG(r, [[2, 1], [3, 1], [3, 2], [1, 1]], s), pb = lat(b.dx, b.dy, a.sx, a.sy), kb = (b.dy * a.sy) / (b.dx * a.sx), n = int(r, 13, 45); return W(kb) && a.k - kb > 1 && pb.length > 1 ? { s, a, pb, kb, n } : undefined; }), top = a.p[a.p.length - 1], q = pb[1], v = a.k - kb, Y = v * n;
  return xn(r, `The two lines go on. For how many ${s.xl} is line A exactly ${cm(Y)} ${s.yn} ahead of line B?`, n, [
    [Y / a.k, "That is where line A has this amount. Line B has some, too."], [Y / kb, "That is where line B has this amount. Look at the difference of the lines."], [Y / (a.k + kb), "Subtract the two unit rates, do not add them."], [Y / (top[1] - pb[pb.length - 1][1]), "The last dots do not belong to the same number across."], [v, `That is how much line A gains on line B for each ${s.one}.`],
  ], `Line A: ${top[1]} ${D} ${top[0]} = ${a.k}. Line B: ${q[1]} ${D} ${q[0]} = ${kb}. For each ${s.one}, line A gains ${a.k} ${M} ${kb} = ${v}. ${cm(Y)} ${D} ${v} = ${n}.`, { ...INT, pic: pg([{ p: a.p, n: "A" }, { p: pb, n: "B" }], a.sx, a.sy, { xl: s.xl, yl: s.yl }) });
};
/** 2.6.1: the rise and the run together. */
const sgp: Maker = (r) => {
  const { p, q, k } = re(() => { const p = int(r, 2, 9), q = int(r, 2, 9), k = int(r, 3, 12); return gcd(p, q) === 1 && p !== q ? { p, q, k } : undefined; }), S = (p + q) * k, up = half(r), [v, o] = up ? [p * k, q * k] : [q * k, p * k], [n, n2] = up ? ["rise", "run"] : ["run", "rise"];
  return xn(r, `A line through ${pt([0, 0])} has the slope ${p}/${q}. In a right triangle under the line, the rise and the run add up to ${S} units. How many units long is the ${n}?`, v, [
    [o, `That is the ${n2}. The slope is the rise over the run.`], [(S * p) / q, `${S} is the rise and the run together, not only the run.`], [S / 2, "The rise and the run are equal only for the slope 1."], [(S * q) / p, `${S} is the rise and the run together, not only the rise.`], [k, `That is one of the ${p + q} equal parts.`],
  ], `The rise has ${p} equal parts, and the run has ${q}. Together there are ${p + q} parts, and ${S} ${D} ${p + q} = ${k}. ${up ? p : q} ${X} ${k} = ${v}.`, INT);
};
/** 2.6.2: two points with one missing number each. */
const gps: Maker = (r) => {
  const { m, i, j, k } = re(() => { const m = kF(r), [i, j, k] = [int(r, 2, 6), int(r, 2, 9), z(r, 2, 9)]; return i !== j && abs(k) !== i && abs(k) !== j && m[1] < 9 && m[0] < 12 ? { m, i, j, k } : undefined; }), [p, q] = m, a = q * j, b = p * k;
  return xn(r, `The graph of a proportional relationship goes through ${pt([q * i, p * i])}. The points (a,\u00a0${Z(p * j)}) and (${Z(q * k)},\u00a0b) are on it, too. What is ${nb("a + b")}?`, a + b, [
    [a, "That is only a. Find b, too, and add."], [b, "That is only b. Find a, too, and add."], [a - b, "That is the difference. The question asks for the sum."], [(p * p * j) / q + b, `For a, divide ${Z(p * j)} by the slope, do not multiply.`], [a + (q * q * k) / p, `For b, multiply ${Z(q * k)} by the slope, do not divide.`], [(p * j - p * i + q * i) + b, "From one point to another, x and y do not change by the same number."],
  ], `The slope is ${rf(m)}. So a = ${Z(p * j)} ${D} ${rf(m)} = ${Z(a)}, and b = ${rf(m)} ${X} ${k < 0 ? `(${Z(q * k)})` : q * k} = ${Z(b)}. The sum is ${Z(a + b)}.`, SI);
};
/** 2.6.3: the steepest side of a triangle. */
const s2p: Maker = (r) => {
  const { P, m } = re(() => {
    const P = [0, 1, 2].map((): [number, number] => [int(r, -9, 9), int(r, -9, 9)]), sl = ([a, b]: number[], [c, d]: number[]): R | undefined => (a === c || b === d ? undefined : [(d - b) * Math.sign(c - a) / gcd(abs(d - b), abs(c - a)), abs(c - a) / gcd(abs(d - b), abs(c - a))]);
    const m = [sl(P[0], P[1]), sl(P[1], P[2]), sl(P[2], P[0])]; if (m.some((x) => !x || x[1] > 6 || abs(x[0]) > 12)) return undefined; const A = m.map((x) => abs(nv(x!))).sort((a, b) => a - b); return A[2] - A[1] > 0.4 && A[1] - A[0] > 0.2 ? { P, m: m as R[] } : undefined;
  }), N = ["AB", "BC", "CA"], i = m.map((x) => abs(nv(x))).reduce((b, v, j, l) => (v > l[b] ? j : b), 0), t = nv(m[i]);
  return xn(r, `A triangle has the corners A ${pt(P[0])}, B ${pt(P[1])} and C ${pt(P[2])}. What is the slope of its steepest side?`, t, [
    ...[0, 1, 2].filter((j) => j !== i).map((j): Cn => [nv(m[j]), `That is the slope of side ${N[j]}, and it is less steep.`]), [-t, t > 0 ? "This side goes up from left to right, so its slope is positive." : "This side goes down from left to right, so its slope is negative."], [1 / t, "That is the run over the rise. The slope is the rise over the run."],
  ], `The slopes are ${m.map((x, j) => `${rf(x)} for ${N[j]}`).join(", ")}. Without the signs, ${imp(abs(t))} is the greatest, so ${N[i]} is the steepest side.`, NEG);
};
/** 2.6.4: where a line crosses the x-axis. */
const mcc: Maker = (r) => {
  const { m, a, b, n } = re(() => { const m = sgn(r, half(r) ? kF(r) : [int(r, 2, 6), 1]), k = z(r, 1, 5), a = z(r, 2, 15), b = -m[0] * k, n = a + m[1] * k; return n && abs(b) < 40 && m[1] < 8 && abs(n) !== abs(a) ? { m, a, b, n } : undefined; }), v = nv(m), run = n - a;
  return xn(r, `A line goes through ${pt([a, b])} with the slope ${rf(m)}. Where does it cross the x-axis? Give x.`, n, [
    [a - run, "That goes the wrong way: watch the sign of the run."], [run, `That is the run. Add it to ${Z(a)}.`], [clean(b - v * a), "That is y where the line crosses the y-axis."], [clean(a - b * v), "The run is the rise divided by the slope, not multiplied by it."], [-n, "The number is right, but its sign is wrong."],
  ], `On the x-axis, y is 0. So the rise is 0 ${M} ${b < 0 ? `(${Z(b)})` : b} = ${Z(-b)}, and the run is ${Z(-b)} ${D} ${v < 0 || m[1] > 1 ? `(${rf(m)})` : rf(m)} = ${Z(run)}. x = ${Z(a)} + ${run < 0 ? `(${Z(run)})` : run} = ${Z(n)}.`, { ...NEG, int: true });
};
/** 2.7.1: a second line, a distance above or below the line in the picture. */
const weg: Maker = (r) => re(() => {
  const g = l4(r, { b: [0] }), x = int(r, 2, 12), d = z(r, 2, 24), n = plus(g.m, [d, x]); if (!n[0] || n[1] > 6 || abs(n[0]) > 20 || n[0] === g.m[0] && n[1] === g.m[1]) return undefined; const up = d > 0, e: R = [d, x];
  return lnO(r, "extra", `Line B is not in the picture. It goes through ${pt([0, 0])}, too, and for x = ${x} it is ${abs(d)} units ${up ? "above" : "below"} this line. What is the equation of line B?`, n, 0, [
    [g.m, d, `Line B goes through ${pt([0, 0])}, so nothing is added to the term with x.`], [minus(g.m, e), 0, `Line B is ${up ? "above" : "below"} this line for x = ${x}, not ${up ? "below" : "above"} it.`], [e, 0, "That is only the difference of the two lines."], [g.m, 0, "That is the line in the picture."], [plus(g.m, [d, 1]), 0, `The ${abs(d)} units are for x = ${x}, not for x = 1.`], [inv1(n), 0, "The rise and the run are switched."],
  ], `This line has the slope ${rf(g.m)}. For each 1 of x, line B goes ${rf([abs(d), x].map((t) => t / gcd(abs(d), x)) as R)} more ${up ? "up" : "down"}. So its slope is ${rf(n)}.`, { pic: q4([{ p: g.d }]) });
});
/** 2.7.2: a point whose coordinates have a given sum. */
const gpe: Maker = (r) => re(() => {
  const m = sgn(r, kF(r)), [p, q] = m, k = z(r, 2, 8), S = (p + q) * k; if (abs(p * k) > 90 || q > 9 || abs(p + q) < 2) return undefined; const A: [number, number] = [q * k, p * k], ok = ([x, y]: number[]) => x * p !== y * q;
  const c: [[number, number], string][] = [[[A[1], A[0]], "The two numbers are switched. The first one is x."], [[q * (k + 1), p * (k + 1)], `This point is on the line, but its coordinates add up to ${Z((p + q) * (k + 1))}.`], [[q * (k - 1), p * (k - 1)], `This point is on the line, but its coordinates add up to ${Z((p + q) * (k - 1))}.`], [[A[0] + q, S - A[0] - q], "The sum is right, but this point is not on the line."], [[-A[0], -A[1]], `Watch the signs: these coordinates add up to ${Z(-S)}.`]];
  return xt(r, `On the graph of ${ln(m)}, one point has coordinates that add up to ${Z(S)}. Which point is it?`, pt(A), shuffled(r, c.filter(([o, t]) => (!/sum is right|switched/.test(t) || ok(o)) && (o[0] || o[1]))).map(([o, t]) => [pt(o), t]), `For ${q} of x, y changes by ${Z(p)}: together ${Z(p + q)}. ${Z(S)} ${D} ${p + q < 0 ? `(${Z(p + q)})` : p + q} = ${Z(k)}, so x = ${k < 0 ? `${Z(k)} ${X} ${q}` : `${k} ${X} ${q}`} = ${Z(A[0])} and y = ${Z(A[1])}.`);
});
/** 2.7.3: two relationships, one after the other. */
const wet: Maker = (r) => re(() => {
  const k = half(r) ? kF(r) : ([int(r, 2, 6), 1] as R), c = half(r) ? kF(r) : ([int(r, 2, 6), 1] as R), xs = uneven(r, 4, 1, 9).map((x) => x * k[1]), ys = xs.map((x) => (x * k[0]) / k[1]), n = times(k, c); if (k[1] > 6 || c[1] > 6 || n[1] > 12 || nv(n) === 1 || Math.max(...ys) > 99 || nv(k) === nv(c)) return undefined;
  return lnO(r, "extra", `The table shows a proportional relationship of x and y. For another one, ${nb(`z = ${rf(c)}${c[1] > 1 ? " " : ""}y`)}. Which equation gives z from x?`, n, 0, [
    [c, 0, "That is the factor from y to z, not from x to z."], [k, 0, "That is the factor from x to y. Go on from y to z."], [plus(k, c), 0, "Multiply the two factors, do not add them."], [[c[0] * k[1], c[1] * k[0]], 0, "Multiply the two factors, do not divide them."], [inv1(n), 0, "That is the factor from z back to x."],
  ], `The table gives y = ${rf(k)}${k[1] > 1 ? " " : ""}x. Put it in for y: ${rf(c)} ${X} ${rf(k)} = ${rf(n)}, the factor of x.`, { pic: tab(xs, ys) }, ["x", "z"]);
});
/** 2.7.4: a basket with equal amounts of two kinds of fruit. */
const wsp: Maker = (r) => {
  const us = sys.us, { p, q, a, b, w } = re(() => { const p = us ? int(r, 4, 7) : int(r, 7, 12), q = us ? int(r, 2, 3) : int(r, 3, 6), a = int(r, 2, 6), b = int(r, 2, 6), w = int(r, 2, 9); return a !== b && w !== a && w !== b && p - q > 1 ? { p, q, a, b, w } : undefined; }), C = (p + q) * w, K = su("{kilograms|pounds}");
  return xn(r, `${a} ${K} of cherries cost ${usd(a * p)}, and ${b} ${K} of apples cost ${usd(b * q)}. A basket has equal weights of both kinds and costs ${usd(C)}. How many ${K} of fruit are in the basket?`, 2 * w, [
    [w, `That is the weight of the cherries only. There are as many ${K} of apples.`], [C / p, "Then the basket would have cherries only."], [C / q, "Then the basket would have apples only."], [(C * (a + b)) / (a * p + b * q), `The basket has equal weights, not ${a} to ${b}.`], [2 * w + 2, `Check it: ${w + 1} ${K} of each kind cost ${usd((w + 1) * (p + q))}.`], [2 * w - 2, `Check it: ${w - 1} ${K} of each kind cost ${usd((w - 1) * (p + q))}.`],
  ], `Each ${su("{kilogram|pound}")} of cherries costs ${usd(p)}, and each of apples ${usd(q)}. One of each costs ${usd(p + q)}. ${C} ${D} ${p + q} = ${w}, so there are ${w} of each kind, and ${w} + ${w} = ${2 * w}.`, INT);
};
/** 2.8.1: the change is faster from some time on. */
const isy: Maker = (r) => {
  const us = sys.us, tank = half(r), { S, p, q, t, u: n } = re(() => { const p = tank ? (us ? int(r, 2, 6) : int(r, 6, 15)) : 5 * int(r, 1, 4), q = tank ? p + (us ? int(r, 1, 4) : int(r, 3, 10)) : p + 5 * int(r, 1, 4), t = tank ? int(r, 8, 20) : int(r, 3, 8), u = tank ? int(r, 8, 25) : int(r, 3, 9); return t !== u ? { S: p * t + q * u, p, q, t, u } : undefined; }), one = tank ? "minute" : "week";
  return xn(r, tank ? su(`A tank holds ${S} {liters|gallons}. For ${t} minutes, ${p} {liters|gallons} flow out every minute. Then it is ${q} {liters|gallons} every minute. After how many minutes in all is the tank empty?`) : `A gift card has ${usd(S)} on it. For ${t} weeks, ${usd(p)} is spent every week. Then it is ${usd(q)} every week. After how many weeks in all is the card empty?`, t + n, [
    [n, `That is only the time with ${tank ? q : usd(q)} every ${one}. Add the first ${t} ${one}s.`], [S / p, `The change is ${tank ? p : usd(p)} only for the first ${t} ${one}s.`], [S / q, `The change is ${tank ? q : usd(q)} only after the first ${t} ${one}s.`], [S / (p + q), "The two changes come one after the other, not at the same time."], [S / q + t, `After ${t} ${one}s, there is less than at the start.`], [t + n + 1, `That is one ${one} too much.`], [t + n - 1, `Then it is not yet empty: there is still enough for one ${one}.`],
  ], `In ${t} ${one}s, it falls by ${t} ${X} ${p} = ${cm(t * p)}, so ${cm(q * n)} are left. ${cm(q * n)} ${D} ${q} = ${n}, and ${t} + ${n} = ${t + n}.`, INT);
};
/** 2.9.1: one equation comes from two points, and then two amounts are equal. */
const wls: Maker = (r) => {
  const { m, b, x, y, n, c, d } = re(() => { const m = int(r, 3, 5), b = int(r, 2, 6), n = int(r, 2, m - 1), d = int(r, 4, 18), c = (m - n) * d + b, x = int(r, 2, 9), y = int(r, x + 2, 15); return c <= 20 && c > b && x !== d && y !== d ? { m, b, x, y, n, c, d } : undefined; }), C = (k: number) => m * k + b, K = su("{kilometers|miles}"), k1 = su("{kilometer|mile}");
  return xn(r, `The price of taxi A grows steadily: ${x} ${K} cost ${usd(C(x))}, and ${y} ${K} cost ${usd(C(y))}. Taxi B costs ${usd(c)} at the start and ${usd(n)} for each ${k1}. For how many ${K} do both taxis cost the same?`, d, [
    [c / (m - n), `Taxi A has a price at the start, too: ${usd(b)}.`], [(c + b) / (m - n), "Subtract the two starting prices, do not add them."], [(c - b) / (m + n), `Subtract the two prices for each ${k1}, do not add them.`], [m * d + b, "That is the price in dollars. The question asks for the distance."], [d + 1, `Check it: for ${d + 1} ${K}, taxi A costs ${usd(C(d + 1))}, and taxi B costs ${usd(c + n * (d + 1))}.`], [d - 1, `Check it: for ${d - 1} ${K}, taxi A costs ${usd(C(d - 1))}, and taxi B costs ${usd(c + n * (d - 1))}.`],
  ], `Taxi A: the change is ${C(y) - C(x)} for ${y - x} ${K}, so ${m} for each ${k1}, and ${C(x)} ${M} ${m} ${X} ${x} = ${b} at the start. ${m}x + ${b} = ${n}x + ${c} gives x = ${d}.`, INT);
};
/** 2.9.2: the triangle of a line and the two axes. */
const gsi: Maker = (r) => {
  const { a, b, c, s } = re(() => { const a = int(r, 1, 6), b = int(r, 1, 6), c = int(r, 6, 72), p = c / a, q = c / b; return a !== b && gcd(a, gcd(b, c)) === 1 && W(p) && W(q) && p < 25 && q < 25 && W((p * q) / 2) ? { a, b, c, s: half(r) ? 1 : -1 } : undefined; }), p = c / a, q = c / b, t = (k: number) => (k === 1 ? "" : k);
  return xn(r, `The graph of ${nb(`${t(a)}x ${s > 0 ? "+" : M} ${t(b)}y = ${c}`)} makes a triangle with the x-axis and the y-axis. What is its area, in square units?`, (p * q) / 2, [
    [p * q, "That is the area of the rectangle. The triangle is half of it."], [p + q, "These are the two sides on the axes. The area is half of their product."], [(a * b) / 2, `${a} and ${b} are the factors of x and y, not the lengths on the axes.`], [(c * c) / 2, `Divide ${c} by the factors of x and y first.`], [c / 2, "Find where the line crosses each axis first."], [(p * p) / 2, `The two sides on the axes are ${p} and ${q}, not equal.`],
  ], `For y = 0, x = ${p}. For x = 0, y = ${Z(s * q)}. The sides on the axes are ${p} and ${q} units long, and 1/2 ${X} ${p} ${X} ${q} = ${(p * q) / 2}.`, INT);
};
const FM2: R[] = [[1, 2], [1, 3], [2, 3], [3, 2], [3, 4], [2, 5], [3, 5], [1, 4], [1, 5], [2, 1], [3, 1]];
/** 2.9.3: a point of the line far outside the picture. */
const wlg: Maker = (r) => {
  const { g, x, y } = re(() => { const g = l4(r, { m: FM2 }), x = g.m[1] * z(r, 3, 12), y = nv(g.m) * x + g.b; return abs(x) > 7 && abs(y) > 3 && abs(x) < 50 ? { g, x, y: clean(y) } : undefined; }), m = nv(g.m);
  return xn(r, `This line goes on in both directions. For which x is ${nb(`y = ${Z(y)}`)}?`, x, [
    [y / m, `The y-intercept ${Z(g.b)} is missing.`], [(y + g.b) / m, `To find x, ${g.b > 0 ? "subtract" : "add"} ${abs(g.b)} on both sides.`], [-x, "The number is right, but its sign is wrong."], [m * y + g.b, `Here y is ${Z(y)}, not x. Solve the equation for x.`], [clean((y - g.b) * m), `Divide by the slope ${rf(g.m)}, do not multiply.`],
  ], `The line is ${ln(g.m, g.b)}. For y = ${Z(y)}: ${rf(g.m)}${g.m[1] > 1 ? " " : ""}x = ${Z(y - g.b)}, so x = ${Z(x)}.`, { ...SI, pic: q4([{ p: g.d }]) });
};
/** 2.9.4: two lines, far to the right of the picture. */
const sfg: Maker = (r) => {
  const { a, b, x, v } = re(() => { const a = l4(r), b = l4(r), A = nv(a.m), C = nv(b.m), L = (a.m[1] * b.m[1]) / gcd(a.m[1], b.m[1]), x = L * int(r, 2, 15), v = clean(x * (A - C) + a.b - b.b); return a.b !== b.b && abs(A - C) > 0.7 && x >= 8 && x <= 40 && v && abs(v) < 130 ? { a, b, x, v } : undefined; }), A = nv(a.m), C = nv(b.m), ya = clean(A * x + a.b), yb = clean(C * x + b.b), up = v > 0;
  return xn(r, `The two lines go on. For ${nb(`x = ${x}`)}, how many units is line ${up ? "A above line B" : "B above line A"}?`, abs(v), [
    [abs(x * (A - C)), "The two lines do not cross the y-axis at the same point."], [abs(x * (A + C) + a.b - b.b), "Watch the signs of the slopes."], [abs(x * (A - C) - (a.b - b.b)), "Watch the signs of the two y-intercepts."], [abs(up ? ya : yb), `That is only how far line ${up ? "A" : "B"} is from the x-axis.`], [abs(ya + yb), "Subtract the two values of y, do not add them."],
  ], `Line A: ${ln(a.m, a.b)}, so y = ${Z(ya)}. Line B: ${ln(b.m, b.b)}, so y = ${Z(yb)}. ${up ? Z(ya) : Z(yb)} ${M} ${(up ? yb : ya) < 0 ? `(${Z(up ? yb : ya)})` : Z(up ? yb : ya)} = ${Z(abs(v))}.`, { ...INT, pic: q4([{ p: a.d, n: "A" }, { p: b.d, n: "B" }]) });
};
/** 2.9.5: two lines through one point, and their distance on the y-axis. */
const glu: Maker = (r) => {
  const { a, b, m, n } = re(() => { const m = sgn(r, half(r) ? kF(r) : [int(r, 1, 5), 1]), n = sgn(r, half(r) ? kF(r) : [int(r, 1, 5), 1]), a = z(r, 2, 15), b = z(r, 1, 9); return m[1] < 6 && n[1] < 6 && abs(nv(m)) < 6 && abs(nv(n)) < 6 && W(a * nv(m)) && W(a * nv(n)) && nv(m) !== nv(n) ? { a, b, m, n } : undefined; }), p = clean(b - a * nv(m)), q = clean(b - a * nv(n)), v = abs(p - q);
  return xn(r, `Two lines go through ${pt([a, b])}. Their slopes are ${rf(m)} and ${rf(n)}. How many units apart do they cross the y-axis?`, v, [
    [abs(nv(m) - nv(n)), "That is how far apart the lines are 1 unit away from the point."], [abs(a * (nv(m) + nv(n))), "Watch the signs of the slopes."], [abs(p + q), "Subtract the two y-intercepts, do not add them."], [abs(b * (nv(m) - nv(n))), `The way to the y-axis is ${abs(a)}, the first number of the point.`], [Math.max(abs(p), abs(q)), "That is only one y-intercept without its sign."], [0, "They meet in the given point, not on the y-axis."],
  ], `The y-intercepts are ${Z(b)} ${M} ${a < 0 ? `(${Z(a)})` : a} ${X} ${m[0] < 0 || m[1] > 1 ? `(${rf(m)})` : rf(m)} = ${Z(p)} and ${Z(b)} ${M} ${a < 0 ? `(${Z(a)})` : a} ${X} ${n[0] < 0 || n[1] > 1 ? `(${rf(n)})` : rf(n)} = ${Z(q)}. They are ${v} units apart.`, INT);
};
/** 2.9.6: one wrong number in a table. */
const sft: Maker = (r) => {
  const { m, xs, ys, i, bad } = re(() => { const m = sgn(r, half(r) ? kF(r) : ([int(r, 2, 7), 1] as R)), xs = uneven(r, 5, 0, 9).map((x) => x * m[1]), b = z(r, 1, 15), ys = xs.map((x) => (m[0] * x) / m[1] + b), i = int(r, 1, 3), bad = ys[i] + z(r, 1, 4) * (half(r) ? 1 : 2); return m[1] < 5 && ys.every((y) => abs(y) < 70) && !ys.includes(bad) ? { m, xs, ys, i, bad } : undefined; }), j = i === 1 ? 3 : 0, v = ys[i], d1 = ys[j + 1] - ys[j], st = xs[j + 1] - xs[j];
  return xn(r, "One y in this table is wrong. All the other points are on one line. Which number must stand in its place?", v, [
    [bad, `That is the wrong number: y for x = ${xs[i]} does not fit the other points.`], [(ys[i - 1] + ys[i + 1]) / 2, "The steps of x are not equal, so the middle of the numbers next to it does not fit."], [ys[i - 1] + d1, "The steps of x are not equal, so y does not always change by the same number."], [ys[i - 1] + nv(m), `The slope ${rf(m)} is the change for 1 of x.`], [nv(m) * xs[i], `This line does not go through ${pt([0, 0])}.`], [-v, "The number is right, but its sign is wrong."],
  ], `From x = ${xs[j]} to x = ${xs[j + 1]}, y changes by ${Z(d1)}, so the slope is ${Z(d1)} ${D} ${st} = ${rf(m)}. Only y for x = ${xs[i]} does not fit. From x = ${xs[i - 1]} to x = ${xs[i]}, y must change by ${Z(ys[i] - ys[i - 1])}.`, { ...SI, pic: tab(xs, ys.map((y, k) => (k === i ? bad : y))) });
};
export const EXTRA2 = { slt, wxe, vbs, vbf, vbw, eds, mse, msf, emx, mcs, nos, cns, cpr, uni, cop, igp, sgp, gps, s2p, mcc, weg, gpe, wet, wsp, isy, wls, gsi, wlg, sfg, glu, sft };
