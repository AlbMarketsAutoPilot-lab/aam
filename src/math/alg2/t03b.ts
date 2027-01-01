// Algebra 2 Topic 3, Lessons 3.5 to 3.7: zeros of polynomial functions, theorems about roots, even and odd functions (Common Core A-APR.B.2, B.3,
// A-SSE.A.2, N-CN.C.9, F-IF.C.7c, F-BF.B.3, A-CED.A.1). Past Topic 2: graphs that cross or touch, the factor theorem, all zeros of cubics and quartics,
// also with i and roots, grouping and cubes in equations, inequalities in any form, the theorems about rational, conjugate and all complex zeros.
import { sl } from "../alg1/t09";
import { int, pick, type Rnd } from "../gk";
import { B, cont, ENDS, ends, ev, F, fa, flips, fromZ, FZ, gr, li, mu, near, type Pl, pw, Q, sq, sum, T, tm, up, up0, WR } from "./poly03";
import { cs, cx, iR, ld, N, P, pc, sg, ST } from "./quad02";
import { abs, form, G, type Gen, type Gr, gcd, half, imp, INF, isI, iv, M, nb, pm, pt, pZ, retry, sZ, type TC, u, X, type XY, z } from "./shared";

/** "x and y", and "x, y and z" when the second part is "y and z" */
const aj = (x: string, y: string) => `${x}${y.includes(" and ") ? "," : " and"} ${y}`;
const S0 = (...l: (number | XY)[]) => sl(...l).t;
/** n different numbers from −hi to hi without 0 */
const some = (r: Rnd, n: number, hi: number): number[] => { const s = new Set<number>(); while (s.size < n) s.add(z(r, 1, hi)); return [...s]; };
const whole = "with whole numbers", ok3 = (p: Pl) => p.slice(1).every((c) => c);

// ======================= 3.5.1 match polynomial functions and graphs =======================
/** a cubic or quartic for a picture: number in front, zeros with multiplicity */
type Z3 = { a: number; zs: number[] };
const fz = ({ a, zs }: Z3) => (x: number) => zs.reduce((v, p) => v * (x - p), a);
const AS = [1, 1, 2, 1 / 2, 1 / 4];
const mg: Gen[] = [
  retry((r, l) => {
    const [p, q, s] = up0(some(r, 3, 4)), a = pick(r, AS) * sg(r), n = pick(r, [0, 1, 2]), zs = [[p, q, s], [p, q, q], [p, p, s]][n], f = fz({ a, zs }), c = up0(zs), g = gr(f, Math.min(...zs), Math.max(...zs), { pts: c.map((v): XY => [v, 0]), max: 10 }); if (!g || c.some((v) => c.includes(-v))) return undefined; const e = (A: number, ...Z: number[]) => F(FZ(A, ...Z));
    return P(r, l, form(r, "Which function belongs to this graph?", "Which rule matches this graph?"), e(a, ...zs), [[e(a, ...zs.map((v) => -v)), "Look at the signs: x minus each zero."], [e(-a, ...zs), `The right end goes ${a > 0 ? "up" : "down"}, so the number in front is ${a > 0 ? "positive" : "negative"}.`], n ? [e(a, ...(n === 1 ? [p, p, q] : [p, s, s])), `The graph touches the x-axis at x = ${sZ(n === 1 ? q : p)}. That factor is squared.`] : [e(a, p, -q, s), `One zero is ${sZ(q)}. Look at its factor.`], [e(-a, ...zs.map((v) => -v)), "Check the zeros: x minus each zero."]], n ? `At x = ${sZ(n === 1 ? q : p)}, the graph only touches the x-axis, so this factor is squared. At x = ${sZ(n === 1 ? p : s)}, it crosses. The right end goes ${a > 0 ? "up" : "down"}.` : `The zeros are ${li(c)}, and each has the factor x minus the zero. The right end goes ${a > 0 ? "up" : "down"}.`, g ? { pic: g } : {});
  }),
  retry((r, l) => {
    const n = pick(r, [3, 4]), a = pick(r, AS) * sg(r), w = some(r, n, 3), zs = half(r) ? w : [w[0], w[0], ...w.slice(1, n - 1)], g = gr(fz({ a, zs }), Math.min(...zs), Math.max(...zs), { max: 10 }); if (!g) return undefined; const t = (o: number, s: number) => `${o % 2 ? "Odd" : "Even"} degree, ${s > 0 ? "positive" : "negative"} leading coefficient`;
    return P(r, l, `The graph shows a polynomial function. ${form(r, "What can you say about it?", "What do its ends tell you?")}`, t(n, a), [[t(n, -a), `The right end goes ${a > 0 ? "up, so the leading coefficient is positive" : "down, so the leading coefficient is negative"}.`], [t(n + 1, a), `The ends go ${n % 2 ? "different ways, so the degree is odd" : "the same way, so the degree is even"}.`], [t(n + 1, -a), `The ends go ${n % 2 ? "different ways" : "the same way"}. And look at the right end.`]], `${ENDS[[0, 1, 2, 3].find((i) => ENDS[i] === ends(n, a))!]}: the ends go ${n % 2 ? "different ways, so the degree is odd" : "the same way, so the degree is even"}. The right end goes ${a > 0 ? "up" : "down"}.`, { pic: g });
  }),
  retry((r, l) => {
    const [p, q, s] = some(r, 3, 8), e = [[2, 1, 3], [1, 2, 1], [3, 2, 1], [4, 1, 1], [1, 1, 2]][int(r, 0, 4)], i = e.findIndex((n) => n % 2 === 0), Z = [p, q, s], A = Z[i], t = pw(pick(r, [1, 2, 3, -1, -2]), Z.map((v, j): [string, number] => [fa(v), e[j]])); if (Z.some((v) => Z.includes(-v))) return undefined;
    return P(r, l, `${F(t)}. ${form(r, "At which x does the graph touch the x-axis without crossing it?", "At one zero, the graph touches the x-axis and turns back. Which zero is it?")}`, sZ(A), [[sZ(-A), "The number is right, but look at its sign: each factor is x minus the zero."], ...Z.filter((v) => v !== A).map((v): [string, string] => [sZ(v), `The factor ${fa(v)} has the exponent ${e[Z.indexOf(v)]}. It is odd, so the graph crosses there.`])], `The factor ${fa(A)} has the even exponent ${e[i]}. So f does not change its sign at x = ${sZ(A)}: the graph only touches the x-axis.`);
  }),
  retry((r, l) => {
    const c = half(r), [p, q] = c ? some(r, 2, 3) : [z(r, 1, 3), 0], a = pick(r, [1, 1 / 2, 1 / 4]) * sg(r), zs = c ? [p, p, q] : [p, p, q, q], g = (A: number, Z: number[]): Gr | undefined => { const o = gr(fz({ a: A, zs: Z }), Math.min(...Z), Math.max(...Z), { sm: true, max: 5, x: [-4, 4], pts: up0(Z).map((v): XY => [v, 0]) }); return o && { t: `It ${up0(Z).map((v) => `${Z.filter((w) => w === v).length > 1 ? "touches" : "crosses"} the x-axis at x = ${sZ(v)}`).join(" and ")}, and the right end goes ${A > 0 ? "up" : "down"}`, pic: o }; };
    if (p === -q) return undefined; const A = g(a, zs), W: [Gr | undefined, string][] = c ? [[g(-a, zs), `The number in front is ${a > 0 ? "positive, so the right end goes up" : "negative, so the right end goes down"}.`], [g(a, [p, q, q]), `The factor ${fa(p)} is squared, so the graph touches the x-axis at x = ${sZ(p)}.`], [g(a, zs.map((v) => -v)), "Look at the signs: each factor is x minus the zero."]] : [[g(-a, zs), `The number in front is ${a > 0 ? "positive, so both ends go up" : "negative, so both ends go down"}.`], [g(a, zs.map((v) => -v)), "Look at the signs: each factor is x minus the zero."], [g(a, [p, p, q]), "Both factors are squared. The degree is 4, so both ends go the same way."]];
    if (!A || W.some(([o]) => !o)) return undefined;
    return G(r, l, form(r, `Which graph shows ${F(FZ(a, ...zs))}?`, `You graph ${F(FZ(a, ...zs))}. Which graph is right?`), A, W.map(([o, t]): [Gr, string] => [o!, t]), c ? `It touches the x-axis at x = ${sZ(p)} and crosses it at x = ${sZ(q)}. The right end goes ${a > 0 ? "up" : "down"}.` : `Both factors are squared, so the graph touches the x-axis at x = ${sZ(p)} and at x = ${sZ(q)}. Both ends go ${a > 0 ? "up" : "down"}.`);
  }),
  retry((r, l) => {
    const c = up0(some(r, 3, 4)), d = half(r), zs = d ? [c[0], c[1], c[1]] : c, a = pick(r, [1, 2, 3, 1 / 2, 1 / 3, 1 / 4, 3 / 2]) * sg(r), y = zs.reduce((v, p) => v * -p, a), g = isI(y) && gr(fz({ a, zs }), zs[0], zs[2], { pts: [...up0(zs).map((v): XY => [v, 0]), [0, y]], max: 10 }); if (!g || abs(y) < 2 || zs.includes(-zs[0])) return undefined; const K = y / a;
    return N(r, l, `The graph shows a polynomial function with the degree 3. Its zeros and the point ${pt([0, y])} are marked. ${form(r, "What is the leading coefficient?", "Find the leading coefficient.")}`, a, [[-a, WR], [y, "That is the height on the y-axis. Put x = 0 into the factors, too."], [1 / a, `Divide ${sZ(y)} by ${sZ(K)}, not the other way around.`], ...(d ? [[y / (c[0] * c[1]), `The graph touches the x-axis at x = ${sZ(c[1])}, so this factor comes twice.`] as [number, string]] : []), [Math.sign(a), "That gives the right ends, but not the right height on the y-axis."]], `f(x) = a${zs.length && FZ(1, ...zs)}. At x = 0, the factors give ${sZ(K)}, and the height is ${sZ(y)}. So a = ${nb(`${sZ(y)} ÷ ${pZ(K)} = ${imp(a)}`)}.`, { pic: g });
  }),
  retry((r, l) => {
    const [p, q] = some(r, 2, 4), a = pick(r, AS) * sg(r), zs = [p, p, q], g = gr(fz({ a, zs }), Math.min(p, q), Math.max(p, q), { pts: [[p, 0], [q, 0]], max: 10 }), w = half(r), right = w === a > 0; if (!g || p === -q) return undefined;
    const side = (R: boolean, c: number) => (R ? iv(c, true, INF, true) : iv(-INF, true, c, true)), hole = (R: boolean) => (R ? (p > q ? `${iv(q, true, p, true)} or ${iv(p, true, INF, true)}` : iv(q, true, INF, true)) : p < q ? `${iv(-INF, true, p, true)} or ${iv(p, true, q, true)}` : iv(-INF, true, q, true)), A = hole(right);
    return P(r, l, `The graph shows f. ${form(r, `For which x is f(x) ${w ? ">" : "<"} 0?`, `Where is f(x) ${w ? "greater" : "less"} than 0?`)}`, A, [[hole(!right), `There the graph is ${w ? "below" : "above"} the x-axis.`], [side(right, p), `The graph does not cross the x-axis at x = ${sZ(p)}. It only touches it.`], [side(!right, p), `The graph does not cross the x-axis at x = ${sZ(p)}. It only touches it.`], ...(A.includes("or") ? [[side(right, q), `At x = ${sZ(p)}, f(x) is 0, so this x does not belong to the solution.`]] as TC : []), [iv(Math.min(p, q), true, Math.max(p, q), true), `Look at the whole graph. It only crosses the x-axis at x = ${sZ(q)}.`]], `The graph crosses the x-axis only at x = ${sZ(q)}. ${right ? "Right" : "Left"} of it, f(x) is ${w ? "positive" : "negative"}${A.includes("or") ? `, but at x = ${sZ(p)} it is 0` : ""}.`, { pic: g });
  }),
];

