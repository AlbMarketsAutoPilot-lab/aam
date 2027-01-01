// Grade 8 Topic 6: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g8/extra06.ts works every answer out again.
import type { Question } from "../course";
import { int, pick, type Rnd, shuffled } from "../gk";
import { clean, type Cn, type Maker, su, xn, xt } from "./build";
import { cm, D, half, M, nb, NB, type R, re, u, X } from "./shared";
import { ln, rf, z } from "./t02";
import { pt, Z, Zp } from "./t05";
import { all8, alp, angs, corn, f2, goes, L3, long, mi, ms, type Mv, nums, plane, pQ, rel, RL, ro, shape, TO, TRI, trv, twoE } from "./t06";

type XY = [number, number];
const INT = { int: true } as const, SI = { int: true, below: true } as const, DEG = { int: true, f: (v: number) => `${v}°`, ok: (v: number) => v > 0 && v < 180 } as const, PC = { int: true, f: (v: number) => `${v}%` } as const;
const abs = Math.abs, W = (v: number) => Number.isInteger(clean(v)), un = (n: number) => `${n} unit${n === 1 ? "" : "s"}`, sgn = (n: number) => `${n < 0 ? M : "+"} ${cm(abs(n))}`, L = (m: number, b: number) => ln([m, 1], b);
const px = (r: Rnd, q: string, a: XY, c: [XY, string][], w: string, ex: Partial<Question> = {}) => pQ(r, "extra", q, a, c, w, ex);
const add = (a: XY, b: XY): XY => [a[0] + b[0], a[1] + b[1]], sub = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]], mul = (a: XY, k: number): XY => [a[0] * k, a[1] * k];
const far = (p: XY) => abs(p[0]) !== abs(p[1]) && !!p[0] && !!p[1], P0 = (r: Rnd, n: number): XY => re(() => { const p: XY = [z(r, 1, n), z(r, 1, n)]; return far(p) ? p : undefined; });
const one = (F: XY[], n: string): Partial<Question> => ({ pic: plane({ figs: [{ p: F, n: [...n] }] }) });
const pmx = (v: string, n: number) => nb(`${v} ${sgn(n)}`);

