// Algebra 2 Topic 3, Lessons 3.1 to 3.4: polynomial functions, their sums and products, identities, division (Common Core A-APR.A.1, B.2, C.4, C.5,
// D.6, A-SSE.A.2, F-IF.B.4, C.7c). Past Algebra 1 (Topic 7): degree and ends without multiplying out, turning points, ranges of higher degrees, 2f − 3g,
// three factors, one coefficient alone, cubes, x⁴ and x⁶ as quadratics, the Binomial Theorem, and all kinds of division.
import { int, pick, type Rnd } from "../gk";
import { add, B, ch, cr, ends, ENDS, ev, F, fa, flips, gr, longT, mu, near, pasT, type Pl, pw, Q, same, sc, sq, sub, sum, syn, synT, T, T2, tm, up, WR } from "./poly03";
import { ld, N, P, sg, tl } from "./quad02";
import { abs, form, type Gen, gcd, half, imp, INF, isI, iv, M, nb, pm, pt, pZ, REAL, retry, sZ, type TC, X, type XY, z } from "./shared";

const ge = (k: number) => iv(k, false, INF, true), le = (k: number) => iv(-INF, true, k, false);
const TY = "Check the calculation once more, one term at a time.";
/** letters for two-letter questions */
const VV: [string, string][] = [["x", "y"], ["a", "b"], ["m", "n"]];
/** a random polynomial of degree n; some numbers inside may be 0 */
const rp = (r: Rnd, n: number, hi: number, lead = 5, gaps = 0.25): Pl => [pick(r, [1, 1, sg(r) * int(r, 1, lead)]), ...Array.from({ length: n }, (_, i) => (i < n - 1 && r() < gaps ? 0 : z(r, 1, hi)))];
const ord = (n: number) => ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"][n - 1];

// ======================= 3.1.1 polynomial vocabulary =======================
const pv: Gen[] = [
  retry((r, l) => {
    const k = pick(r, [2, 3, 5, -2, -4]), p = z(r, 1, 9), q = z(r, 1, 9), m = int(r, 1, 9), a = int(r, 2, 4), b = int(r, 1, 3), d = a + b + 2; if (p === q) return undefined;
    return N(r, l, `${F(pw(k, [[fa(p), a], [fa(q), b], [`(x² + ${m})`, 1]]))}. ${form(r, "What is the degree of f?", "Which degree does f have?")}`, d, [[3, "That is the number of different factors. Add the exponents of x."], [a * b * 2, "The exponents are added, not multiplied."], [a, "That is only the highest exponent outside of the parentheses."], [a + b + 1, "The factor with x² has the degree 2, not 1."], [a + b, `The factor ${nb(`x² + ${m}`)} counts, too.`]], `Add the degrees of the factors: ${a} + ${b} + 2 = ${d}. The number ${sZ(k)} in front does not change the degree.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const c = [sg(r) * int(r, 1, 5), sg(r) * int(r, 1, 5), sg(r) * int(r, 1, 4)], d = [z(r, 1, 9), z(r, 1, 9), z(r, 1, 9)], A = c[0] * c[1] * c[2]; if (abs(A) < 4 || c.some((v, i) => gcd(abs(v), abs(d[i])) > 1)) return undefined;
    return N(r, l, `${F(c.map((v, i) => B([v, d[i]])).join(""))}. ${form(r, "What is the leading coefficient of f?", "Which leading coefficient does f have?")}`, A, [[-A, "Count the minus signs in front of the x terms."], [c[0] + c[1] + c[2], "Multiply the numbers in front of x. Do not add them."], [d[0] * d[1] * d[2], "That is the number without x, the product of the last numbers."], [c[0], "That is only the number in front of the first x."], [abs(c[0] * c[1]), "All three factors have a number in front of x."]], `The term with x³ comes from ${c.map((v) => tm(v, 1)).map((t) => (t.startsWith(M) ? `(${t})` : t)).join(` ${X} `)} = ${tm(A, 3)}. So the leading coefficient is ${sZ(A)}.`);
  }),
  retry((r, l) => {
    const n = int(r, 3, 7), a = sg(r) * int(r, 1, 9), ks = [n - 1, int(r, 1, n - 2), 0], c = ks.map(() => z(r, 2, 15)), t: [number, string][] = [[c[0], up(ks[0])], [a, up(n)], [c[1], up(ks[1])], [c[2], ""]]; if (Math.sign(c[0]) === Math.sign(a)) return undefined; const A = ends(n, a), e = (x: number, y: number): [string, string] => [ends(x, y), x % 2 === n % 2 ? `The sign of the leading coefficient ${sZ(a)} decides, not the sign of the first term.` : `The highest exponent is ${n}. It is ${n % 2 ? "odd, so the ends go different ways" : "even, so both ends go the same way"}.`];
    return P(r, l, `${F(sum(t))}. ${form(r, "What do the two ends of the graph do?", "Which end behavior does the graph have?")}`, A, [e(n, -a), e(n + 1, a), e(n + 1, -a)], `The term ${tm(a, n)} leads. The exponent is ${n % 2 ? "odd, so the ends go different ways" : "even, so both ends go the same way"}. The number ${sZ(a)} is ${a > 0 ? "positive, so the right end goes up" : "negative, so the right end goes down"}.`);
  }),
  retry((r, l) => {
    const n = int(r, 4, 9), k = int(r, 2, n - 2), a = z(r, 2, 9), e = half(r), t = e ? T([a, ...Array(n - k - 1).fill(0), z(r, 2, 9), ...Array(k - 1).fill(0), z(r, 1, 9)]) : pw(a, [[fa(z(r, 1, 4)), k], [fa(int(r, 5, 9)), n - k]]);
    return N(r, l, `${F(t)}. ${form(r, "How many turning points can the graph have at most?", "What is the greatest possible number of turning points?")}`, n - 1, [[n, `The degree is ${n}. The graph turns at most one time less.`], [e ? 2 : Math.max(k, n - k), e ? "That is one less than the number of terms. The degree counts." : "Add the exponents of both factors first."], [n + 1, "Subtract 1 from the degree, do not add it."], [n - 2, `The degree is ${n}. Subtract 1, not 2.`]], `The degree is ${n}${e ? "" : `, because ${k} + ${n - k} = ${n}`}. A polynomial of degree ${n} has at most ${n} ${M} 1 = ${n - 1} turning points.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const i = int(r, 0, 3), mk = (j: number) => { const o = j > 1, a = (j === 0 || j === 2 ? 1 : -1) * int(r, 1, 4), p = z(r, 1, 6), q = z(r, 1, 6), e = pick(r, o ? [[1, 2], [2, 1], [3, 2], [1, 4]] : [[1, 1], [3, 1], [2, 2], [1, 3]]); return p === q ? "" : F(pw(a, [[fa(p), e[0]], [fa(q), e[1]]])); }, w = [0, 1, 2, 3].filter((j) => j !== i), why = ["Its degree is even and the number in front is positive", "Its degree is even and the number in front is negative", "Its degree is odd and the number in front is positive", "Its degree is odd and the number in front is negative"];
    return P(r, l, form(r, `Which function has this end behavior: ${ENDS[i].toLowerCase()}?`, `The ends of a graph do this: ${ENDS[i].toLowerCase()}. Which function can it be?`), mk(i), w.map((j): [string, string] => [mk(j), `${why[j]}: ${ENDS[j].toLowerCase()}.`]), `Add the exponents to find the degree. ${why[i]}.`);
  }),
  retry((r, l) => {
    const k = int(r, 2, 6), A = k + pick(r, [1, 1, 3]), o = k % 2 === 0;
    return P(r, l, `The graph of a polynomial function has exactly ${k} turning points. ${form(r, "Which degree can the function have?", "Which of these degrees is possible?")}`, String(A), [[String(k), `A polynomial of degree ${k} has at most ${k - 1} turning points.`], [String(k + 2), `After ${k} turns, the ends go ${o ? "different ways" : "the same way"}, so the degree is ${o ? "odd" : "even"}.`], [String(k + 4), `After ${k} turns, the ends go ${o ? "different ways" : "the same way"}, so the degree is ${o ? "odd" : "even"}.`], ...(k > 2 ? [[String(k - 1), `A polynomial of degree ${k - 1} has at most ${k - 2} turning points.`]] as TC : [])], `For ${k} turning points, the degree is at least ${k + 1}. With ${o ? "an even" : "an odd"} number of turns, the ends go ${o ? "different ways, so the degree is odd" : "the same way, so the degree is even"}.`);
  }),
];

// ======================= 3.1.2 domain and range of polynomial functions =======================
/** a quartic with three turning points, two of them at the same height k; the middle one is `t` away from it */
const qW = (r: Rnd) => { const [a, m] = pick(r, [[1, 1], [2, 1], [3, 1], [1 / 4, 2], [1 / 8, 2], [3 / 16, 2]]), s = sg(r), h = int(r, -2, 2), k = int(r, -4, 4); return { s, h, m, k, t: k + s * a * m ** 4, f: (x: number) => s * a * ((x - h) ** 2 - m * m) ** 2 + k }; };
const dr: Gen[] = [
  retry((r, l) => {
    const o = r() < 0.35, n = o ? pick(r, [3, 5, 7]) : pick(r, [4, 6, 8]), a = sg(r) * int(r, 1, 9), k = z(r, 1, 20), b = o ? z(r, 1, 9) : 0, t = o ? sum([[a, up(n)], [b, "x"], [k, ""]]) : sum([[a, up(n)], [k, ""]]), A = o ? REAL : a > 0 ? ge(k) : le(k);
    return P(r, l, form(r, `What is the range of ${F(t)}?`, `Which range does ${F(t)} have?`), A, o ? [[ge(k), `That would need a lowest point. The exponent ${n} is odd, so one end goes down without end.`], [le(k), `That would need a highest point. The exponent ${n} is odd, so one end goes up without end.`], [ge(0), "An odd power can be negative, too."]] : [[a > 0 ? le(k) : ge(k), `The number ${sZ(a)} in front is ${a > 0 ? "positive, so the graph opens up" : "negative, so the graph opens down"}.`], [REAL, `That is the domain. ${up(n)} is never negative, so the heights have an end.`], [a > 0 ? ge(0) : le(0), `The ${sZ(k)} moves every height.`], [a > 0 ? ge(-k) : le(-k), `For x = 0, the value is ${sZ(k)}.`]], o ? `The highest exponent is odd. One end goes up and the other one down, so every height is reached.` : `${up(n)} is at least 0. So ${tm(a, n)} is at ${a > 0 ? "least" : "most"} 0, and f(x) is at ${a > 0 ? "least" : "most"} ${sZ(k)}.`);
  }),
  retry((r, l) => {
    const { s, h, m, k, t, f } = qW(r), g = gr(f, h - m - 0.5, h + m + 0.5, { pts: [[h - m, k], [h, t], [h + m, k]], max: 1 }); if (!g || k === -t) return undefined; const on = (v: number) => (s > 0 ? ge(v) : le(v));
    return P(r, l, `The graph shows a polynomial function with the degree 4. ${form(r, "What is its range?", "Which range does it have?")}`, on(k), [[on(t), `The middle turning point is not the ${s > 0 ? "lowest" : "highest"} one.`], [s > 0 ? le(k) : ge(k), `Both ends go ${s > 0 ? "up" : "down"}.`], [REAL, "That is the domain. The range says which heights are reached."], [iv(Math.min(k, t), false, Math.max(k, t), false), `The graph goes on past the picture, ${s > 0 ? "up" : "down"} on both sides.`]], `Both ends go ${s > 0 ? "up" : "down"}, and the ${s > 0 ? "lowest" : "highest"} points have the height ${sZ(k)}.`, { pic: g });
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, -1, -2, -3]), x = [int(r, -4, -1), int(r, 0, 1), int(r, 2, 4)], D = mu([12 * a], [1, -x[0]], [1, -x[1]], [1, -x[2]]), I = [...D.map((c, i) => c / (4 - i)), 0]; if (!I.every(isI)) return undefined; I[4] = z(r, 1, 20); const p: XY[] = x.map((v) => [v, ev(I, v)]), y = p.map((q) => q[1]), lo = Math.min(y[0], y[2]), hi = Math.max(y[0], y[2]), A = a > 0 ? lo : hi, O = a > 0 ? hi : lo, on = (v: number) => (a > 0 ? ge(v) : le(v)); if (lo === hi || y.some((v) => abs(v) > 400)) return undefined;
    return P(r, l, `A polynomial function has the degree 4 and the leading coefficient ${sZ(3 * a)}. Its turning points are ${pt(p[0])}, ${pt(p[1])} and ${pt(p[2])}. ${form(r, "What is its range?", "Which range does it have?")}`, on(A), [[on(O), `Another turning point is even ${a > 0 ? "lower" : "higher"}.`], [on(y[1]), `That is the middle turning point. Its neighbors are ${a > 0 ? "lower" : "higher"}.`], [a > 0 ? le(y[1]) : ge(y[1]), `The leading coefficient is ${a > 0 ? "positive, so both ends go up" : "negative, so both ends go down"}.`], [iv(Math.min(...y), false, Math.max(...y), false), `Both ends go on without end, ${a > 0 ? "up" : "down"}.`], [on(x[a > 0 ? 0 : 2]), "The range is about heights, the second numbers of the points."]], `The degree is even, and the leading coefficient is ${a > 0 ? "positive. Both ends go up, so the lowest" : "negative. Both ends go down, so the highest"} turning point counts: ${sZ(A)}.`);
  }),
  retry((r, l) => {
    const a = sg(r) * int(r, 1, 3), k = z(r, 1, 12), p = int(r, -4, -1), q = int(r, 1, 4), f = (x: number) => a * x ** 3 + k, e = [f(p), f(q)], v = (u: number[]) => iv(Math.min(...u), false, Math.max(...u), false); if (p === -q) return undefined;
    return P(r, l, `${F(T([a, 0, 0, k]))} has the domain ${iv(p, false, q, false)}. ${form(r, "What is its range?", "Which range does it have?")}`, v(e), [[v([a * abs(p) ** 3 + k, e[1]]), `The cube of a negative number is negative: ${nb(`(${sZ(p)})³ = ${sZ(p ** 3)}`)}.`], [v([a * p * 3 + k, a * q * 3 + k]), `x³ means x ${X} x ${X} x, not 3 ${X} x.`], [v([e[0] - k, e[1] - k]), `Do not forget the ${sZ(k)} at the end.`], [iv(p, false, q, false), "That is the domain. Put both ends into the rule."], [REAL, "Here x has only the values of the domain, so the heights have ends, too."]], `The graph ${a > 0 ? "rises" : "falls"} everywhere, so the ends of the domain give the ends of the range: f(${sZ(p)}) = ${sZ(e[0])} and f(${sZ(q)}) = ${sZ(e[1])}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 1, 2, 3, -1, -2]), m = z(r, 1, 6), k = z(r, 1, 15), v = a * m * m + k, on = (w: number) => (a > 0 ? ge(w) : le(w)), A = m > 0 ? k : v, W = a > 0 ? "least" : "greatest"; if (!v || abs(v) === abs(k)) return undefined;
    return P(r, l, form(r, `What is the range of ${F(`${ld(a)}(x² ${pm(-m)})²${tl(k)}`)}?`, `Which range does ${F(`${ld(a)}(x² ${pm(-m)})²${tl(k)}`)} have?`), on(A), [[on(m > 0 ? v : k), m > 0 ? `That is the value at x = 0. The parentheses can be 0, too: for x² = ${m}.` : `The parentheses are never 0, because x² + ${-m} is at least ${-m}.`], [m > 0 ? (a > 0 ? le(k) : ge(k)) : a > 0 ? le(v) : ge(v), `The number in front of the square is ${a > 0 ? "positive" : "negative"}.`], [on(-k), "Look at the sign of the last number."], [on(k - m), `The ${abs(m)} stands inside the square. It does not move the heights.`], [REAL, "That is the domain. The degree is even, so the heights have an end."]], m > 0 ? `x² can be ${m}. Then the parentheses are 0, and f(x) has its ${W} value, ${sZ(k)}.` : `x² is at least 0, so ${nb(`x² + ${-m}`)} is at least ${-m}. The ${W} value is at x = 0: ${nb(`${sZ(a)} ${X} ${m * m} ${pm(k)} = ${sZ(v)}`)}.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 9), s = sg(r), a = pick(r, [2, 3, 4, -2, -3, -1]), d = z(r, 1, 12), A = a * c + d, u = s * a > 0; if (!A || A === c) return undefined; const on = (v: number, w: boolean) => (w ? ge(v) : le(v));
    return P(r, l, `f is a polynomial function with the range ${on(c, s > 0)}. ${form(r, `What is the range of ${nb(`g(x) = ${ld(a)}f(x)${tl(d)}`)}?`, `${nb(`g(x) = ${ld(a)}f(x)${tl(d)}`)}. Which range does g have?`)}`, on(A, u), [[on(A, !u), a > 0 ? "A positive factor does not turn the graph upside down." : "The negative factor turns the graph upside down."], [on(a * c, u), `Then ${d > 0 ? "add" : "subtract"} ${abs(d)}.`], [on(c + d, u), `Multiply ${sZ(c)} by ${sZ(a)} first.`], [on(a * (c + d), u), "First multiply, then add: the last number is not in parentheses."], [on(a * c - d, u), "Look at the sign of the last number."]], `The end ${sZ(c)} becomes ${nb(`${sZ(a)} ${X} ${pZ(c)} ${pm(d)} = ${sZ(A)}`)}. ${a > 0 ? "The factor is positive, so the direction stays." : "The factor is negative, so the graph turns upside down."}`);
  }),
];