// ======================= 3.5.2 factor theorem =======================
const ft: Gen[] = [
  retry((r, l) => {
    const c = some(r, 2, 6), q = [1, z(r, 1, 4), int(r, 1, 9)], [p0] = c, p = mu([1, -p0], [pick(r, [1, 1, 2]), q[1], q[2]]), W = [-p0, ...some(r, 4, 7)].filter((v) => ev(p, v) && v !== p0); if (!ok3(p)) return undefined;
    return P(r, l, `${F(T(p))}. ${form(r, "Which expression is a factor of f(x)?", "Which of these is a factor of f(x)?")}`, nb(fa(p0).slice(1, -1)), W.map((v): [string, string] => [nb(fa(v).slice(1, -1)), `f(${sZ(v)}) = ${sZ(ev(p, v))}, not 0. So this is not a factor.`]), `f(${sZ(p0)}) = 0, so ${fa(p0)} is a factor.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 12), w = half(r), e = (v: number) => nb(fa(v).slice(1, -1));
    return w ? P(r, l, `For a polynomial function f, you know that f(${sZ(c)}) = 0. ${form(r, "What is certainly true?", "Which statement must be true?")}`, `${e(c)} is a factor of f(x)`, [[`${e(-c)} is a factor of f(x)`, `${e(-c)} is 0 at x = ${sZ(-c)}. Look at the sign.`], [`f(${sZ(-c)}) = 0`, `${sZ(-c)} can be a zero, too, but it need not be one.`], [`f(0) = ${sZ(c)}`, `The graph meets the x-axis at ${sZ(c)}, not the y-axis.`], [`${e(c)} is the only factor of f(x)`, "There can be more factors."]], `If f(${sZ(c)}) = 0, then ${e(c)} is a factor. That is the factor theorem.`)
      : P(r, l, `${e(c)} is a factor of a polynomial f(x). ${form(r, "What is certainly true?", "Which statement must be true?")}`, `f(${sZ(c)}) = 0`, [[`f(${sZ(-c)}) = 0`, `${e(c)} is 0 at x = ${sZ(c)}. Look at the sign.`], [`f(0) = ${sZ(c)}`, `${sZ(c)} is a zero. It says nothing about the height on the y-axis.`], [`f(x) is divided by ${sZ(c)}`, "The factor is an expression with x, not a number."], [`The degree of f is ${abs(c) + (abs(c) < 2 ? 1 : 0)}`, "A factor does not tell you the degree of f."]], `The factor ${e(c)} is 0 at x = ${sZ(c)}. So the whole product is 0 there.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 5), a = int(r, 1, 3), k = z(r, 1, 12), w = half(r), b = z(r, 1, 9), e = -ev(w ? [a, k, b, 0] : [a, b, k, 0], c), v = w ? c * c : c, R = ev(w ? [a, 0, b, e] : [a, b, 0, e], c), t = w ? sum([[a, "x³"], [1, "kx²"], [b, "x"], [e, ""]]) : sum([[a, "x³"], [b, "x²"], [1, "kx"], [e, ""]]); if (!e || abs(e) > 150 || !R) return undefined;
    return N(r, l, `${nb(fa(c).slice(1, -1))} is a factor of ${nb(t)}. ${form(r, "What is k?", "Find k.")}`, k, [[-k, WR], [-R, v === 1 ? WR : `That is ${nb(`${sZ(v)}k`)}. Divide by ${sZ(v)}.`], [-ev(w ? [a, 0, b, e] : [a, b, 0, e], -c) / (w ? v : -v), `The factor is 0 at x = ${sZ(c)}, not at x = ${sZ(-c)}.`], [c, `That is the zero. Put it in for x.`]], `The value at x = ${sZ(c)} must be 0: ${nb(`${sZ(R)} ${pm(v, "k")} = 0`)}. So k = ${sZ(k)}.`, { int: true });
  }),
  retry((r, l) => {
    const n = pick(r, [3, 5, 7]), a = z(r, 1, n === 3 ? 6 : n === 5 ? 3 : 2), v = pick(r, ["x", "x", "y", "n"]), A = a ** n, e = (k: number, x = v) => nb(`${x} ${pm(k)}`);
    return P(r, l, form(r, `Which expression is a factor of ${nb(`${up(n, v)} ${pm(A)}`)}?`, `By which expression can you divide ${nb(`${up(n, v)} ${pm(A)}`)} without a remainder?`), e(a), [[e(-a), `Put ${v} = ${sZ(a)} in: the value is ${sZ(2 * A)}, not 0.`], [e(A), `Put ${v} = ${sZ(-A)} in: that is much too far from 0. ${abs(A) === 1 ? "" : "Take the root first."}`], [e(a * a, up(2, v)), `The power ${up(n, v)} has an odd exponent. This expression leaves a remainder.`], [e(a + Math.sign(a)), `Put ${v} = ${sZ(-a - Math.sign(a))} in. The value is not 0.`]], `${nb(`${pZ(-a)}${up(n, "")} = ${sZ(-A)}`)}, so the value at ${v} = ${sZ(-a)} is 0. By the factor theorem, ${e(a)} is a factor.`);
  }),
  retry((r, l) => {
    const [p, q, s] = some(r, 3, 7), a = pick(r, [1, 1, 2, 3, -1, -2]), y = -a * p * q * s, e = (v: number) => nb(fa(v).slice(1, -1)); if (new Set([p, q, s].map(abs)).size < 3) return undefined;
    return P(r, l, `f is a polynomial function with the degree 3 and the leading coefficient ${sZ(a)}. ${nb(fa(p).slice(1, -1))} and ${e(q)} are factors of f(x), and f(0) = ${sZ(y)}. ${form(r, "What is the third factor with x?", "Which other factor with x does f(x) have?")}`, e(s), [[e(-s), `Then f(0) would be ${sZ(-y)}.`], a !== 1 ? [e(a * s), `The leading coefficient ${sZ(a)} is a factor of f(0), too.`] : [e(p + q + s === 0 ? s + 1 : p + q + s), "The last numbers of the factors are multiplied, not added."], [e(y), `f(0) is the product of all numbers, also of ${sZ(-p)} and ${sZ(-q)}.`], [e(y / a), `f(0) is the product of all numbers, also of ${sZ(-p)} and ${sZ(-q)}.`]], `f(0) is the product of the numbers: ${nb(`${sZ(a)} ${X} ${pZ(-p)} ${X} ${pZ(-q)} ${X} n = ${sZ(y)}`)}. So n = ${sZ(-s)}, and the factor is ${e(s)}.`);
  }),
  retry((r, l) => {
    const [p, q, s] = some(r, 3, 9), m = z(r, 2, 12), o = z(r, 2, 15), e = (v: number) => nb(fa(v).slice(1, -1)); if (o === m || o === -m || p === -q || p === -s) return undefined;
    return P(r, l, `f is a polynomial function with f(${sZ(q)}) = ${sZ(o)}, f(${sZ(p)}) = ${sZ(m)} and f(${sZ(s)}) = 0. ${form(r, `Which expression is certainly a factor of ${nb(`f(x) ${pm(-m)}`)}?`, `${nb(`g(x) = f(x) ${pm(-m)}`)}. Which expression is certainly a factor of g(x)?`)}`, e(p), [[e(s), `That is a factor of f(x). At x = ${sZ(s)}, ${nb(`f(x) ${pm(-m)}`)} is ${sZ(-m)}.`], [e(-p), `Look at the sign: the value is 0 at x = ${sZ(p)}.`], [e(q), `At x = ${sZ(q)}, ${nb(`f(x) ${pm(-m)}`)} is ${sZ(o - m)}, not 0.`], [e(m), `${sZ(m)} is a value of f, not an x.`]], `At x = ${sZ(p)}, the value is ${nb(`${sZ(m)} ${pm(-m)} = 0`)}. By the factor theorem, ${e(p)} is a factor.`);
  }),
];