/** 6.1.1: one corner lands on another one. */
const tg: Maker = (r) => re(() => {
  const n = pick(r, L3), F = shape(r, TRI, 5, 3), [i, j, k] = shuffled(r, [0, 1, 2]), v = sub(F[j], F[i]), a = add(F[k], v); if (!v[0] || !v[1] || abs(v[0]) === abs(v[1])) return undefined;
  return px(r, `${n} is translated, so that ${n[i]} lands exactly where ${n[j]} was. Where does ${n[k]} land?`, a, [
    [sub(F[k], v), `That is the move from ${n[j]} to ${n[i]}. The direction is wrong.`], [add(F[j], v), `That is where ${n[j]} lands.`], [add(F[k], [v[1], v[0]]), "The two numbers are switched: left and right belong to x, up and down to y."], [add(F[k], [v[0], 0]), "Move it up or down, too."], [add(F[k], [0, v[1]]), "Move it left or right, too."],
  ], `From ${n[i]}${pt(F[i])} to ${n[j]}${pt(F[j])} it is ${long(...v)}. ${n[k]}${pt(F[k])} goes the same way, to ${pt(a)}.`, one(F, n));
});
/** 6.1.2: the same translation many times. */
const tc: Maker = (r) => re(() => {
  const A = P0(r, 9), v = P0(r, 6), B = add(A, v), P = P0(r, 20), k = int(r, 3, 9), e = add(P, mul(v, k));
  return px(r, `A translation takes A${pt(A)} to A′${pt(B)}. Point P${pt(P)} makes this translation ${k} times in a row. Where does it end?`, e, [
    [add(P, v), `That is after the first time. It moves ${k} times.`], [add(P, mul(v, k - 1)), `That is after ${k - 1} times. It moves ${k} times.`], [add(P, mul(v, k + 1)), `That is after ${k + 1} times. It moves only ${k} times.`], [add(A, mul(v, k)), "That starts at A. Start at P."], [sub(P, mul(v, k)), "That goes from A′ to A. The direction is wrong."], [add(P, [v[0] * k, v[1]]), `The change of y also happens ${k} times.`], [add(P, [v[0], v[1] * k]), `The change of x also happens ${k} times.`],
  ], `From A to A′ it is ${long(...v)}. ${k} times, that is ${long(...mul(v, k))}. So P ends at ${pt(e)}.`);
});
/** 6.1.3: the image lies on a line. */
const tw: Maker = (r) => {
  const { p, q, b, m, c, x, a } = re(() => { const p = z(r, 1, 9), q = z(r, 1, 9), b = z(r, 2, 12), m = z(r, 2, 5), c = z(r, 1, 12), x = (q + b - c) / m, a = x - p; return W(x) && abs(x) < 15 && a && x && abs(a) < 16 && a !== b ? { p, q, b, m, c, x, a } : undefined; }), y = q + b;
  return xn(r, `The rule ${TO}(x + a,${NB}${pmx("y", b)}) takes P${pt([p, q])} to a point on the line ${L(m, c)}. What is a?`, a, [
    [x, `That is x of the image. P starts at x = ${Z(p)}.`], [-a, `${Z(p)} + a = ${Z(x)}: watch the sign of a.`], [x + p, `Subtract ${Zp(p)} from ${Z(x)}, do not add it.`], [(q - c) / m - p, `Use y of the image, ${Z(y)}, not y of P.`], [m * y + c - p, `${Z(y)} is y of the image, not x.`], [(y + c) / m - p, `Watch the sign of ${Z(c)} when you solve for x.`],
  ], `y of the image is ${Z(q)} ${sgn(b)} = ${Z(y)}. On the line: ${Z(y)} = ${nb(`${Z(m)}x ${sgn(c)}`)}, so x = ${Z(x)}. Then ${Z(p)} + a = ${Z(x)}, and a = ${Z(a)}.`, SI);
};
/** 6.2.1: the triangle of a corner and its two mirror images. */
const mg: Maker = (r) => {
  const { n, F, i } = re(() => { const n = pick(r, L3), F = shape(r, TRI, 5, 3), i = int(r, 0, 2); return far(F[i]) && abs(F[i][0] * F[i][1]) > 1 ? { n, F, i } : undefined; }), [x, y] = F[i], a = 2 * abs(x), b = 2 * abs(y), v = (a * b) / 2, N = n[i];
  return xn(r, `${N} is reflected across the x-axis to ${N}′ and across the y-axis to ${N}″. How many square units does the triangle ${N}${NB}${N}′${NB}${N}″ have?`, v, [
    [a * b, "That is the area of a rectangle. A triangle has half of it."], [v / 2, `From ${N} to its image, it is two times the distance to the axis.`], [v / 4, `From ${N} to its image, it is two times the distance to the axis.`], [a + b, "That is the sum of two sides, not the area."], [(a * a) / 2, `The two sides are ${b} and ${a} units long.`], [(b * b) / 2, `The two sides are ${b} and ${a} units long.`],
  ], `${N} is ${pt([x, y])}, so ${N}′ is ${pt([x, -y])} and ${N}″ is ${pt([-x, y])}. The two sides at ${N} are ${b} and ${a} units long, with a right angle. ${a} ${X} ${b} ${D} 2 = ${v}.`, { int: true, ...one(F, n) });
};
/** 6.2.2: the distance between a point and its image. */
const mc: Maker = (r) => {
  const { c, h, s, v, t } = re(() => { const c = z(r, 1, 9), t = pick(r, [1, 1, 2]), h = int(r, 3, 15), s = half(r) ? 1 : -1, v = (s * h - c) / t; return W(v) && v ? { c, h, s, v, t } : undefined; }), yx = half(r), o = z(r, 2, 12), e = pmx(`${t === 1 ? "" : t}k`, c), P = yx ? `(${e},${NB}${Z(o)})` : `(${Z(o)},${NB}${e})`, ax = yx ? "y" : "x", side = yx ? (s > 0 ? "to the right of" : "to the left of") : s > 0 ? "above" : "below";
  return xn(r, `Point P${P} lies ${side} the ${ax}-axis. It is reflected across the ${ax}-axis, and P and its image are ${un(2 * h)} apart. What is k?`, v, [
    [(-s * h - c) / t, `That is a point on the other side of the ${ax}-axis.`], [(s * 2 * h - c) / t, `The axis is in the middle: P is only ${un(h)} away from it.`], [s * h, `That is ${yx ? "x" : "y"} of P. Solve ${e} = ${Z(s * h)}.`], [(s * h + c) / t, `Watch the sign of ${Z(c)} when you solve for k.`], [s * h - c, t > 1 ? `Divide by ${t}, too.` : ""], [-v, "The number is right, but its sign is wrong."],
  ].filter(([, w]) => w) as Cn[], `The axis is in the middle, so P is ${un(h)} away from it. P lies ${side} the axis, so ${e} = ${Z(s * h)} and k = ${Z(v)}.`, SI);
};
const TD: Record<string, string> = { "90": "90° counterclockwise", "-90": "90° clockwise", "180": "180°" };
/** 6.3.1: a turn about a corner of the figure. */
const rg: Maker = (r) => re(() => {
  const n = pick(r, L3), F = shape(r, TRI, 5, 3), [i, j] = shuffled(r, [0, 1, 2]), d = pick(r, [90, -90, 180] as const), v = sub(F[j], F[i]), e = add(F[i], ro(d).f(v)); if (!v[0] || !v[1] || !goes(F, F.map((q) => mul(q, -1)), i) || !far(F[j])) return undefined;
  return px(r, `Rotate ${n} ${nb(TD[d])} about its corner ${n[i]}, not about the origin. Where does ${n[j]} go?`, e, [
    [ro(d).f(F[j]), `That is a turn about the origin. The center is ${n[i]}${pt(F[i])}.`], [add(F[i], ro(d === 180 ? 90 : (-d as 90)).f(v)), d === 180 ? "That is only a quarter turn." : "That is the turn in the other direction."], [add(F[i], d === 180 ? ro(-90).f(v) : mul(v, -1)), d === 180 ? "That is only a quarter turn." : "That is a half turn, 180°."], [ro(d).f(v), `Count this way from ${n[i]}, not from the origin.`],
  ], `From ${n[i]} to ${n[j]} it is ${long(...v)}. After the turn, this is ${long(...ro(d).f(v))}. From ${n[i]}${pt(F[i])}, that leads to ${pt(f2(e))}.`, one(F, n));
});
/** 6.3.2: the image after a turn lies on a line. */
const rc: Maker = (r) => {
  const { d, q, m, b, k } = re(() => { const d = pick(r, [90, -90, 90, -90, 180] as const), q = z(r, 2, 9), m = z(r, 2, 5), b = z(r, 1, 12), k = d === 90 ? m * -q + b : d === -90 ? -(m * q + b) : (q + b) / m; return W(k) && k && abs(k) < 40 && abs(k) !== abs(q) ? { d, q, m, b, k } : undefined; }), im = d === 90 ? `(${Z(-q)},${NB}k)` : d === -90 ? `(${Z(q)},${NB}${M}k)` : `(${M}k,${NB}${Z(-q)})`;
  return xn(r, `Point P(k,${NB}${Z(q)}) is rotated ${TD[d]} about the origin. Its image lies on the line ${L(m, b)}. What is k?`, k, [
    [-k, "Look at the signs of the image again."], [d === 90 ? -(m * q + b) : d === -90 ? m * -q + b : m * -q + b, d === 180 ? "For a half turn, the numbers do not change places." : "That is the turn in the other direction."], [(q - b) / m, "That puts P on the line, not its image."], [m * q + b, d === 180 ? "For a half turn, the numbers do not change places." : `The image is ${im}. Look at the signs.`], [d === 180 ? (q - b) / m : m * k + b, `The image is ${im}. Put its two numbers into the equation.`], [b, "That is the y-intercept of the line."],
  ], `The image is ${im}. On the line: ${d === 90 ? `k = ${Z(m)} ${X} ${Zp(-q)} ${sgn(b)} = ${Z(k)}.` : d === -90 ? `${M}k = ${Z(m)} ${X} ${Zp(q)} ${sgn(b)} = ${Z(-k)}, so k = ${Z(k)}.` : `${Z(-q)} = ${Z(-m)}k ${sgn(b)}, so k = ${Z(k)}.`}`, SI);
};
/** 6.3.3: a mirror line that is no axis, or a half turn about another point. */
const id: Maker = (r) => {
  const { F, g, c, e, H } = re(() => { const a = P0(r, 9), w = int(r, 2, 7), h = int(r, 2, 7), s = half(r) ? 1 : -1, F: XY[] = [a, add(a, [w * s, 0]), add(a, [0, h])], g = pick(r, ["x", "y", "r"]), c = z(r, 1, 9), e = z(r, 1, 9), H = F.map(([x, y]): XY => (g === "x" ? [2 * c - x, y] : g === "y" ? [x, 2 * e - y] : [2 * c - x, 2 * e - y])); return w !== h && H.every((p) => abs(p[0]) < 25 && abs(p[1]) < 25) && abs(H[0][0] - F[0][0]) + abs(H[0][1] - F[0][1]) > 2 ? { F, g, c, e, H } : undefined; });
  const v = sub(H[0], F[0]), N = "ABC", rx = (k: number) => `Reflection across the line x = ${Z(k)}`, ry = (k: number) => `Reflection across the line y = ${Z(k)}`, R0 = (p: XY) => `Rotation of 180° about ${pt(p)}`, T0 = `Translation ${long(...v)}`, sl = `That fits for A, but B${pt(F[1])} or C${pt(F[2])} does not go this way.`;
  const mid = "The line has the same distance to a corner and to its image.", o: [string, string][] = g === "r"
    ? [[rx(c), "Here x and y both change. A reflection across this line keeps y."], [ry(e), "Here x and y both change. A reflection across this line keeps x."], [T0, sl], [R0([0, 0]), `A half turn about the origin takes A to ${pt(f2(mul(F[0], -1)))}.`], [R0([e, c]), "The two numbers of the center are switched."]]
    : g === "x" ? [[rx(c + 1), mid], [rx(c - 1), mid], [ry(c), "A line y = … changes y. Here only x changes."], ["Reflection across the y-axis", `Across the y-axis, A goes to ${pt(f2([-F[0][0], F[0][1]]))}.`], [T0, sl], [rx(2 * c), "Divide by 2: the line is in the middle between a corner and its image."]]
    : [[ry(e + 1), mid], [ry(e - 1), mid], [rx(e), "A line x = … changes x. Here only y changes."], ["Reflection across the x-axis", `Across the x-axis, A goes to ${pt(f2([F[0][0], -F[0][1]]))}.`], [T0, sl], [ry(2 * e), "Divide by 2: the line is in the middle between a corner and its image."]], ans = g === "r" ? R0([c, e]) : g === "x" ? rx(c) : ry(e);
  return xt(r, `The triangle ${F.map((p, i) => `${N[i]}${pt(p)}`).join(", ")} goes to ${H.map((p, i) => `${N[i]}′${pt(f2(p))}`).join(", ")}. Which move is it?`, ans, o.filter(([t]) => t !== ans), g === "r" ? `x and y both change, and the sides turn around. The middle between each corner and its image is ${pt([c, e])}.` : `Only ${g} changes, and the image is flipped. The middle between ${Z(F[0][g === "x" ? 0 : 1])} and ${Z(H[0][g === "x" ? 0 : 1])} is ${Z(g === "x" ? c : e)}.`);
};
/** 6.3.4: one rule many times. */
const rw: Maker = (r) => re(() => {
  const d = pick(r, [90, -90] as const), m = ro(d), P = P0(r, 14), n = pick(r, [5, 6, 7, 9, 10, 11, 13, 14, 15, 17, 18, 19]), k = n % 4, E = Array.from({ length: k }).reduce<XY>((p) => m.f(p), P), once = m.f(P);
  return px(r, `The rule ${TO}${m.ru} is used ${n} times in a row on the point ${pt(P)}. Where does it end?`, E, [
    [once, `That is after the first time. ${n} times is not the same as one time.`], [P, `Only after 4, 8, 12, … times is the point back. ${n} is not one of them.`], [mul(P, -1), "That is a half turn. It comes after 2, 6, 10, … times."], [mul(once, -1), "That is a turn in the other direction."], [[P[1], P[0]], "With this rule, one sign changes each time."],
  ].filter(([p]) => pt(f2(p as XY)) !== pt(f2(E))) as [XY, string][], `The rule is a quarter turn, so after 4 times the point is back. ${n} = ${(n - k) / 4} ${X} 4 + ${k}. So it is the same as ${k === 1 ? "one time" : `${k} times`}: ${pt(f2(E))}.`);
});
/** 6.4.1: two parallel mirrors make a translation. */
const de: Maker = (r) => {
  const { a, b } = re(() => { const a = z(r, 1, 9), b = z(r, 1, 9); return abs(a - b) > 1 && a + b ? { a, b } : undefined; }), h = half(r), v = 2 * (b - a), T0 = (n: number) => `Translation ${h ? long(n, 0) : long(0, n)}`, l = h ? "x" : "y", s = a < b ? a - 1 : a + 1, s1 = 2 * a - s, s2 = 2 * b - s1, q = (n: number) => pt(h ? [n, 0] : [0, n]);
  return xt(r, `A figure is reflected across the line ${l} = ${Z(a)}, and then its image is reflected across the line ${l} = ${Z(b)}. Which one move does the same?`, T0(v), ([
    [T0(-v), `The direction is wrong: it goes from the first line to the second one.`], [T0(b - a), "That is the distance of the two lines. The figure moves two times as far."], [T0(a + b), `The distance of the lines is the difference of ${Z(a)} and ${Z(b)}, not their sum.`], [`Reflection across the line ${l} = ${Z((a + b) / 2)}`, "Two flips turn the letters back to the first direction. So it is no reflection."], ["Rotation of 180° about the origin", "Both lines run in the same direction, so nothing turns."], [T0(2 * b), `The first line is not ${l} = 0. Use the distance of the two lines.`],
  ] as [string, string][]).filter(([t]) => t !== T0(v) && !/\.5$/.test(t)), `Test a point: ${q(s)} goes to ${q(s1)}, and then to ${q(s2)}. The figure moves two times the distance of the lines, and that is ${un(abs(v))}.`);
};
/** 6.4.2: find the second move, then use both. */
const ch: Maker = (r) => re(() => {
  const m: Mv = pick(r, [mi("x"), mi("y"), ro(90), ro(-90), ro(180)]), A = P0(r, 12), B = P0(r, 12), v = P0(r, 9), a1 = m.f(A), E = add(a1, v), b1 = m.f(B), e = add(b1, v); if (A[0] === B[0] || A[1] === B[1]) return undefined;
  return px(r, `A figure ${m.w} and then translated. Its corner A${pt(A)} ends at ${pt(E)}. Where does its corner B${pt(B)} end?`, e, [
    [add(B, sub(E, A)), "That only slides B as far as A. The first move is missing."], [b1, "That is B after the first move. The translation is missing."], [add(B, v), "That is only the translation. The first move is missing."], [sub(b1, v), "The direction of the translation is wrong."], [m.f(add(B, v)), "That does the translation first. The order is wrong."], ...m.sl().slice(0, 2).map(([s, t]): [XY, string] => [add(s.f(B), v), t]),
  ], `First, A goes to ${pt(f2(a1))}. From there to ${pt(E)} it is ${long(...v)}. B goes to ${pt(f2(b1))}, and then to ${pt(f2(e))}.`);
});
/** 6.4.3: both moves, two times. */
const sg: Maker = (r) => re(() => {
  const m: Mv = pick(r, [mi("x"), mi("y"), ro(90), ro(-90), ro(180)]), h = half(r), v: XY = h ? [z(r, 2, 9), 0] : [0, z(r, 2, 9)], P = P0(r, 12), f = (p: XY) => add(m.f(p), v), a = m.f(P), b = f(P), c = m.f(b), e = f(b);
  return px(r, `Point P${pt(P)} ${m.w} and then translated ${long(...v)}. After that, both moves are done once more. Where does P end?`, e, [
    [b, "That is after the first two moves. Do both once more."], [add(add(m.f(a), v), v), "The order is: first move, second move, first move, second move."], [c, "The last move, the translation, is missing."], [add(b, v), "That only repeats the translation. Do both moves once more."], [P, "These two moves do not bring P back."],
  ].filter(([p]) => pt(f2(p as XY)) !== pt(f2(e))) as [XY, string][], `First time: ${pt(f2(a))}, then ${pt(f2(b))}. Second time: ${pt(f2(c))}, then ${pt(f2(e))}.`);
});
const NM: [string, string][] = [["ABC", "DEF"], ["ABC", "KLM"], ["KLM", "PQR"], ["DEF", "STU"], ["PQR", "ABC"]];
/** 6.5.1: congruent triangles and a perimeter. */
const co: Maker = (r) => {
  const [n, k] = pick(r, NM), { a, x, p, q, t, b, c } = re(() => { const a = int(r, 8, 40), x = int(r, 4, 15), p = int(r, 2, 4), q = z(r, 1, 9), t = z(r, 1, 12), b = p * x + q, c = x + t; return b > 4 && c > 4 && b + c > a + 1 && a + b > c + 1 && a + c > b + 1 && new Set([a, b, c, x]).size === 4 ? { a, x, p, q, t, b, c } : undefined; }), P = a + b + c, f = half(r), v = f ? b : c, E = [pmx(`${p}x`, q), pmx("x", t)], S = q + t;
  return xn(r, `Triangles ${n} and ${k} are congruent, in this order. ${n.slice(0, 2)} = ${a}, ${k.slice(1)} = ${E[0]} and ${k[0]}${k[2]} = ${E[1]}. The perimeter of ${n} is ${P}. How long is ${f ? n.slice(1) : n[0] + n[2]}?`, v, [
    [x, `That is x. Put it into ${E[f ? 0 : 1]}.`], [f ? c : b, `That is ${f ? n[0] + n[2] : n.slice(1)}. Look at the order of the letters.`], [(P - a) / 2, "The two other sides are not equal."], [P - a, "That is the sum of two sides."], [f ? b - 2 * q : c - 2 * t, `Watch the sign in ${E[f ? 0 : 1]}.`], [f ? p * x : x, `The ${abs(f ? q : t)} is missing.`],
  ], `${k.slice(0, 2)} is ${a}, too. So ${a} + ${E[0]} + ${E[1]} = ${P}, which means ${nb(`${p + 1}x${a + S ? ` ${sgn(a + S)}` : ""}`)} = ${P} and x = ${x}. ${f ? n.slice(1) : n[0] + n[2]} is ${f ? `${p} ${X} ${x} ${sgn(q)}` : `${x} ${sgn(t)}`} = ${v}.`, INT);
};
/** 6.6.1: a dilation from a corner of the figure. */
const dg: Maker = (r) => re(() => {
  const n = pick(r, L3), F = shape(r, TRI, 5, 3), [i, j] = shuffled(r, [0, 1, 2]), k = int(r, 2, 5), v = sub(F[j], F[i]), e = add(F[i], mul(v, k)); if (!v[0] || !v[1] || !F[i][0] || !F[i][1] || !F[j][0] || !F[j][1]) return undefined;
  return px(r, `Dilate ${n} by the scale factor ${k}, but from its corner ${n[i]}, not from the origin. Where does ${n[j]} go?`, e, [
    [mul(F[j], k), `That is the dilation from the origin. The center is ${n[i]}${pt(F[i])}.`], [mul(v, k), `Count this way from ${n[i]}, not from the origin.`], [add(F[j], mul(v, k)), `Count ${k} times the way from ${n[i]}, not from ${n[j]}.`], [add(F[i], mul(v, k - 1)), `That is only ${k - 1} times as far from ${n[i]}.`], [sub(F[i], mul(v, k)), `That is on the other side of ${n[i]}.`],
  ], `From ${n[i]} to ${n[j]} it is ${long(...v)}. ${k} times as far is ${long(...mul(v, k))}. From ${n[i]}${pt(F[i])}, that leads to ${pt(f2(e))}.`, one(F, n));
});
/** 6.6.2: the image lies on a line. */
const dc: Maker = (r) => {
  const { p, q, k, m, b } = re(() => { const p = z(r, 1, 8), q = z(r, 1, 9), k = int(r, 2, 9), m = z(r, 1, 5), b = k * (q - m * p); return b && abs(b) < 100 && abs(p) !== abs(q) && abs(q - m * p) > 1 ? { p, q, k, m, b } : undefined; }), d = q - m * p;
  return xn(r, `Point P${pt([p, q])} is dilated by the scale factor k, with the center at the origin. Its image lies on the line ${L(m, b)}. What is k?`, k, [
    [abs(b / (q + m * p)), `Subtract ${nb(`${Z(m * p)}k`)} on both sides, do not add it.`], [abs(b), "That is the y-intercept without its sign. Solve for k."], [abs(d), `That is the number in front of k. Divide ${Z(b)} by ${Z(d)}.`], [abs(b / q), `The term with x is missing: ${Z(m)} ${X} ${Zp(p)}k.`], [k + 1, `Put k = ${k + 1} into both sides: they are not equal.`], [k - 1, `Put k = ${k - 1} into both sides: they are not equal.`], [2 * k, `Put k = ${2 * k} into both sides: they are not equal.`],
  ], `The image is (${nb(`${Z(p)}k`)},${NB}${nb(`${Z(q)}k`)}). On the line: ${nb(`${Z(q)}k = ${Z(m * p)}k ${sgn(b)}`)}, so ${nb(`${Z(d)}k`)} = ${Z(b)} and k = ${k}.`.replace(/(?<![\d])1k/g, "k"), INT);
};
/** 6.6.3: the scale factor from two areas. */
const df: Maker = (r) => {
  const U = pick(r, [su("{centimeters|inches}"), su("{meters|feet}")]), { a, b, n, d } = re(() => { const [n, d] = pick(r, [[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [5, 2], [7, 2], [4, 3], [5, 3], [1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5]] as XY[]), a = d * int(r, 2, u(12, 9)), b = d * int(r, 2, u(15, 11)); return a < b && a >= u(4, 3) && b <= u(60, 40) && a * b * n * n <= 9999 * d * d && (a * n) / d >= 2 ? { a, b, n, d } : undefined; }), A = a * b, B = (A * n * n) / (d * d), f: R = [n, d];
  return xt(r, `A rectangle is ${b} ${U} long and ${a} ${U} wide. It is dilated, and the image has an area of ${cm(B)} square ${U}. What is the scale factor?`, rf(f), ([
    [[n * n, d * d], "That is the quotient of the areas. Length and width are both multiplied by the factor."], [[d, n], "That is the way back. Divide the image by the figure."], [[n * n, 2 * d * d], "Do not take half of the quotient. Which number times itself gives it?"], [[B, 2 * (a + b)], "Divide the area by the area, not by the perimeter."], [[d * d, n * n], "Divide the image by the figure. Then find the number that gives it, times itself."], [[n + d, d], `Test it: then the area is not ${cm(B)}.`], [[2 * n, d], `Test it: then the area is not ${cm(B)}.`],
  ] as [XY, string][]).filter(([[p, q]]) => p * d !== n * q && p / q < 100 && (p % q === 0 || (q < 100 && p < 200))).map(([q, t]): [string, string] => [rf(red(q)), t]), `The first area is ${b} ${X} ${a} = ${cm(A)}. ${cm(B)} ${D} ${cm(A)} = ${rf(red([n * n, d * d]))}. Length and width are both multiplied by the factor, and ${d === 1 ? `${n} ${X} ${n} = ${n * n}` : `${rf(f)} ${X} ${rf(f)} = ${rf([n * n, d * d])}`}.`);
};
const red = ([a, b]: XY): R => { const g = (x: number, y: number): number => (y ? g(y, x % y) : x), k = g(a, b); return [a / k, b / k]; };
/** 6.6.4: the point that stays. */
const dw: Maker = (r) => re(() => {
  const k = int(r, 2, 6), P = P0(r, 9), c = -(k - 1) * P[0], d = -(k - 1) * P[1], R0 = `(${pmx(`${k}x`, c)},${NB}${pmx(`${k}y`, d)})`;
  return px(r, `The rule ${TO}${R0} dilates a figure and then translates it. Which point stays exactly in its place?`, P, [
    [mul(P, -1), `Put it in: this point goes to ${pt([-k * P[0] + c, -k * P[1] + d])}. Watch the signs.`], [[0, 0], `The origin goes to ${pt([c, d])}.`], [[c, d], `That is where the origin goes. This point itself goes to ${pt([k * c + c, k * d + d])}.`], [[-c / k, -d / k], "That point goes to the origin."], [[P[1], P[0]], `Put it in: this point goes to ${pt([k * P[1] + c, k * P[0] + d])}.`],
  ], `x must stay: x = ${pmx(`${k}x`, c)}, so x = ${Z(P[0])}. y must stay: y = ${pmx(`${k}y`, d)}, so y = ${Z(P[1])}.`);
});
/** 6.6.5: the third setting of a copier. */
const dk: Maker = (r) => {
  const U = su("{centimeters|inches}"), { l, a, b, c, v } = re(() => { const l = int(r, 4, 15) * u(4, 2), p = pick(r, [50, 60, 70, 75, 80, 90, 110, 120, 125, 140, 150]), q = pick(r, [50, 60, 70, 75, 80, 90, 110, 120, 125, 140, 150]), b = (l * p) / 100, c = (b * q) / 100, v = pick(r, [40, 50, 60, 70, 75, 80, 90, 110, 120, 125, 130, 140, 150, 160, 175, 200]), e = (c * v) / 100; return p !== q && [b, c, e].every(W) && e !== l && e !== c && e !== b && e >= 3 && e <= u(100, 40) && v !== (100 * e) / l ? { l, a: [p, q], b, c, v } : undefined; }), e = clean((c * v) / 100);
  return xn(r, `A line of ${l} ${U} is copied at ${a[0]}%. This copy is copied at ${a[1]}%. A third copy should show the line ${e} ${U} long. To what percent must you set the copier for it?`, v, [
    [(100 * e) / l, `That compares with the first drawing, not with the second copy of ${c} ${U}.`], [(100 * e) / b, `That compares with the first copy, not with the second one of ${c} ${U}.`], [(100 * c) / e, "That is the way back: divide the image by the figure."], [100 + e - c, `The ${abs(e - c)} ${U} are a difference, not percents.`], [300 - a[0] - a[1], "Percents of different lengths cannot be added."], [v + 10, `${c} ${U} at ${v + 10}% are not ${e} ${U}.`], [v - 10, `${c} ${U} at ${v - 10}% are not ${e} ${U}.`],
  ], `The first copy shows ${clean(b)} ${U}, and the second one ${clean(c)} ${U}. ${e} ${D} ${clean(c)} = ${v / 100}, and that is ${v}%.`, { ...PC, ok: (w) => w > 0 && w < 500 });
};
/** 6.7.1: a similar rectangle from its perimeter. */
const sj: Maker = (r) => {
  const { a, b, n, d } = re(() => { const [n, d] = pick(r, [[2, 1], [3, 1], [4, 1], [3, 2], [5, 2], [4, 3], [5, 3], [1, 2], [2, 3], [3, 4]] as XY[]), a = d * int(r, 2, 9), b = d * int(r, 2, 12); return a < b && a > 3 && (b * n) / d <= 60 && (a * n) / d > 3 && a > 3 ? { a, b, n, d } : undefined; }), k = n / d, A = clean(a * k), B = clean(b * k), P = 2 * (A + B), p = 2 * (a + b), S = (x: number, y: number) => `${x} by ${y}`, e = (P - p) / 4;
  return xt(r, `A rectangle is ${a} by ${b}. A similar rectangle has a perimeter of ${P}. What are its sides?`, S(A, B), ([
    [a + e, b + e, `The perimeter fits, but both sides only got ${abs(e)} ${e > 0 ? "longer" : "shorter"}. Multiply by one factor.`], [2 * A, 2 * B, `Its perimeter is ${2 * P}. A perimeter has two lengths and two widths.`], [a, P / 2 - a, "The perimeter fits, but only one side has changed."], [P / 2 - b, b, "The perimeter fits, but only one side has changed."], [A + 1, B - 1, `The perimeter fits, but the two factors are different.`], [A - 1, B + 1, `The perimeter fits, but the two factors are different.`],
  ] as [number, number, string][]).filter(([x, y]) => W(x) && W(y) && x > 0 && y > 0 && x !== y && !(x === A && y === B)).map(([x, y, t]): [string, string] => [S(Math.min(x, y), Math.max(x, y)), t]).filter(([t]) => t !== S(A, B)), `The first perimeter is 2 ${X} (${a} + ${b}) = ${p}. The scale factor is ${P} ${D} ${p} = ${rf([n, d])}. ${rf([n, d])} ${X} ${a} = ${A} and ${rf([n, d])} ${X} ${b} = ${B}.`);
};
/** 6.7.2: two perimeters and the difference of two sides. */
const sf: Maker = (r) => {
  const U = pick(r, [su("{centimeters|inches}"), su("{meters|feet}")]), { m, n, s, t } = re(() => { const [m, n] = pick(r, [[1, 2], [1, 3], [2, 3], [2, 5], [3, 4], [3, 5], [3, 7], [4, 5], [4, 7], [5, 6], [5, 8]] as XY[]), t = int(r, 2, u(12, 9)), s = int(r, 2 * t + 1, 3 * t - 1); return m * t > 3 && n * s < u(260, 190) ? { m, n, s, t } : undefined; }), big = half(r), v = (big ? n : m) * t, df = (n - m) * t;
  return xn(r, `Two similar triangles have perimeters of ${m * s} and ${n * s} ${U}. The longest side of the larger triangle is ${df} ${U} longer than the longest side of the smaller one. How many ${U} long is the longest side of the ${big ? "larger" : "smaller"} triangle?`, v, [
    [(big ? m : n) * t, `That is the longest side of the ${big ? "smaller" : "larger"} triangle.`], [df, "That is only the difference of the two sides."], [t, `That is one part. The side has ${big ? n : m} parts.`], [(n - m) * s, "That is the difference of the perimeters."], [(big ? n : m) * s / 3, "The three sides of a triangle need not be equal."], [v + t, `That is one part too many: the side has ${big ? n : m} parts.`], [v - t, `That is one part too few: the side has ${big ? n : m} parts.`],
  ], `${n * s} ${D} ${m * s} = ${rf([n, m])}, so the sides are like ${m} ${m === 1 ? "part" : "parts"} and ${n} parts. The difference is ${n - m === 1 ? "1 part" : `${n - m} parts`}, so one part is ${n - m === 1 ? t : `${df} ${D} ${n - m} = ${t}`}. ${big ? n : m} ${X} ${t} = ${v}.`, INT);
};
/** 6.8.1: from angle to angle by their names. */
const ap: Maker = (r) => {
  const N = nums(r, "hard"), to = (i: number, k: number) => [0, 1, 2, 3, 4, 5, 6, 7].find((j) => j !== i && rel(i, j) === k), { p, ks } = re(() => { const p = [int(r, 0, 7)], ks: number[] = []; for (let s = 0; s < 3; s++) { const k = pick(r, [0, 1, 2, 3, 4].filter((x) => x !== ks[s - 1] && to(p[s], x) !== undefined)), j = to(p[s], k)!; p.push(j); ks.push(k); } return new Set(p).size === 4 ? { p, ks } : undefined; }), nm = (k: number) => RL[k].toLowerCase().replace("angles", "angle"), o = [0, 1, 2, 3, 4, 5, 6, 7].filter((i) => i !== p[3]);
  return xt(r, `Start at angle ${N[p[0]]}. Go to its ${nm(ks[0])}. From there, go to the ${nm(ks[1])}, and then to the ${nm(ks[2])}. At which angle do you end?`, `Angle ${N[p[3]]}`, o.map((i): [string, string] => [`Angle ${N[i]}`, i === p[1] ? "That is only the first step. Two more steps follow." : i === p[2] ? "That is only after the second step. One more step follows." : i === p[0] ? "That is the angle where you start." : rel(p[2], i) < 0 ? `From angle ${N[p[2]]}, the last step does not lead there.` : `From angle ${N[p[2]]} to angle ${N[i]}, they are ${RL[rel(p[2], i)].toLowerCase()}.`]), `The way is ${p.map((i) => `angle ${N[i]}`).join(" → ")}.`, trv(r, alp(r), all8(N)));
};
/** 6.8.2: the sum of three angles. */
const am: Maker = (r) => {
  const N = nums(r, "hard"), al = alp(r), { i, j, v } = re(() => { const i = shuffled(r, [0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 4), a = i.slice(0, 3).map((k) => ms(al, k)); return new Set(a).size === 2 ? { i: i.slice(0, 3).sort((x, y) => N[x] - N[y]), j: i[3], v: a } : undefined; }), S = v.reduce((a, b) => a + b, 0), w = S - 180, a = ms(al, j);
  return xn(r, `The lines with arrows are parallel. Angles ${N[i[0]]}, ${N[i[1]]} and ${N[i[2]]} make ${S}° together. How large is angle ${N[j]}?`, a, [
    [180 - a, `There are two sizes, ${w}° and ${180 - w}°. Look at the place of angle ${N[j]}.`], [S / 3, "The three angles are not all equal."], [360 - S, "Three of these angles do not make 360° with the fourth one you look for."], [S / 2, "Two of the three angles are equal, and the third one has the other size."], [a + 10, "Check the tens."], [a - 10, "Check the tens."],
  ], `One angle of each size makes 180°. ${S} ${M} 180 = ${w}, so the sizes are ${w}° and ${180 - w}°. Angle ${N[j]} has ${a}°.`, { ...DEG, ...trv(r, al, all8(N)) });
};
/** 6.8.3: first x, then y. */
const ax: Maker = (r) => {
  const N = nums(r, "hard"), { al, i, j, v, w, e, k, t, y, c, d } = re(() => { const al = alp(r), [i, j, k] = shuffled(r, [0, 1, 2, 3, 4, 5, 6, 7]); if (![0, 1, 2, 3].includes(rel(i, j)) || ![4, 5].includes(rel(i, k))) return undefined; const v = ms(al, i), w = ms(al, j), t = ms(al, k), c = int(r, 2, 5), d = z(r, 1, 30), y = (t - d) / c; return W(y) && y > 4 && y < 50 ? { al, i, j, v, w, e: twoE(r, v, w), k, t, y, c, d } : undefined; }), { x, p, q } = e as { x: number; p: { a: number; b: number; t: string }; q: { a: number; b: number; t: string } }, eq = v === w, E = pmx(`${c}y`, d);
  return xn(r, `The lines with arrows are parallel. Angle ${N[i]} is (${p.t})°, angle ${N[j]} is (${q.t})°, and angle ${N[k]} is (${E})°. What is y?`, y, [
    [x, "That is x. Go on to find y."], [(180 - t - d) / c, rel(i, k) === 4 ? `Angles ${N[i]} and ${N[k]} are vertical angles, so they are equal.` : `Angles ${N[i]} and ${N[k]} are adjacent angles. They make 180°.`], [(t + d) / c, `Watch the sign of ${Z(d)} when you solve for y.`], [t, `That is the measure of angle ${N[k]}. Solve ${E} = ${t}.`], [t - d, `Divide by ${c}, too.`], [y + 1, `Then angle ${N[k]} has ${t + c}°, not ${t}°.`], [y - 1, `Then angle ${N[k]} has ${t - c}°, not ${t}°.`],
  ], `${RL[rel(i, j)]} ${eq ? "are equal" : "make 180°"}: ${eq ? `${p.t} = ${q.t}` : `${p.t} + ${q.t} = 180`}, so x = ${x}. Angle ${N[i]} is ${v}°, and angle ${N[k]} is ${t}°. ${E} = ${t}, so y = ${y}.`, { int: true, ...trv(r, al, all8(N)) });
};
/** 6.9.1: a line that halves one of two equal angles. */
const tm: Maker = (r) => {
  const T0 = 4 * int(r, 7, 34), b = (180 - T0) / 2, h = b / 2, k = half(r), v = k ? 180 - b - h : b + h, n = pick(r, L3), y = Math.tan((b * Math.PI) / 180), AB = Math.hypot(1, y), s = AB / (AB + 2), P: XY[] = [[0, y], [-1, 0], [1, 0], [s, y - y * s]], d = re(() => { const q = pick(r, [..."DSGH"]); return n.includes(q) ? undefined : q; }), [A, B, C] = n, o = angs(P, [[0, 1], [1, 2], [2, 0], [1, 3]], [corn(P, 0, 1, 2, `${T0}°`), corn(P, 3, 1, k ? 2 : 0, "?")], { eq: [0, 2], n: [A, B, C, d] });
  return xn(r, `In triangle ${n}, the sides ${A}${B} and ${A}${C} are equal. The line ${B}${d} cuts angle ${B} into two halves. How large is the ? angle?`, v, [
    [180 - v, `That is the angle next to it, at ${d}.`], [b, `That is the whole angle ${B}, and also angle ${C}.`], [h, `That is half of angle ${B}.`], [90, `The line ${B}${d} does not make a right angle with ${A}${C} here.`], [180 - T0, `That is angles ${B} and ${C} together.`], [k ? 180 - 2 * b : 180 - T0 - b, `Only half of angle ${B} lies in this small triangle.`], [v + 10, "Check the tens."], [v - 10, "Check the tens."],
  ], `Angles ${B} and ${C} are (180 ${M} ${T0}) ${D} 2 = ${b}° each. Half of ${b}° is ${h}°. In the small triangle with the ? angle: 180 ${M} ${h} ${M} ${k ? b : T0} = ${v}.`, { ...DEG, ...o });
};
/** 6.9.2: two sums of two angles. */
const ts: Maker = (r) => {
  const n = pick(r, L3), { a, b, c } = re(() => { const a = int(r, 15, 110), b = int(r, 15, 110), c = 180 - a - b; return c > 14 && new Set([a, b, c]).size === 3 ? { a, b, c } : undefined; }), [A, B, C] = n, s = a + b, t = b + c;
  return xn(r, `In triangle ${n}, angles ${A} and ${B} make ${s}° together, and angles ${B} and ${C} make ${t}° together. How large is angle ${B}?`, b, [
    [c, `That is angle ${C}: 180 ${M} ${s}.`], [a, `That is angle ${A}: 180 ${M} ${t}.`], [abs(s - t), `That is only the difference of angles ${A} and ${C}.`], [s + t > 180 ? 360 - s - t : 0, `That is angles ${A} and ${C} together.`], [s / 2, `Angles ${A} and ${B} are not equal.`], [t / 2, `Angles ${B} and ${C} are not equal.`], [b + 10, "Check the tens."], [b - 10, "Check the tens."],
  ], `All three angles make 180°, so angle ${C} is 180 ${M} ${s} = ${c}°. Then angle ${B} is ${t} ${M} ${c} = ${b}°.`, DEG);
};
const KT = ["", "", "2 times", "3 times", "4 times", "5 times", "6 times"];
/** 6.9.3: one exterior angle gives another one. */
const te: Maker = (r) => {
  const n = pick(r, L3), { k, b, f } = re(() => { const k = int(r, 2, 6), b = int(r, 9, 50), f = half(r); return (k + 1) * b < 168 && (k + 1) * b > 30 && k * b !== 90 ? { k, b, f } : undefined; }), [A, B, C] = half(r) ? [n[0], n[1], n[2]] : [n[2], n[0], n[1]], a = k * b, E = a + b, v = f ? 180 - a : 180 - b;
  return xn(r, `In triangle ${n}, the exterior angle at ${C} is ${E}°. Angle ${A} is ${KT[k]} as large as angle ${B}. How large is the exterior angle at ${f ? A : B}?`, v, [
    [f ? a : b, `That is the angle inside, at ${f ? A : B}.`], [f ? 180 - b : 180 - a, `That is the exterior angle at ${f ? B : A}.`], [180 - E, `That is the angle inside, at ${C}.`], [f ? 180 - E * (k / (k - 1)) : 180 - E / k, `${E}° is the sum of both angles: ${k} parts and 1 part.`], [180 - (f ? (180 - E) : (180 - E) / 2), `The exterior angle at ${C} is the sum of angles ${A} and ${B}.`], [v + 10, "Check the tens."], [v - 10, "Check the tens."],
  ], `Angles ${A} and ${B} make ${E}° together, and that is ${k + 1} parts. ${E} ${D} ${k + 1} = ${b}, so angle ${B} is ${b}° and angle ${A} is ${a}°. The exterior angle at ${f ? A : B} is 180 ${M} ${f ? a : b} = ${v}°.`, DEG);
};
/** 6.10.1: x from two equal angles, then the third angle. */
const aa: Maker = (r) => {
  const [n, k] = pick(r, NM), { a, b, c, e } = re(() => { const a = int(r, 30, 100), b = int(r, 25, 100), c = 180 - a - b; return c > 24 && new Set([a, b, c]).size === 3 ? { a, b, c, e: twoE(r, a, a) } : undefined; }), { x, p, q } = e as { x: number; p: { a: number; b: number; t: string }; q: { a: number; b: number; t: string } };
  return xn(r, `Triangle ${n} is similar to triangle ${k}, in this order. Angle ${n[0]} is (${p.t})°, angle ${k[0]} is (${q.t})°, and angle ${n[1]} is ${b}°. How large is angle ${k[2]}?`, c, [
    [x, "That is x, not an angle."], [a, `That is angle ${k[0]}. Go on to angle ${k[2]}.`], [b, `Angle ${n[1]} matches angle ${k[1]}, not angle ${k[2]}.`], [180 - a, `Subtract angle ${k[1]}, too. It is ${b}°.`], [180 - b, `Subtract angle ${k[0]}, too. It is ${a}°.`], [180 - x - b, `${x} is x, not the angle.`], [c + 10, "Check the tens."], [c - 10, "Check the tens."],
  ], `Angles ${n[0]} and ${k[0]} match: ${p.t} = ${q.t}, so x = ${x}, and both are ${a}°. Angle ${k[1]} is ${b}°, like angle ${n[1]}. So angle ${k[2]} is 180 ${M} ${a} ${M} ${b} = ${c}°.`, DEG);
};
/** 6.10.2: a street lamp and a shadow. */
const sl: Maker = (r) => {
  const U = u("meters", "feet"), who = pick(r, ["Tim", "Ana", "Leo", "Mia", "Sara", "Omar"]), { h, s, d, v } = re(() => { const h = u(int(r, 14, 19) / 10, pick(r, [4.5, 5, 5.5, 6])), s = u(pick(r, [1.5, 2, 2.5, 3, 4]), int(r, 4, 10)), d = u(int(r, 4, 24) / 2, int(r, 8, 36)), v = clean((h * (d + s)) / s); return W(v * 10) && v >= u(4, 12) && v <= u(9, 30) && v !== clean(h + d) ? { h, s, d, v } : undefined; }), all = clean(d + s), cl = clean;
  return xn(r, `${who} is ${h} ${U} tall and stands ${d} ${U} from a street lamp. In its light, the shadow is ${s} ${U} long. How many ${U} high is the lamp?`, v, [
    [cl((h * d) / s), `The large triangle goes from the lamp to the end of the shadow: ${d} + ${s} = ${all} ${U}.`], [cl((h * all) / d), "Divide by the length of the shadow. That is the side of the small triangle."], [cl(h + d), "Do not add the lengths. Multiply by the scale factor."], [cl(all / s), "That is the scale factor. Multiply the height by it."], [cl((s * all) / h), "Those sides do not belong together."], [cl((h * s) / all), "That uses the scale factor the wrong way around."],
  ], `The large triangle is ${d} + ${s} = ${all} ${U} long, and the small one ${s}. The scale factor is ${all} ${D} ${s}, so the lamp is ${all} ${D} ${s} ${X} ${h} = ${v} ${U} high.`, { ok: (w) => w > h / 9 && w < 200, u: 0.5 });
};

export const EXTRA6 = { tg, tc, tw, mg, mc, rg, rc, id, rw, de, ch, sg, co, dg, dc, df, dw, dk, sj, sf, ap, am, ax, tm, ts, te, aa, sl };