// ======================= 3.2.1 add and subtract polynomials =======================
const fg = (p: Pl, q: Pl) => `${F(T(p))} and ${F(T(q), "g")}.`;
const two = (r: Rnd, n: number, m: number, hi: number): [Pl, Pl] => [rp(r, n, hi, 7), rp(r, m, hi, 7)];
const as: Gen[] = [
  retry((r, l) => {
    const [p, q] = two(r, 3, pick(r, [2, 3]), 12), A = add(p, q); if (A.length < 4 || A.filter((c) => c).length < 3) return undefined; const g = (q0: Pl) => T(add(p, q0));
    return Q(r, l, `${fg(p, q)} ${form(r, `What is ${nb("(f + g)(x)")}?`, `Find ${nb("f(x) + g(x)")}.`)}`, T(A), [[T(sub(p, q)), "That is the difference. Here you add."], [q.length < 4 ? T(add(p, [...q, 0])) : g([...q.slice(0, 3), -q[3]]), q.length < 4 ? "Add only terms with the same exponent of x." : "Check the numbers without x."], [g([q[0], -q[1], ...q.slice(2)]), TY]], "Add the numbers of terms with the same exponent. A term that is missing counts as 0.", [...flips(A).slice(1), ...near(A, r)]);
  }),
  retry((r, l) => {
    const [p, q] = two(r, 3, 3, 12), A = sub(p, q); if (A.length < 4 || A.filter((c) => c).length < 3) return undefined;
    return Q(r, l, `${fg(p, q)} ${form(r, `What is ${nb("(f − g)(x)")}?`, `Find ${nb("f(x) − g(x)")}.`)}`, T(A), [[T(add(p, [-q[0], ...q.slice(1)])), "The minus sign belongs to every term of g(x), not only to the first one."], [T(sub(q, p)), `That is ${nb("g(x) − f(x)")}. The order counts.`], [T(add(p, q)), "That is the sum. Here you subtract."]], "Change every sign of g(x), then add the terms with the same exponent.", near(A, r));
  }),
  retry((r, l) => {
    const [p, q] = two(r, 3, 3, 7), a = int(r, 2, 5), b = -int(r, 2, 4), A = add(sc(a, p), sc(b, q)); if (A.length < 4 || A.filter((c) => c).length < 3) return undefined; const e = nb(`${a}f(x) ${M} ${-b}g(x)`);
    return Q(r, l, `${fg(p, q)} ${form(r, `What is ${e}?`, `Find ${e}.`)}`, T(A), [[T(add(sc(a, p), sc(-b, q))), `Subtract ${-b}g(x), do not add it.`], [T(add([a * p[0], ...p.slice(1)], [b * q[0], ...q.slice(1).map((c) => -c)])), "Multiply every term by the number in front, not only the first one."], [T(add(sc(a, p), [b * q[0], ...sc(-b, q.slice(1))])), `The factor ${sZ(b)} changes every sign of g(x).`], [T(sub(p, q)), `The factors ${a} and ${-b} are missing.`]], `${nb(`${a}f(x) = ${T(sc(a, p))}`)} and ${nb(`${sZ(b)}g(x) = ${T(sc(b, q))}`)}. Then add terms with the same exponent.`, near(A, r));
  }),
  retry((r, l) => {
    const p = rp(r, 3, 12), q = rp(r, pick(r, [3, 4]), 12), s = half(r), A = s ? sub(q, p) : add(q, p); if (A.length < 4 || A.filter((c) => c).length < 3) return undefined;
    return Q(r, l, s ? `You add a polynomial to ${T(p)} and get ${T(q)}. ${form(r, "Which polynomial is it?", "Which polynomial do you add?")}` : `You subtract ${T(p)} from a polynomial and get ${T(q)}. ${form(r, "Which polynomial is it?", "From which polynomial do you subtract?")}`, T(A), [[T(s ? add(q, p) : sub(q, p)), s ? "Go back from the sum: subtract the polynomial that you know." : "Go back from the difference: add what was subtracted."], [T(sub(p, q)), "Look at the signs: this polynomial does not fit."], [T(s ? add(q, [-p[0], ...p.slice(1)]) : add(q, [p[0], ...sc(-1, p.slice(1))])), "The sign counts for every term, not only for the first one."]], s ? "Subtract the polynomial that you know from the sum. Change all of its signs." : "Add both polynomials that you know: that is the way back.", near(A, r));
  }),
  retry((r, l) => {
    const d = pick(r, [2, 3, 4, 5, 6]), e = pick(r, [2, 3, 4, 6]), fr = (n: number): number => { const k = z(r, 1, n * 2 - 1); return isI(k / n) ? fr(n) : k / n; }, p = [fr(d), z(r, 1, 9), fr(e)], q = [fr(d), z(r, 1, 9), fr(e)], A = add(p, q); if (A.length < 3 || A.some((c) => !c) || isI(A[0]) && isI(A[2])) return undefined; const wr = (a: number, b: number, n: number) => (Math.round(a * n) + Math.round(b * n)) / (2 * n);
    return Q(r, l, `${fg(p, q)} ${form(r, `What is ${nb("(f + g)(x)")}?`, `Find ${nb("f(x) + g(x)")}.`)}`, T(A), [[T([wr(p[0], q[0], d), A[1], A[2]]), "Add only the numbers above the line. The number below the line stays."], [T([A[0], A[1], wr(p[2], q[2], e)]), "In the last term, add only the numbers above the line. The number below the line stays."], [T([A[0], -A[1], A[2]]), "Check the sign of the middle term."], [T(sub(p, q)), "That is the difference. Here you add."]], `The numbers in front of x² add up to ${imp(A[0])}, those in front of x to ${imp(A[1])}, and the last ones to ${imp(A[2])}.`, near(A, r));
  }),
  retry((r, l) => {
    const p = rp(r, 3, 9, 3), h = rp(r, 3, 9, 3), c = z(r, 1, 3), a = ev(h, c), b = ev(p, c), A = a - b; if (!A || abs(A) > 300 || same(p, h)) return undefined;
    return N(r, l, `${F(T(p))} and ${nb(`(f + g)(x) = ${T(h)}`)}. ${form(r, `What is g(${sZ(c)})?`, `Find g(${sZ(c)}).`)}`, A, [[a, `That is ${nb(`(f + g)(${sZ(c)})`)}. Take f(${sZ(c)}) away.`], [b, `That is f(${sZ(c)}).`], [a + b, `f(${sZ(c)}) is a part of the sum, so subtract it.`], [b - a, WR], [ev(h, -c) - ev(p, -c), `That is the value at x = ${sZ(-c)}.`]], `${nb(`(f + g)(${sZ(c)}) = ${sZ(a)}`)} and ${nb(`f(${sZ(c)}) = ${sZ(b)}`)}. So g(${sZ(c)}) = ${nb(`${sZ(a)} ${M} ${pZ(b)} = ${sZ(A)}`)}.`);
  }),
];