// ======================= 3.5.3 factor a polynomial given a root =======================
const gvr: Gen[] = [
  retry((r, l) => {
    const Z = some(r, 3, 7), [c, p, q] = Z, f = fromZ(1, ...Z), t = (...v: number[]) => FZ(1, ...v); if (!ok3(f) || p === -q) return undefined;
    return P(r, l, `${sZ(c)} is a zero of ${F(T(f))}. ${form(r, "Factor f(x) completely.", "What is f(x), factored completely?")}`, t(c, p, q), [[t(-c, p, q), `The zero ${sZ(c)} belongs to the factor ${fa(c)}.`], [t(c, -p, -q), `Check the signs in the factors of ${ST(1, -p - q, p * q)}.`], [t(c, p, -q), `The last numbers must have the product ${sZ(p * q)}.`], [t(-c, -p, -q), "Each factor is x minus the zero. All signs are wrong."]], `Divide by ${fa(c)}: the quotient is ${ST(1, -p - q, p * q)}. Two numbers with the product ${sZ(p * q)} and the sum ${sZ(-p - q)}: ${sZ(-p)} and ${sZ(-q)}.`);
  }),
  retry((r, l) => {
    const Z = some(r, 3, 8), [c, p, q] = Z, f = fromZ(pick(r, [1, 1, 2, 3]), ...Z), a = f[0]; if (!ok3(f) || p === -q || Z.some((v) => v === -c)) return undefined;
    return P(r, l, `${sZ(c)} is a zero of ${F(T(f))}. ${form(r, "What are the other two zeros?", "Find the other two zeros.")}`, S0(p, q), [[S0(-p, -q), "Each factor is x minus the zero. Look at the signs."], [S0(p, -q), `The product of both zeros must be ${sZ(p * q)}.`], [S0(-p, q), `The product of both zeros must be ${sZ(p * q)}.`], [S0(p, q + c), `Divide by ${fa(c)} first. Then factor the quotient.`]], `Divide by ${fa(c)}: the quotient is ${ST(a, a * (-p - q), a * p * q)}. That is ${FZ(a, p, q)}, so the other zeros are ${S0(p, q)}.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 5), d = pick(r, [2, 3]), n = z(r, 1, 7), s = z(r, 1, 6), f = mu([1, -c], [d, n], [1, s]), t = (C: number, D: Pl, E: Pl) => nb(`${fa(C)}${B(D)}${B(E)}`); if (!ok3(f) || gcd(d, abs(n)) > 1 || s === -c || n === s) return undefined; const qt = mu([d, n], [1, s]);
    return P(r, l, `${sZ(c)} is a zero of ${F(T(f))}. ${form(r, `Factor f(x) completely ${whole}.`, `What is f(x), factored completely ${whole}?`)}`, t(c, [d, n], [1, s]), [[t(c, [d, s], [1, n]), `The middle term of the quotient must be ${tm(qt[1], 1)}.`], [t(c, [d, -n], [1, -s]), `Check the signs: the middle term of the quotient must be ${tm(qt[1], 1)}.`], [t(-c, [d, n], [1, s]), `The zero ${sZ(c)} belongs to the factor ${fa(c)}.`], [t(c, [1, n], [1, s]), `The leading coefficient is ${d}, not 1.`]], `Divide by ${fa(c)}: the quotient is ${T(qt)}. Factored, that is ${nb(`${B([d, n])}${B([1, s])}`)}.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 6), a = pick(r, [1, 1, 2, 3]), b = z(r, 1, 7), e = int(r, 1, 12), D = b * b - 4 * a * e, f = mu([1, -c], [a, b, e]), t = (C: number, q: Pl) => nb(`${fa(C)}${B(q)}`); if (!ok3(f) || sq(D) || gcd(gcd(a, abs(b)), e) > 1) return undefined;
    return Q(r, l, `${sZ(c)} is a zero of ${F(T(f))}. ${form(r, `Factor f(x) as far as you can ${whole}.`, `How do you factor f(x) ${whole}?`)}`, t(c, [a, b, e]), [[t(-c, [a, b, e]), `The zero ${sZ(c)} belongs to the factor ${fa(c)}.`], [t(c, [a, -b, e]), "Check the sign of the middle term of the quotient."], [t(c, [a, b, -e]), "Check the sign of the last number of the quotient."], [t(c, [f[0], f[1], f[2]]), "Those are the numbers of f(x). Divide first."]], `Divide by ${fa(c)}: the quotient is ${T([a, b, e])}. Its discriminant ${nb(`${b * b} ${pm(-4 * a * e)}`)} is ${D < 0 ? "negative" : "no square"}, so you cannot factor it again ${whole}.`);
  }),
  retry((r, l) => {
    const Z = some(r, 4, 5), [a, b, p, q] = Z, f = fromZ(1, ...Z), t = (...v: number[]) => FZ(1, ...v); if (!f[4] || f.filter((c) => !c).length > 1 || p === -q || abs(f[4]) > 200) return undefined; const g = fromZ(1, b, p, q);
    return P(r, l, `${sZ(a)} and ${sZ(b)} are zeros of ${F(T(f))}. ${form(r, "What are the other two zeros?", "Find the other two zeros.")}`, S0(p, q), [[S0(-p, -q), `The quotient is ${FZ(1, p, q)}. Each factor is x minus the zero.`], [S0(p, -q), `The product of both zeros must be ${sZ(p * q)}.`], [S0(-p, q), `The product of both zeros must be ${sZ(p * q)}.`], [S0(p + q, p * q), "Those are the sum and the product of the two zeros."]], `Divide by ${fa(a)} first: ${T(g)}. Then divide by ${fa(b)}: ${ST(1, -p - q, p * q)}. That is ${t(p, q)}.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 6), p = z(r, 1, 5), n = pick(r, [2, 3, 5, 6, 7, 8, 10, 11, 12]), e = p * p - n, f = mu([1, -c], [1, -2 * p, e]); if (!e || !ok3(f)) return undefined;
    return P(r, l, `${sZ(c)} is a zero of ${F(T(f))}. ${form(r, "What are the other two zeros?", "Find the other two zeros.")}`, cs(p, n), [[cs(-p, n), `The quotient is ${ST(1, -2 * p, e)}. ${M}b/2 is ${sZ(p)}.`], [cs(2 * p, 4 * n), "In the quadratic formula, divide both parts by 2."], [cs(p, n + p * p), `Under the root stands b² ${M} 4ac. Look at the last number, ${sZ(e)}.`], [cs(p, -n), "The number under the root is positive, so there is no i."]], `Divide by ${fa(c)}: the quotient is ${ST(1, -2 * p, e)}. The quadratic formula gives ${nb(`(${sZ(2 * p)} ± √${4 * n})/2`)} = ${cs(p, n)}.`);
  }),
];

// ======================= 3.5.4 find the zeros of factored polynomials =======================
const zf: Gen[] = [
  retry((r, l) => {
    const Z = some(r, 3, 9), e = [[3, 1, 2], [2, 3, 1], [1, 4, 2], [4, 2, 3], [2, 1, 5]][int(r, 0, 4)], i = int(r, 0, 2), k = pick(r, [1, 2, 5, -3, -1]), D = e[0] + e[1] + e[2]; if (Z.some((v) => Z.includes(-v))) return undefined;
    return P(r, l, `${F(pw(k, Z.map((v, j): [string, number] => [fa(v), e[j]])))}. ${form(r, `Which multiplicity does the zero ${sZ(Z[i])} have?`, `What is the multiplicity of the zero ${sZ(Z[i])}?`)}`, String(e[i]), [...e.filter((_, j) => j !== i).map((v): [string, string] => [String(v), `That is the exponent of another factor. Look at ${fa(Z[i])}.`]), [String(D), "That is the degree of f, the sum of all multiplicities."]], `The zero ${sZ(Z[i])} belongs to the factor ${fa(Z[i])}. Its exponent is ${e[i]}, so the zero counts ${["", "once", "two times", "three times", "four times", "five times"][e[i]]}.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 9), m = int(r, 1, 9), k = pick(r, [1, 2, 3, -2]), w = (a: string, b: string) => `${a} and ${b}`, I = `±${m === 1 ? "" : m}i`; if (abs(c) === m) return undefined;
    return P(r, l, `${F(nb(`${ld(k)}${fa(c)}(x² + ${m * m})`))}. ${form(r, "What are all zeros of f, real or not?", "Find all zeros of f, also those with i.")}`, w(sZ(c), I), [[w(sZ(c), `±${m}`), `x² = ${M}${m * m} has no real solution. The solutions have an i.`], [w(sZ(-c), I), `${fa(c)} is 0 at x = ${sZ(c)}.`], m > 1 ? [w(sZ(c), `±${m * m}i`), `Take the square root of ${m * m}.`] : [`Only ${sZ(c)}`, `${nb("x² + 1")} has zeros, too, but they are not real.`], [w(sZ(c), m === 1 ? "i" : `${m}i`), "A square has two roots, one with + and one with −."]], `${fa(c)} gives ${sZ(c)}. ${nb(`x² = ${M}${m * m}`)} gives x = ${I}.`);
  }),
  retry((r, l) => {
    const Z = some(r, 4, 8), e = [[1, 2, 3, 2], [3, 1, 2, 2], [1, 1, 2, 4], [2, 5, 1, 2], [2, 2, 3, 3]][int(r, 0, 4)], k = pick(r, [1, 2, -1, -4]), o = Z.filter((_, i) => e[i] % 2), E = Z.filter((_, i) => e[i] % 2 === 0), t = (v: number[]) => S0(...v); if (Z.some((v) => Z.includes(-v))) return undefined;
    return P(r, l, `${F(pw(k, Z.map((v, j): [string, number] => [fa(v), e[j]])))}. ${form(r, "At which zeros does the graph cross the x-axis?", "Where does the graph cross the x-axis?")}`, t(o), [[t(E), "At these zeros, the exponent is even. The graph only touches the x-axis."], [t(Z), "At a zero with an even multiplicity, the graph only touches the x-axis."], [t(o.map((v) => -v)), "Look at the signs: each factor is x minus the zero."], [t([...o.slice(1), E[0]]), "Check each exponent: odd means cross, even means touch."]], `The graph crosses the x-axis where the multiplicity is odd: at ${li(up0(o))}. At ${li(up0(E))}, it is even.`);
  }),
  retry((r, l) => {
    const n = pick(r, [2, 3, 5, 6, 7, 10, 11]), [p, q] = some(r, 2, 8), w = (a: string, b: string) => `${a}, ${b}`, R = `±√${n}`, L = S0(p, q); if (p === -q) return undefined;
    return P(r, l, `${F(nb(`(x² ${M} ${n})(${ST(1, -p - q, p * q)})`))}. ${form(r, "What are the zeros of f?", "Find all zeros of f.")}`, w(R, L), [[w(R, S0(-p, -q)), `${ST(1, -p - q, p * q)} = ${FZ(1, p, q)}. Look at the signs.`], [w(`√${n}`, L), `x² = ${n} has two solutions, one of them negative.`], [w(`±${n}`, L), `Take the square root of ${n}.`], [w(`±i√${n}`, L), `x² = ${n} is positive, so the solutions are real.`]], `${nb(`x² = ${n}`)} gives x = ${R}. The other factor is ${FZ(1, p, q)}, so it gives ${L}.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 9), p = z(r, 1, 6), m = int(r, 1, 7), e = p * p + m * m, w = (a: number, b: string) => `${sZ(a)} and ${b}`, I = cs(p, -m * m); return P(r, l, `${F(nb(`${fa(c)}(${ST(1, -2 * p, e)})`))}. ${form(r, "What are all zeros of f, real or not?", "Find all zeros of f, also those with i.")}`, w(c, I), [[w(c, cs(-p, -m * m)), `In the quadratic formula stands ${M}b. Here ${M}b = ${sZ(2 * p)}.`], [w(-c, I), `${fa(c)} is 0 at x = ${sZ(c)}.`], [w(c, cs(2 * p, -4 * m * m)), "Divide both parts by 2 in the quadratic formula."], [w(c, `${sZ(p)} ± ${m}`), "The discriminant is negative, so the root has an i."]], `${fa(c)} gives ${sZ(c)}. For the other factor, the discriminant is ${nb(`${4 * p * p} ${M} ${4 * e} = ${sZ(-4 * m * m)}`)}, so x = ${nb(`(${sZ(2 * p)} ± ${iR(-0 + 4 * m * m)})/2`)} = ${I}.`);
  }),
  retry((r, l) => {
    const a = int(r, 1, 6), s = sg(r), q = z(r, 1, 8), t = z(r, 1, 8), A = s * a, f2 = ST(1, -A - q, A * q); if (new Set([a, -a, q, t]).size < 4 || !(A + q)) return undefined; const E = nb(`(x² ${M} ${a * a})(${f2})${fa(t)}`);
    return P(r, l, `${F(E)}. ${form(r, "One zero has the multiplicity 2. Which one?", "Which zero has the multiplicity 2?")}`, sZ(A), [[sZ(-A), `${sZ(-A)} is a zero of ${nb(`x² ${M} ${a * a}`)} only. It counts once.`], [sZ(q), `${sZ(q)} is a zero of ${f2} only. It counts once.`], [sZ(t), `${sZ(t)} belongs to one factor only. It counts once.`]], `Factor everything: ${nb(`${fa(a)}${fa(-a)}${fa(A)}${fa(q)}${fa(t)}`)}. The factor ${fa(A)} comes twice.`);
  }),
];

// ======================= 3.5.5 solve cubic and quartic polynomial equations by factoring (Metric and US) =======================
const aS = (r: Rnd, e: string) => form(r, `What are the solutions of ${e}?`, `Solve ${e}.`), e0 = (p: Pl) => nb(`${T(p)} = 0`), cmU = () => u("centimeters", "inches");
const so: Gen[] = [
  retry((r, l) => {
    const [p, q] = some(r, 2, 9), k = pick(r, [1, 1, 2, 3, 5]), f = sc0(k, [1, -p - q, p * q, 0]); if (!f[1]) return undefined; const g = nb(`${ld(k)}x`);
    return P(r, l, aS(r, e0(f)), S0(0, p, q), [[S0(p, q), `The factor ${g} can be 0, too: at x = 0.`], [S0(0, -p, -q), "Look at the signs: each factor must become 0."], [S0(0, p, -q), `The product of the other two solutions must be ${sZ(p * q)}.`], [S0(0, -p, q), `The product of the other two solutions must be ${sZ(p * q)}.`]], `Take out ${g}: ${nb(`${g}(${ST(1, -p - q, p * q)}) = 0`)}. That is ${nb(`${g}${fa(p)}${fa(q)} = 0`)}.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 9), m = int(r, 1, 8), f = [1, a, -m * m, -a * m * m]; if (abs(a) === m) return undefined;
    return P(r, l, aS(r, e0(f)), S0(-a, -m, m), [[S0(a, -m, m), `The factor ${nb(`(x ${pm(a)})`)} is 0 at x = ${sZ(-a)}.`], [S0(-a, m), `${nb(`x² = ${m * m}`)} has two solutions, one of them negative.`], [S0(-a, -m * m, m * m), m > 1 ? `Take the square root of ${m * m}.` : ""], [`Only ${sZ(-a)}`, `${nb(`x² ${M} ${m * m}`)} can be 0, too.`]].filter(([t, w]) => t && w && (m > 1 || t !== S0(-a, -m, m))) as TC, `Group: ${nb(`x²(x ${pm(a)}) ${M} ${m * m === 1 ? "" : m * m}(x ${pm(a)}) = (x ${pm(a)})(x² ${M} ${m * m})`)}. So x = ${sZ(-a)} or ${nb(`x² = ${m * m}`)}.`);
  }),
  retry((r, l) => {
    const p = int(r, 1, 6), q = int(r, p + 1, 9), k = pick(r, [1, 1, 2, 3]), f = sc0(k, [1, 0, -(p * p + q * q), 0, p * p * q * q]);
    return P(r, l, aS(r, e0(f)), S0(-q, -p, p, q), [[S0(p, q), `${nb(`x² = ${p * p}`)} and ${nb(`x² = ${q * q}`)} have two solutions each.`], p > 1 ? [S0(-q * q, -p * p, p * p, q * q), "Those are the numbers for x². Take the square roots."] : ["", ""], [S0(p * p, q * q), "Those are the solutions for u = x². Go back to x."], [S0(-q, -p), "Each square also has a positive root."], [S0(-q, q), `${nb(`x² = ${p * p}`)} gives solutions, too.`]], `${k > 1 ? `Divide by ${k}. ` : ""}With u = x², you get ${nb(`(u ${M} ${p * p})(u ${M} ${q * q}) = 0`)}. So x² is ${p * p} or ${q * q}.`);
  }),
  retry((r, l) => {
    const x = int(r, u(4, 3), u(30, 15)), h = int(r, 2, 12), k = x * (x + h), w = pick(r, ["gift box", "wooden box", "glass vase", "candle"]); if (k > 1200 || h >= 2 * x) return undefined; const t = cmU();
    return N(r, l, `A ${w} has the shape of a box with a square bottom. Each side of the bottom is x ${t} long, and the ${w} is ${h} ${t} higher than that. Its volume in cubic ${t} is ${sZ(k)} times the number x. ${form(r, "How long is a side of the bottom?", "How long is each side of the bottom?")}`, x, [[x + h, `That is the height.`], [k / h, `The height is x + ${h}, not ${h}.`], [2 * x + h, `That is x and the height together. The height alone is x + ${h}.`], [Math.round(Math.sqrt(k)), `The height is not x: ${nb(`x(x + ${h}) = ${sZ(k)}`)}.`], [x - 1, "Put this x into both sides of the equation. They are not equal."]], `The volume is ${nb(`x²(x + ${h})`)}, so ${nb(`x²(x + ${h}) = ${sZ(k)}x`)}. Bring everything to one side: ${nb(`x(x² + ${h}x ${M} ${sZ(k)}) = 0`)}, that is ${nb(`x(x ${M} ${x})(x + ${x + h}) = 0`)}. Only ${x} is a possible length.`, { int: true, below: false, f: (v) => `${imp(v)} ${t}` });
  }),
  retry((r, l) => {
    const a = z(r, 1, 10), w = (b: number, s: string) => `${sZ(b)} and ${s}`, I = (p: number, n: number) => cs(p, n, 2), A = w(-a, I(a, -3 * a * a)); return P(r, l, `${form(r, `What are all solutions of ${e0([1, 0, 0, a ** 3])}, real or not?`, `Solve ${e0([1, 0, 0, a ** 3])}. Give all solutions, also those with i.`)}`, A, [[`Only ${sZ(-a)}`, "That is the only real solution. The second factor gives two more."], [w(-a, I(-a, -3 * a * a)), `The second factor is ${ST(1, -a, a * a)}. ${M}b is ${sZ(a)}.`], [w(a, I(-a, -3 * a * a)), `${nb(`(${sZ(a)})³ = ${sZ(a ** 3)}`)}, so the signs are wrong.`], [w(-a, I(a, 5 * a * a)), "The discriminant is negative: b² − 4ac with c positive."]], `Factor: ${nb(`(x ${pm(a)})(${ST(1, -a, a * a)}) = 0`)}. The discriminant of the second factor is ${nb(`${sZ(a * a)} ${M} ${sZ(4 * a * a)} = ${sZ(-3 * a * a)}`)}.`);
  }),
  retry((r, l) => {
    const p = int(r, 1, 7), q = int(r, 2, 30), k = pick(r, [1, 1, 2, 3]), b = q - p * p, f = sc0(k, [1, 0, b, 0, -p * p * q]), w = (a: string, c: string) => `${a} and ${c}`, R = iR(q), nr = sq(q) ? String(Math.sqrt(q)) : cs(0, q).replace("±", ""); if (!b) return undefined;
    return P(r, l, form(r, `What are all solutions of ${e0(f)}, real or not?`, `Solve ${e0(f)}. Give all solutions, also those with i.`), w(`±${p}`, `±${R}`), [[w(`±${p}`, `±${nr}`), `${nb(`x² = ${M}${q}`)} has no real solution. Its solutions have an i.`], [w(`±${p === 1 ? "" : p}i`, `±${nr}`), "The signs have changed places: look at the last number and the middle one."], p > 1 ? [w(`±${p * p}`, `±${R}`), `Take the square root of ${p * p}, too.`] : [w("±i", `±${R}`), `${nb("x² = 1")} has real solutions.`], [w(`±${p}`, `±${q}i`), `Take the square root of ${q}, too.`], [`±${p}`, `Those are the real solutions. ${nb(`x² = ${M}${q}`)} gives two more.`]], `${k > 1 ? `Divide by ${k}. ` : ""}With u = x², you get ${nb(`(u ${M} ${p * p})(u + ${q}) = 0`)}. So x² is ${p * p} or ${M}${q}.`);
  }),
];
function sc0(k: number, p: Pl): Pl { return p.map((c) => k * c); }

