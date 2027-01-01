// Algebra 1 Topic 2: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra02.ts works every answer out again.
import { int, pick } from "../gk";
import type { Question } from "../course";
import { abs, fra, lin, type Maker, nb2, pm, pol, pZ, sZ, xn, xq } from "./build";
import { D, gcd, half, M, NB, type R, re, u, X, z } from "./shared";
import { ln, q4, seg } from "../g8/t02";
import { tab } from "./pics";
import { mA, mI, pS, sT, toS } from "./t02";

type XY = [number, number];
const SI = { int: true, below: true } as const, WR = "The number is right, but its sign is wrong.";
const mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
const P = ([x, y]: XY) => `(${sZ(x)},${NB}${sZ(y)})`, v = (m: R) => m[0] / m[1], R1 = (n: number): R => [n, 1];
const nr = (a: number, b: number): R => { const g = gcd(abs(a), abs(b)) || 1, s = b < 0 ? -g : g; return [a / s + 0, b / s + 0]; };
const sl = (m: R) => (m[1] === 1 ? sZ(m[0]) : `${m[0] < 0 ? M : ""}${abs(m[0])}/${m[1]}`), psl = (m: R) => (m[0] < 0 ? `(${sl(m)})` : sl(m));
/** m·n as a fraction plus c */
const mb = (m: R, n: number, c: number): R => nr(m[0] * n + c * m[1], m[1]);