// ======================= 3.2.2 multiply polynomials =======================
const ask = (r: Rnd, e: string) => form(r, `Multiply ${e}. Which polynomial do you get?`, `What is ${e} in standard form?`);
const mp: Gen[] = [
  retry((r, l) => {
    const c = [z(r, 1, 7), z(r, 1, 7), z(r, 1, 7)], k = pick(r, [1, 1, 2, 3]), f = [[k, c[0]], [1, c[1]], [1, c[2]]], A = mu(...f); if (A.some((v) => !v) || new Set(c).size < 3 || gcd(k, abs(c[0])) > 1) return undefined; const t = f.map((p) => B(p)).join("");
    return Q(r, l, ask(r, t), T(A), [[T([k, 0, 0, c[0] * c[1] * c[2]]), "Every term of a factor meets every term of the others. The middle terms are missing."], [T(mu(...f.map(([a, b]) => [a, -b]))), "Look at the signs in the parentheses."], [T([A[0], A[1], -A[2], A[3]]), "Check the sign of the term with x."], [T([A[0], A[1], A[2], c[0] + c[1] + c[2]]), "The last numbers are multiplied, not added."]], `Multiply two factors first: ${nb(`${B(f[1])}${B(f[2])} = ${T(mu(f[1], f[2]))}`)}. Then multiply by ${B(f[0])}.`, near(A, r));
  }),
  retry((r, l) => {
    const k = pick(r, [1, 1, 2, 3]), a = z(r, 1, 5), A = mu([k, a], [k, a], [k, a]), v = pick(r, ["x", "x", "n", "t"]); if (gcd(k, abs(a)) > 1) return undefined;
    return Q(r, l, ask(r, `${B([k, a], v)}³`), T(A, v), [[T([k ** 3, 0, 0, a ** 3], v), "The cube of a sum is not the sum of the cubes. The middle terms are missing."], [T([k ** 3, k * k * a, k * a * a, a ** 3], v), "Each of the two middle terms comes three times."], [T([A[0], A[1], -A[2], A[3]], v), `Check the sign of the term with ${v}.`], [T(mu([k, a], [k, a]), v), "That is only the square. Multiply by the factor once more."]], `Square first: ${nb(`${T(mu([k, a], [k, a]), v)}`)}. Then multiply by ${B([k, a], v)} once more.`, [...flips(A, v).slice(1), ...near(A, r, v)]);
  }),
  retry((r, l) => {
    const p = [1, z(r, 1, 6), z(r, 1, 6)], q = [pick(r, [1, 1, 2, 3]), z(r, 1, 6), z(r, 1, 6)], A = mu(p, q); if (A.filter((c) => !c).length > 1) return undefined;
    return Q(r, l, ask(r, `${B(p)}${B(q)}`), T(A), [[T([A[0], 0, p[1] * q[1], 0, A[4]]), "Multiply every term by every term of the other factor: nine products."], [T([A[0], A[1], p[1] * q[1], A[3], A[4]]), "Three products have x². Two of them are missing."], [T([A[0], A[1], A[2], -A[3], A[4]]), "Check the sign of the term with x."]], `There are nine products. The ones with x² are ${[[p[0], q[2]], [p[1], q[1]], [p[2], q[0]]].map(([a, b]) => tm(a * b, 2)).join(", ")}, together ${tm(A[2], 2)}.`, [...flips(A).slice(1), ...near(A, r)]);
  }),
  retry((r, l) => {
    const p = [pick(r, [1, 2, 3]), z(r, 1, 7), z(r, 1, 9)], q = [pick(r, [1, 2, -1]), z(r, 1, 7), z(r, 1, 9)], w = pick(r, [1, 2, 3]), A = mu(p, q)[w], n = 4 - w, L = p.flatMap((a, i) => q.map((b, j): [number, number] => [a * b, i + j])).filter(([, k]) => k === w).map(([c]) => c); if (!A) return undefined;
    return N(r, l, `${form(r, `You multiply ${nb(`${B(p)}${B(q)}`)}. What is the coefficient of ${up(n)}?`, `What is the coefficient of ${up(n)} in the product ${nb(`${B(p)}${B(q)}`)}?`)}`, A, [[L[0], `That is only one of the ${L.length} products with ${up(n)}.`], [L[L.length - 1], `That is only one of the ${L.length} products with ${up(n)}.`], [L.reduce((a, b) => a - b), `Look at the signs of the products with ${up(n)}.`], [-A, WR], [p[w] ?? p[1] + q[1], `Multiply the terms whose exponents add up to ${n}.`]], `The products with ${up(n)} have the numbers ${L.map(sZ).join(" and ").replace(/ and (?=.* and )/g, ", ")}. Together, that is ${sZ(A)}.`);
  }),
  retry((r, l) => {
    const a = int(r, 1, 6), b = z(r, 1, 6), k = int(r, 1, 3), s = half(r), f = s ? [[1, a], [1, a], [1, -a], [1, -a]] : [[1, a], [1, -a], [k, b]], A = mu(...f); if (!s && (abs(b) === a || gcd(k, abs(b)) > 1)) return undefined; const e = s ? `(x + ${a})²(x ${M} ${a})²` : `(x + ${a})(x ${M} ${a})${B([k, b])}`;
    return Q(r, l, ask(r, nb(e)), T(A), s ? [[T([1, 0, 0, 0, a ** 4]), "The square of a difference has a middle term."], [T([1, 0, 0, 0, -(a ** 4)]), `${nb(`(x + ${a})(x ${M} ${a})`)} comes twice, so square ${nb(`x² ${M} ${a * a}`)}.`], [T([1, 0, 2 * a * a, 0, a ** 4]), `${nb(`x² ${M} ${a * a}`)} has a minus sign, so the middle term is negative.`], [T([1, 0, -a * a, 0, a ** 4]), "The middle term of a square is twice the product."]] : [[T([k, b, a * a * k, a * a * b]), `${nb(`(x + ${a})(x ${M} ${a}) = x² ${M} ${a * a}`)}, with a minus sign.`], [T([k, 0, 0, -a * a * b]), "Every term meets every term. The middle terms are missing."], [T([k, b, -2 * a * k, -2 * a * b]), `The square of ${a} is ${a * a}.`]], s ? `Use ${nb(`(x + ${a})(x ${M} ${a}) = x² ${M} ${a * a}`)}, and square it.` : `First ${nb(`(x + ${a})(x ${M} ${a}) = x² ${M} ${a * a}`)}, then multiply by ${B([k, b])}.`, [...flips(A).slice(1), ...near(A, r)]);
  }),
  retry((r, l) => {
    const c = z(r, 1, 6), a = z(r, 1, 9), b = z(r, 1, 9), A = mu([1, c], [1, a, b]), w = half(r); if (!A[1] || !A[2]) return undefined;
    return N(r, l, `${nb(`${B([1, c])}(x² + ax + b) = ${T(A)}`)} is true for every x. ${form(r, `What is ${w ? "a" : "b"}?`, `Find ${w ? "a" : "b"}.`)}`, w ? a : b, w ? [[A[1], `The term with x² also has a part from ${sZ(c)} ${X} x².`], [A[1] + c, `a and ${sZ(c)} add up to ${sZ(A[1])}.`], [-a, WR], [b, "That is b."], [A[2], "That is the number in front of x in the product."]] : [[A[3], `The last number of the product is ${sZ(c)} ${X} b.`], [A[2], "That is the number in front of x in the product. It has two parts."], [-b, WR], [a, "That is a."], [A[3] - c, `Divide ${sZ(A[3])} by ${sZ(c)}, do not subtract.`]], w ? `Compare the terms with x²: a ${pm(c)} = ${sZ(A[1])}, so a = ${sZ(a)}.` : `Compare the numbers without x: ${sZ(c)} ${X} b = ${sZ(A[3])}, so b = ${sZ(b)}.`);
  }),
];

// ======================= 3.3.1 factor sums and differences of cubes =======================
/** (cx + a)(c²x² − acx + a²) and its mistakes; `a` with its sign, `v` two letters or one */
const cub = (c: number, a: number, k = "", v: [string, string] = ["x", ""]) => {
  const f = (p: number, q: number, m: number, e: number) => nb(`${k}(${sum([[c, v[0]], [p, v[1]]])})(${sum([[c * c, up(2, v[0])], [m, v[0] + v[1]], [e, v[1] ? up(2, v[1]) : ""]])})`.replace("QQ", String(q)));
  const A = f(a, 0, -a * c, a * a), W: TC = [[f(-a, 0, a * c, a * a), `The first factor has the sign of the sum or difference of the cubes: ${a > 0 ? "+" : M}.`], [f(a, 0, a * c, a * a), "The middle term has the other sign than the first factor."], [f(a, 0, -2 * a * c, a * a), "The middle term is the product, not twice the product."], [nb(`${k}(${sum([[c, v[0]], [a, v[1]]])})³`), "The cube of a sum has middle terms. This is a sum or difference of two cubes."], [f(a, 0, -a * c, -a * a), "The last term is a square, so it is positive."]]; return { A, W };
};
const cu: Gen[] = [
  retry((r, l) => {
    const a = sg(r) * int(r, 1, 10), v = pick(r, ["x", "n", "t", "y"]), { A, W } = cub(1, a, "", [v, ""]), t = T([1, 0, 0, a ** 3], v);
    return Q(r, l, form(r, `Factor ${t}.`, `Which product is equal to ${t}?`), A, W, `${sZ(abs(a) ** 3)} is ${abs(a)}³. Use ${a > 0 ? nb("a³ + b³ = (a + b)(a² − ab + b²)") : nb("a³ − b³ = (a − b)(a² + ab + b²)")} with b = ${abs(a)}.`);
  }),
  retry((r, l) => {
    const c = int(r, 2, 6), a = sg(r) * int(r, 1, 10), v = pick(r, ["x", "x", "n", "t"]), { A, W } = cub(c, a, "", [v, ""]), t = T([c ** 3, 0, 0, a ** 3], v); if (gcd(c, abs(a)) > 1) return undefined;
    return Q(r, l, form(r, `Factor ${t}.`, `Which product is equal to ${t}?`), A, [...W, [nb(`(${T([c, a], v)})(${T([c, -a * c, a * a], v)})`), `The first term of the second factor is ${nb(`(${c}${v})² = ${c * c}${v}²`)}.`]], `${nb(`${c ** 3}${v}³ = (${c}${v})³`)} and ${sZ(abs(a) ** 3)} = ${abs(a)}³. The second factor has the two squares and, with the other sign, the product ${abs(a) * c}${v}.`);
  }),
  retry((r, l) => {
    const k = int(r, 2, 7), c = pick(r, [1, 1, 2, 3]), a = sg(r) * int(r, 1, 6), e = pick(r, [0, 1, 2]), K = `${k}${up(e)}`, { A, W } = cub(c, a, K), t = T([k * c ** 3, 0, 0, k * a ** 3, ...Array(e).fill(0)]); if (gcd(c, abs(a)) > 1) return undefined;
    return Q(r, l, form(r, `Factor ${t} completely.`, `Which product is ${t}, factored completely?`), A, W, `Take out ${K} first: ${nb(`${K}(${T([c ** 3, 0, 0, a ** 3])})`)}. In the parentheses is a ${a > 0 ? "sum" : "difference"} of two cubes.`);
  }),
  retry((r, l) => {
    const c = int(r, 1, 6), a = sg(r) * int(r, 2, 8), v = pick(r, VV), { A, W } = cub(c, a, "", v), t = sum([[c ** 3, up(3, v[0])], [a ** 3, up(3, v[1])]]); if (gcd(c, abs(a)) > 1) return undefined;
    return Q(r, l, form(r, `Factor ${t}.`, `Which product is equal to ${t}?`), A, W, `The cubes belong to ${ld(c)}${v[0]} and ${abs(a)}${v[1]}. The middle term is their product, ${abs(a) * c}${v[0]}${v[1]}, with the sign ${a > 0 ? M : "+"}.`);
  }),
  retry((r, l) => {
    const h = z(r, 1, 7), a = sg(r) * int(r, 1, 7), f = (x: number, m: number, e: number) => nb(`${x ? `(${T([1, x])})` : "x"}(${T([1, m, e])})`), x = h + a, m = 2 * h - a, e = h * h - a * h + a * a; if (!x || !m || x === h || e === 0) return undefined;
    const t = nb(`(x ${pm(h)})³ ${pm(a ** 3)}`);
    return Q(r, l, form(r, `Factor ${t}.`, `Which product is equal to ${t}?`), f(x, m, e), [[h - a ? f(h - a, 2 * h + a, h * h + a * h + a * a) : "", `The first factor is ${nb(`(x ${pm(h)}) ${pm(a)}`)}.`], [f(x, -a, a * a), `In the second factor, put ${nb(`x ${pm(h)}`)} in for x, too.`], [f(a, m, e), `The first factor has the ${sZ(h)}, too.`], [f(x, 2 * h + a, h * h + a * h + a * a), "The middle term of the second factor has the other sign."], [f(x, m, h * h + a * a), `The middle term also gives a number: ${nb(`${sZ(-a)} ${X} ${pZ(h)}`)}.`]], `Write u for ${nb(`x ${pm(h)}`)}: ${nb(`u³ ${pm(a ** 3)} = (u ${pm(a)})(u² ${pm(-a, "u")} + ${a * a})`)}. Then put ${nb(`x ${pm(h)}`)} back in and combine like terms.`);
  }),
  retry((r, l) => {
    const s = sg(r), a = int(r, 2, 12), b = int(r, 1, 9), d = a + s * b, Z = a * a - s * a * b + b * b, t = a ** 3 + s * b ** 3; if (d < 2 || d === Z || t > 2000) return undefined; const o = s > 0 ? "+" : M;
    return N(r, l, `For two numbers a and b, ${nb(`a³ ${o} b³ = ${sZ(t)}`)} and ${nb(`a ${o} b = ${d}`)}. ${form(r, `What is ${nb(`a² ${s > 0 ? M : "+"} ab + b²`)}?`, `Find ${nb(`a² ${s > 0 ? M : "+"} ab + b²`)}.`)}`, Z, [[t * d, `Divide ${sZ(t)} by ${d}, do not multiply.`], [d * d, `That is ${nb(`(a ${o} b)²`)}. Its middle term is different.`], [t - d, `The two factors are multiplied, so divide ${sZ(t)} by ${d}.`], [Math.round(t / 3), "A third of the cubes does not help. Use the two factors."]], `${nb(`a³ ${o} b³ = (a ${o} b)(a² ${s > 0 ? M : "+"} ab + b²)`)}. So the second factor is ${sZ(t)} ÷ ${d} = ${sZ(Z)}.`, { int: true, below: false });
  }),
];