// ======================= 3.5.6 factor polynomials =======================
const aF = (r: Rnd, t: string) => form(r, `Factor ${t} completely ${whole}.`, `Which product is ${t}, factored completely ${whole}?`);
const fp: Gen[] = [
  retry((r, l) => {
    const i = int(r, 0, 3), a = int(r, 2, 9), b = int(r, 2, 6), k = int(r, 2, 7), e = [T([k, 0, -k * a * a, 0]), T([1, 0, 0, half(r) ? b ** 3 : -(b ** 3)]), T([1, a, -b, -a * b]), T([1, 0, -(a + 1), 0, a])][i], w = [`Take out ${k}x`, "Use the pattern for cubes", "Factor by grouping", "Write u for x²"], y = ["Every term has the factor", "There are two cubes and no other term", "There are four terms without a common factor", "The exponents are 4, 2 and 0"];
    const no = [`Not every term has the factor ${k}x.`, "There are not just two cubes here.", "For grouping, you need four terms.", "The exponents are not 4, 2 and 0."];
    return P(r, l, `You want to factor ${e}. ${form(r, "What do you do first?", "Which first step helps?")}`, w[i], w.map((t, j): [string, string] => [t, no[j]]).filter((_, j) => j !== i), `${y[i]}${i ? "." : ` ${k}x, so take it out first.`}`);
  }),
  retry((r, l) => {
    const k = pick(r, [2, 3, 4, 5, -2, -3]), e = pick(r, [2, 3]), [p, q] = some(r, 2, 8), f = [...sc0(k, [1, -p - q, p * q]), ...Array(e).fill(0)], t = (K: number, P0: number, Q0: number) => nb(`${tm(K, e)}${fa(P0)}${fa(Q0)}`); if (!f[1] || p === -q) return undefined;
    return P(r, l, aF(r, T(f)), t(k, p, q), [[t(k, -p, -q), `The middle term in the parentheses must be ${tm(-p - q, 1)}.`], [t(k, p, -q), `The last number in the parentheses must be ${sZ(p * q)}.`], [t(-k, p, q), `The sign in front must be ${k > 0 ? "+" : M}.`], [t(k, -p, q), `The last number in the parentheses must be ${sZ(p * q)}.`]], `Take out ${tm(k, e)}: ${nb(`${tm(k, e)}(${ST(1, -p - q, p * q)})`)}. Two numbers with the product ${sZ(p * q)} and the sum ${sZ(-p - q)}: ${sZ(-p)} and ${sZ(-q)}.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 9), m = int(r, 1, 7), c = pick(r, [1, 1, 2, 3]), f = mu([c, a], [1, 0, -m * m]), L = nb(B([c, a])), t = (x: string, y: string) => nb(`${x}${y}`), D = `(x + ${m})(x ${M} ${m})`; if (gcd(c, abs(a)) > 1 || c === 1 && abs(a) === m) return undefined;
    return P(r, l, aF(r, T(f)), t(L, D), [[t(B([c, -a]), D), `The first two terms give ${nb(`x²(${T([c, a])})`)}.`], [t(L, `(x ${M} ${m})²`), `${nb(`x² ${M} ${m * m}`)} is a difference of squares: one factor with +, one with ${M}.`], [t(L, `(x² + ${m * m})`), `The last two terms give ${nb(`${M}${m === 1 ? "" : m * m}(${T([c, a])})`)}, with a minus sign.`], m > 1 ? [t(L, `(x + ${m * m})(x ${M} ${m * m})`), `Take the square root of ${m * m}: ${m}.`] : ["", ""]], `Group: ${nb(`x²(${T([c, a])}) ${M} ${m === 1 ? "" : m * m}(${T([c, a])})`)}. That is ${nb(`${L}(x² ${M} ${m * m})`)}, and the second factor is a difference of squares.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 7), b = sg(r) * int(r, 1, 5), f = mu([1, a], [1, 0, 0, b ** 3]), t = (x: number, y: number, m: number, e = b * b) => nb(`(${T([1, x])})(${T([1, y])})(${T([1, m, e])})`); if (a === b) return undefined;
    return P(r, l, aF(r, T(f)), t(a, b, -b), [[t(a, -b, b), `The cubes are x³ and ${sZ(b ** 3)}, so the factor is ${B([1, b])}.`], [t(a, b, b), "In the pattern for cubes, the middle term has the other sign than the first factor."], [t(-a, b, -b), `The first two terms give ${nb(`x³(${T([1, a])})`)}.`], [nb(`${B([1, a])}${B([1, b])}³`), `${nb(`x³ ${pm(b ** 3)}`)} is a ${b > 0 ? "sum" : "difference"} of cubes, not a cube.`]], `Group: ${nb(`x³(${T([1, a])}) ${pm(b ** 3, `(${T([1, a])})`)} = (${T([1, a])})(x³ ${pm(b ** 3)})`)}. The second factor is a ${b > 0 ? "sum" : "difference"} of cubes.`);
  }),
  retry((r, l) => {
    const k = int(r, 2, 6), e = pick(r, [1, 2]), p = int(r, 1, 6), q = pick(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]), b = q - p * p, f = [...sc0(k, [1, 0, b, 0, -p * p * q]), ...Array(e).fill(0)], K = tm(k, e), D = `(x + ${p})(x ${M} ${p})`, t = (s: string) => nb(`${K}${s}`); if (!b) return undefined;
    return P(r, l, aF(r, T(f)), t(`${D}(x² + ${q})`), [[t(`${D}(x² ${M} ${q})`), `In the parentheses, the last number must be ${sZ(-p * p * q)}.`], [t(`(x ${M} ${p})²(x² + ${q})`), `${nb(`x² ${M} ${p * p}`)} is a difference of squares: one factor with +, one with ${M}.`], [t(`(x² + ${p * p})(x² ${M} ${q})`), `The middle term in the parentheses must be ${tm(b, 2)}.`], p > 1 ? [t(`(x + ${p * p})(x ${M} ${p * p})(x² + ${q})`), `Take the square root of ${p * p}: ${p}.`] : ["", ""]], `Take out ${K}. With u = x², the rest is ${nb(`(u ${M} ${p * p})(u + ${q})`)}. Only ${nb(`x² ${M} ${p * p}`)} can be factored again.`);
  }),
  retry((r, l) => {
    const a = int(r, 1, 3), k = pick(r, [1, 1, 2, 3, 5]), v = pick(r, ["x", "x", "y", "n"]), K = k > 1 ? String(k) : "", A = (s: number) => `(${T([1, s * a], v)})`, C = (s: number, e = a * a) => `(${T([1, s * a, e], v)})`, f = T([k, 0, 0, 0, 0, 0, -k * a ** 6], v), t = (...s: string[]) => nb(K + s.join("")); if (a === 1 && k === 1 && half(r)) return undefined;
    return Q(r, l, aF(r, f), t(A(1), A(-1), C(-1), C(1)), [[t(A(1), A(-1), C(1), C(1)), "One of the two long factors has a minus sign in the middle."], [t(A(1) + "³", A(-1) + "³"), "A sum of cubes is not the cube of a sum."], [t(A(1), A(-1), C(-1, -a * a), C(1, -a * a)), "The last numbers of the long factors are squares, so they are positive."], [t(A(-1) + "²", C(1) + "²"), `${nb(T([1, 0, 0, 0, 0, 0, -(a ** 6)], v))} is a difference of squares first: one factor with +, one with ${M}.`], [t(A(1), A(-1), C(-1), C(-1)), "One of the two long factors has a plus sign in the middle."]], `${k > 1 ? `Take out ${k}. ` : ""}It is a difference of squares: ${nb(`(${up(3, v)} + ${a ** 3})(${up(3, v)} ${M} ${a ** 3})`)}. Then use the pattern for cubes in both factors.`);
  }),
];