/** 2.1.1: read the line, then move it in two directions */
const sig: Maker = mk((r) => {
  const m = mA(r), b = z(r, 1, 3), p = seg(m, b, 5, 3) as XY[], h = z(r, 1, 4), w = z(r, 1, 4); if (p.length < 2) return undefined;
  const a = p[0], c = p[p.length - 1], n = mb(m, -h, b + w), L = (k: R, t: R) => ln(k, t), side = h > 0 ? "right" : "left";
  return xq(r, `The line in the graph is moved ${abs(h)} to the ${side} and ${abs(w)} ${w > 0 ? "up" : "down"}. What is the equation of the new line?`, L(m, n), [
    [L(m, mb(m, h, b + w)), `That line is moved to the ${h > 0 ? "left" : "right"}. Take one point of the line and move it.`], [L(m, R1(b + w)), `That is only the way ${w > 0 ? "up" : "down"}. The line also moves to the ${side}.`], [L(m, R1(b + w + h)), "A move to the side is not a move up. Multiply it by the slope."], [L(m, mb(m, -h, b - w)), `The line goes ${w > 0 ? "up" : "down"}, so b gets ${w > 0 ? "greater" : "less"}.`], [L(nr(-m[0], m[1]), n), `The slope stays ${sl(m)}. Look which way the line goes.`], [L(m, mb(m, -h, b)), `That is only the way to the ${side}. The line also moves ${w > 0 ? "up" : "down"}.`],
  ], `The line goes through (0,${NB}${sZ(b)}) and its slope is ${sl(m)}. This point moves to ${P([h, b + w])}, and the slope stays the same. ${nb2(`${sZ(b + w)} = ${psl(m)} ${X} ${pZ(h)} + b`)}, so b = ${sl(n)}.`, { pic: q4([{ p: [a, c] }]) });
});
/** 2.1.2: a steady change between two times of the clock */
const ck = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
const wlw: Maker = mk((r) => {
  const t1 = 480 + 5 * int(r, 0, 24), per = pick(r, [5, 10, 15, 20]), d = u(pick(r, [1, 2, 3, 4]), pick(r, [1, 2])), n = int(r, 2, 4), k = int(r, 2, 6), end = u(int(r, 5, 60), int(r, 4, 24)), T = per * (n + k); if (T > 150 || per * n < 20) return undefined;
  const h2 = end + d * k, h1 = h2 + d * n, U = u("cm", "in."), t2 = t1 + per * n, a = t1 + T;
  return xq(r, `Water flows out of a tank at a steady rate. At ${ck(t1)} the water is ${h1} ${U} deep, and at ${ck(t2)} it is ${h2} ${U} deep. At what time is it ${end} ${U} deep?`, ck(a), [
    [ck(t1 + per * k), `The water still falls by ${h2 - end} ${U} after ${ck(t2)}, not after ${ck(t1)}.`], [ck(t2 + T), `In ${T} minutes the water falls by ${h1 - end} ${U}. Count them from ${ck(t1)}.`], [ck(t2 + per * n), `Until then the water falls by ${h1 - h2} ${U} once more. From ${h2} ${U} to ${end} ${U} it is ${h2 - end} ${U}.`], [ck(a + per), "That is too late. Find the time for the whole change, and add it to the start."], [ck(a - per), "That is too early. Find the time for the whole change, and add it to the start."],
  ], `In ${per * n} minutes the water falls by ${h1} ${M} ${h2} = ${h1 - h2} ${U}, so it falls by ${d} ${U} in ${per} minutes. From ${h1} ${U} to ${end} ${U} it falls by ${h1 - end} ${U}. That takes ${h1 - end} ${D} ${d} ${X} ${per} = ${T} minutes, and ${ck(t1)} plus ${T} minutes is ${ck(a)}.`);
});
/** 2.1.3: two candles that go out at the same time */
const isi: Maker = mk((r) => {
  const T = pick(r, [4, 5, 6, 7, 8]), a = pick(r, [1, 2, 3, 4, 5]), b = pick(r, [1, 2, 3, 4, 5]); if (a === b || (T % 2 && (a % 2 || b % 2)) || Math.max(a, b) * T > u(50, 24)) return undefined;
  const A = (a * T) / 2, B = (b * T) / 2, e = abs(A - B), U = u("cm", "in."), W = u("centimeters", "inches"), F = (m: number, c: number) => `S${NB}=${NB}${M}${m === 1 ? "" : m}h${NB}+${NB}${c}`;
  return xq(r, `L${NB}=${NB}${M}${a === 2 ? "" : a / 2}h${NB}+${NB}${A} is the length of a candle in ${W} after h hours. A second candle is lit at the same time. At the start it is ${e} ${U} ${B > A ? "longer" : "shorter"}, and the two candles go out at the same time. Which function gives its length S?`, F(b / 2, B), [
    [F(a / 2, B), `This candle goes out after ${fra((B * 2) / a)} hours, not after ${T} hours.`], [F(b / 2, A), `At the start the second candle is ${B} ${U} long.`], [F(a / 2 + e, B), `The ${e} ${U} belong to the start, not to each hour.`], [F(b / 2, abs(2 * A - B) || B + e), `The second candle is ${B > A ? "longer" : "shorter"} than the first one at the start.`], [F(T, B), `${T} is the number of hours. The candle loses ${B} ${D} ${T} ${U} each hour.`],
  ], `The first candle goes out when L is 0: ${A} ${D} ${a / 2} = ${T} hours. The second one is ${B} ${U} long at the start and also burns for ${T} hours, so it loses ${B} ${D} ${T} = ${b / 2} ${U} each hour.`);
});
/** 2.1.4: the slope is hidden in the two intercepts */
const swe: Maker = mk((r) => {
  const k = z(r, 2, 6), j = z(r, 1, 4), b = z(r, 1, 9), x = k * j, y = b - j, m = nr(-1, k); if (!y || abs(x) > 20) return undefined;
  return xq(r, `The x-intercept of a line is ${sZ(k)} times its y-intercept, and the y-intercept is not 0. The line goes through ${P([x, y])}. What is its equation?`, ln(m, b), [
    [ln(nr(1, k), y - j), `From (${sZ(k)}b,${NB}0) to (0,${NB}b), y changes by b and x by ${sZ(-k)}b. So the slope is ${sl(m)}.`], [ln(R1(-k), y + k * x), "Divide the change of y by the change of x, not the other way around."], [ln(R1(k), y - k * x), `${sZ(k)} is not the slope. Find the slope from the two intercepts.`], [ln(m, y), `${sZ(y)} is the y-value for x = ${sZ(x)}, not for x = 0.`], [ln(m, y - j || -b), `Put the point into y = mx + b and solve for b. Look at the signs.`],
  ].filter(([t]) => /[+−] \d+$/.test((t as string).replace(/\u00a0/g, " "))) as [string, string][], `If the y-intercept is b, the line goes through (0,${NB}b) and (${sZ(k)}b,${NB}0). The slope is ${M}b/(${sZ(k)}b) = ${sl(m)}. Put in ${P([x, y])}: ${nb2(`${sZ(y)} = ${sZ(-j)} + b`)}, so b = ${sZ(b)}.`);
});
/** 2.1.5: two numbers are missing, one in each row */
const sft: Maker = mk((r) => {
  const m = mA(r), b = z(r, 1, 12), ks = [0, int(r, 1, 2), 0, 0]; ks[2] = ks[1] + int(r, 1, 3); ks[3] = ks[2] + int(r, 1, 3);
  const s = int(r, -3, 1), xs = ks.map((k) => (k + s) * m[1]), ys = xs.map((x) => (m[0] * x) / m[1] + b), [i, j] = pick(r, [[0, 2], [1, 3], [0, 3], [1, 2], [2, 0], [3, 1], [3, 0], [2, 1]] as XY[]), a = ys[i], c = xs[j], t = a + c, rest = [0, 1, 2, 3].filter((k) => k !== i && k !== j), [e, f] = rest; if (ys.some((y) => abs(y) > 60) || !a || !c) return undefined;
  const step = ys[1] - ys[0], al = i ? ys[i - 1] + step : ys[1] - step;
  return xn(r, "The points of this table are all on one line. What is a + b?", t, [
    [a, "That is only a."], [c, "That is only b."], [al + c, `The steps in the table are not all equal. Use the slope, ${sl(m)}.`], [a - c, "That is a minus b."], [2 * (v(m) * xs[i]) - a + c, "Look at the sign of the slope."], [c + ys[e], "Each number of the table belongs to one point only. Find a with the slope."], [-t, WR],
  ], `From ${P([xs[e], ys[e]])} and ${P([xs[f], ys[f]])}, the slope is ${sl(nr(ys[f] - ys[e], xs[f] - xs[e]))}. From x = ${sZ(xs[e])} to x = ${sZ(xs[i])}, y changes by ${sZ(a - ys[e])}, so a = ${sZ(a)}. For y = ${sZ(ys[j])}, x is ${sZ(c)}, so b = ${sZ(c)}. And ${sZ(a)} + ${pZ(c)} = ${sZ(t)}.`, { ...SI, pic: tab(xs.map((x, k) => (k === j ? "b" : x)), ys.map((y, k) => (k === i ? "a" : y))) });
});
/** 2.1.6: a point without y and a point without x */
const mcs: Maker = mk((r) => {
  const m = mA(r), x = z(r, 1, 9), y = z(r, 1, 9), k = z(r, 1, 3), l = z(r, 1, 4); if (k === l) return undefined; const x1 = x + k * m[1], a = y + k * m[0], b = x + l * m[1], y3 = y + l * m[0], t = a + b; if (!a || !b || !x1 || !y3) return undefined;
  return xn(r, `The points (${sZ(x1)},${NB}a), ${P([x, y])} and (b,${NB}${sZ(y3)}) are all on a line with the slope ${sl(m)}. What is a + b?`, t, [
    [a, "That is only a."], [b, "That is only b."], [y - k * m[0] + b, `From x = ${sZ(x)} to x = ${sZ(x1)}, x changes by ${sZ(x1 - x)}. Look at the sign.`], [a + x - l * m[1], `From y = ${sZ(y)} to y = ${sZ(y3)}, y changes by ${sZ(y3 - y)}. Look at the sign.`], [a + x + l * m[0] * m[0], "To find the change of x, divide the change of y by the slope, do not multiply."], [a - b, "That is a minus b."],
  ], `From ${P([x, y])} to the first point, x changes by ${sZ(x1 - x)}, so y changes by ${psl(m)} ${X} ${pZ(x1 - x)} = ${sZ(a - y)}: a = ${sZ(a)}. To the last point, y changes by ${sZ(y3 - y)}, so x changes by ${sZ(y3 - y)} ${D} ${psl(m)} = ${sZ(b - x)}: b = ${sZ(b)}. And ${sZ(a)} + ${pZ(b)} = ${sZ(t)}.`, SI);
});
/** 2.2.1: the point of the line with two equal coordinates */
const psg: Maker = mk((r) => {
  const m = pick(r, [-5, -4, -3, -2, 2, 3, 4, 5, 6]), t = z(r, 1, 9), d = z(r, 1, 4), a = t - d, b = t - m * d; if (!a || !b || a === b || abs(b) > 30) return undefined;
  return xn(r, `The line ${pS(R1(m), [a, b])} has exactly one point whose two coordinates are equal. Which number are they?`, t, [
    [b - m * a, "That is the y-intercept. Its x-coordinate is 0."], [a, `The line goes through ${P([a, b])}, but these two coordinates are different.`], [b, `The line goes through ${P([a, b])}, but these two coordinates are different.`], [-t, WR], [(b + m * a) / (1 - m), "Look at the sign in the parentheses when you multiply out."], [(b - m * a) / (1 + m), "Look at the signs when you bring x to one side."],
  ], `If both coordinates are equal, y is x: ${nb2(`x ${pm(-b)} = ${sZ(m)}(x ${pm(-a)})`)}. Multiply out: ${nb2(`x ${pm(-b)} = ${lin(m, -m * a)}`)}. So ${nb2(`${pol([1 - m, "x"])} = ${sZ(b - m * a)}`)} and x = ${sZ(t)}. Check: the point ${P([t, t])} is on the line.`, SI);
});
/** 2.2.2: the point of the equation is not one of the two given points */
const psw: Maker = mk((r) => {
  const m = mA(r), c = z(r, 1, 9), [k, l] = [z(r, 1, 3), z(r, 1, 3)]; if (k === l) return undefined; const A: XY = [c + k * m[1], k * m[0]], B: XY = [c + l * m[1], l * m[0]], F = (n: R, x: number) => pS(n, [x, 0]); if (!A[0] || !B[0]) return undefined;
  return xq(r, `A line goes through ${P(A)} and ${P(B)}. Somebody writes its equation in point-slope form and takes the point where the line meets the x-axis. What is the equation?`, F(m, c), [
    [F(m, -c), `That line meets the x-axis at ${sZ(-c)}. In point-slope form, the x-coordinate is subtracted.`], [F(m, A[0]), `For x = ${sZ(A[0])}, y must be ${sZ(A[1])}, not 0.`], [F(m, B[0]), `For x = ${sZ(B[0])}, y must be ${sZ(B[1])}, not 0.`], [F(nr(-m[0], m[1]), c), "The sign of the slope is wrong. Subtract in the same order above and below."], [F(nr(m[1], m[0]), c), "Divide the change of y by the change of x, not the other way around."],
  ], `The slope is ${sl(m)}. On the x-axis, y is 0. From ${P(A)} to this point, y changes by ${sZ(-A[1])}, so x changes by ${sZ(-A[1])} ${D} ${psl(m)} = ${sZ(c - A[0])}. The point is ${P([c, 0])}.`);
});
/** 2.3.1: the intercepts are the sides of a triangle */
const sfi: Maker = mk((r) => {
  const a = int(r, 1, 9), b = int(r, 1, 9), g = gcd(a, b), k = int(r, 1, 6), c = ((a * b) / g) * k, p = c / a, w = c / b; if (g > 1 || a === b || (p * w) % 2 || p * w > 400 || p === 1 || w === 1) return undefined; const A = (p * w) / 2, s = Math.sqrt(a * b * A);
  return xn(r, `In ${nb2(`${pol([a, "x"], [b, "y"])} = c`)}, the number c is greater than 0. The line makes a triangle with the x-axis and the y-axis, and the area of this triangle is ${A} square units. Which number is c?`, c, [
    [p * w, "That is the product of the two intercepts. It is not c itself."], [A, "That is the area, not c."], [p + w, "That is the sum of the two intercepts."], [Math.round(s * 1) === s ? s : c / 2, "The area of a triangle is half of base times height. Look where the 2 belongs."], [2 * c, "With a c twice as large, the area is four times as large."], [a * b, `Then the intercepts are ${b} and ${a}, and the area is ${(a * b) / 2}.`],
  ], `The intercepts are ${a === 1 ? "c" : `c/${a}`} and ${b === 1 ? "c" : `c/${b}`}. They are the base and the height, so the area is c²/${2 * a * b} = ${A}. Then c² = ${sZ(c * c)}, and c = ${c}.`, { int: true });
});
/** 2.3.2: from the graph back to the equation */
const sfl: Maker = mk((r) => {
  const p = z(r, 1, 5), w = z(r, 1, 3), L = (abs(p) * abs(w)) / gcd(abs(p), abs(w)), c = L * z(r, 1, 4), a = c / p, b = c / w, t = a + b; if (abs(c) < 4 || abs(p) === abs(w) || abs(c) > 40) return undefined;
  return xn(r, `The line in the graph has the equation ${nb2(`ax + by = ${sZ(c)}`)}. What is a + b?`, t, [
    [a, "That is only a."], [b, "That is only b."], [p + w, "That is the sum of the two intercepts. Put each intercept into the equation."], [a - b, "Look at the sign of b: put in the y-intercept."], [b - a, "Look at the sign of a: put in the x-intercept."], [-t, WR], [c, `${sZ(c)} is the number on the right side.`],
  ], `The line goes through ${P([p, 0])} and ${P([0, w])}. For the first point, ${nb2(`a ${X} ${pZ(p)} = ${sZ(c)}`)}, so a = ${sZ(a)}. For the second point, ${nb2(`b ${X} ${pZ(w)} = ${sZ(c)}`)}, so b = ${sZ(b)}. And ${sZ(a)} + ${pZ(b)} = ${sZ(t)}.`, { ...SI, pic: q4([{ p: [[p, 0], [0, w]] }]) });
});
/** 2.3.3: three hidden lines and the area */
const ghv: Maker = mk((r) => {
  const x1 = z(r, 1, 8), x2 = z(r, 1, 8), y1 = z(r, 1, 8), h = int(r, 2, 9), up = half(r), k = y1 + (up ? h : -h), w = abs(x1 - x2), E = (s: string, n: number) => { const a = int(r, 2, 6), b = z(r, 1, 9); return `${pol([a, s], [b, ""])} = ${sZ(a * n + b)}`; }; if (x1 === x2 || w < 2 || w === h || !k) return undefined; const A = w * h;
  return xn(r, `The lines ${nb2(E("x", x1))}, ${nb2(E("x", x2))}, ${nb2(E("y", y1))} and ${nb2("y = k")} make a rectangle with an area of ${A} square units. The line ${nb2("y = k")} is ${up ? "above" : "below"} the line ${nb2(`y = ${sZ(y1)}`)}. Which number is k?`, k, [
    [y1 + (up ? -h : h), `That line is ${up ? "below" : "above"} the other horizontal line.`], [up ? h : -h, `${h} is the distance between the two horizontal lines. Start at y = ${sZ(y1)}.`], [y1 + (up ? w : -w), `${w} is the other side of the rectangle.`], [x2 + (up ? h : -h), "Lines with y are horizontal. Count from the line with y."], [-k, WR],
  ], `The vertical lines are x = ${sZ(x1)} and x = ${sZ(x2)}, so they are ${w} apart. The height is ${A} ${D} ${w} = ${h}. From y = ${sZ(y1)}, go ${h} ${up ? "up" : "down"}: k = ${sZ(y1)} ${up ? "+" : M} ${h} = ${sZ(k)}.`, SI);
});
/** 2.3.4: from two points to whole numbers without a common factor */
const wsf: Maker = mk((r) => {
  const m = mA(r), A: XY = [z(r, 1, 6), z(r, 1, 6)], k = int(r, 2, 3), B: XY = [A[0] + k * m[1], A[1] + k * m[0]], b = mb(m, -A[0], A[1]), [a, c, d] = toS(m, b), t = a + c + d; if (!d || !B[0] || !B[1]) return undefined;
  return xn(r, `The line through ${P(A)} and ${P(B)} is written in standard form, ${nb2("Ax + By = C")}. A, B and C are integers with no common factor but 1, and A is greater than 0. What is A + B + C?`, t, [
    [k * t, `A, B and C still have the common factor ${k}.`], [a - c + d, "Look at the sign of B."], [a + c - d, "Look at the sign of C."], [-t, "A must be greater than 0. Then all three signs change."], [d, "That is only C."], [a + c, "C counts, too."],
  ], `The slope is ${sl(m)}, and the line is ${nb2(sT([a, c, d]))}. Check with ${P(A)}: ${sZ(a)} ${X} ${pZ(A[0])} + ${pZ(c)} ${X} ${pZ(A[1])} = ${sZ(d)}. So the sum is ${sZ(a)} + ${pZ(c)} + ${pZ(d)} = ${sZ(t)}.`, SI);
});
/** 2.3.5: a line that divides a rectangle */
const ehv: Maker = mk((r) => {
  const n = int(r, 2, 5), j = int(r, 1, 4), ver = half(r), lo = int(r, -9, 3), o = int(r, -9, 4), h = int(r, 3, 9), big = half(r), W = (n + 1) * j, hi = lo + W, t = big ? lo + n * j : lo + j, L = (s: string, c: number) => `${s}${NB}=${NB}${sZ(c)}`, [s, s2] = ver ? ["x", "y"] : ["y", "x"], [fst, snd] = ver ? ["left", "right"] : ["lower", "upper"]; if (h === W) return undefined;
  const e = [L(s, lo), L(s, hi)], f = [L(s2, o), L(s2, o + h)], [x, y] = ver ? [e, f] : [f, e];
  return xq(r, `The lines ${x[0]}, ${x[1]}, ${y[0]} and ${y[1]} make a rectangle. A ${ver ? "vertical" : "horizontal"} line cuts it into two parts, and the ${big ? fst : snd} part is ${n} times as large as the other one. What is the equation of this line?`, L(s, t), [
    [L(s, big ? lo + j : lo + n * j), `Then the ${big ? snd : fst} part is the larger one.`], [L(s2, t), `That line is ${ver ? "horizontal" : "vertical"}.`], [L(s, big ? n * j : j), `${big ? n * j : j} is the distance from ${e[0]}. Start to count there.`], [L(s, lo + W / n), `The whole rectangle has ${n + 1} equal shares, not ${n}.`], [L(s, lo + W / 2), "That line makes two equal parts."],
  ].filter(([c]) => !/\.\d/.test(c)) as [string, string][], `From ${e[0]} to ${e[1]} it is ${W}. One part has ${n} shares and the other one has 1, so there are ${n + 1} shares of ${W} ${D} ${n + 1} = ${j}. The ${fst} part has ${big ? n : 1}: ${sZ(lo)} + ${big ? n * j : j} = ${sZ(t)}.`);
});
/** 2.4.1: a right angle at B */
const spp: Maker = mk((r) => {
  const p = z(r, 1, 6), w = z(r, 1, 6), B: XY = [z(r, 1, 7), z(r, 1, 7)], t = z(r, 1, 2), g = gcd(abs(p), abs(w)), A: XY = [B[0] + p, B[1] + w], k = B[0] - (t * w) / g, y = B[1] + (t * p) / g; if (!A[0] || !A[1] || !y || !k || abs(p) === abs(w)) return undefined; const m = nr(w, p), n = nr(-p, w);
  return xn(r, `In the triangle with the corners ${nb2("A")} ${P(A)}, ${nb2("B")} ${P(B)} and ${nb2("C")} (k,${NB}${sZ(y)}), the angle at B is a right angle. Which number is k?`, k, [
    [B[0] + (t * w) / g, `Then the slope from B to C is ${sl(nr(p, w))}. The sign must change, too.`], [B[0] + (t * p * p) / (g * w), `Then the slope from B to C is ${sl(m)}, as from A to B. Turn it upside down and change its sign.`], [A[0] - (t * w) / g, "The right angle is at B, so start at B."], [B[0], "Then the side from B to C is vertical, but the side from A to B is not horizontal."], [-k, WR], [-(t * w) / g, `That is only the change of x from B. Add it to ${sZ(B[0])}.`],
  ], `From A to B the slope is ${sl(m)}. The slope from B to C must be ${sl(n)}, because ${psl(m)} ${X} ${psl(n)} = ${M}1. From B to C, y changes by ${sZ(y - B[1])}, so x changes by ${sZ(y - B[1])} ${D} ${psl(n)} = ${sZ(k - B[0])}. Then k = ${sZ(B[0])} + ${pZ(k - B[0])} = ${sZ(k)}.`, SI);
});
/** 2.4.2: where the perpendicular meets the line */
const wpp: Maker = mk((r) => {
  const m = half(r) ? mI(r, 1, 4) : mA(r), F: XY = [z(r, 1, 6), z(r, 1, 6)], s = z(r, 1, 2), Q: XY = [F[0] - s * m[0], F[1] + s * m[1]], b = mb(m, -F[0], F[1]), n = nr(-m[1], m[0]), c = mb(n, -Q[0], Q[1]); if (b[1] > 1 || !b[0] || !Q[0] || !Q[1] || c[1] > 6) return undefined;
  const at = (x: number): XY => [x, v(m) * x + b[0]], ok = (p: XY) => p.every((x) => Number.isInteger(x)), G: XY = [Q[0] + (F[1] - Q[1]), Q[1] + (F[0] - Q[0])], H = at(Q[0]), K: XY = [2 * F[0] - Q[0], 2 * F[1] - Q[1]];
  const op: [XY, string][] = [[[F[1], F[0]], "The x-coordinate comes first."], [H, `That point is straight ${H[1] > Q[1] ? "above" : "below"} ${P(Q)}. The way there is vertical, not perpendicular to the line.`], [K, "That point is as far on the other side of the line."], [[0, b[0]], "That is where the given line crosses the y-axis."], [G, "This point is not on the given line. Put it into the equation."], [[-F[0], -F[1]], "The signs of both coordinates are wrong."]];
  return xq(r, `A line goes through ${P(Q)} and is perpendicular to ${ln(m, b)}. At which point do the two lines meet?`, P(F), op.filter(([p]) => ok(p) && !(p[0] === F[0] && p[1] === F[1])).map(([p, t]) => [P(p), t]),
    `The perpendicular slope is ${sl(n)}, so this line is ${ln(n, c)}. Set the two right sides equal: ${nb2(`${ln(m, b).slice(4)} = ${ln(n, c).slice(4)}`)}. That gives x = ${sZ(F[0])}, and then y = ${sZ(F[1])}.`);
});
export const EXTRA2 = { sig, wlw, isi, swe, sft, mcs, psg, psw, sfi, sfl, ghv, wsf, ehv, spp, wpp };