// ======================= 3.3.2 factor using a quadratic pattern =======================
/** x^n + p as a factor */
const fn = (n: number, p: number, a = 1, v = "x") => `(${sum([[a, up(n, v)], [p, ""]])})`;
const qp: Gen[] = [
  retry((r, l) => {
    const n = int(r, 3, 6), a = int(r, 2, 9), b = z(r, 2, 9), c = z(r, 1, 9), v = pick(r, ["x", "x", "y", "t"]), u = (t: string) => nb(`u = ${t}`);
    return P(r, l, `You want to write ${sum([[a, up(2 * n, v)], [b, up(n, v)], [c, ""]])} as a quadratic expression in u. ${form(r, "What is u?", "Which u fits?")}`, u(up(n, v)), [[u(up(2, v)), `Then ${up(2 * n, v)} would be u${"⁰¹²³⁴⁵⁶"[n]}, not u².`], [u(up(2 * n, v)), `Then ${up(n, v)} would not be a power of u with a whole exponent.`], [u(`${a}${up(n, v)}`), `Then u² would be ${a * a}${up(2 * n, v)}.`], [u(v), `Then the degree in u would still be ${2 * n}.`]], `The higher exponent ${2 * n} is twice the exponent ${n}. With u = ${up(n, v)}, you get ${sum([[a, "u²"], [b, "u"], [c, ""]])}.`);
  }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 5]), p = z(r, 2, 9), q = z(r, 2, 9), S = p + q, O = p * q, v = pick(r, ["x", "x", "y", "t"]); if (!S || p === q || [p, q].some((w) => cr(w) || n === 5 && abs(w) === 32)) return undefined; const f = (a: number, b: number, m = n) => nb(fn(m, a, 1, v) + fn(m, b, 1, v)), t = sum([[1, up(2 * n, v)], [S, up(n, v)], [O, ""]]);
    return Q(r, l, form(r, `Factor ${t}.`, `Which product is equal to ${t}?`), f(p, q), [[f(-p, -q), `The sum of both numbers must be ${sZ(S)}.`], [f(p, -q), `The product of both numbers must be ${sZ(O)}.`], [nb(fn(2 * n, p, 1, v) + `(${v} ${pm(q)})`), `Both factors begin with ${up(n, v)}.`], [f(S, O), `${sZ(S)} is the sum and ${sZ(O)} is the product of the two numbers.`], [f(p, q, n - 1), `${up(2 * n, v)} = ${up(n, v)} ${X} ${up(n, v)}.`]], `Write u for ${up(n, v)}. Two numbers with the product ${sZ(O)} and the sum ${sZ(S)}: ${sZ(p)} and ${sZ(q)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 5]), p = z(r, 1, 7), q = pick(r, [2, 3, 5, 6, 7, 1, 4, 9, -2, -3, -5, -7]), b = a * q + p, n = 2; if (gcd(a, abs(p)) > 1 || !b || p === q) return undefined; const f = (x: number, y: number) => nb(fn(n, x, a) + fn(n, y)), t = sum([[a, "x⁴"], [b, "x²"], [p * q, ""]]);
    return Q(r, l, form(r, `Factor ${t}.`, `Which product is equal to ${t}?`), f(p, q), [[f(q, p), `The middle term would be ${tm(a * p + q, 2)}.`], [f(-p, -q), `The middle term would be ${tm(-b, 2)}.`], [nb(`(${T([a, p])})(${T([1, q])})`), "That is the product with u. Put x² back in."], [f(p, -q), `The last number must be ${sZ(p * q)}.`]], `With u = x², you get ${nb(`${sum([[a, "u²"], [b, "u"], [p * q, ""]])} = (${T([a, p], "u")})(${T([1, q], "u")})`)}. Then put x² back in.`);
  }),
  retry((r, l) => {
    const c = pick(r, [1, 1, 2, 3]), m = int(r, 1, 6), k = pick(r, [1, 1, 2, 3, 5]), v = pick(r, ["x", "x", "n", "y"]); if (gcd(c, m) > 1 || c === 1 && m < 2 && k === 1) return undefined; const K = k > 1 ? String(k) : "", L = (s: number) => `(${T([c, s * m], v)})`, S = `(${T([c * c, 0, m * m], v)})`, t = T([k * c ** 4, 0, 0, 0, -k * m ** 4], v);
    return Q(r, l, form(r, `Factor ${t} completely.`, `Which product is ${t}, factored completely?`), nb(`${K}${S}${L(1)}${L(-1)}`), [[nb(`${K}${L(1)}²${L(-1)}²`), `${S} has no real zeros, so it cannot be split into ${L(1)}².`], [nb(`${K}${L(-1)}⁴`), "A difference of two fourth powers is not the fourth power of a difference."], [nb(`${K}(${T([c * c, 0, -m * m], v)})${L(1)}${L(-1)}`), `One of the first two factors has a plus sign: ${S}.`], [nb(`${K}${S}${L(-1)}²`), `${nb(T([c * c, 0, -m * m], v))} is a difference of squares: one factor with +, one with ${M}.`]], `${k > 1 ? `Take out ${k} first. ` : ""}It is a difference of two squares: ${nb(`${S}(${T([c * c, 0, -m * m], v)})`)}. The second factor is a difference of two squares, too.`);
  }),
  retry((r, l) => {
    const a = sg(r) * int(r, 1, 3), q = z(r, 2, 9), A3 = a ** 3, S = A3 + q; if (cr(q) || !S) return undefined; const t = T([1, 0, 0, S, 0, 0, A3 * q]), c = (b: number, m: number) => `(${T([1, b])})(${T([1, m, b * b])})`;
    return Q(r, l, form(r, `Factor ${t} completely with whole numbers.`, `Which product is ${t}, factored completely with whole numbers?`), nb(`${c(a, -a)}${fn(3, q)}`), [[nb(`${c(-a, a)}${fn(3, q)}`), `One number is ${sZ(A3)}, so the factor is ${fn(3, A3)}.`], [nb(`${c(a, a)}${fn(3, q)}`), "In the factors of cubes, the middle term has the other sign than the first factor."], [nb(`(${T([1, a])})³${fn(3, q)}`), `${fn(3, A3)} is a ${a > 0 ? "sum" : "difference"} of cubes, not the cube of a ${a > 0 ? "sum" : "difference"}.`], [nb(`${c(a, -a)}${fn(3, -q)}`), `The product of both numbers must be ${sZ(A3 * q)}.`]], `With u = x³, you get ${nb(`(x³ ${pm(A3)})(x³ ${pm(q)})`)}. The first factor is a ${a > 0 ? "sum" : "difference"} of cubes, and ${abs(q)} is no cube.`);
  }),
  retry((r, l) => {
    const a = int(r, 1, 7), q = z(r, 2, 11), V = pick(r, VV), S = q - a * a, [v, w] = V, k = pick(r, [1, 1, 2, 3]), K = k > 1 ? String(k) : ""; if (!S || q < 0 && sq(-q)) return undefined; const t = sum([[k, up(4, v)], [k * S, up(2, v) + up(2, w)], [-k * a * a * q, up(4, w)]]), L = (s: number) => `(${sum([[1, v], [s * a, w]])})`, R = (n: number) => `(${sum([[1, up(2, v)], [n, up(2, w)]])})`;
    return Q(r, l, form(r, `Factor ${t} completely with whole numbers.`, `Which product is ${t}, factored completely with whole numbers?`), nb(`${K}${L(1)}${L(-1)}${R(q)}`), [[nb(`${K}${L(1)}${L(-1)}${R(-q)}`), `The middle number must be ${sZ(S)}. Look at the signs.`], [nb(`${K}${L(-1)}²${R(q)}`), `${R(-a * a)} is a difference of squares: one factor with +, one with ${M}.`], [nb(`${K}${R(a * a)}${R(-q)}`), "Both signs have changed places. Multiply it out to check."], [a > 1 ? nb(`${K}(${sum([[1, v], [a * a, w]])})(${sum([[1, v], [-a * a, w]])})${R(q)}`) : "", `Take the square root of ${a * a}: ${a}.`], [nb(`${K}(${v} + ${a === 1 ? "" : a}${w})(${v} ${M} ${a === 1 ? "" : a}${w})(${v} ${pm(q)}${w})`), `The last factor keeps its squares: ${R(q)}.`]], `${k > 1 ? `Take out ${k} first. ` : ""}Two numbers with the product ${sZ(-a * a * q)} and the sum ${sZ(S)}: ${sZ(-a * a)} and ${sZ(q)}. ${R(-a * a)} can be factored again.`);
  }),
];

// ======================= 3.3.3 binomial theorem I =======================
const ex2 = (a: number, n: number, v: [string, string]) => T2(Array.from({ length: n + 1 }, (_, k) => ch(n, k) * a ** k), v);
/** (x + a)^n and its usual mistakes */
const expQ = (r: Rnd, l: Parameters<Gen>[1], c: number, a: number, n: number, v = "x") => {
  const t = (f: (k: number) => number) => T(Array.from({ length: n + 1 }, (_, k) => f(k)), v), co = (k: number) => ch(n, k) * c ** (n - k) * a ** k, A = t(co), e = nb(`${B([c, a], v)}${"⁰¹²³⁴⁵⁶⁷⁸"[n]}`);
  return Q(r, l, form(r, `Expand ${e}. What do you get?`, `What is ${e}, multiplied out?`), A, [[t((k) => (k === 0 || k === n ? co(k) : 0)), "The middle terms are missing."], [t((k) => c ** (n - k) * a ** k), "The coefficients of the Binomial Theorem are missing."], [t((k) => (k === 0 || k === n ? co(k) : ch(n, k) * Math.sign(co(k)))), `The powers of ${[c > 1 ? `${c}` : "", abs(a) > 1 ? sZ(a) : ""].filter(Boolean).join(" and ") || "the number"} belong to the terms, too.`], [a < 0 ? t((k) => abs(co(k))) : t((k) => (k % 2 ? -co(k) : co(k))), a < 0 ? "The minus sign stays in every odd power." : "Both terms are positive, so all signs are plus."], [a < 0 ? t((k) => (k ? -abs(co(k)) : co(k))) : "", "An even power of a negative number is positive, so the signs take turns."]], `The coefficients are ${Array.from({ length: n + 1 }, (_, k) => ch(n, k)).join(", ")}. Multiply them by the powers of ${c > 1 ? `${c}${v} and ` : ""}${sZ(a)}.`, near(Array.from({ length: n + 1 }, (_, k) => co(k)), r, v));
};
const bt1: Gen[] = [
  retry((r, l) => {
    const n = int(r, 5, 14), V = pick(r, VV), e = nb(`(${V[0]} ${pick(r, ["+", M])} ${V[1]})${up(n, "")}`); if (half(r)) return N(r, l, form(r, `How many terms does ${e} have when it is multiplied out?`, `You expand ${e}. How many terms do you get?`), n + 1, [[n, `The exponents of ${V[0]} go from ${n} down to 0. Count the 0, too.`], [2 * n, "Like terms are combined, so there are fewer terms."], [2, "The middle terms count, too."], [n - 1, `The exponents of ${V[0]} go from ${n} down to 0.`]], `The exponents of ${V[0]} are ${n}, ${n - 1}, … down to 0. Those are ${n} + 1 = ${n + 1} terms.`, { int: true, below: false });
    const k = int(r, 2, n - 2); if (n === 2 * k) return undefined;
    return N(r, l, `You expand ${e}. One term has ${up(k, V[0])}. ${form(r, `Which exponent does ${V[1]} have in this term?`, `What is the exponent of ${V[1]} in this term?`)}`, n - k, [[k, `The two exponents are not equal. They add up to ${n}.`], [n, `The exponents of ${V[0]} and ${V[1]} together make ${n}.`], [n + k, `Subtract ${k} from ${n}, do not add.`], [n - k - 1, `The two exponents must add up to ${n}.`]], `In every term, the exponents add up to ${n}: ${n} ${M} ${k} = ${n - k}.`, { int: true, below: false });
  }),
  retry((r, l) => expQ(r, l, 1, int(r, 2, 6), pick(r, [3, 4, 4]), pick(r, ["x", "x", "n", "t"]))),
  retry((r, l) => {
    const n = int(r, 7, 14), k = int(r, 1, 4), C = ch(n, k), A = ch(n, k + 1), V = pick(r, VV), t = nb(`${C}${up(n - k, V[0])}${up(k, V[1])}`.replace(/^\d+/, (d) => sZ(+d))), nx = nb(`${up(n - k - 1, V[0])}${up(k + 1, V[1])}`);
    return N(r, l, `One term of ${nb(`(${V[0]} + ${V[1]})${up(n, "")}`)} is ${t}. The next term has ${nx}. ${form(r, "What is its coefficient?", "Which coefficient does the next term have?")}`, A, [[C * (n - k), `Then divide by ${k + 1}, because this is term number ${k + 1}.`], [(C * (n - k)) / k, `Divide by the number of the term: it is term number ${k + 1}, not ${k}.`], [(C * (n - k - 1)) / (k + 1), `Multiply by the exponent of ${V[0]} in the term that you know: ${n - k}.`], [(C * k) / (k + 1), `Multiply by the exponent of ${V[0]}, not by that of ${V[1]}.`], [C + n, "The next coefficient comes from a multiplication and a division."]], `Multiply by the exponent of ${V[0]} and divide by the number of the term, ${k + 1}: ${sZ(C)} ${X} ${n - k} ÷ ${k + 1} = ${sZ(A)}.`, { int: true, below: false });
  }),
  retry((r, l) => expQ(r, l, 1, -int(r, 1, 5), pick(r, [4, 4, 5]), pick(r, ["x", "x", "y", "t"]))),
  retry((r, l) => {
    const a = z(r, 1, 6), m = pick(r, [2, 3]), n = pick(r, [3, 4]), co = (k: number) => ch(n, k) * a ** k, t = (f: (k: number) => number, e = (k: number) => m * (n - k)) => sum(Array.from({ length: n + 1 }, (_, k): [number, string] => [f(k), up(e(k))])), E = nb(`(${up(m)} ${pm(a)})${"⁰¹²³⁴"[n]}`);
    return Q(r, l, form(r, `Expand ${E}. What do you get?`, `What is ${E}, multiplied out?`), t(co), [[t(co, (k) => n - k), `The first term is ${up(m)}, so its powers are ${up(m * n)}, ${up(m * (n - 1))} and so on.`], [t(co, (k) => (k === n ? 0 : m * n - k)), `From term to term, the exponent goes down by ${m}.`], [t((k) => a ** k), "The coefficients of the Binomial Theorem are missing."], [t((k) => (k === 0 || k === n ? co(k) : 0)), "The middle terms are missing."], [t((k) => (k % 2 ? -co(k) : co(k))), "Look at the signs of the odd powers."]], `Put ${up(m)} in for a and ${sZ(a)} for b. The coefficients are ${Array.from({ length: n + 1 }, (_, k) => ch(n, k)).join(", ")}, and the exponents of x go down by ${m}.`);
  }),
  retry((r, l) => {
    const n = int(r, 5, 7), a = z(r, 2, 5), k = int(r, 2, 3), A = ch(n, k) * a ** k, e = nb(`(x ${pm(a)})${up(n, "")}`); if (abs(A) > 6000) return undefined;
    return N(r, l, form(r, `What is the coefficient of ${up(n - k)} in ${e}?`, `You expand ${e}. Which coefficient does ${up(n - k)} have?`), A, [[ch(n, k), `The power ${nb(`${pZ(a)}${up(k, "")}`)} belongs to the coefficient, too.`], [ch(n, k) * a, `Use the whole power: ${nb(`${pZ(a)}${up(k, "")} = ${sZ(a ** k)}`)}.`], [-A, `Look at the sign of ${nb(`${pZ(a)}${up(k, "")}`)}.`], [a ** k, `That is only the power of ${sZ(a)}. The coefficient ${ch(n, k)} is missing.`], [ch(n, k - 1) * a ** (k - 1), "That is the term before."], [ch(n, k + 1) * a ** k, "Count the terms again: the first one has the number 1."], [ch(n, k) * a ** (k + 1), `The exponents in a term add up to ${n}, so ${sZ(a)} has the exponent ${k}.`], [ch(n, k) * abs(a) ** (n - k) + (n - k === k ? NaN : 0), `The exponent ${n - k} belongs to x. So ${sZ(a)} has the exponent ${k}.`]], `The coefficients begin with 1, ${n}, ${ch(n, 2)}${k > 2 ? `, ${ch(n, 3)}` : ""}. In the term with ${up(n - k)}, the exponent of ${sZ(a)} is ${k}: ${ch(n, k)} ${X} ${pZ(a ** k)} = ${sZ(A)}.`, { int: true });
  }),
];

// ======================= 3.3.4 Pascal's triangle =======================
/** "the row that begins with 1 and 7" */
const rw = (n: number) => `the row that begins with 1, ${n}`;
const ptr: Gen[] = [
  retry((r, l) => {
    const n = int(r, 5, 8), i = int(r, Math.max(3, n - 3), n), k = int(r, 1, i - 1), A = ch(i, k); if (k === 1 && half(r)) return undefined;
    return N(r, l, `This is Pascal's triangle. ${form(r, "Which number is missing?", "Which number stands in the place of the question mark?")}`, A, [[ch(i - 1, k - 1), "That is only one of the two numbers above it. Add both."], [ch(i - 1, k), "That is only one of the two numbers above it. Add both."], [2 * ch(i - 1, k), "The two numbers above it are not always equal."], [ch(i - 1, k - 1) * ch(i - 1, k), "Add the two numbers above it, do not multiply."], [ch(i, k + 1), "That is another number of this row."]], `Add the two numbers above it: ${ch(i - 1, k - 1)} + ${ch(i - 1, k)} = ${A}.`, { int: true, below: false, pic: pasT(n, [i, k]) });
  }),
  retry((r, l) => {
    const n = int(r, 8, 15), k = int(r, 2, 4), A = ch(n + 1, k), row = Array.from({ length: k + 2 }, (_, i) => ch(n, i)).map(sZ);
    return N(r, l, `A row of Pascal's triangle begins with ${row.join(", ")}. ${form(r, `What is the ${ord(k + 1)} number of the next row?`, `Which number is the ${ord(k + 1)} one in the next row?`)}`, A, [[ch(n, k), "That number is in the row that you know."], [ch(n + 1, k + 1), `That is the ${ord(k + 2)} number of the next row. It also begins with 1.`], [ch(n, k) + 1, "Only the second number grows by 1. Add two neighbors."], [2 * ch(n, k), "Add two different neighbors of the row."], [ch(n + 1, k - 1), `That is the ${ord(k)} number of the next row.`]], `It stands below the ${ord(k)} and the ${ord(k + 1)} number of this row: ${row[k - 1]} + ${row[k]} = ${sZ(A)}.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const n = int(r, 6, 12), A = 2 ** n, w = half(r); if (w) return N(r, l, `Look at ${rw(n)}. ${form(r, "What is the sum of all its numbers?", "You add all its numbers. What is the sum?")}`, A, [[2 * n, `The sums are 1, 2, 4, 8 and so on: doubled from row to row, not plus 2.`], [A / 2, "That is the sum of the row before."], [2 * A, "That is the sum of the next row."], [n * n, `The sum is a power of 2: 2${up(n, "")}.`]], `The sum doubles from row to row, and it is 2${up(n, "")} for ${rw(n)}: ${sZ(A)}.`, { int: true, below: false });
    return N(r, l, `All the numbers of a row of Pascal's triangle add up to ${sZ(A)}. ${form(r, "What is the second number of this row?", "Which number is the second one in this row?")}`, n, [[n + 1, `That is how many numbers the row has.`], [A / 2, "The sum is a power of 2. Which power is it?"], [n - 1, `2${up(n - 1, "")} is only ${sZ(A / 2)}.`], [n + 2, `2${up(n + 2, "")} is already ${sZ(4 * A)}.`]], `${sZ(A)} = 2${up(n, "")}. The row with this sum begins with 1, ${n}.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const n = int(r, 8, 15), k = int(r, 1, 4), A = n + 1 - k, C = ch(n, k); if (A - k - 1 < 2) return undefined;
    return N(r, l, `In ${rw(n)}, there are ${n + 1} numbers. The ${ord(k + 1)} one is ${sZ(C)}. ${form(r, `At which other place in the row does ${sZ(C)} stand?`, `The number ${sZ(C)} comes once more in this row. At which place?`)} Count from the left.`, A, [[n - k, `The row has ${n + 1} numbers, not ${n}.`], [k + 1, "That is the place that you know. Look at the other half of the row."], [n + 2 - k, `Count from the right: the last number has the place ${n + 1}.`], [2 * (k + 1), "The row is the same from both sides. Count from its end."]], `The row is the same from both sides. The ${ord(k + 1)} place from the right is place number ${n + 1} ${M} ${k} = ${A}.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const n = int(r, 6, 13), k = int(r, 2, 5), [a, b, c] = [ch(n, k - 1), ch(n, k), ch(n, k + 1)], A = a + 2 * b + c; if (k + 1 > n || a === c) return undefined;
    return N(r, l, `Three neighbors in a row of Pascal's triangle are ${sZ(a)}, ${sZ(b)} and ${sZ(c)}. ${form(r, `Which number stands two rows below ${sZ(b)}, exactly under it?`, `Go two rows down from ${sZ(b)}, straight down. Which number is there?`)}`, A, [[a + b + c, `The middle number ${sZ(b)} counts twice: it is in both sums.`], [a + b, "That is a number in the next row. Go one row further."], [b + c, "That is a number in the next row. Go one row further."], [2 * b, `The neighbors ${sZ(a)} and ${sZ(c)} count, too.`], [4 * b, "The three numbers are not equal. Add step by step."]], `The next row has ${sZ(a)} + ${sZ(b)} = ${sZ(a + b)} and ${sZ(b)} + ${sZ(c)} = ${sZ(b + c)}. Below them: ${sZ(a + b)} + ${sZ(b + c)} = ${sZ(A)}.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const n = int(r, 6, 13), A = ch(n + 1, 3), L = Array.from({ length: n - 1 }, (_, i) => ch(i + 2, 2));
    return N(r, l, `The third numbers of the rows are 1, 3, 6, 10 and so on. You add them up to ${L[L.length - 1]}, which stands in ${rw(n)}. ${form(r, "What is the sum?", "Which sum do you get?")}`, A, [[ch(n, 3), `The ${L[L.length - 1]} itself belongs to the sum, too.`], [ch(n + 1, 2), "That is the third number of the next row. The sum is the fourth one."], [ch(n + 2, 3), "That is one row too far down."], [2 ** n, "That is the sum of a whole row. Here you add along a diagonal."]], `The sum along a diagonal stands one row lower and one place further: it is the fourth number of ${rw(n + 1)}, ${sZ(ch(n, 2))} + ${sZ(ch(n, 3))} = ${sZ(A)}.`, { int: true, below: false });
  }),
];

// ======================= 3.3.5 Pascal's triangle and the binomial theorem =======================
const pb: Gen[] = [
  retry((r, l) => {
    const n = int(r, 4, 9), V = pick(r, VV), R = (m: number) => Array.from({ length: m + 1 }, (_, k) => ch(m, k)).join(", ");
    return P(r, l, `You expand ${nb(`(${V[0]} + ${V[1]})${up(n, "")}`)}. ${form(r, "Which numbers are the coefficients?", "Which row of Pascal's triangle do you need?")}`, R(n), [[R(n - 1), `This row begins with 1, ${n - 1}. It belongs to the exponent ${n - 1}.`], [R(n + 1), `This row begins with 1, ${n + 1}. It belongs to the exponent ${n + 1}.`], [Array.from({ length: n + 1 }, (_, k) => (k <= n / 2 ? k * (n - 1) + 1 : (n - k) * (n - 1) + 1)).join(", "), "Each number is the sum of the two numbers above it. These numbers only grow by equal steps."], [Array.from({ length: n + 1 }, (_, k) => (k === 0 || k === n ? 1 : n)).join(", "), `Only the second number and the one before the last are ${n}.`]], `The second number of the row is the exponent: 1, ${n}, …`);
  }),
  retry((r, l) => expQ(r, l, 1, pick(r, [1, -1, 2, -2]), pick(r, [5, 5, 6]), pick(r, ["x", "y", "n", "t", "a"]))),
  retry((r, l) => {
    const V = pick(r, VV), n = pick(r, [3, 4, 4, 5]), a = z(r, 2, n === 5 ? 2 : 5), e = nb(`(${V[0]} ${a < 0 ? M : "+"} ${abs(a)}${V[1]})${up(n, "")}`), A = ex2(a, n, V), g = (f: (k: number) => number) => T2(Array.from({ length: n + 1 }, (_, k) => f(k)), V), co = (k: number) => ch(n, k) * a ** k;
    return Q(r, l, form(r, `Expand ${e}. What do you get?`, `What is ${e}, multiplied out?`), A, [[g((k) => ch(n, k) * (k ? a : 1)), `The power belongs to the ${abs(a)}, too: ${nb(`(${abs(a)}${V[1]})² = ${a * a}${V[1]}²`)}.`], [g((k) => ch(n, k) * Math.sign(a) ** k), `The powers of ${abs(a)} are missing.`], [g((k) => a ** k), "The numbers of the row of Pascal's triangle are missing."], [g((k) => (k % 2 ? -co(k) : co(k))), a < 0 ? "An odd power of a negative term is negative." : "Both terms are positive, so all signs are plus."]], `The row is ${Array.from({ length: n + 1 }, (_, k) => ch(n, k)).join(", ")}. Multiply its numbers by 1, ${sZ(a)}, ${sZ(a * a)}, ${sZ(a ** 3)}${n > 3 ? " and so on" : ""}.`);
  }),
  retry((r, l) => {
    const n = int(r, 6, 8), a = pick(r, [2, 3, -2, -3]), k = int(r, 2, n === 8 ? 3 : 4), A = ch(n, k) * a ** k; if (abs(A) > 9999) return undefined;
    return N(r, l, `A row of Pascal's triangle is ${Array.from({ length: n + 1 }, (_, i) => ch(n, i)).join(", ")}. ${form(r, `What is the coefficient of ${up(n - k)} in ${nb(`(x ${pm(a)})${up(n, "")}`)}?`, `Use it to find the coefficient of ${up(n - k)} in ${nb(`(x ${pm(a)})${up(n, "")}`)}.`)}`, A, [[ch(n, k), `Multiply by ${nb(`${pZ(a)}${up(k, "")}`)}, too.`], [ch(n, k) * a, `The exponent of ${sZ(a)} is ${k}, not 1.`], [ch(n, k) * a ** (n - k), `The exponent of x is ${n - k}. So ${sZ(a)} has the exponent ${k}.`], [-A, `Look at the sign of ${nb(`${pZ(a)}${up(k, "")}`)}.`], [ch(n, k - 1) * a ** k, `Count in the row: the first number belongs to ${up(n)}.`], [ch(n, k) * a ** (k + 1), `The exponents in a term add up to ${n}, so ${sZ(a)} has the exponent ${k}.`]], `In the term with ${up(n - k)}, ${sZ(a)} has the exponent ${k}, and the row has ${ch(n, k)} there. ${ch(n, k)} ${X} ${pZ(a ** k)} = ${sZ(A)}.`, { int: true });
  }),
  retry((r, l) => { const c = int(r, 2, 4), a = z(r, 1, 4), n = pick(r, [3, 4, 4]); return gcd(c, abs(a)) > 1 || c === 4 && n === 4 && abs(a) > 1 ? undefined : expQ(r, l, c, a, n, pick(r, ["x", "x", "y", "t"])); }),
  retry((r, l) => {
    const n = pick(r, [3, 3, 4]), b = pick(r, [10, 100]), a = z(r, 1, n === 3 ? 4 : 2), v = b + a, A = v ** n, c = (k: number) => ch(n, k) * b ** (n - k) * a ** k, L = Array.from({ length: n + 1 }, (_, k) => c(k)); if (b === 10 && abs(a) < 2 && n === 3) return undefined;
    return N(r, l, `Work out ${v}${up(n, "")} with a row of Pascal's triangle: ${v} = ${b} ${pm(a)}. ${form(r, `What is ${v}${up(n, "")}?`, "What do you get?")}`, A, [[c(0) + c(n), "The middle terms are missing."], [A - c(1), `The second term is ${ch(n, 1)} ${X} ${sZ(b ** (n - 1))} ${X} ${pZ(a)}.`], [A - c(2) + b ** (n - 2) * a * a, `The third number of the row is ${ch(n, 2)}.`], [Array.from({ length: n + 1 }, (_, k) => b ** (n - k) * a ** k).reduce((x, y) => x + y), "The numbers of the row are missing."], [(b - a) ** n, "Look at the sign of the second number."]], `The row is ${Array.from({ length: n + 1 }, (_, k) => ch(n, k)).join(", ")}. ${nb(L.map((x, i) => (i ? pm(x) : sZ(x))).join(" "))} = ${sZ(A)}.`, { int: true, below: false });
  }),
];

// ======================= 3.3.6 binomial theorem II =======================
const Cn = (n: number, k: number) => nb(`C(${n}, ${k})`);
const how = (n: number, k: number) => `${Array.from({ length: k }, (_, i) => n - i).join(` ${X} `)} ÷ (${Array.from({ length: k }, (_, i) => i + 1).join(` ${X} `)})`;
const bt2: Gen[] = [
  retry((r, l) => {
    const n = int(r, 6, 14), k = int(r, 2, 4), A = ch(n, k); if (k > n / 2 || A > 1100) return undefined;
    return N(r, l, form(r, `What is ${Cn(n, k)}?`, `Work out ${Cn(n, k)}. Which number is it?`), A, [[n * k, "That is the product of both numbers. Use the formula with factors that go down."], [A * [1, 1, 2, 6, 24][k], `Divide by ${Array.from({ length: k }, (_, i) => i + 1).join(` ${X} `)}, too.`], [ch(n, k - 1), `Take ${k} factors above the line.`], [ch(n - 1, k), `The first factor is ${n}, not ${n - 1}.`], [(A * [1, 1, 2, 6, 24][k]) / k, `Divide by all numbers from 1 to ${k}.`]], `Take ${k} factors from ${n} down and divide by the numbers from 1 to ${k}: ${nb(how(n, k))} = ${sZ(A)}.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const n = int(r, 7, 15), k = int(r, 2, 5), V = pick(r, VV); if (n - k <= k) return undefined;
    return P(r, l, `You expand ${nb(`(${V[0]} + ${V[1]})${up(n, "")}`)}. ${form(r, `Which coefficient does ${nb(up(n - k, V[0]) + up(k, V[1]))} have?`, `Which number stands in front of ${nb(up(n - k, V[0]) + up(k, V[1]))}?`)}`, Cn(n, k), [[Cn(n - k, k), `The first number is the exponent of the parentheses, ${n}.`], [Cn(n, k + 1), `The second number is the exponent of ${V[1]}, ${k}. The first term has the exponent 0.`], [Cn(n, k - 1), `The second number is the exponent of ${V[1]}, ${k}.`], [nb(`${n - k} ${X} ${k}`), "The two exponents are not multiplied."]], `You choose ${V[1]} in ${k} of the ${n} factors. That is possible in ${Cn(n, k)} ways.`);
  }),
  retry((r, l) => {
    const n = int(r, 6, 10), k = int(r, 2, 4), a = pick(r, [2, 3, -1, -2, 5]), c = (K: number, e = K) => ch(n, K) * a ** e, t = (v: number, e: number) => tm(v, e); if (abs(c(k)) > 9999 || n - k < 2) return undefined;
    return Q(r, l, `You expand ${nb(`(x ${pm(a)})${up(n, "")}`)}, with the highest power of x first. ${form(r, `What is the ${ord(k + 1)} term?`, `Which term is the ${ord(k + 1)} one?`)}`, t(c(k), n - k), [[t(c(k + 1), n - k - 1), `The first term has the number 0 below. So the ${ord(k + 1)} term has ${Cn(n, k)}.`], [t(ch(n, k), n - k), `The power of ${sZ(a)} is missing.`], [t(c(k), k), `${sZ(a)} has the exponent ${k}, so x has the exponent ${n - k}.`], [t(-c(k), n - k), `Look at the sign of ${nb(`${pZ(a)}${up(k, "")}`)}.`], [t(c(k - 1), n - k + 1), `That is the ${ord(k)} term.`]], `In the ${ord(k + 1)} term, ${sZ(a)} has the exponent ${k}: ${Cn(n, k)} = ${ch(n, k)} and ${nb(`${pZ(a)}${up(k, "")} = ${sZ(a ** k)}`)}. So the coefficient is ${sZ(c(k))}.`);
  }),
  retry((r, l) => {
    const n = int(r, 8, 12), k = int(r, 2, 4), a = pick(r, [2, -2, 3, -3, -1]), A = ch(n, k) * a ** k; if (abs(A) > 20000) return undefined;
    return N(r, l, form(r, `What is the coefficient of ${up(n - k)} in ${nb(`(x ${pm(a)})${up(n, "")}`)}?`, `Which coefficient does ${up(n - k)} have in ${nb(`(x ${pm(a)})${up(n, "")}`)}?`), A, [[ch(n, k), `Multiply ${Cn(n, k)} by the power of ${sZ(a)}.`], [ch(n, k) * a, `${sZ(a)} has the exponent ${k}.`], [-A, `Look at the sign of ${nb(`${pZ(a)}${up(k, "")}`)}.`], [ch(n, k + 1) * a ** (k + 1), `That is the coefficient of ${up(n - k - 1)}.`], [ch(n, k - 1) * a ** k, `Use ${Cn(n, k)}: ${k} is the exponent of ${sZ(a)}.`], [ch(n, k) * a ** (k + 1), `The exponents in a term add up to ${n}, so ${sZ(a)} has the exponent ${k}.`], [ch(n, k + 1) * a ** k, `Use ${Cn(n, k)}: ${k} is the exponent of ${sZ(a)}.`]], `${sZ(a)} has the exponent ${n} ${M} ${n - k} = ${k}. So the coefficient is ${nb(`${Cn(n, k)} ${X} ${pZ(a)}${up(k, "")} = ${ch(n, k)} ${X} ${pZ(a ** k)} = ${sZ(A)}`)}.`, { int: true });
  }),
  retry((r, l) => {
    const n = int(r, 5, 8), k = int(r, 2, 3), c = pick(r, [2, 3]), a = pick(r, [-1, 2, -2, 3, 5, -5]), A = ch(n, k) * c ** (n - k) * a ** k; if (gcd(c, abs(a)) > 1 || abs(A) > 20000) return undefined; const e = nb(`${B([c, a])}${up(n, "")}`);
    return N(r, l, form(r, `What is the coefficient of ${up(n - k)} in ${e}?`, `Which coefficient does ${up(n - k)} have in ${e}?`), A, [[ch(n, k) * a ** k, `The ${c} in front of x has a power, too: ${c}${up(n - k, "")}.`], [ch(n, k) * c * a ** k, `The ${c} has the same exponent as x: ${n - k}.`], [ch(n, k) * c ** (n - k), `The power of ${sZ(a)} is missing.`], [-A, `Look at the sign of ${nb(`${pZ(a)}${up(k, "")}`)}.`], [ch(n, k) * c ** k * a ** (n - k), "The two exponents have changed places."], [ch(n, k) * c ** (n - k) * a ** (k + 1), `The exponents in a term add up to ${n}, so ${sZ(a)} has the exponent ${k}.`]], `${nb(`${Cn(n, k)} ${X} ${c}${up(n - k, "")} ${X} ${pZ(a)}${up(k, "")}`)} = ${nb(`${ch(n, k)} ${X} ${sZ(c ** (n - k))} ${X} ${pZ(a ** k)}`)} = ${sZ(A)}.`, { int: true });
  }),
  retry((r, l) => {
    const m = pick(r, [2, 2, 3]), n = int(r, 6, 9), k = int(r, 2, 4), a = pick(r, [2, -2, 3, -3, -1]), E = m * (n - k), A = ch(n, k) * a ** k, e = nb(`(${up(m)} ${pm(a)})${up(n, "")}`); if (abs(A) > 20000) return undefined;
    return N(r, l, form(r, `What is the coefficient of ${up(E)} in ${e}?`, `Which coefficient does ${up(E)} have in ${e}?`), A, [[ch(n, k), `The power of ${sZ(a)} is missing.`], [E < n ? ch(n, n - E) * a ** (n - E) : NaN, `The powers of ${up(m)} go ${up(m * n)}, ${up(m * (n - 1))} and so on. ${up(E)} is ${nb(`(${up(m)})${up(n - k, "")}`)}.`], [-A, `Look at the sign of ${nb(`${pZ(a)}${up(k, "")}`)}.`], [ch(n, k) * a, `${sZ(a)} has the exponent ${k}.`], [ch(n, k + 1) * a ** (k + 1), `That is the coefficient of ${up(E - m)}.`], [ch(n, k) * a ** (k + 1), `The exponents of ${up(m)} and ${sZ(a)} add up to ${n}, so ${sZ(a)} has the exponent ${k}.`]], `${up(E)} = ${nb(`(${up(m)})${up(n - k, "")}`)}, so ${sZ(a)} has the exponent ${k}. ${nb(`${Cn(n, k)} ${X} ${pZ(a)}${up(k, "")} = ${ch(n, k)} ${X} ${pZ(a ** k)}`)} = ${sZ(A)}.`, { int: true });
  }),
];

// ======================= 3.4.1 divide polynomials using long division =======================
const qr = (q: Pl, R: number, d: string) => nb(`${T(q)}${R ? ` ${R < 0 ? M : "+"} ${abs(R)}/${d}` : ""}`);
const dq = (r: Rnd, a: string, b: string) => form(r, `Divide ${nb(`${a} ÷ ${b}`)}. What is the quotient?`, `What do you get for ${nb(`${a} ÷ ${b}`)}?`);
const ldv: Gen[] = [
  retry((r, l) => {
    const c = z(r, 1, 7), q = [pick(r, [1, 2, 3, 4]), z(r, 1, 9), z(r, 1, 9)], p = mu(q, [1, -c]); if (!p[1] || !p[2]) return undefined;
    return Q(r, l, dq(r, B(p), fa(c)), T(q), [[T([q[0], -q[1], q[2]]), "Check the sign of the term with x. Subtract the whole product in every step."], [T([...q, 0]), "Divide the leading terms: the exponent goes down by 1."], [T([p[0], p[1] - q[0] * c, q[2]]), `In the first step, subtract ${nb(`${tm(q[0], 2)}${fa(c)}`)}: change both signs.`], [T([p[0], p[1], p[2]]), "These are the numbers of the polynomial. You did not divide."]], `Start with ${tm(p[0], 3)} ÷ x = ${tm(q[0], 2)}. Check: ${nb(`${B(q)}${fa(c)}`)} gives the polynomial back.`, [...flips(q).slice(1), ...near(q, r)]);
  }),
  retry((r, l) => {
    const c = z(r, 1, 6), p = [int(r, 1, 5), z(r, 1, 12), z(r, 1, 12), z(r, 1, 20)], s = 1, m = p[0] * -c, R = [p[1] - m, p[2]]; if (!R[0]) return undefined;
    return Q(r, l, `The picture shows the first step of a long division. ${form(r, "What stands in the place of the question mark?", "Which expression belongs in the place of the question mark?")}`, T([...R, 0]), [[T([p[1] + m, p[2], 0]), `You subtract: ${nb(`${tm(p[1], 2)} ${M} (${tm(m, 2)})`)}.`], [T([R[0], -p[2], 0]), `The next term, ${tm(p[2], 1)}, comes down with its own sign.`], [T([-R[0], p[2], 0]), "The sign of the term with x² is wrong. Subtract the lower number from the upper one."], [T([R[0], p[2]]), "The exponents stay: here are terms with x² and x."]], `${nb(`${tm(p[1], 2)} ${M} (${tm(m, 2)}) = ${tm(R[0], 2)}`)}. Then the next term, ${tm(p[2], 1)}, comes down.`, near([...R, 0], r).filter(([t]) => !/[^²x]$/.test(t)), { pic: longT(p, [1, -c], s, true) });
  }),
  retry((r, l) => {
    const c = z(r, 1, 6), q = [pick(r, [1, 2, 3]), z(r, 1, 8), z(r, 1, 8)], R = z(r, 1, 12), p = add(mu(q, [1, -c]), [R]), d = fa(c); if (!p[1] || !p[2] || !p[3]) return undefined;
    return P(r, l, form(r, `Divide ${nb(`${B(p)} ÷ ${d}`)}. What do you get?`, `What is ${nb(`${B(p)} ÷ ${d}`)}?`), qr(q, R, d), [[qr(q, -R, d), "Check the sign of the remainder."], [T([q[0], q[1], q[2] + R]), `The remainder is still to be divided by ${d}. Do not add it to the quotient.`], [qr([q[0], -q[1], q[2]], R, d), "Check the sign of the term with x. Subtract the whole product in every step."], [qr(q, R, fa(-c)), `The remainder is divided by ${d}.`], [T(q), `There is a remainder: ${sZ(R)}.`]], `The quotient is ${T(q)}, and the remainder is ${sZ(R)}. Write the remainder over ${d}.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 5), n = pick(r, [3, 3, 4]), p = n === 3 ? [int(r, 1, 4), 0, z(r, 1, 12), z(r, 1, 20)] : [1, 0, z(r, 1, 9), 0, z(r, 1, 20)], R = ev(p, c), sk = trimQ(p, c); if (abs(R) > 400 || !R) return undefined;
    return N(r, l, form(r, `What is the remainder of ${nb(`${B(p)} ÷ ${fa(c)}`)}?`, `You divide ${nb(`${B(p)} ÷ ${fa(c)}`)}. What is the remainder?`), R, [[ev(p, -c), `Look at the sign: the divisor is ${fa(c)}.`], [p[p.length - 1], "That is only the last number of the polynomial."], [-R, WR], [sk, "A term is missing in the polynomial. Write it with 0 in front."], [ev(p, c) - p[p.length - 1], `Do not forget the last number, ${sZ(p[p.length - 1])}.`]], `Write the missing ${n === 3 ? "term as 0x²" : "terms as 0x³ and 0x"}. Then the quotient is ${T(syn(p, c).slice(0, -1))}, and ${sZ(R)} is left.`);
  }),
  retry((r, l) => {
    const d = [1, z(r, 1, 5), z(r, 1, 7)], q = [pick(r, [1, 2, 3]), z(r, 1, 6)], R = [z(r, 1, 9), z(r, 1, 9)], p = add(mu(q, d), R); if (p.length < 4 || p.slice(1).some((c) => !c) || q[1] === R[0] && q[0] === R[1]) return undefined;
    return Q(r, l, form(r, `What is the remainder of ${nb(`${B(p)} ÷ ${B(d)}`)}?`, `You divide ${nb(`${B(p)} ÷ ${B(d)}`)}. What is the remainder?`), T(R), [[T(q), "That is the quotient."], [T([-R[0], -R[1]]), "Both signs are wrong. Subtract the lower row from the upper one."], [T([R[0], p[3]]), "In the last step, subtract the product of the last numbers, too."], [T([R[0], -R[1]]), "Check the sign of the last number."], [T([-R[0], R[1]]), "Check the sign of the term with x."]], `The quotient is ${T(q)}. Its product with ${B(d)} is ${T(mu(q, d))}. What is left is ${T(R)}.`, near(R, r));
  }),
  retry((r, l) => {
    const d = [pick(r, [2, 2, 3, 4]), z(r, 1, 7)], q = [pick(r, [1, 2, 3]), z(r, 1, 7), z(r, 1, 7)], p = mu(q, d); if (gcd(d[0], abs(d[1])) > 1 || p.slice(1).some((c) => !c)) return undefined;
    return Q(r, l, dq(r, B(p), B(d)), T(q), [[T(sc(d[0], q)), `Divide by the ${d[0]} in front of x, too.`], [T([q[0], -q[1], q[2]]), "Check the sign of the term with x. Subtract the whole product in every step."], [T([q[0], q[1], -q[2]]), "Check the sign of the last number."], [T([q[0], d[0] * q[1], q[2]]), `In the second step, divide by ${tm(d[0], 1)}, not by x.`]], `Start with ${tm(p[0], 3)} ÷ ${tm(d[0], 1)} = ${tm(q[0], 2)}. Check: ${nb(`${B(q)}${B(d)}`)} gives the polynomial back.`, near(q, r));
  }),
];
/** the remainder when the missing terms are forgotten */
function trimQ(p: Pl, c: number) { return ev(p.filter((v) => v), c); }

// ======================= 3.4.2 divide polynomials using synthetic division =======================
const sdv: Gen[] = [
  retry((r, l) => {
    const c = z(r, 1, 7), n = pick(r, [3, 4]), g = int(r, 1, n - 1), p = Array.from({ length: n + 1 }, (_, i) => (i === g ? 0 : z(r, 1, 9))); p[0] = int(r, 1, 6); const t = (a: number, q: Pl) => nb(`${sZ(a)} | ${q.map(sZ).join(", ")}`), no = p.filter((v) => v);
    return P(r, l, `You divide ${nb(`${B(p)} ÷ ${fa(c)}`)} with synthetic division. ${form(r, "How does it begin?", "Which beginning is right?")} The number on the left stands before the bar.`, t(c, p), [[t(-c, p), `The divisor is ${fa(c)}. It is 0 at x = ${sZ(c)}.`], [t(c, no), `The term with ${g === n - 1 ? "x" : up(n - g)} is missing in the polynomial. Write a 0 for it.`], [t(-c, no), `Write a 0 for the missing term, and look at the sign on the left: ${fa(c)} is 0 at x = ${sZ(c)}.`], [t(c, [...no, 0]), "The 0 belongs to the place of the missing term, not to the end."]], `${fa(c)} is 0 at x = ${sZ(c)}, so ${sZ(c)} stands on the left. The term with ${g === n - 1 ? "x" : up(n - g)} is missing, so it gets a 0.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 6), p = rp(r, 3, 12, 5, 0.15), s = syn(p, c), j = int(r, 1, 2), i = int(r, 1, 3), A = j === 1 ? s[i - 1] * c : s[i]; if (!A || abs(A) > 300) return undefined;
    return N(r, l, `The picture shows a synthetic division. ${form(r, "Which number is missing?", "Which number belongs in the place of the question mark?")}`, A, j === 1 ? [[s[i - 1], `Multiply ${sZ(s[i - 1])} by the number on the left, ${sZ(c)}.`], [-A, WR], [s[i - 1] + c, `Multiply by ${sZ(c)}, do not add it.`], [p[i], "That is the number above it."], [p[i - 1] * c, "Multiply the number in the last row, not the one in the first row."]] : [[p[i] - s[i - 1] * c, "Add the two numbers above each other, do not subtract."], [s[i - 1] * c, `Add the number above it, too: ${sZ(p[i])}.`], [-A, WR], [A * c, "That is the next number of the second row."], [p[i], `Add the product ${sZ(s[i - 1] * c)}.`]], j === 1 ? `Multiply the last sum by the number on the left: ${nb(`${sZ(s[i - 1])} ${X} ${pZ(c)} = ${sZ(A)}`)}.` : `Add the two numbers above it: ${nb(`${sZ(p[i])} ${pm(s[i - 1] * c)} = ${sZ(A)}`)}.`, { int: true, pic: synT(p, c, [`${j},${i}`]) });
  }),
  retry((r, l) => {
    const c = z(r, 1, 5), n = pick(r, [3, 3, 4]), p = rp(r, n, 12, 4, 0.15), s = syn(p, c), q = s.slice(0, -1), R = s[n]; if (!R || q.filter((v) => v).length < 3 || q.some((v) => abs(v) > 60) || abs(R) > 200) return undefined; const t = (a: string, b: number) => `${a}, remainder ${sZ(b)}`;
    return P(r, l, `The picture shows a finished synthetic division. ${form(r, "What are the quotient and the remainder?", "Which quotient and which remainder does it show?")}`, t(T(q), R), [[t(T([...q, 0]), R), `The quotient has the degree ${n - 1}, one less than the polynomial.`], [t(T(q.slice(0, -1)), q[n - 1]), "Only the last number of the row is the remainder."], [t(T(q), -R), "The remainder keeps its sign."], [T(s).replace(/$/, ", remainder 0"), "The last number of the row is the remainder."], [t(T(q.map((v, i) => (i === 1 ? -v : v))), R), `Check the sign of the term with ${up(n - 2)}.`]], `The last row has the numbers of the quotient, which begins with ${up(n - 1)}. Its last number, ${sZ(R)}, is the remainder.`, { pic: synT(p, c) });
  }),
  retry((r, l) => {
    const c = z(r, 1, 6), q = [int(r, 1, 4), z(r, 1, 9), z(r, 1, 9)], p = mu(q, [1, -c]), w = syn(p, -c).slice(0, -1); if (p.slice(1).some((v) => !v)) return undefined;
    return Q(r, l, `Use synthetic division. ${dq(r, B(p), fa(c))}`, T(q), [[T(w), `${fa(c)} is 0 at x = ${sZ(c)}. So ${sZ(c)} stands on the left, not ${sZ(-c)}.`], [T([...q, 0]), "The quotient has the degree 2, one less than the polynomial."], [T(p.slice(0, 3).map((v, i) => (i ? v - q[i - 1] * c : v))), "Add the numbers in each column, do not subtract them."]], `Write ${sZ(c)} on the left and ${p.map(sZ).join(", ")} in the first row. The last row is ${syn(p, c).map(sZ).join(", ")}.`, [...flips(q).slice(1), ...near(q, r)]);
  }),
  retry((r, l) => {
    const c = z(r, 1, 4), a = int(r, 1, 3), b = pick(r, [0, z(r, 1, 9)]), p = [a, 0, b, 0, 0], s0 = syn(p, c), R = pick(r, [0, z(r, 1, 9)]), e = R - s0[4], P0 = [a, 0, b, 0, e], q = s0.slice(0, 4), k = (v: Pl) => T(v); if (!e || q.some((v) => !v) || abs(e) > 400) return undefined;
    return Q(r, l, `Use synthetic division. ${form(r, `What is the quotient of ${nb(`${B(P0)} ÷ ${fa(c)}`)}${R ? ", without the remainder" : ""}?`, `Divide ${nb(`${B(P0)} ÷ ${fa(c)}`)}. What is the quotient${R ? ", without the remainder" : ""}?`)}`, k(q), [[k(syn(P0.filter((v) => v), c).slice(0, -1)), "Write a 0 for every missing term."], [k(syn(P0, -c).slice(0, -1)), `${fa(c)} is 0 at x = ${sZ(c)}. So ${sZ(c)} stands on the left.`], [k([...q, 0]), "The quotient has the degree 3, one less than the polynomial."], [k([a, 0, b, 0]), "The products are not added. Work from column to column."]], `The first row is ${P0.map(sZ).join(", ")}, with a 0 for each missing term. The last row is ${syn(P0, c).map(sZ).join(", ")}.`, [...flips(q).slice(1), ...near(q, r)]);
  }),
  retry((r, l) => {
    const c = z(r, 2, 7), p = rp(r, 3, 12, 4, 0), s = syn(p, c); if (abs(p[0]) < 2 && half(r) || s.some((v) => !v || abs(v) > 300)) return undefined;
    return N(r, l, `In this synthetic division, the number on the left and the second row are missing. ${form(r, "Which number stands on the left?", "What is the number on the left?")}`, c, [[-c, WR], [s[1] - p[1], `That is the first number of the second row. Divide it by ${sZ(p[0])}.`], [s[1], "That is a number of the last row. What was added to get it?"], [s[1] + p[1], `Subtract: ${nb(`${sZ(s[1])} ${M} ${pZ(p[1])}`)}.`], [p[0], "That is the first number of both rows."]], `In the second column, ${nb(`${sZ(s[1])} ${M} ${pZ(p[1])} = ${sZ(s[1] - p[1])}`)} was added. That is ${sZ(p[0])} times the number on the left, so it is ${nb(`${sZ(s[1] - p[1])} ÷ ${pZ(p[0])} = ${sZ(c)}`)}.`, { int: true, pic: synT(p, c, ["c", "1,1", "1,2", "1,3"]) });
  }),
];

// ======================= 3.4.3 evaluate polynomials using synthetic division =======================
const evs: Gen[] = [
  retry((r, l) => {
    const c = z(r, 2, 6), p = rp(r, 3, 9, 4, 0.2), A = ev(p, c), s = syn(p, c); if (!A || abs(A) > 600) return undefined;
    return N(r, l, `${F(T(p))}. ${form(r, `Use synthetic division to find f(${sZ(c)}).`, `What is f(${sZ(c)})? Use synthetic division.`)}`, A, [[ev(p, -c), `That is f(${sZ(-c)}). Write ${sZ(c)} on the left.`], [s[2], "That is the number before the last one. The last one is the value."], [-A, WR], [s[2] * c, `Add the last number, ${sZ(p[3])}, too.`], [trimQ(p, c), "Write a 0 for a missing term."]], `The last row is ${s.map(sZ).join(", ")}. Its last number is the remainder, and that is f(${sZ(c)}).`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 6), p = rp(r, pick(r, [3, 4]), 9, 4, 0.1), s = syn(p, c), A = s[s.length - 1], o = [...new Set([s[s.length - 2], p[p.length - 1], s[0], -A, A + c, s[s.length - 2] * c])]; if (!A || abs(A) > 400) return undefined;
    return Q(r, l, `The picture shows a synthetic division of f(x). ${form(r, `What is f(${sZ(c)})?`, `Find f(${sZ(c)}).`)}`, sZ(A), o.map((v, i): [string, string] => [sZ(v), i === 1 ? "That is f(0), the last number of the polynomial." : v === -A ? WR : "Only the last number of the last row is the remainder."]), `When you divide f(x) by ${fa(c)}, the remainder is f(${sZ(c)}). It is the last number of the last row.`, [], { pic: synT(p, c) });
  }),
  retry((r, l) => {
    const c = sg(r), n = int(r, 20, 99), m = int(r, 5, n - 3), a = int(r, 1, 5), b = z(r, 2, 9), k = z(r, 1, 12), A = a * c ** n + b * c ** m + k; if (!A || n % 2 === m % 2 && half(r)) return undefined;
    return N(r, l, `You divide ${nb(`${sum([[a, up(n)], [b, up(m)], [k, ""]])}`)} by ${fa(c)}. ${form(r, "What is the remainder?", "Which remainder do you get?")}`, A, [[a * (-c) ** n + b * (-c) ** m + k, `The divisor ${fa(c)} is 0 at x = ${sZ(c)}.`], [a + b + k, c < 0 ? `${nb(`(${M}1)`)} with an odd exponent is ${M}1.` : TY], [k, "That is only the last number."], [a * c ** n + b * c ** m, `Add the last number, ${sZ(k)}, too.`], [-A, WR], [a - b + k, "Look at which exponents are even and which are odd."]], `The remainder is the value at x = ${sZ(c)}. ${c < 0 ? `An even power of ${M}1 is 1, an odd one is ${M}1: ` : "Every power of 1 is 1: "}${nb(`${sZ(a * c ** n)} ${pm(b * c ** m)} ${pm(k)} = ${sZ(A)}`)}.`);
  }),
  retry((r, l) => {
    const c = z(r, 2, 4), p = [pick(r, [1, 2, -1, 3]), 0, z(r, 1, 9), pick(r, [0, z(r, 1, 9)]), z(r, 1, 20)], A = ev(p, c), s = syn(p, c); if (abs(A) > 900 || !A) return undefined;
    return N(r, l, `${F(T(p))}. ${form(r, `Use synthetic division to find f(${sZ(c)}).`, `What is f(${sZ(c)})? Use synthetic division.`)}`, A, [[trimQ(p, c), "Write a 0 for every missing term."], [ev(p, -c), `That is f(${sZ(-c)}). Write ${sZ(c)} on the left.`], [s[3], "That is the number before the last one."], [-A, WR], [A - p[4], `Add the last number, ${sZ(p[4])}, too.`]], `The first row is ${p.map(sZ).join(", ")}. The last row is ${s.map(sZ).join(", ")}, and its last number is f(${sZ(c)}).`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 4), a = int(r, 1, 3), k = z(r, 1, 9), e = z(r, 1, 15), w = half(r), b = z(r, 1, 9), p = w ? [a, k, b, e] : [a, b, k, e], R = ev(p, c), t = w ? sum([[a, "x³"], [1, "kx²"], [b, "x"], [e, ""]]) : sum([[a, "x³"], [b, "x²"], [1, "kx"], [e, ""]]), u = w ? c * c : c, rest = R - k * u; if (abs(R) > 200) return undefined;
    return N(r, l, `When you divide ${nb(t)} by ${fa(c)}, the remainder is ${sZ(R)}. ${form(r, "What is k?", "Find k.")}`, k, [[-k, WR], [k * u, `That is ${u === 1 ? "k" : nb(`${sZ(u)}k`)}. ${u === 1 ? "Look at the sign." : `Divide it by ${sZ(u)}.`}`], [(R - ev(w ? [a, 0, b, e] : [a, b, 0, e], -c)) / (w ? c * c : -c), `Put x = ${sZ(c)} in, not x = ${sZ(-c)}.`], [-rest / u, `The value of the polynomial must be ${sZ(R)}, not 0.`], [R, "That is the remainder."]], `Put x = ${sZ(c)} in. The value must be ${sZ(R)}: ${nb(`${sZ(rest)} ${pm(u, "k")} = ${sZ(R)}`)}. So k = ${sZ(k)}.`, { int: true });
  }),
  retry((r, l) => {
    const d = pick(r, [2, 2, 3]), n = pick(r, [1, -1, d === 2 ? 3 : 2, d === 2 ? -3 : -2]), c = n / d, p = [d * int(r, 1, 4), z(r, 1, 9), z(r, 1, 9), z(r, 1, 9)], A = ev(p, c); if (!A || isI(A) && half(r)) return undefined; const s = syn(p, c);
    return N(r, l, `${F(T(p))}. ${form(r, `What is f(${imp(c)})?`, `Use synthetic division to find f(${imp(c)}).`)}`, A, [[ev(p, -c), `That is f(${imp(-c)}). Look at the sign.`], [s[2], "That is the number before the last one in the last row."], [A - p[3], `Add the last number, ${sZ(p[3])}, too.`], [-A, WR], [ev(p, n), `That is f(${sZ(n)}). The number on the left is ${imp(c)}.`]], `Write ${imp(c)} on the left. The last row is ${s.map((v) => imp(v)).join(", ")}, and its last number is f(${imp(c)}).`);
  }),
];
export const QA = { pv, dr, as, mp, cu, qp, bt1, ptr, pb, bt2, ldv, sdv, evs };