// ======================= 3.5.7 solve quadratic inequalities =======================
type W = "<" | ">" | "≤" | "≥";
const WS: W[] = ["<", ">", "≤", "≥"], op = (w: W) => w === "<" || w === ">", low = (w: W) => w === "<" || w === "≤", tu = (w: W) => ({ "<": ">", ">": "<", "≤": "≥", "≥": "≤" })[w] as W;
/** an interval whose ends can be fractions */
const iF = (a: number, ao: boolean, b: number, bo: boolean) => nb(`${a === -INF ? "(−∞" : `${ao ? "(" : "["}${imp(a)}`}, ${b === INF ? "∞)" : `${imp(b)}${bo ? ")" : "]"}`}`);
/** the solution of (x − p)(x − q) w 0, p < q */
const sol = (p: number, q: number, w: W) => (low(w) ? iF(p, op(w), q, op(w)) : `${iF(-INF, true, p, op(w))} or ${iF(q, op(w), INF, true)}`), fl = (w: W) => ({ "<": "≤", ">": "≥", "≤": "<", "≥": ">" })[w] as W;
const aI = (r: Rnd, e: string) => form(r, `What is the solution of ${nb(e)}?`, `For which x is ${nb(e)}?`);
const bad = (p: number, q: number, w: W, a = 1): TC => [[sol(p, q, tu(w)), low(w) === a > 0 ? `Put a number between ${imp(p)} and ${imp(q)} in. It solves the inequality.` : `Put a number between ${imp(p)} and ${imp(q)} in. It does not solve the inequality.`], [sol(p, q, fl(w)), `The sign is ${a > 0 ? w : tu(w)}, so the two ends ${op(w) ? "do not belong" : "belong"} to the solution.`], [sol(-q, -p, w), "Look at the signs of the zeros."], [low(w) ? iF(-INF, true, q, op(w)) : iF(q, op(w), INF, true), low(w) ? "The solution has two ends. Check a number far on the left." : "There is a second part, left of the smaller zero."]];
const TXT = (w: W) => `Between the zeros, the values are negative, and outside they are positive. ${low(w) ? "So the solution lies between them" : "So the solution lies outside"}${op(w) ? "." : ", and the zeros belong to it."}`;
const qi: Gen[] = [
  retry((r, l) => {
    const m = int(r, 2, 15), w = pick(r, WS), k = pick(r, [1, 1, 2, 3]);
    return P(r, l, aI(r, `${ld(k)}x² ${w} ${sZ(k * m * m)}`), sol(-m, m, w), [[sol(-m, m, tu(w)), low(w) ? `For x = ${m + 1}, x² is greater than ${m * m}.` : `For x = 0, x² is less than ${m * m}.`], [low(w) ? iF(-INF, true, m, op(w)) : iF(m, op(w), INF, true), low(w) ? `The square of a negative number is positive: for x = ${M}${m + 1}, it is too great.` : `The square of a negative number is positive, so x = ${M}${m + 1} is a solution, too.`], [sol(-m * m, m * m, w), `Take the square root of ${m * m}.`], [sol(-m, m, fl(w)), `The sign is ${w}, so ${M}${m} and ${m} ${op(w) ? "do not belong" : "belong"} to the solution.`]], `${k > 1 ? `Divide by ${k}. ` : ""}${nb(`x² = ${m * m}`)} at x = ${M}${m} and x = ${m}. ${low(w) ? "Between them, x² is less" : "Outside of them, x² is greater"}.`);
  }),
  retry((r, l) => {
    const [p, q] = up0(some(r, 2, 10)), w = pick(r, WS); if (p === -q) return undefined;
    return P(r, l, aI(r, `${ST(1, -p - q, p * q)} ${w} 0`), sol(p, q, w), bad(p, q, w), `${ST(1, -p - q, p * q)} = ${FZ(1, p, q)}, so the zeros are ${sZ(p)} and ${sZ(q)}. ${TXT(w)}`);
  }),
  retry((r, l) => {
    const [p, q] = up0(some(r, 2, 9)), w = pick(r, WS), b = -p - q, c = p * q, m = z(r, 1, 6), n = z(r, 1, 12); if (p === -q || b + m === 0 || c + n === 0 || abs(c) === 1) return undefined; const e = `${ST(1, b + m, c + n)} ${w} ${T([m, n])}`;
    return P(r, l, aI(r, e), sol(p, q, w), bad(p, q, w), `Bring everything to one side: ${nb(`${ST(1, b, c)} ${w} 0`)}, that is ${nb(`${FZ(1, p, q)} ${w} 0`)}. ${TXT(w)}`);
  }),
  retry((r, l) => {
    const h = z(r, 1, 9), k = pick(r, [0, 0, int(r, 1, 12), int(r, 1, 12)]), w = pick(r, WS), E = ["No solution", "All real numbers", `Only x = ${sZ(h)}`, `All numbers except ${sZ(h)}`], i = k ? (low(w) ? 0 : 1) : { "<": 0, "≥": 1, "≤": 2, ">": 3 }[w], e = ST(1, -2 * h, h * h + k), V = nb(`(x ${pm(-h)})²${k ? ` + ${k}` : ""}`);
    return P(r, l, aI(r, `${e} ${w} 0`), E[i], E.map((t, j): [string, string] => [t, [`Put x = ${sZ(h)} or another number in. There are solutions.`, `Not every number fits. Look at ${V}.`, k ? `At x = ${sZ(h)}, the value is ${k}, not 0.` : `At x = ${sZ(h)}, the value is 0. Is that a solution, and are there others?`, k ? `x = ${sZ(h)} is no exception: the value there is ${k}.` : `Check x = ${sZ(h)}: the value is 0. Does it fit the sign ${w}?`][j]]).filter((_, j) => j !== i), `${e} = ${V}. ${k ? `The square is at least 0, so the value is at least ${k}. It is always positive.` : `A square is never negative, and it is 0 only at x = ${sZ(h)}.`}`);
  }),
  retry((r, l) => {
    const a = pick(r, [-1, -2, -3, 2, 3, -4, 4]), d = abs(a), n = z(r, 1, 9), q0 = z(r, 1, 7), x = n / d, [p, q] = [x, q0].sort((s, t) => s - t), B0 = -a * (x + q0), C0 = a * x * q0, w = pick(r, WS), we = a > 0 ? w : tu(w); if (gcd(d, abs(n)) > 1 || !B0 || x === -q0) return undefined;
    return P(r, l, aI(r, `${ST(a, B0, C0)} ${w} 0`), sol(p, q, we), bad(p, q, we, a).map(([t, y], i): [string, string] => [t, i === 0 && a < 0 ? `The number in front of x² is negative: between the zeros, the values are positive.` : y]), `The zeros are ${imp(p)} and ${imp(q)}. The parabola opens ${a > 0 ? "up, so the values are negative" : "down, so the values are positive"} between them. ${low(we) ? "The solution lies between the zeros." : "The solution lies outside of the zeros."}`);
  }),
  retry((r, l) => {
    const h = z(r, 1, 7), n = pick(r, [2, 3, 5, 6, 7, 10, 11, 13]), e = h * h - n, w = pick(r, WS), R = `√${n}`, s = (x: number, y: string, v: W) => { const a = nb(`${sZ(x)} ${M} ${y}`), b = nb(`${sZ(x)} + ${y}`), [L, O] = op(v) ? ["(", ")"] : ["[", "]"]; return low(v) ? `${L}${a}, ${b}${O}` : `(−∞, ${a}${O} or ${L}${b}, ∞)`; }; if (!e) return undefined;
    return P(r, l, aI(r, `${ST(1, -2 * h, e)} ${w} 0`), s(h, R, w), [[s(h, R, tu(w)), `Put x = ${sZ(h)} in. The value is ${sZ(-n)}.`], [s(-h, R, w), `In the quadratic formula stands ${M}b, and ${M}b/2 is ${sZ(h)}.`], [s(h, String(n), w), `The distance from ${sZ(h)} to the zeros is √${n}.`], [s(h, R, fl(w)), `The sign is ${w}, so the two zeros ${op(w) ? "do not belong" : "belong"} to the solution.`]], `The zeros are ${nb(`${sZ(h)} ± √${n}`)}. ${low(w) ? "Between them, the values are negative." : "Outside of them, the values are positive."}${op(w) ? "" : " The zeros belong to the solution."}`);
  }),
];

// ======================= 3.6.1 rational root theorem =======================
const divs = (n: number) => Array.from({ length: abs(n) }, (_, i) => i + 1).filter((d) => abs(n) % d === 0);
const cands = (a: number, c: number) => up0(divs(c).flatMap((p) => divs(a).map((q) => p / q)));
const rr: Gen[] = [
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5, 6]), c = pick(r, [5, 7, 9, 10, 15, 21, 14]) * sg(r), C = cands(a, c), g = C.filter((v) => !isI(v)), p = [a, z(r, 1, 9), z(r, 1, 9), c], s = sg(r), A = s * pick(r, g), fr = (x: number, y: number) => x / y, no = [fr(a, abs(c)), 2 * abs(c), 1 / abs(c), fr(abs(c), a * 2), abs(c) + 1, a + 1].filter((v) => !C.some((w) => abs(w - v) < 1e-9)); if (gcd(a, abs(c)) > 1) return undefined;
    return P(r, l, `${F(T(p))}. ${form(r, "Which number is possible as a zero by the rational root theorem?", "By the rational root theorem, which number is on the list of possible zeros?")}`, imp(A), up0(no).map((v): [string, string] => [imp(s * v), isI(v) ? `${imp(v)} does not divide ${abs(c)}.` : `The number above the line must divide ${abs(c)}, and the number below it must divide ${a}.`]), `Above the line stands a number that divides ${abs(c)}, below it one that divides ${a}. ${imp(abs(A))} fits, with + or ${M}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, 5]), c = pick(r, [4, 6, 7, 8, 9, 10, 11, 12, 15, 16]) * sg(r), n = cands(a, c).length * 2, p = [a, z(r, 1, 9), z(r, 1, 9), c];
    return N(r, l, `${F(T(p))}. ${form(r, "How many numbers does the rational root theorem list as possible zeros?", "How many possible zeros are on the list of the rational root theorem?")} Count positive and negative ones.`, n, [[n / 2, `Each number comes with + and with ${M}.`], [divs(c).length * 2, a > 1 ? `The fractions with ${a} below the line belong to the list, too.` : "Count each number once."], [divs(c).length * divs(a).length * 2, "Some fractions are equal to a number that is already on the list. Count it once."], [3, "That is the greatest possible number of zeros, not the length of the list."], [abs(c) * 2, `Only the numbers that divide ${abs(c)} count.`]], `The list is ±${cands(a, c).map((v) => imp(v)).join(", ±")}. Those are ${n / 2} numbers with + and ${n / 2} with ${M}: ${n}.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const c = z(r, 1, 6), q = [1, z(r, 1, 6), int(r, 1, 9) * sg(r)], p = mu([1, -c], q); if (!ok3(p)) return undefined; const W0 = divs(p[3]).flatMap((v) => [v, -v]).filter((v) => ev(p, v)); if (W0.length < 3) return undefined;
    return P(r, l, `${F(T(p))}. ${form(r, "Which of these numbers is a zero of f?", "All four numbers are possible by the rational root theorem. Which one is a zero of f?")}`, sZ(c), W0.sort((x, y) => abs(x) - abs(y)).slice(0, 6).map((v): [string, string] => [sZ(v), `f(${sZ(v)}) = ${sZ(ev(p, v))}, not 0.`]), `Test the numbers that divide ${abs(p[3])}. f(${sZ(c)}) = 0.`);
  }),
  retry((r, l) => {
    const d = pick(r, [2, 2, 3]), n = z(r, 1, 5), b = z(r, 1, 4), e = int(r, 1, 6) * sg(r), p = mu([d, -n], [1, b, e]), C = cands(d, p[3]).flatMap((v) => [v, -v]).filter((v) => abs(ev(p, v)) > 1e-6 && abs(v) < 12); if (gcd(d, abs(n)) > 1 || !ok3(p) || C.length < 3) return undefined; const fr = C.filter((v) => !isI(v)), W0 = [-n / d, ...fr, ...C]; 
    return P(r, l, `${F(T(p))}. ${form(r, "Which of these numbers is a zero of f?", "Test the numbers. Which one is a zero of f?")}`, imp(n / d), up0(W0.filter((v) => abs(ev(p, v)) > 1e-6).slice(0, 5)).map((v): [string, string] => [imp(v), `f(${imp(v)}) = ${imp(ev(p, v))}, not 0.`]), `${nb(`f(${imp(n / d)}) = 0`)}. So ${B([d, -n])} is a factor: ${nb(`f(x) = ${B([d, -n])}${B([1, b, e])}`)}.`);
  }),
  retry((r, l) => {
    const Z = some(r, 3, 6), f = fromZ(1, ...Z); if (!ok3(f) || new Set(Z.map(abs)).size < 3) return undefined; const k = int(r, 0, 2), t = (v: number[]) => S0(...v), c = up0(Z);
    return P(r, l, `${F(T(f))}. ${form(r, "What are all zeros of f?", "Find all zeros of f.")}`, t(Z), [[t(Z.map((v) => -v)), `f(${sZ(-Z[0])}) is not 0. Look at the signs.`], [t(Z.map((v, i) => (i === k ? -v : v))), `f(${sZ(-Z[k])}) is not 0. Check each number.`], [t(Z.map((v, i) => (i === (k + 1) % 3 ? -v : v))), `f(${sZ(-Z[(k + 1) % 3])}) is not 0. Check each number.`], [t(Z.map((v, i) => (i === k ? v : -v))), `The product of the zeros must be ${sZ(-f[3])}, and each one must give 0.`]], `Test the numbers that divide ${abs(f[3])}: f(${sZ(c[1])}) = 0. Divide by ${fa(c[1])}: ${T(fromZ(1, c[0], c[2]))}. That is ${FZ(1, c[0], c[2])}.`);
  }),
  retry((r, l) => {
    const d = 2, n = pick(r, [1, 3, 5, -1, -3, -5]), [p, q] = some(r, 2, 5), f = mu([d, -n], [1, -p], [1, -q]), t = (a: number, b: number, c: number) => S0([a, d], b, c); if (!ok3(f) || p === -q) return undefined;
    return P(r, l, `${F(T(f))}. ${form(r, "What are all zeros of f?", "Find all zeros of f.")}`, t(n, p, q), [[t(-n, -p, -q), "Look at the signs: each factor is 0 at its zero."], [S0(n * 2, p, q).includes("Only") ? "" : S0(n, p, q), `The factor ${B([d, -n])} is 0 at x = ${imp(n / d)}.`], [t(n, -p, -q), `f(${sZ(-p)}) is not 0. Check the signs of the whole zeros.`], [t(-n, p, q), `f(${imp(-n / d)}) is not 0. Check the sign of the fraction.`]], `Test the numbers that divide ${abs(f[3])}: f(${sZ(p)}) = 0. Divide by ${fa(p)}: ${T(mu([d, -n], [1, -q]))}. That is ${nb(`${B([d, -n])}${fa(q)}`)}.`);
  }),
];

// ======================= 3.6.2 fundamental theorem of algebra =======================
const fta: Gen[] = [
  retry((r, l) => {
    const n = int(r, 4, 9), a = int(r, 2, n - 2), e = pick(r, [0, 1]), t = e ? F(sum([[z(r, 2, 9), up(a)], [z(r, 1, 7), up(n)], [z(r, 1, 9), ""]])) : F(pw(pick(r, [1, 2, -3]), [[fa(z(r, 1, 5)), a], [`(x² + ${int(r, 2, 9)})`, 1], ...(n - a > 2 ? [[fa(int(r, 6, 9)), n - a - 2] as [string, number]] : [])]));
    return N(r, l, `${t}. ${form(r, "How many zeros does f have? Count all of them, real or not, each with its multiplicity.", "Count all zeros of f, real or not, each with its multiplicity. How many are there?")}`, n, [[a, e ? "The highest exponent counts, not the first one." : "That is the multiplicity of one zero only."], [e ? n + a : 2, e ? "The exponents are not added. The highest one is the degree." : "Count every zero with its multiplicity."], [n - 1, `The degree is ${n}, so there are ${n} zeros.`], [n + 1, `That is one more than the degree ${n}.`], [3, "Count every zero with its multiplicity, also those that are not real."]], `The degree of f is ${n}. By the Fundamental Theorem of Algebra, f has exactly ${n} zeros, counted with multiplicity.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const n = int(r, 6, 10), [p, q] = some(r, 2, 9), a = int(r, 2, 3), b = int(r, 1, 2), A = n - a - b; if (A < 2 || a === b || A === a) return undefined;
    return N(r, l, `A polynomial function has the degree ${n}. Its zero ${sZ(p)} has the multiplicity ${a}, and its zero ${sZ(q)} has the multiplicity ${b}. ${form(r, "How many more zeros does it have, counted with multiplicity?", "All other zeros are counted with multiplicity. How many are there?")}`, A, [[n - 2, "Count each of the two zeros with its multiplicity."], [n, "That is the number of all zeros."], [a + b, "Those are the zeros that you know. Subtract them from the degree."], [n - a, `The zero ${sZ(q)} counts, too.`], [A + 1, `The multiplicities are ${a} and ${b}. Subtract both from ${n}.`]], `There are ${n} zeros in all. ${nb(`${n} ${M} ${a} ${M} ${b} = ${A}`)} are left.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const k = pick(r, [0, 1, 2, 3, 4]), h = int(r, -1, 1), a = pick(r, [1 / 4, 1 / 2, 1, 1 / 8]) * sg(r), w = some(r, 4, 3), Z = [[], [w[0]], [w[0], w[1]], w.slice(0, 4), [w[0], w[0]]][k], cub0 = k === 1, n = cub0 ? 3 : 4, c = pick(r, [1, 2, 3]); if (k === 3 && new Set(w).size < 4) return undefined;
    const f = (x: number) => a * Z.reduce((v, p) => v * (x - p), 1) * (k === 3 ? 1 : k === 0 ? ((x - h) ** 2 + c) * ((x - h) ** 2 + 1) : (x - h) ** 2 + c), g = gr(f, Math.min(-1, ...Z), Math.max(1, ...Z), { max: 5 }), A = k === 3 ? 0 : k === 0 ? 4 : 2; if (!g) return undefined; const t = k === 4 ? `The graph touches the x-axis at one point, and this zero has the multiplicity 2.` : Z.length ? `The graph crosses the x-axis ${["", "once", "twice", "", "four times"][Z.length]}, and ${Z.length > 1 ? "each of these zeros" : "this zero"} counts once.` : "The graph does not meet the x-axis.";
    return P(r, l, `The graph shows a polynomial function with the degree ${n}. ${t} ${form(r, "How many of its zeros are not real?", "How many zeros are not real numbers?")}`, String(A), [0, 1, 2, 3, 4].filter((v) => v !== A).map((v): [string, string] => [String(v), v === Z.length ? "That is the number of real zeros." : v === n ? `That would be all ${n} zeros. But the graph shows real zeros, too.` : `There are ${n} zeros in all. Take away the real ones, which the graph shows.`]), `There are ${n} zeros in all. ${Z.length ? `${Z.length} of them ${Z.length > 1 ? "are" : "is"} real` : "None of them is real"}, so ${A || "none"} are not real.`, { pic: g });
  }),
  retry((r, l) => {
    const n = int(r, 4, 9), o = n % 2, all = Array.from({ length: n + 3 }, (_, i) => i), good = all.filter((v) => v <= n && v % 2 === o && v > 0), no = all.filter((v) => v % 2 !== o && v < n || v === n + 1 || v === n + 2), A = pick(r, good);
    return P(r, l, `A polynomial function with real coefficients has the degree ${n}. Count its zeros with their multiplicity. ${form(r, "How many of them can be real?", "Which number of real zeros is possible?")}`, String(A), no.map((v): [string, string] => [String(v), v > n ? `There are only ${n} zeros in all.` : `Then ${n - v === 1 ? "one zero" : `${n - v} zeros`} would not be real. But they always come in pairs.`]), `The zeros that are not real come in pairs. Here ${n - A ? `${n - A} zeros are not real, and ${A} are real` : `all ${n} zeros are real`}.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 6), m = int(r, 1, 9), k = int(r, 0, 3), c = [`(${T([1, 0, 0, a ** 3])})(x² + ${m})`, `(${T([1, 0, 0, a ** 3])})(x² ${M} ${m})`, `(${T([1, 0, 0, 0, -(a ** 4)])})(x² + ${m})`, `(${T([1, 0, 0, 0, -(a ** 4)])})${fa(m + 6)}`][k], A = [4, 2, 4, 2][k], n = [5, 5, 6, 5][k]; if (abs(a) > 4 && k > 1) return undefined;
    return N(r, l, `${F(nb(c))}. ${form(r, "How many zeros of f are not real?", "How many of the zeros of f are not real numbers?")}`, A, [[n - A, "That is the number of real zeros."], [n, "That is the number of all zeros."], [A === 4 ? 2 : 4, k < 2 ? `${nb(T([1, 0, 0, a ** 3]))} has one real zero and two that are not real. Then look at the other factor.` : `${nb(T([1, 0, 0, 0, -(a ** 4)]))} has two real zeros and two that are not real. Then look at the other factor.`], [0, "A cube or a fourth power also gives zeros with i."]], `${k < 2 ? `${nb(T([1, 0, 0, a ** 3]))} has one real zero and two others` : `${nb(`${T([1, 0, 0, 0, -(a ** 4)])} = (x² + ${a * a})(x² ${M} ${a * a})`)} has two real zeros and two others`}. ${k === 0 || k === 2 ? `${nb(`x² + ${m}`)} has two zeros that are not real.` : "The other factor has only real zeros."}`, { int: true, below: false });
  }),
  retry((r, l) => {
    const c = z(r, 1, 5), p = z(r, 1, 4), n = int(r, 1, 9) ** 2, m = pick(r, [n, int(r, 2, 11)]), e = p * p + m, f = mu([1, -c], [1, -2 * p, e]); if (!ok3(f) || e > 60) return undefined; const w = (a: number, b: string) => aj(sZ(a), b);
    return P(r, l, `${F(T(f))}, and f(${sZ(c)}) = 0. ${form(r, "What are all zeros of f, real or not?", "Find all zeros of f, also those with i.")}`, w(c, cs(p, -m)), [[w(c, cs(-p, -m)), `The quotient is ${ST(1, -2 * p, e)}. ${M}b/2 is ${sZ(p)}.`], [w(c, cs(p, m)), "The discriminant is negative, so the zeros have an i."], [w(c, cs(2 * p, -4 * m)), "Divide both parts by 2 in the quadratic formula."], [w(-c, cs(p, -m)), `f(${sZ(c)}) = 0, so ${sZ(c)} is a zero. Look at the sign.`]], `Divide by ${fa(c)}: the quotient is ${ST(1, -2 * p, e)}. Its discriminant is ${nb(`${4 * p * p} ${M} ${4 * e} = ${sZ(-4 * m)}`)}, so it has two zeros with i.`);
  }),
];

// ======================= 3.6.3 conjugate root theorems =======================
const NS = [2, 3, 5, 6, 7, 10, 11, 13];
/** a + √n, a − √n */
const rt = (a: number, n: number, s = 1) => nb(`${sZ(a)} ${s > 0 ? "+" : M} √${n}`);
const RC = "polynomial function with rational coefficients", CC = "polynomial function with real coefficients";
const cjr: Gen[] = [
  retry((r, l) => {
    const a = z(r, 1, 9), n = pick(r, NS), s = sg(r);
    return P(r, l, `A ${RC} has the zero ${rt(a, n, s)}. ${form(r, "Which number is certainly a zero, too?", "Which other number must be a zero?")}`, rt(a, n, -s), [[rt(-a, n, s), "Only the sign in front of the root changes."], [rt(-a, n, -s), "Only the sign in front of the root changes. The whole number keeps its sign."], [nb(`${sZ(a)} ${s > 0 ? M : "+"} i√${n}`), "The root stays. No i comes in."], [nb(`√${n}`), "The conjugate keeps the whole number, too."]], `With rational coefficients, zeros with a square root come in pairs: ${nb(`${sZ(a)} ± √${n}`)}.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 6), n = pick(r, NS), b = z(r, 1, 7), c = z(r, 1, 9), k = int(r, 0, 3), L = [[sZ(c), rt(a, n)], [rt(a, n, -1), `${abs(b) === 1 ? "" : abs(b)}i`], [sZ(c), cx(a, b), `√${n}`], [rt(a, n), cx(c, b)]][k], A = [3, 4, 5, 4][k], q = L.length;
    return N(r, l, `A ${RC} has the zeros ${li(L)}. ${form(r, "What is its least possible degree?", "Which degree does it have at least?")}`, A, [[q, "Some of these zeros come with their conjugate. Count it, too."], [2 * q, k === 1 || k === 3 ? "Count again: each zero has just one partner." : `The zero ${sZ(c)} has no partner. It counts once.`], [A + 1, "Count again: a whole number has no partner, the others have one."], [A - 1, "Zeros with a square root or with i always come in pairs."]], `${k === 0 || k === 2 ? `${sZ(c)} counts once. ` : ""}The zeros with a square root or with i come in pairs. That makes ${A} zeros, so the degree is at least ${A}.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const a = z(r, 1, 8), n = pick(r, NS), s = sg(r), e = a * a - n, t = (b: number, c: number) => ST(1, b, c); if (!e) return undefined;
    return P(r, l, `A quadratic function with rational coefficients starts with x² and has the zero ${rt(a, n, s)}. ${form(r, "What is f(x)?", "Which rule does f have?")}`, t(-2 * a, e), [[t(2 * a, e), `The sum of the zeros is ${sZ(2 * a)}. In front of x stands its opposite.`], [t(-2 * a, a * a + n), `The product is ${nb(`${a * a} ${M} ${n}`)}, with a minus sign.`], [t(-a, e), `The sum of both zeros is twice ${sZ(a)}.`], [t(-2 * a, -e), "Check the sign of the last number."], [t(-2 * a, a * a - n * n), `The square of √${n} is ${n}.`]], `The zeros are ${nb(`${sZ(a)} ± √${n}`)}. Their sum is ${sZ(2 * a)}, and their product is ${nb(`${a * a} ${M} ${n} = ${sZ(e)}`)}.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 7), a = z(r, 1, 5), b = z(r, 1, 6), n = a * a + b * b, k = pick(r, [1, 1, 2, -1, 3]), A = -k * c * n;
    return N(r, l, `f is a ${CC} and the degree 3. Its leading coefficient is ${sZ(k)}, and two of its zeros are ${sZ(c)} and ${cx(a, b)}. ${form(r, "What is f(0)?", "Find f(0).")}`, A, [[-A, `f(0) is ${nb(`${sZ(k)} ${X} ${pZ(-c)} ${X} ${n}`)}. Look at the sign of ${sZ(-c)}.`], [-k * c * (a * a - b * b), `${nb(`${pc(a, b)}${pc(a, -b)} = ${a * a} + ${b * b}`)}, with a plus sign.`], [-k * c * (a + b) ** 2, "Multiply by the conjugate, do not square."], [-k * c, "The pair of zeros with i gives a factor, too."], [k * n, `The zero ${sZ(c)} gives a factor, too.`]], `The third zero is ${cx(a, -b)}. ${nb(`f(x) = ${ld(k)}${fa(c)}(${ST(1, -2 * a, n)})`)}, so f(0) = ${nb(`${sZ(k)} ${X} ${pZ(-c)} ${X} ${n} = ${sZ(A)}`)}.`, { int: true });
  }),
  retry((r, l) => {
    const c = z(r, 1, 5), a = z(r, 1, 4), n = pick(r, NS), e = a * a - n, f = mu([1, -c], [1, -2 * a, e]), t = (...p: Pl[]) => T(mu(...p)); if (!e || !ok3(f)) return undefined;
    return Q(r, l, `f is a ${RC} and the degree 3. It starts with x³ and has the zeros ${sZ(c)} and ${rt(a, n)}. ${form(r, "What is f(x) in standard form?", "Which standard form does f(x) have?")}`, T(f), [[t([1, c], [1, -2 * a, e]), `The zero ${sZ(c)} gives the factor ${fa(c)}.`], [t([1, -c], [1, 2 * a, e]), `The pair gives the factor ${ST(1, -2 * a, e)}. Look at its middle term.`], [t([1, -c], [1, -2 * a, a * a + n]), `The product of the pair is ${nb(`${a * a} ${M} ${n}`)}.`], [t([1, -c], [1, -a, e]), `The sum of the pair is twice ${sZ(a)}.`]], `The third zero is ${rt(a, n, -1)}. The pair gives ${ST(1, -2 * a, e)}. Multiply it by ${fa(c)}.`, near(f, r));
  }),
  retry((r, l) => {
    const c = z(r, 1, 8), a = z(r, 1, 5), w = half(r), n = w ? pick(r, NS) : int(r, 1, 5) ** 2, e = w ? a * a - n : a * a + n, f = mu([1, -c], [1, -2 * a, e]), Z0 = w ? rt(a, n) : cx(a, Math.sqrt(n)); if (!e || !ok3(f)) return undefined;
    return N(r, l, `${F(T(f))} has the zero ${Z0}. ${form(r, "Which whole number is a zero of f, too?", "One zero of f is a whole number. Which one is it?")}`, c, [[-c, WR], [-f[1], `That is the sum of all three zeros. Take away the pair, ${sZ(2 * a)}.`], [-f[3], `That is the product of all three zeros. Divide it by the product of the pair, ${sZ(e)}.`], [-f[1] - a, `The conjugate is a zero, too. Together, the pair has the sum ${sZ(2 * a)}.`], [2 * a, "That is the sum of the pair."], [e, "That is the product of the pair."]], `The conjugate ${w ? rt(a, n, -1) : cx(a, -Math.sqrt(n))} is a zero, too. The pair gives the factor ${ST(1, -2 * a, e)}. Divide f(x) by it: ${fa(c)} is left.`, { int: true });
  }),
];

// ======================= 3.6.4 write a polynomial from its zeros =======================
const aW = (r: Rnd) => form(r, "What is f(x) in standard form?", "Which standard form does f(x) have?");
const wz: Gen[] = [
  retry((r, l) => {
    const Z = pick(r, [0, 1]) ? [0, ...some(r, 2, 7)] : some(r, 3, 6), f = fromZ(1, ...Z); if (f.filter((c) => !c).length > Number(Z[0] === 0)) return undefined;
    return Q(r, l, `f is a polynomial function with the degree 3. It starts with x³ and has the zeros ${li(up0(Z))}. ${aW(r)}`, T(f), [[T(fromZ(1, ...Z.map((v) => -v))), "Each factor is x minus the zero. Look at the signs."], [T([1, 0, 0, Z[0] ? f[3] : f[2]]), "Multiply every term by every term. The middle terms are missing."], [T([1, -f[1], f[2], f[3]]), `The zeros add up to ${sZ(-f[1])}. In front of x² stands the opposite.`]], `f(x) = ${FZ(1, ...up0(Z))}. Multiply the factors one after the other.`, [...flips(f).slice(1), ...near(f, r)]);
  }),
  retry((r, l) => {
    const [p, q] = some(r, 2, 9), a = pick(r, [2, 3, 4, -1, -2, -3, -5]), e = int(r, 2, 4), b = int(r, 1, 2), t = (k: number, P0: number, m: number, Q0: number, n: number) => F(pw(k, [[fa(P0), m], [fa(Q0), n]])); if (p === -q || b === e) return undefined;
    return P(r, l, `A polynomial function has the leading coefficient ${sZ(a)}. Its zero ${sZ(p)} has the multiplicity ${e}, and its zero ${sZ(q)} has the multiplicity ${b}. It has no other zeros. ${form(r, "What is its rule?", "Which rule does it have?")}`, t(a, p, e, q, b), [[t(a, -p, e, -q, b), "Each factor is x minus the zero. Look at the signs."], [t(a, p, b, q, e), "The two exponents have changed places."], [t(-a, p, e, q, b), `The leading coefficient is ${sZ(a)}.`], [t(a, p, e + b > 4 ? 1 : e + 1, q, b), `The exponent of ${fa(p)} is the multiplicity ${e}.`]], `The multiplicity is the exponent of the factor: ${nb(pw(1, [[fa(p), e]]))} and ${nb(pw(1, [[fa(q), b]]))}. The number ${sZ(a)} stands in front.`);
  }),
  retry((r, l) => {
    const Z = some(r, 3, 5), a = pick(r, [2, 3, -2, 4, 5, -3, 1 / 2, -1 / 2, 3 / 2, 1 / 3]), t = int(r, -3, 3), K = Z.reduce((v, p) => v * (t - p), 1), y = a * K; if (!K || !isI(y) || abs(y) > 200 || Z.some((v) => Z.includes(-v))) return undefined;
    return N(r, l, `A polynomial function with the degree 3 has the zeros ${li(up0(Z))}. Its graph goes through ${pt([t, y])}. ${form(r, "What is its leading coefficient?", "Find its leading coefficient.")}`, a, [[-a, WR], [1 / a, `Divide ${sZ(y)} by ${sZ(K)}, not the other way around.`], [y, `That is the height at x = ${sZ(t)}. Divide it by the product of the factors.`], [K, `That is the product of the factors at x = ${sZ(t)}. Compare it with ${sZ(y)}.`], [y / Z.reduce((v, p) => v * (t + p), 1), "Each factor is x minus the zero. Look at the signs."]], `f(x) = a${FZ(1, ...up0(Z))}. At x = ${sZ(t)}, the factors give ${nb(`${Z.slice().sort((x, y2) => x - y2).map((p) => pZ(t - p)).join(` ${X} `)} = ${sZ(K)}`)}. So a = ${nb(`${sZ(y)} ÷ ${pZ(K)} = ${imp(a)}`)}.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 9), w = half(r), m = w ? int(r, 1, 9) ** 2 : pick(r, NS), s = w ? 1 : -1, n = s * m, f = mu([1, -c], [1, 0, n]), R = w ? `±${m === 1 ? "" : Math.sqrt(m)}i` : `±√${m}`; if (w && m === 1 && abs(c) === 1) return undefined;
    return Q(r, l, `f is a polynomial function with the degree 3. It starts with x³ and has the zeros ${sZ(c)} and ${R}. ${aW(r)}`, T(f), [[T(mu([1, -c], [1, 0, -n])), w ? `The zeros ${R} belong to ${nb(`x² + ${m}`)}.` : `The zeros ${R} belong to ${nb(`x² ${M} ${m}`)}.`], [T(mu([1, c], [1, 0, n])), `The zero ${sZ(c)} gives the factor ${fa(c)}.`], [T([1, 0, 0, -c * n]), "Multiply every term by every term. The middle terms are missing."], [T(mu([1, -c], [1, 0, s * m * m])), w ? `The square of ${R.slice(1)} is ${M}${m}.` : `The square of √${m} is ${m}.`]], `The pair ${R} gives the factor ${nb(`x² ${pm(n)}`)}. Multiply it by ${fa(c)}.`, flips(f).slice(1));
  }),
  retry((r, l) => {
    const Z = some(r, 3, 4), a = pick(r, [1, 2, 3, -1, -2, -3]), h = (x: number) => Z.reduce((v, p) => v * (x - p), 1), s = int(r, -3, 3), t = int(r, -4, 5), y = a * h(s), A = a * h(t); if (!y || !A || s === t || abs(y) > 150 || abs(A) > 400 || Z.some((v) => Z.includes(-v))) return undefined;
    return N(r, l, `f is a polynomial function with the degree 3 and the zeros ${li(up0(Z))}. f(${sZ(s)}) = ${sZ(y)}. ${form(r, `What is f(${sZ(t)})?`, `Find f(${sZ(t)}).`)}`, A, [[h(t), "The leading coefficient is missing. Find it from the given value first."], [-A, WR], [y, `That is f(${sZ(s)}).`], [a * Z.reduce((v, p) => v * (t + p), 1), "Each factor is x minus the zero. Look at the signs."], [y + h(t), "The leading coefficient is a factor. Nothing is added."]], `With f(x) = a${FZ(1, ...up0(Z))}, f(${sZ(s)}) = ${sZ(h(s))}a = ${sZ(y)}, so a = ${sZ(a)}. Then f(${sZ(t)}) = ${nb(`${sZ(a)} ${X} ${pZ(h(t))} = ${sZ(A)}`)}.`);
  }),
  retry((r, l) => {
    const d = pick(r, [2, 3, 4, 5]), n = z(r, 1, 7), [p, q] = some(r, 2, 4), g = mu([d, -n], [1, -p], [1, -q]); if (gcd(d, abs(n)) > 1 || !ok3(g) || p === -q || cont(g) > 1) return undefined;
    return Q(r, l, `f is a polynomial function with the degree 3. Its zeros are ${S0([n, d], p, q)}, and its leading coefficient is ${d}. ${aW(r)}`, T(g), [[T(mu([1, -n], [1, -p], [d, -q])), `The zero ${imp(n / d)} belongs to the factor ${B([d, -n])}.`], [T(mu([d, n], [1, p], [1, q])), "Each factor is 0 at its zero. Look at the signs."], [T(mu([d, -d * n], [1, -p], [1, -q])), `The zero ${imp(n / d)} belongs to the factor ${B([d, -n])}.`], [T(mu([n, -d], [1, -p], [1, -q])), `${B([n, -d])} is 0 at x = ${imp(d / n)}.`]], `f(x) = ${nb(`${B([d, -n])}${fa(p)}${fa(q)}`)}: ${B([d, -n])} is 0 at x = ${imp(n / d)}. Multiply the factors one after the other.`, [...flips(g).slice(1), ...near(g, r)]);
  }),
];

// ======================= 3.6.5 complex conjugate theorem =======================
const cct: Gen[] = [
  retry((r, l) => {
    const a = z(r, 1, 9), b = z(r, 1, 9), c = z(r, 1, 9), d = z(r, 1, 9); if (half(r)) return P(r, l, `A ${CC} has the zero ${cx(a, b)}. ${form(r, "Which number is certainly a zero, too?", "Which other number must be a zero?")}`, cx(a, -b), [[cx(-a, b), "Only the part with i changes its sign."], [cx(-a, -b), "The real part keeps its sign. Only the part with i changes."], [cx(b, a), "The two parts do not change places."], [cx(0, -b), "The real part stays."]], `With real coefficients, zeros with i come in pairs: ${nb(`${sZ(a)} ± ${iR(b * b)}`)}.`);
    if (d === b || a === c || abs(a) === abs(c)) return undefined; const t = (...x: string[]) => nb(x[0]) + " and " + nb(x[1]);
    return P(r, l, `A ${CC} and the degree 4 has the zeros ${cx(a, b)} and ${cx(c, d)}. ${form(r, "What are the other two zeros?", "Which other two zeros does it have?")}`, t(cx(a, -b), cx(c, -d)), [[t(cx(-a, -b), cx(-c, -d)), "The real parts keep their signs."], [t(cx(-a, b), cx(-c, d)), "Only the parts with i change their signs."], [t(cx(a, -d), cx(c, -b)), "Each zero has its own conjugate. The parts do not mix."]], "With real coefficients, zeros with i come in pairs. Only the sign of the part with i changes.");
  }),
  retry((r, l) => {
    const a = z(r, 1, 7), b = z(r, 1, 9), n = a * a + b * b, t = (x: number, y: number) => ST(1, x, y); if (abs(a) === abs(b)) return undefined;
    return P(r, l, `f(x) has real coefficients, and ${cx(a, b)} is a zero of f. ${form(r, "Which expression is a factor of f(x)?", "Which quadratic expression is a factor of f(x)?")}`, t(-2 * a, n), [[t(2 * a, n), `The sum of the pair is ${sZ(2 * a)}. In front of x stands its opposite.`], [t(-2 * a, a * a - b * b), `${nb(`${pc(a, b)}${pc(a, -b)} = ${a * a} + ${b * b}`)}, with a plus sign.`], [t(-a, n), `The sum of the pair is twice ${sZ(a)}.`], [t(-2 * a, (a + b) ** 2), "Multiply by the conjugate, do not square the sum."]], `${cx(a, -b)} is a zero, too. The sum of the pair is ${sZ(2 * a)}, and the product is ${nb(`${a * a} + ${b * b} = ${n}`)}.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 9), a = z(r, 1, 5), b = int(r, 1, 6), n = a * a + b * b, k = pick(r, [1, 1, 2, 3]), f = mu([k], [1, -c], [1, -2 * a, n]); if (!ok3(f) || abs(f[3]) > 900) return undefined;
    return N(r, l, `${F(T(f))} has the zero ${cx(a, b * sg(r))}. ${form(r, "What is the real zero of f?", "Find the real zero of f.")}`, c, [[-c, WR], [-f[1], `Divide by ${ST(1, -2 * a, n)}, the factor of the pair.`], [-f[3] / (k * (a * a - b * b)), `The product of the pair is ${nb(`${a * a} + ${b * b}`)}, with a plus sign.`], [a, `That is the real part of the pair.`], [-f[1] / k - a, "The conjugate is a zero, too. Take both away from the sum of the zeros."], [2 * a, "That is the sum of the pair."]], `The pair ${nb(`${sZ(a)} ± ${iR(b * b)}`)} gives the factor ${ST(1, -2 * a, n)}. Divide by it: ${T([k, -k * c])} is left. It is 0 at x = ${sZ(c)}.`, { int: true });
  }),
  retry((r, l) => {
    const b = int(r, 1, 9), c = z(r, 1, 9), k = pick(r, [1, 1, 2, 3]), f = mu([k], [1, -c], [1, 0, b * b]), I = (s: number) => cx(0, s * b), t = (x: number, y: string) => `${sZ(x)} and ${y}`, s = sg(r); if (abs(f[3]) > 999 || abs(c) === b) return undefined;
    return P(r, l, `${F(T(f))} has the zero ${I(s)}. ${form(r, "What are the other two zeros?", "Find the other two zeros.")}`, t(c, I(-s)), [[t(-c, I(-s)), `Divide by ${nb(`x² + ${b * b}`)}: the factor ${B([k, -k * c])} is left.`], [t(c, sZ(-s * b)), "The conjugate has an i, too."], [S0(c, -c), `The conjugate of ${I(s)} is a zero, too.`], [b * b === abs(c) ? "" : t(-s * b * b, I(-s)), `That comes from the product of the pair. Divide f(x) by ${nb(`x² + ${b * b}`)}.`]], `${I(-s)} is a zero, too. The pair gives the factor ${nb(`x² + ${b * b}`)}. Divide by it: ${T([k, -k * c])} is left.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 4), b = int(r, 1, 4), n = a * a + b * b, [p, q] = some(r, 2, 5), f = mu([1, -2 * a, n], fromZ(1, p, q)), t = (x: string, ...y: number[]) => `${x}, ${S0(...y)}`; if (p === -q || f.slice(1).some((c) => !c) || abs(f[4]) > 400) return undefined;
    return P(r, l, `${F(T(f))} has the zero ${cx(a, b)}. ${form(r, "What are the other three zeros?", "Find the other three zeros.")}`, t(cx(a, -b), p, q), [[t(cx(a, -b), -p, -q), `The quotient is ${T(fromZ(1, p, q))}. Look at the signs of its zeros.`], [t(cx(-a, b), p, q), "In the conjugate, only the part with i changes its sign."], [t(cx(a, -b), p, -q), `The product of the two real zeros must be ${sZ(p * q)}.`], [t(cx(-a, -b), p, q), "In the conjugate, the real part keeps its sign."]], `The pair gives the factor ${ST(1, -2 * a, n)}. Divide by it: ${T(fromZ(1, p, q))} = ${FZ(1, p, q)}.`);
  }),
  retry((r, l) => {
    const b = int(r, 1, 6), h = z(r, 1, 5), w = half(r), m = w ? pick(r, NS) : -pick(r, [1, 4, 9, 16, 2, 3, 5]), e = h * h - m, f = mu([1, 0, b * b], [1, -2 * h, e]), t = aj, I = cx(0, -b); if (!e || f.slice(1).some((c) => !c)) return undefined;
    return P(r, l, `${F(T(f))} has the zero ${cx(0, b)}. ${form(r, "What are the other three zeros?", "Find the other three zeros.")}`, t(I, cs(h, m)), [[t(I, cs(-h, m)), `The quotient is ${ST(1, -2 * h, e)}. ${M}b/2 is ${sZ(h)}.`], [t(I, cs(h, -m)), w ? "The discriminant of the quotient is positive, so these zeros are real." : "The discriminant of the quotient is negative, so these zeros have an i."], [t(I, cs(2 * h, 4 * m)), "Divide both parts by 2 in the quadratic formula."], [t(sZ(-b), cs(h, m)), "The conjugate has an i, too."]], `The pair gives the factor ${nb(`x² + ${b * b}`)}. Divide by it: ${ST(1, -2 * h, e)} is left. The quadratic formula gives ${cs(h, m)}.`);
  }),
];

// ======================= 3.7.1 even and odd functions =======================
const EO = ["Even", "Odd", "Neither even nor odd", "Both even and odd"];
/** a polynomial with even (0), odd (1) or mixed (2) exponents */
const par = (r: Rnd, k: number): string => { const E = [6, 4, 2, 0], O = [7, 5, 3, 1], c = () => z(r, 1, 9), pk = (l: number[], n: number) => { const s = [...l]; while (s.length > n) s.splice(int(r, 0, s.length - 1), 1); return s; }; const l = k === 0 ? pk(E, 3) : k === 1 ? pk(O, 3) : pick(r, [[...pk(O, 2), 0], [...pk(E, 2), 1], [...pk(O, 2), 2]]); return sum(l.sort((x, y) => y - x).map((n): [number, string] => [c(), up(n)])); };
const eo: Gen[] = [
  retry((r, l) => {
    const k = pick(r, [0, 1, 2, 2]), t = par(r, k); return P(r, l, `${F(t)}. ${form(r, "Is this function even, odd or neither?", "Which word fits this function?")}`, EO[k], EO.map((_, j): [string, string] => [EO[j], ["An even function has only even exponents, and a number without x counts as even.", "An odd function has only odd exponents, and a number without x counts as even.", "Look at the exponents once more: all of them are of the same kind.", `Only the function ${nb("f(x) = 0")} is both.`][j]]).filter(([e]) => e !== EO[k]), k === 2 ? "There are even and odd exponents. A number without x counts as even." : `All exponents are ${k ? "odd, so f(−x) = −f(x)" : "even, so f(−x) = f(x)"}.`);
  }),
  retry((r, l) => {
    const e = half(r), a = z(r, 1, 9), y = z(r, 1, 30), b = z(r, 1, 9), w = z(r, 1, 30), two = half(r); if (abs(a) === abs(b) || abs(y) === abs(w)) return undefined; const s = e ? 1 : -1, A = two ? s * y + w : s * y, K = `f is an ${e ? "even" : "odd"} function.`; if (!A) return undefined;
    return two ? N(r, l, `${K} f(${sZ(a)}) = ${sZ(y)} and f(${sZ(b)}) = ${sZ(w)}. ${form(r, `What is ${nb(`f(${sZ(-a)}) + f(${sZ(b)})`)}?`, `Find ${nb(`f(${sZ(-a)}) + f(${sZ(b)})`)}.`)}`, A, [[-s * y + w, e ? "For an even function, f(−x) = f(x). The sign stays." : "For an odd function, f(−x) = −f(x). The sign changes."], [s * y, `Add f(${sZ(b)}), too.`], [s * y - w, `f(${sZ(b)}) is ${sZ(w)}, with its own sign.`], [-A, WR]], `f(${sZ(-a)}) = ${sZ(s * y)}, because f is ${e ? "even" : "odd"}. ${nb(`${sZ(s * y)} ${pm(w)} = ${sZ(A)}`)}.`)
      : N(r, l, `${K} f(${sZ(a)}) = ${sZ(y)}. ${form(r, `What is f(${sZ(-a)})?`, `Find f(${sZ(-a)}).`)}`, A, [[-A, e ? "For an even function, f(−x) = f(x). The sign stays." : "For an odd function, f(−x) = −f(x). The sign changes."], [-a, "That is the x. The question asks for the height."], [a, "That is an x, not a height."], [0, `Only the height at x = ${sZ(-a)} counts, not the sum of both heights.`]], `The graph has a symmetry: ${e ? "the y-axis is a mirror, so both heights are equal" : "half a turn around (0, 0), so the heights are opposite"}.`);
  }),
  retry((r, l) => {
    const k = int(r, 0, 1), f = (j: number) => F(par(r, j)), W: TC = [[f(1 - k), `All exponents are ${k ? "even, so this function is even" : "odd, so this function is odd"}.`], ...[0, 1].map((): [string, string] => [f(2), "It has even and odd exponents. A number without x counts as even."])];
    return P(r, l, form(r, `Which of these functions is ${k ? "odd" : "even"}?`, `Only one of these functions is ${k ? "odd" : "even"}. Which one?`), f(k), W, `All of its exponents are ${k ? "odd" : "even. A number without x counts as even"}.`);
  }),
  retry((r, l) => {
    const k = int(r, 0, 1), a = pick(r, [1, 1 / 2, 1 / 4]) * sg(r), b = pick(r, [1, 2, 3]), c = pick(r, [1, 2, 3]), h = pick(r, [1, -1]), fo = (x: number) => a * x * (x * x - b * b), pick0 = pick(r, [0, 1, 0]), fe = (x: number) => a * (x * x - b * b) * (x * x + pick0), e = a > 0 ? "up" : "down", to = `It crosses the x-axis at x = ${M}${b}, 0 and ${b}, and the right end goes ${e}`, te = `It crosses the x-axis at x = ${M}${b} and ${b}, ${pick0 ? `meets the y-axis at ${imp(-a * b * b)}` : "touches it at x = 0"}, and the right end goes ${e}`, L: [(x: number) => number, string][] = [[k ? fo : fe, ""], [k ? fe : fo, k ? "Here the y-axis is a mirror. That is an even function." : "Here half a turn around (0, 0) fits. That is an odd function."], [(x) => fo(x) + c, "The graph does not go through (0, 0), and the y-axis is no mirror. This function is neither."], [(x) => a * (x - h) * (x - h) * (x + 2 * h), "Turn it around (0, 0), or fold it at the y-axis. It does not fit."]];
    const g = L.map(([f]) => gr(f, -b, b, { sm: true, max: 5, x: [-4, 4] })); if (g.some((v) => !v)) return undefined;
    return G(r, l, form(r, `Which graph belongs to an ${k ? "odd" : "even"} function?`, `One of these functions is ${k ? "odd" : "even"}. Which graph shows it?`), { t: k ? to : te, pic: g[0]! }, [1, 2, 3].map((i): [Gr, string] => [{ t: [k ? te : to, `It goes through ${pt([0, c])}, and the right end goes ${e}`, `It crosses the x-axis at x = ${sZ(-2 * h)}, touches it at x = ${sZ(h)}, and the right end goes ${e}`][i - 1], pic: g[i]! }, L[i][1]]), k ? "Turn the graph half a turn around (0, 0): it fits on itself. So f(−x) = −f(x)." : "Fold the picture at the y-axis: both halves fit. So f(−x) = f(x).");
  }),
  retry((r, l) => {
    const L: [string, string, string][] = [["f(x)g(x)", "Odd", "the sign changes once, from g"], ["g(x)g(x)", "Even", "the sign changes twice, so it stays"], ["x f(x)", "Odd", "the sign changes once, from x"], ["x g(x)", "Even", "the sign changes twice, from x and from g"], ["f(g(x))", "Even", "g(−x) = −g(x), and f gives the same value for both"], ["x²g(x)", "Odd", "the sign changes once, from g"], ["f(x) + x²", "Even", "no part changes its sign"], ["g(x) + x³", "Odd", "both parts change their signs"], ["(g(x))³", "Odd", "the sign changes three times"], ["f(x) − f(−x) + x", "Odd", "the first two parts add up to 0, and x is odd"]];
    const q = pick(r, ["Even", "Odd"]), good = L.filter((v) => v[1] === q), no = L.filter((v) => v[1] !== q), g = pick(r, good), t = (v: [string, string, string]) => nb(v[0]);
    return P(r, l, `f is an even function, and g is an odd function. Neither is 0 everywhere. ${form(r, `Which function is ${q.toLowerCase()}?`, `Which of these functions is certainly ${q.toLowerCase()}?`)}`, t(g), no.map((v): [string, string] => [t(v), `Put −x in: ${v[2]}. So this function is ${v[1].toLowerCase()}.`]), `Put −x in: ${g[2]}. So this function is ${q.toLowerCase()}.`);
  }),
  retry((r, l) => {
    const d = pick(r, [1, 1, 2, 3]), a = z(r, 1, 9) * d, j = int(r, 0, 1), c = int(r, 1, 9), k = a / d, t = `${j ? "x" : ""}(${T([d, a])})(x ${M} k)${pick(r, ["", `(x² + ${c})`])}`;
    return N(r, l, `${F(nb(t))} is an ${j ? "odd" : "even"} function. ${form(r, "What is k?", "Find k.")}`, k, [[-k, `Look at the sign: in the parentheses stands x ${M} k.`], ...(d > 1 ? [[a, `Divide by the ${d} in front of x, too.`]] as [number, string][] : []), [0, `With k = 0, ${nb(`x(${T([d, a])})`)} has an even and an odd exponent.`], [2 * k, `The two zeros must be opposite: ${sZ(-k)} and k.`]], `${nb(`(${T([d, a])})(x ${M} k)`)} must have no term with x, so its zeros are opposite. ${nb(`${T([d, a])} = 0`)} at x = ${sZ(-k)}. So k = ${sZ(k)}.`, { int: true });
  }),
];

export const QB = { mg, ft, gvr, zf, so, fp, qi, rr, fta, cjr, wz, cct, eo };
