// Algebra 2 Topic 5, Lessons 5.5 and 5.6: operations with functions, composition, inverse relations and functions (Common Core F-BF.A.1,
// F-BF.B.4). New after Algebra 1: quotients and their domains, f(g(x)) as an equation and as a value, inverses of quadratic, cubic,
// radical and rational functions, the line y = x, and two functions in one graph or table.
import { int, pick, type Rnd, shuffled } from "../gk";
import { add, B, ev, F, mu, near, type Pl, pq, Q, sc, sub, T, WR } from "./poly03";
import { N, P, sg, tl as tq, xh } from "./quad02";
import { fr, rg as branch } from "./rat04";
import { mono, sol, tab2, two, V } from "./rad05";
import { abs, BR, dec, form, G, type Gen, type Gr, graph, half, imp, INF, isI, iv, M, nb, type NC, path, pm, REAL, retry, sZ, type TC, two2, u, usd, X, type XY, z } from "./shared";

/** outer(inner(x)) */
export const comp = (o: Pl, i: Pl): Pl => o.reduce<Pl>((s, c) => add(mu(s, i), [c]), [0]);
const fn = (n: string, p: Pl, v = "x") => nb(`${n}(${v}) = ${T(p, v)}`), fg = (f: Pl, g: Pl) => `${fn("f", f)} and ${fn("g", g)}`;
const wh = (r: Rnd, e: string) => form(r, `What is ${e}?`, `Find ${e}.`);
/** the outer rule with the inner one put in: "2(x + 3)² − 5" */
export const put = (o: Pl, i: string) => { const n = o.length - 1, t = o.map((c, k): [number, string] => [c, n - k === 0 ? "" : `(${i})${n - k > 1 ? "²" : ""}`]).filter(([c]) => c); return nb(t.map(([c, s], k) => (k ? ` ${c < 0 ? M : "+"} ` : c < 0 ? M : "") + (s ? `${abs(c) === 1 ? "" : isI(c) ? sZ(abs(c)) : `(${imp(abs(c))})`}${s}` : imp(abs(c)))).join("")); };
/** "add 3" or "subtract 3"; `off` takes the step back */
const on = (n: number) => `${n < 0 ? "subtract" : "add"} ${sZ(abs(n))}`, off = (n: number) => on(-n);
const Up = (t: string) => t[0].toUpperCase() + t.slice(1);
const ORDER = "Begin with the function inside of the parentheses.";

// ======================= 5.5.1 add, subtract, multiply and divide functions =======================
const fo: Gen[] = [
  retry((r, l) => {
    const q = pick(r, [1, 1, 2, 3]), rad = `√${q === 1 ? "x" : `(${q}x)`}`, a = z(r, 1, 9), b = z(r, 1, 9), c = z(r, 1, 9), d = z(r, 1, 9), k = sg(r), S = (m: number, n: number) => { const t = (v: number, s: string, i: number) => (v ? `${i ? ` ${v < 0 ? M : "+"} ` : v < 0 ? M : ""}${abs(v) === 1 ? "" : abs(v)}${s}` : ""); return nb(t(m, rad, 0) + t(n, "x", m ? 1 : 0)); }, A = a + k * c, E = b + k * d; if (!A || !E || A + E === 0) return undefined;
    return V(r, l, `f(x) = ${S(a, b)} and g(x) = ${S(c, d)}. ${wh(r, `(f ${k < 0 ? M : "+"} g)(x)`)}`, S(A, E), [[k < 0 ? S(A, b + d || 1) : S(A, b - d || 1), k < 0 ? `The minus sign belongs to both terms of g.` : "Look at the signs of the terms with x."], [nb(`${sZ(A + E)}${rad}`), `${rad} and x are different. Only equal terms can be put together.`], [S(-A, -E), k < 0 ? "That is g − f. Look at the order." : "Look at the signs."], [S(E, A), "Put together equal terms: root with root, and x with x."]], `Put together equal terms. ${rad}: ${nb(`${sZ(a)} ${k < 0 ? M : "+"} ${pq(c)} = ${sZ(A)}`)}. x: ${nb(`${sZ(b)} ${k < 0 ? M : "+"} ${pq(d)} = ${sZ(E)}`)}.`);
  }),
  retry((r, l) => {
    const f: Pl = [pick(r, [1, 2, 3, -1]), z(r, 1, 6), z(r, 1, 12)], g: Pl = [z(r, 1, 5), z(r, 1, 9)], x = z(r, 1, 6), a = ev(f, x), b = ev(g, x), A = a / b; if (!a || !b || abs(a) === abs(b) || abs(b) > 30 || a % b !== 0 && half(r) || abs(b) === 1) return undefined;
    return N(r, l, `${fg(f, g)}. ${wh(r, `(f/g)(${sZ(x)})`)}`, A, [[a * b, "That is the product. Here you divide."], [b / a, "That is upside down: f stands above the line."], [-A, WR], [a - b, "That is the difference. Here you divide."], [ev(f, -x) / b, `Look at the sign: put in ${sZ(x)}.`]].filter(([v]) => Number.isFinite(v as number)) as NC, `${nb(`f(${sZ(x)}) = ${sZ(a)}`)} and ${nb(`g(${sZ(x)}) = ${sZ(b)}`)}. So the value is ${nb(`${sZ(a)} ÷ ${pq(b)} = ${imp(A)}`)}.`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 9), q = z(r, 1, 9), a = pick(r, [1, 1, 2, 3]), g: Pl = [1, -p], h: Pl = [a, -q], f = mu(g, h); if (p === q || p === -q && a === 1) return undefined; const t = (e: Pl, n: number) => nb(`${T(e)}, x ≠ ${sZ(n)}`);
    return P(r, l, `${fg(f, g)}. ${wh(r, "(f/g)(x)")} ${form(r, "Which number can x not be?", "Also say which number x cannot be.")}`, t(h, p), [[t(h, -p), `The denominator is ${T(g)}. It is 0 at x = ${sZ(p)}.`], [t([a, q], p), "Look at the signs when you factor."], [t(h, a === 1 ? q : 0), `The denominator of f/g is g(x). So x cannot be the number where g(x) is 0.`], [t([a, q], -p), "Look at the signs when you factor, and at the zero of g."]], `${nb(`f(x) = ${B(g)}${B(h)}`)}, so ${B(g)} cancels. But g(x) was the denominator: it is 0 at x = ${sZ(p)}, and this number stays left out.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 9), b = z(r, 1, 9), c = pick(r, [1, 1, 2, 3]), m = a + c * b, k = a * b, S = (x: number, s: number, n: number) => nb(`${x === 1 ? "" : x}x${s ? ` ${s < 0 ? M : "+"} ${abs(s) === 1 ? "" : abs(s)}√x` : ""} ${pm(n)}`), e = (v: number, w = 1) => nb(`${w === 1 ? "" : w}√x ${pm(v)}`); if (a === b && c === 1) return undefined; // (c√x + a)(√x + b)
    return V(r, l, `f(x) = ${e(a, c)} and g(x) = ${e(b)}. ${wh(r, "(f · g)(x)")}`, S(c, m, k), [[S(c, 0, k), "Multiply each term by each term. The terms in the middle count, too."], [nb(`${c === 1 ? "" : c}x² ${m ? `${m < 0 ? M : "+"} ${abs(m) === 1 ? "" : abs(m)}√x ` : ""}${pm(k)}`), `${nb("√x × √x = x")}, not x².`], [S(c, m, a + b || 1), `Multiply the last numbers: ${nb(`${sZ(a)} ${X} ${pq(b)}`)}.`], [S(c, -m || 2, k), "Look at the signs of the terms with the root."], [S(c, a * c + b === m ? m + 2 : a * c + b, k), "Look at which numbers multiply each other."]], `${nb(`${c === 1 ? "" : c}√x ${X} √x = ${c === 1 ? "" : c}x`)}. In the middle: ${nb(`${sZ(c * b)} ${pm(a)} = ${sZ(m)}`)} times √x. At the end: ${nb(`${sZ(a)} ${X} ${pq(b)} = ${sZ(k)}`)}.`);
  }),
  retry((r, l) => {
    const h = z(r, 1, 9), c = z(r, 1, 9), sw = half(r), R = nb(`√(${T([1, -h])})`), L1 = nb(T([1, -c])); if (c <= h) return undefined; const two1 = (o: boolean, p = c) => nb(`${iv(h, o, p, true)} or ${iv(p, true, INF, true)}`), q = form(r, "What is the domain of f/g?", "Which x can you put into (f/g)(x)?");
    return sw ? P(r, l, `f(x) = ${L1} and g(x) = ${R}. ${q}`, iv(h, true, INF, true), [[iv(h, false, INF, true), `At x = ${sZ(h)}, g(x) is 0, and you cannot divide by 0.`], [two1(true), `f(x) may be 0. Only g(x) stands in the denominator.`], [REAL, `The number under the root cannot be negative.`], [two2(h, true, h, true), "The number under the root cannot be negative."]], `The root needs ${nb(`x ≥ ${sZ(h)}`)}. And g(x) is the denominator, so it must not be 0: x = ${sZ(h)} is left out, too.`)
      : P(r, l, `f(x) = ${R} and g(x) = ${L1}. ${q}`, two1(false), [[iv(h, false, INF, true), `At x = ${sZ(c)}, g(x) is 0, and you cannot divide by 0.`], [two1(true), `f(x) may be 0. Only g(x) stands in the denominator.`], [two2(c, true, c, true), "The number under the root cannot be negative."], [iv(c, true, INF, true), `Between ${sZ(h)} and ${sZ(c)}, both conditions are true, too.`]], `The root needs ${nb(`x ≥ ${sZ(h)}`)}. And g(x) is the denominator, so x = ${sZ(c)} is left out.`);
  }),
  retry((r, l) => {
    const m: Pl = [int(r, 2, 9), 10 * int(r, 3, 12)], p: Pl = [1, int(r, 8, 25)], k = int(r, 2, 10), a = ev(m, k), b = ev(p, k), R = mu(m, p), W = half(r), d = (v: number) => usd(v), [w, one, per] = pick(r, [["a climbing gym", "members", "member"], ["a swim club", "members", "member"], ["a book club", "members", "member"], ["a dance studio", "students", "student"]]), th = (v: number) => `${sZ(v)} ${v === 1 ? "week" : "weeks"}`;
    return N(r, l, W ? `x weeks after its opening, ${w} has ${nb(`m(x) = ${T(m)}`)} ${one} and takes in ${nb(`R(x) = ${T(R)}`)} dollars in this week. ${form(r, `What is (R/m)(${k}), the income for each ${per} after ${th(k)}?`, `How many dollars does it take in for each ${per} after ${th(k)}? Work out (R/m)(${k}).`)}` : `x weeks after its opening, ${w} has ${nb(`m(x) = ${T(m)}`)} ${one}. Each one pays ${nb(`p(x) = ${T(p)}`)} dollars in this week. ${form(r, `What is (m · p)(${k}), the income after ${th(k)}?`, `What is the income after ${th(k)}? Work out (m · p)(${k}).`)}`, W ? b : a * b, W ? [[a, `That is m(${k}), the number of ${one}.`], [p[1], `That is the income for each ${per} at the beginning. Put in x = ${k}.`], [b + k, `Put in x = ${k} only once for each x.`], [b + 2, "Work out the quotient once more."]] : [[a + b, "The income is a product, not a sum."], [ev(m, 0) * b, `The number of ${one} grows, too.`], [a * p[1], `The price for each ${per} grows, too.`], [ev(m, 0) * p[1], `That is the income at the beginning. Put in x = ${k}.`]], W ? `${nb(`m(${k}) = ${sZ(a)}`)} and ${nb(`R(${k}) = ${sZ(a * b)}`)}. ${nb(`${sZ(a * b)} ÷ ${sZ(a)} = ${b}`)}.` : `${nb(`m(${k}) = ${sZ(a)}`)} and ${nb(`p(${k}) = ${b}`)}. ${nb(`${sZ(a)} ${X} ${b} = ${sZ(a * b)}`)}.`, { f: d, below: false });
  }),
];

// ======================= 5.5.2 and 5.5.3 composition: find an equation =======================
const big = (p: Pl, m = 200) => p.some((c) => abs(c) > m);
/** f(g(x)) or g(f(x)) as a text question; `o` outer, `i` inner */
const cQ = (r: Rnd, l: Parameters<Gen>[1], q: string, o: Pl, i: Pl, names: [string, string], more: TC = []) => {
  const A = comp(o, i), w: TC = [[T(comp(i, o)), `That is ${names[1]}(${names[0]}(x)). ${ORDER}`], [T(mu(o, i)), "That is the product. Here one function goes into the other one."], ...more]; if (big(A, 400) || A.length < 2) return undefined;
  return Q(r, l, q, T(A), w, `Put ${T(i)} in for x in ${names[0]}(x): ${put(o, T(i))}. This gives ${T(A)}.`, near(A, r));
};
const c1: Gen[] = [
  retry((r, l) => {
    const f: Pl = [z(r, 2, 7), z(r, 1, 9)], g: Pl = [1, pick(r, [0, 0, 1, 2, -1, -2, 3, -3]), z(r, 1, 9)];
    return cQ(r, l, `${fg(f, g)}. ${wh(r, "f(g(x))")}`, f, g, ["f", "g"], [[T(add(sc(f[0], g.slice(0, -1).concat(0)), [g[2] + f[1]])), `The ${sZ(f[0])} multiplies every term of g(x), also ${sZ(g[2])}.`]]);
  }),
  retry((r, l) => {
    const f: Pl = [1, 0, z(r, 1, 12)], g: Pl = [1, z(r, 1, 9)], n = half(r), [a, b] = n ? ["f", "g"] : ["g", "f"], q = n ? fg(f, g) : `${fn("f", g)} and ${fn("g", f)}`;
    return cQ(r, l, `${q}. ${wh(r, `${a}(${b}(x))`)}`, f, g, [a, b], [[T([1, 0, g[1] ** 2 + f[2]]), `${nb(`${xh(-g[1])}²`)} has a middle term: ${nb(`${sZ(2 * g[1])}x`)}.`], [T([1, 2 * g[1], g[1] ** 2]), `The ${sZ(f[2])} at the end counts, too.`]]);
  }),
  retry((r, l) => {
    const f: Pl = [1, z(r, 1, 6), z(r, 1, 9)], g: Pl = [pick(r, [2, 3, 4, -1, -2, -3]), z(r, 1, 6)];
    return cQ(r, l, `${fg(f, g)}. ${wh(r, "f(g(x))")}`, f, g, ["f", "g"], [[T(add(mu([g[0], 0], [1, 0]), [2 * g[0] * g[1] + f[1] * g[0], g[1] ** 2 + f[1] * g[1] + f[2]])), `Square ${sZ(g[0])}, too: ${nb(`${pq(g[0])}² = ${g[0] ** 2}`)}.`], [T(add([g[0] ** 2, 0, g[1] ** 2], sc(f[1], g), [f[2]])), `A square of a sum has a middle term: ${nb(`2 ${X} ${pq(g[0])} ${X} ${pq(g[1])} = ${sZ(2 * g[0] * g[1])}`)}.`], [T(add(mu(g, g), [f[1], f[2]])), `Put g(x) in for both x, also in ${nb(`${T([f[1], 0])}`)}.`]]);
  }),
  retry((r, l) => {
    const h = z(r, 1, 9), k = z(r, 1, 12), a = pick(r, [1, 2, 3, -1, -2]), b = z(r, 1, 6), g: Pl = [1, h], f: Pl = half(r) ? [a, 0, k] : [1, b, k], c = (p: Pl) => put(p, T(g)), A = T(f);
    return Q(r, l, `${nb(`h(x) = ${c(f)}`)} is the same as f(g(x)) with ${fn("g", g)}. ${form(r, "What is f(x)?", "Which function is f?")}`, A, [[T(g), "That is g(x), the inner function."], [T(f.map((v, i) => (i === f.length - 1 ? -v : v))), "Look at the sign of the last number."], [T([...f.slice(0, -1), k + h]), `The ${sZ(h)} belongs to the inner function.`], [T(comp(f, g)), `Replace ${nb(`(${T(g)})`)} by x. Do not multiply out.`]], `The inner function ${nb(`(${T(g)})`)} is what you put in. Write x for it: ${A}.`, near(f, r));
  }),
  retry((r, l) => {
    const f: Pl = [1, pick(r, [0, 0, 1, 2, -1, -2, 3]), z(r, 1, 9)], g: Pl = [pick(r, [2, 3, -1, -2, 1]), z(r, 1, 6)], a = comp(f, g), b = comp(g, f), A = sub(a, b); if (A.length < 2 || big(A) || big(a)) return undefined;
    return Q(r, l, `${fg(f, g)}. ${wh(r, nb(`f(g(x)) ${M} g(f(x))`))}`, T(A), [[T(sc(-1, A)), "That is the difference in the other order."], [T(add(a, b)), "That is the sum. Here you subtract."], [T(a), "That is only f(g(x)). Subtract g(f(x))."], [T(add(a, sc(-1, [...b.slice(0, -1), -b[b.length - 1]]))), "The minus sign belongs to every term of g(f(x))."]], `${nb(`f(g(x)) = ${T(a)}`)} and ${nb(`g(f(x)) = ${T(b)}`)}. Subtract all terms.`, near(A, r));
  }),
  retry((r, l) => {
    const s = int(r, 2, 6), c = 10 * int(r, 3, 9), m = pick(r, [1, 2, 3]), p: Pl = [-m, 10 * int(r, 2, 5)], I: Pl = [-s, s * c, 0], A = comp(I, p), who = pick(r, ["A theater sells concert seats", "A shop sells T-shirts", "A museum sells guided tours", "A harbor office sells boat trips"]), pt = nb(`${p[1]} ${M} ${m === 1 ? "" : m}x`); if (c * 0.9 < p[1] || abs(A[0]) > 30) return undefined; // income at price p: p · s(c − p)
    return Q(r, l, `${who}. At a price of p dollars, the income is ${fn("I", I, "p")} dollars. After x price cuts, the price is ${nb(`p(x) = ${pt}`)} dollars. ${form(r, "Which function gives the income after x price cuts?", "What is I(p(x)), the income after x price cuts?")}`, T(A), [[T(mu(I, p)), "That is a product. Put the price p(x) in for p."], [T(add(sc(-s, [m * m, 0, p[1] ** 2]), sc(s * c, p))), `${nb(`(${pt})²`)} has a middle term.`], [T(comp(p, I)), "The price goes into the income, not the income into the price."], [T(add(sc(s, mu(p, p)), sc(s * c, p))), `The minus sign in front of ${s}p² stays.`]], `Put ${pt} in for p: ${put(I, pt)}. This gives ${T(A)}.`, near(A, r));
  }),
];
const PC = [10, 20, 25, 30, 40, 50];
const c2: Gen[] = [
  retry((r, l) => { const f: Pl = [z(r, 2, 9), z(r, 1, 12)], g: Pl = [z(r, 2, 9), z(r, 1, 12)]; return f[0] === g[0] && f[1] === g[1] ? undefined : cQ(r, l, `${fg(f, g)}. ${wh(r, "f(g(x))")}`, f, g, ["f", "g"], [[T([f[0] * g[0], g[1] + f[1]]), `The ${sZ(f[0])} multiplies ${sZ(g[1])}, too.`], [T(add(f, g)), "That is the sum of the two functions."]]); }),
  retry((r, l) => {
    const k = pick(r, [2, 3, 4, 5]), c = k * z(r, 1, 4), g: Pl = [1 / k, z(r, 1, 9)], f: Pl = [k * z(r, 1, 5), c], A = comp(g, f); if (f[1] === 0) return undefined;
    return Q(r, l, `${fg(f, g)}. ${wh(r, "g(f(x))")}`, T(A), [[T(comp(f, g)), `That is f(g(x)). ${ORDER}`], [T([A[0], f[1] + g[1]]), `${imp(1 / k)} multiplies ${sZ(f[1])}, too.`], [T([f[0], A[1]]), `${imp(1 / k)} multiplies ${T([f[0], 0])}, too.`], [T(add(f, g)), "That is the sum of the two functions."]], `Put ${T(f)} in for x in g(x): ${put(g, T(f))}. This gives ${T(A)}.`, near(A, r));
  }),
  retry((r, l) => {
    const f: Pl = [z(r, 2, 8), z(r, 1, 9)], A = comp(f, f);
    return Q(r, l, `${fn("f", f)}. ${wh(r, "f(f(x))")}`, T(A), [[T([f[0] ** 2, 2 * f[1]]), `The ${sZ(f[0])} multiplies ${sZ(f[1])}, too.`], [T(sc(2, f)), "f(f(x)) is not 2 times f(x). Put f(x) in for x."], [T(mu(f, f)), "That is f(x) times f(x). Put f(x) in for x."], [T([2 * f[0], A[1]]), `${nb(`${pq(f[0])} ${X} ${pq(f[0])} = ${f[0] ** 2}`)}.`], [T([A[0], f[1] ** 2 + f[1]]), `The ${sZ(f[0])} multiplies ${sZ(f[1])}.`]], `Put ${T(f)} in for x: ${put(f, T(f))}. This gives ${T(A)}.`, near(A, r));
  }),
  retry((r, l) => {
    const p = pick(r, PC), c = 5 * int(r, 1, 6), a = 1 - p / 100, first = half(r), S = (m: number, b: number) => nb(`${dec(m)}x ${b < 0 ? M : "+"} ${dec(abs(b))}`), t = pick(r, ["a jacket", "a bike helmet", "a pair of shoes", "a backpack", "a tent"]), cb = a * c, half2 = (v: number) => Math.round(v * 100) / 100; if (!isI(half2(cb))) return undefined;
    return P(r, l, `${t[0].toUpperCase()}${t.slice(1)} costs x dollars. ${first ? `First you use a coupon for $${c} off. Then the new price falls by ${p}%.` : `First its price falls by ${p}%. Then you use a coupon for $${c} off.`} ${form(r, "Which expression gives the price at the end?", "What do you pay at the end, in dollars?")}`, first ? S(a, -half2(cb)) : S(a, -c), [[first ? S(a, -c) : S(a, -half2(cb)), first ? `The ${p}% belong to the new price, so the coupon counts less: ${nb(`${dec(a)} ${X} ${c} = ${dec(half2(cb))}`)}.` : "The coupon comes at the end. So it takes away all of its dollars."], [S(p / 100, -c), `You pay ${100 - p}% of the price, not ${p}%.`], [first ? S(a, half2(cb)) : S(a, c), "A coupon makes the price lower, not higher."], [S(p / 100, -half2((p / 100) * c)), `You pay ${100 - p}% of the price, not ${p}%.`]], first ? `After the coupon, the price is ${nb(`x ${M} ${c}`)}. Then you pay ${100 - p}% of it: ${nb(`${dec(a)}(x ${M} ${c}) = ${S(a, -half2(cb))}`)}.` : `After the first step, the price is ${dec(a)}x. Then the coupon takes $${c} away: ${S(a, -c)}.`);
  }),
  retry((r, l) => {
    const f: Pl = [z(r, 2, 6), z(r, 1, 9)], g: Pl = [z(r, 1, 6), z(r, 1, 9)], A = comp(f, g); if (g[0] === 1 && half(r) || A[1] === 0) return undefined;
    return Q(r, l, `${fn("f", f)} and ${nb(`f(g(x)) = ${T(A)}`)}. ${form(r, "What is g(x)?", "Which function is g?")}`, T(g), [[T(sub(A, f)), "Do not subtract f(x). g(x) stands in the place of x in f."], [T([g[0], A[1] - f[1]]), `Divide both terms by ${sZ(f[0])}.`], [T([A[0], A[1] - f[1]]), `Divide by ${sZ(f[0])}, too.`], [T([g[0], -g[1]]), "Look at the sign of the last number."], [isI(A[1] / f[0]) ? T([g[0], A[1] / f[0]]) : "", `First bring ${sZ(f[1])} to the other side.`]], `${nb(`f(g(x)) = ${T([f[0], 0], "x").replace("x", "")}g(x) ${pm(f[1])}`)}. So ${nb(`${T([f[0], 0], "x").replace("x", "")}g(x) = ${T([A[0], A[1] - f[1]])}`)}. Divide by ${sZ(f[0])}.`, near(g, r));
  }),
  retry((r, l) => {
    const [f, g, h] = [0, 1, 2].map((): Pl => [pick(r, [1, 2, 3, -1, -2, 4]), z(r, 1, 7)]), A = comp(f, comp(g, h)); if (new Set([f, g, h].map(String)).size < 3 || big(A, 120)) return undefined;
    return Q(r, l, `${fn("f", f)}, ${fn("g", g)} and ${fn("h", h)}. ${wh(r, "f(g(h(x)))")}`, T(A), [[T(comp(h, comp(g, f))), `That is h(g(f(x))). ${ORDER}`], [T(comp(f, g)), "h is missing. Begin with h(x)."], [T(comp(f, comp(h, g))), "The order is h first, then g, then f."], [T(comp(g, h)), "That is only g(h(x)). Put it into f."]], `${nb(`g(h(x)) = ${put(g, T(h))} = ${T(comp(g, h))}`)}. Put this into f: ${nb(`${put(f, T(comp(g, h)))} = ${T(A)}`)}.`, near(A, r));
  }),
];

// ======================= 5.5.4 and 5.5.5 composition: find a value =======================
const LEN = () => u(["centimeters", "meters"], ["inches", "feet"]);
/** two straight lines in one picture, each with two marked points */
const linesP = (r: Rnd): { f: Pl; g: Pl } | undefined => { const m = () => pick(r, [1, 2, -1, -2, 0.5, -0.5]), f: Pl = [m(), z(r, 0, 3)], g: Pl = [m(), z(r, 0, 3)]; return f[0] === g[0] ? undefined : { f, g }; };
const ptsOf = (p: Pl): XY[] => { const l = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((x): XY => [x, ev(p, x)]).filter(([, y]) => isI(y) && abs(y) <= 4); return l.length < 3 ? l : [l[0], l[l.length - 1]]; };
const c3: Gen[] = [
  retry((r, l) => {
    const f: Pl = [z(r, 2, 9), z(r, 1, 12)], g: Pl = [z(r, 2, 9), z(r, 1, 12)], x = z(r, 1, 9), i = ev(g, x), A = ev(f, i); if (abs(A) > 400 || !i || i === x) return undefined;
    return N(r, l, `${fg(f, g)}. ${wh(r, `f(g(${sZ(x)}))`)}`, A, [[ev(g, ev(f, x)), `That is g(f(${sZ(x)})). ${ORDER}`], [ev(f, x) * i, "That is the product of the two values. Put g(x) into f."], [i, `That is only g(${sZ(x)}). Put it into f.`], [ev(f, x) + i, "That is the sum of the two values. Put g(x) into f."], [f[0] * i, `The ${sZ(f[1])} at the end of f counts, too.`]], `First ${nb(`g(${sZ(x)}) = ${sZ(i)}`)}. Then ${nb(`f(${sZ(i)}) = ${sZ(A)}`)}.`);
  }),
  retry((r, l) => {
    const x0 = int(r, -4, 0), xs = [0, 1, 2, 3, 4, 5].map((k) => x0 + k), f: Pl = [z(r, 1, 3), z(r, 0, 6)], g: Pl = [pick(r, [1, -1, 1, -1, 2, -2]), z(r, 0, 5)], x = pick(r, xs), i = ev(g, x); if (!xs.includes(i) || i === x || f.join() === g.join()) return undefined; const A = ev(f, i), fx = ev(f, x);
    return N(r, l, `The table belongs to f and g. ${wh(r, `f(g(${sZ(x)}))`)}`, A, [[i, `That is only g(${sZ(x)}). Now look up f(${sZ(i)}).`], [fx, `Look up f at ${sZ(i)}, not at ${sZ(x)}.`], [ev(g, fx), `That is g(f(${sZ(x)})). ${ORDER}`], [fx * i, "That is the product of the two values."], [fx + i, "That is the sum of the two values."]], `Begin inside: ${nb(`g(${sZ(x)}) = ${sZ(i)}`)}. Then look up ${nb(`f(${sZ(i)}) = ${sZ(A)}`)}.`, { pic: tab2(xs, xs.map((v) => ev(f, v)), xs.map((v) => ev(g, v))) });
  }),
  retry((r, l) => {
    const t = linesP(r); if (!t) return undefined; const { f, g } = t, x = int(r, -4, 4), i = ev(g, x), A = ev(f, i), fx = ev(f, x), p = ptsOf(f), q = ptsOf(g); if (!isI(i) || abs(i) > 4 || !isI(A) || abs(A) > 5 || i === x || p.length < 2 || q.length < 2 || A === i || fx === i) return undefined;
    return N(r, l, `${form(r, "The lines are f and g.", "You see the graphs of f and g.")} ${wh(r, `f(g(${sZ(x)}))`)}`, A, [[i, `That is only g(${sZ(x)}). Go on with f at x = ${sZ(i)}.`], [isI(fx) ? fx : A + 1, isI(fx) ? `That is f(${sZ(x)}). Begin with g.` : "Read the height once more."], [isI(ev(g, fx)) ? ev(g, fx) : A - 1, isI(ev(g, fx)) ? `That is g(f(${sZ(x)})). ${ORDER}` : "Read the height once more."], [-A, WR]], `At x = ${sZ(x)}, the line g has the height ${sZ(i)}. At x = ${sZ(i)}, the line f has the height ${sZ(A)}.`, { pic: two((v) => ev(f, v), (v) => ev(g, v), p, q), ok: (v) => abs(v) < 20 });
  }),
  retry((r, l) => {
    const f: Pl = [pick(r, [1 / 2, -1 / 2, 1 / 3, 2 / 3, 3 / 2, 1 / 4, 3 / 4, -2 / 3]), z(r, 1, 9)], g: Pl = [z(r, 2, 6), z(r, 1, 9)], x = z(r, 1, 12), sw = half(r), [o, i, a, b] = sw ? [g, f, "g", "f"] as const : [f, g, "f", "g"] as const, v = ev(i, x), A = ev(o, v); if (!isI(A * 12) || sw && !isI(x * f[0]) || !isI(A) && half(r) || abs(A) > 150) return undefined;
    return N(r, l, `${fg(f, g)}. ${wh(r, `${a}(${b}(${sZ(x)}))`)}`, A, [[ev(i, ev(o, x)), `That is ${b}(${a}(${sZ(x)})). ${ORDER}`], [v, `That is only ${b}(${sZ(x)}). Put it into ${a}.`], [o[0] * v, `The ${sZ(o[1])} at the end of ${a} counts, too.`], [-A, WR]], `First ${nb(`${b}(${sZ(x)}) = ${imp(v)}`)}. Then ${nb(`${a}(${imp(v)}) = ${imp(A)}`)}.`, { ok: (w) => isI(w * 12) });
  }),
  retry((r, l) => {
    const f: Pl = [z(r, 2, 6), z(r, 1, 12)], g: Pl = [z(r, 2, 6), z(r, 1, 9)], x = z(r, 1, 9), i = ev(g, x), R = ev(f, i), c = comp(f, g); if (abs(R) > 300 || !c[1]) return undefined;
    return N(r, l, `${fg(f, g)}. ${form(r, `For which x is f(g(x)) = ${sZ(R)}?`, `f(g(x)) = ${sZ(R)}. What is x?`)}`, x, [[i, `That is g(x). Now solve g(x) = ${sZ(i)}.`], [ev(c, R), `${sZ(R)} is the value of f(g(x)), not x.`], [(R - comp(g, f)[1]) / comp(g, f)[0], `That solves g(f(x)) = ${sZ(R)}. ${ORDER}`], [-x, WR], [(i + g[1]) / g[0], `Bring ${sZ(g[1])} to the other side with the other sign.`]], `${nb(`f(g(x)) = ${T(c)}`)}. So ${nb(`${T(c)} = ${sZ(R)}`)}, and x = ${sZ(x)}.`);
  }),
  retry((r, l) => {
    const f: Pl = [z(r, 2, 5), z(r, 1, 9)], g: Pl = [z(r, 2, 5), z(r, 1, 9)], x = z(r, 0, 6), a = ev(f, x), b = ev(g, a), A = ev(f, b), d = r() < 0.45, p = ev(f, ev(g, x)); if (f.join() === g.join() || abs(A) > 600 || p === b) return undefined;
    return d ? N(r, l, `${fg(f, g)}. ${wh(r, nb(`f(g(${sZ(x)})) ${M} g(f(${sZ(x)}))`))}`, p - b, [[b - p, "That is the difference in the other order."], [p + b, "That is the sum. Here you subtract."], [0, "f(g(x)) and g(f(x)) are not the same. The order matters."], [p, `That is only f(g(${sZ(x)})).`]], `${nb(`g(${sZ(x)}) = ${sZ(ev(g, x))}`)}, so ${nb(`f(g(${sZ(x)})) = ${sZ(p)}`)}. ${nb(`f(${sZ(x)}) = ${sZ(a)}`)}, so ${nb(`g(f(${sZ(x)})) = ${sZ(b)}`)}. ${nb(`${sZ(p)} ${M} ${pq(b)} = ${sZ(p - b)}`)}.`)
      : N(r, l, `${fg(f, g)}. ${wh(r, `f(g(f(${sZ(x)})))`)}`, A, [[b, `That is g(f(${sZ(x)})). Use f once more.`], [p, `That is only f(g(${sZ(x)})). There are three steps, and the first one is f.`], [a, `That is only f(${sZ(x)}).`], [ev(g, A), "That is one step too much."]], `From the inside: ${nb(`f(${sZ(x)}) = ${sZ(a)}`)}, then ${nb(`g(${sZ(a)}) = ${sZ(b)}`)}, and then ${nb(`f(${sZ(b)}) = ${sZ(A)}`)}.`);
  }),
];
const sec = (n: number) => `${sZ(n)} ${n === 1 ? "second" : "seconds"}`, pi = (n: number) => nb(`${n === 1 ? "" : sZ(n)}π`);
const c4: Gen[] = [
  retry((r, l) => {
    const f: Pl = [pick(r, [1, 2, 3, -1, -2]), z(r, 0, 6), z(r, 1, 12)], g: Pl = [z(r, 2, 6), z(r, 1, 9)], x = z(r, 1, 6), i = ev(g, x), A = ev(f, i); if (abs(A) > 400 || !i || abs(i) > 15 || abs(i) === 1) return undefined;
    return N(r, l, `${fg(f, g)}. ${wh(r, `f(g(${sZ(x)}))`)}`, A, [[ev(g, ev(f, x)), `That is g(f(${sZ(x)})). ${ORDER}`], [(f[0] * i) ** 2 + f[1] * i + f[2], f[0] === 1 ? "" : `Square first. Then multiply by ${sZ(f[0])}.`], [i, `That is only g(${sZ(x)}). Put it into f.`], [f[0] * 2 * i + f[1] * i + f[2], `${nb(`${pq(i)}²`)} is ${i * i}, not ${sZ(2 * i)}.`], [-f[0] * i * i + f[1] * i + f[2], i < 0 ? "The square of a negative number is positive." : "Look at the sign in front of x²."]].filter(([, t]) => t) as NC, `First ${nb(`g(${sZ(x)}) = ${sZ(i)}`)}. Then ${nb(`f(${sZ(i)}) = ${sZ(A)}`)}, because ${nb(`${pq(i)}² = ${i * i}`)}.`);
  }),
  retry((r, l) => {
    const f: Pl = [z(r, 2, 7), z(r, 1, 12)], g: Pl = [pick(r, [1, 1, 2, -1]), z(r, 1, 6), z(r, 1, 9)], x = z(r, 1, 7), i = ev(g, x), A = ev(f, i); if (abs(A) > 300 || !i || i === x) return undefined;
    return N(r, l, `${fg(f, g)}. ${wh(r, `f(g(${sZ(x)}))`)}`, A, [[ev(g, ev(f, x)), `That is g(f(${sZ(x)})). ${ORDER}`], [i, `That is only g(${sZ(x)}). Put it into f.`], [ev(f, ev(g, -x)), `Look at the sign: put in ${sZ(x)}.`], [f[0] * i, `The ${sZ(f[1])} at the end of f counts, too.`], [ev(f, x) * i, "That is the product of the two values."]], `First ${nb(`g(${sZ(x)}) = ${sZ(i)}`)}. Then ${nb(`f(${sZ(i)}) = ${sZ(A)}`)}.`);
  }),
  retry((r, l) => {
    const a = sg(r), h = int(r, -2, 2), k = z(r, 0, 4), q = (x: number) => a * (x - h) ** 2 + k, g: Pl = [pick(r, [1, -1, 2, -2, 0.5]), z(r, 0, 3)], L1 = (x: number) => ev(g, x), sw = half(r), [o, i] = sw ? [q, L1] : [L1, q], x = int(r, -4, 4), v = i(x), A = o(v), [oN, iN] = sw ? ["f", "g"] : ["g", "f"]; if (abs(v) > 4 || abs(A) > 4 || !isI(v) || !isI(A) || v === x || v === A) return undefined;
    const p = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((t): XY => [t, q(t)]).filter(([, y]) => abs(y) <= 4); if (p.length < 3) return undefined; const w = i(A), e = o(x);
    return N(r, l, `${form(r, "The curve is f, and the line is g.", "You see the graphs of f, a curve, and g, a line.")} ${wh(r, `${oN}(${iN}(${sZ(x)}))`)}`, A, [[v, `That is only ${iN}(${sZ(x)}). Go on with ${oN} at x = ${sZ(v)}.`], [isI(e) ? e : A + 1, isI(e) ? `That is ${oN}(${sZ(x)}). ${ORDER}` : "Read the height once more."], [isI(i(e)) ? i(e) : A - 1, isI(i(e)) ? `That is ${iN}(${oN}(${sZ(x)})). ${ORDER}` : "Read the height once more."], [-A, WR], [w, `Read the height of ${oN} at x = ${sZ(v)}.`]], `At x = ${sZ(x)}, the height of ${iN} is ${sZ(v)}. At x = ${sZ(v)}, the height of ${oN} is ${sZ(A)}.`, { pic: two(q, L1, p.length > 5 ? p.slice(1, 6) : p, ptsOf(g)), ok: (t) => isI(t) && abs(t) < 20 });
  }),
  retry((r, l) => {
    const [cm, m] = LEN(), ci = half(r), a = int(r, 2, 9), b = ci ? 0 : int(r, 2, 12), t = int(r, 2, 9), s = a * t + b; if (ci) {
      const un = a > 4 ? cm : half(r) ? cm : m; if (un === m && s > 15) return undefined; const f = (n: number) => `${pi(n)} square ${un}`;
      return N(r, l, `A stone falls into a lake and makes a circle. After t seconds, its radius is ${nb(`r(t) = ${a}t`)} ${un}. Its area is ${nb("A(r) = πr²")}. ${form(r, `What is A(r(${t})), the area after ${sec(t)}?`, `How large is the area after ${sec(t)}? Work out A(r(${t})).`)}`, s * s, [[a * t * t, `Square ${a}, too: the radius is ${s}.`], [2 * s, "That is the circumference. The area needs the square of the radius."], [s, "That is the radius. Square it."], [a * a * t, `Square ${t}, too: the radius is ${s}.`]], `After ${sec(t)}, the radius is ${nb(`${a} ${X} ${t} = ${s}`)}. The area is π times ${nb(`${s}² = ${sZ(s * s)}`)}.`, { f, below: false });
    }
    const f = (n: number) => `${sZ(n)} square ${cm}`; if (s > 60) return undefined;
    return N(r, l, `On a screen, a square grows. After t seconds, its side is ${nb(`s(t) = ${a}t + ${b}`)} ${cm} long. Its area is ${nb("A(s) = s²")}. ${form(r, `What is A(s(${t})), the area after ${sec(t)}?`, `How large is the area after ${sec(t)}? Work out A(s(${t})).`)}`, s * s, [[(a * t) ** 2 + b * b, `First work out the side, ${s}. Then square it.`], [(a * t) ** 2 + b, `First add ${b}, then square.`], [4 * s, "That is the perimeter. The area is the square of the side."], [a * t * t + b, `Put the whole side into A(s), not only ${t}.`]], `After ${sec(t)}, the side is ${nb(`${a} ${X} ${t} + ${b} = ${s}`)}. The area is ${nb(`${s}² = ${sZ(s * s)}`)}.`, { f, below: false });
  }),
  retry((r, l) => {
    const k = z(r, 1, 12), m = int(r, 2, 9), a = pick(r, [1, 1, 2, 3]), b = z(r, 1, 9), x1 = (m - b) / a, x2 = (-m - b) / a, f: Pl = [1, 0, k], g: Pl = [a, b]; if (!isI(x1) || !isI(x2)) return undefined; const R = m * m + k;
    return P(r, l, `${fg(f, g)}. ${form(r, `For which x is f(g(x)) = ${sZ(R)}?`, `Find all x with f(g(x)) = ${sZ(R)}.`)}`, sol(x1, x2), [[sol(x1), `${nb(`(${M}${m})² = ${m * m}`)}, too. So g(x) can also be ${M}${m}.`], [sol(-m, m), "Those are the values of g(x). Now find x."], [sol(-x1, -x2), `Bring ${sZ(b)} to the other side with the other sign.`], [sol(x2), `g(x) can also be ${m}.`]], `${nb(`(${T(g)})² ${pm(k)} = ${sZ(R)}`)}, so ${nb(`(${T(g)})² = ${m * m}`)}. So ${T(g)} is ${m} or ${M}${m}, and x is ${[x1, x2].sort((p, q) => p - q).map(sZ).join(" or ")}.`);
  }),
  retry((r, l) => {
    const [cm, m] = LEN(), ci = half(r), a = int(r, 2, 9), b = ci ? 0 : int(r, 2, 12), t = int(r, 2, 12), s = a * t + b, un = ci && a < 5 && s < 16 && half(r) ? m : cm; if (s > (ci ? 90 : 60)) return undefined; const R = s * s, [S, E] = ci ? [nb(`r(t) = ${a}t`), nb("A(r) = πr²")] : [nb(`s(t) = ${a}t + ${b}`), nb("A(s) = s²")];
    return N(r, l, `${ci ? `A stone falls into a lake and makes a circle. After t seconds, its radius is ${S} ${un}, and its area is ${E}.` : `On a screen, a square grows. After t seconds, its side is ${S} ${un} long, and its area is ${E}.`} ${form(r, `After how many seconds is the area ${ci ? pi(R) : sZ(R)} square ${un}?`, `When is the area ${ci ? pi(R) : sZ(R)} square ${un}?`)}`, t, [[s, `That is the ${ci ? "radius" : "side"}, not the time.`], [b ? s / a : R / a, b ? `First subtract ${b}.` : "Take the square root first."], [b ? (s + b) / a : s / 2, b ? `Subtract ${b}. Do not add it.` : `The radius is ${a}t, so divide by ${a}.`], [t * t, "Take the square root, too."], [s - b === t ? t + 3 : s - b, b ? `Divide by ${a}, too.` : `Divide the radius by ${a}.`]], `${ci ? `Divide by π: ${nb(`r² = ${sZ(R)}`)}, so the radius is ${s}.` : `${nb(`s² = ${sZ(R)}`)}, so the side is ${s}.`} Then ${nb(`${a}t${b ? ` + ${b}` : ""} = ${s}`)} gives t = ${t}.`, { f: sec, below: false });
  }),
];

// ======================= 5.6.1 identify inverse functions =======================
const YES = nb("f(g(x)) = x and g(f(x)) = x"), ln = (m: number, b: number) => T([m, b]);
/** a(∛(x − h)) + k or a(x − h)³ + k */
const CB = (h: number, k: number) => nb(`∛${h ? `(x${tq(-h)})` : "x"}${tq(k)}`), CU3 = (h: number, k: number) => nb(`${xh(h)}³${tq(k)}`);
const ii: Gen[] = [
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5, -2, -3]), b = a * z(r, 1, 6), f: Pl = [a, b], good: Pl = [1 / a, -b / a], k = r(), g: Pl = k < 0.45 ? good : k < 0.75 ? [1 / a, b / a] : [1 / a, -b], c = comp(f, g), ok = k < 0.45; if (!ok && !c[1]) return undefined; const no = (p: Pl) => `No, because f(g(x)) is ${T(p)}`, yes = `Yes, because f(g(x)) is x`;
    return P(r, l, `${fg(f, g)}. ${form(r, "Are f and g inverse functions?", "Is g the inverse function of f?")}`, ok ? yes : no(c), [[ok ? no([1, 2 * b]) : yes, ok ? `Put g(x) into f: ${put(f, T(g))} is x.` : `Put g(x) into f: ${put(f, T(g))} is ${T(c)}, not x.`], [no(ok ? [1, -2 * b] : [1, -c[1]]), `Work out ${put(f, T(g))} once more.`], [no([1, ok ? b : c[1] + b || b]), `Work out ${put(f, T(g))} once more.`], [no([a * a, 0]), `${nb(`${pq(a)} ${X} ${pq(1 / a)} = 1`)}.`]], `Put g(x) into f: ${nb(`f(g(x)) = ${put(f, T(g))} = ${T(c)}`)}. ${ok ? `And g(f(x)) is x, too.` : "Inverse functions give x."}`);
  }),
  retry((r, l) => {
    const h = z(r, 1, 9), k = z(r, 1, 9), a = pick(r, [2, 3, 4, 5]), t = (f: string, g: string) => nb(`f(x) = ${f}`) + ", " + nb(`g(x) = ${g}`), b = z(r, 1, 9), c = z(r, 1, 9); if (abs(h) === abs(k)) return undefined;
    const good: [string, string][] = [[CU3(0, k), CB(k, 0)], [CU3(h, 0), CB(0, h)], [ln(1, b), ln(1, -b)], [`${a}x ${pm(a * c)}`, `x/${a} ${pm(-c)}`]], bad: [string, string, string][] = [[CU3(0, k), CB(0, -k), `f(g(8)) is ${sZ((2 - k) ** 3 + k)}, not 8.`], [ln(a, b), ln(-a, -b), `f(g(0)) is ${sZ(-a * b + b)}, not 0.`], [ln(a, 0), ln(-a, 0), `f(g(1)) is ${sZ(-a * a)}, not 1.`], [`${a}x ${pm(a * c)}`, `x/${a} ${pm(c)}`, `f(g(0)) is ${sZ(2 * a * c)}, not 0.`], [CU3(h, 0), CB(0, -h), `f(g(0)) is ${sZ((-2 * h) ** 3)}, not 0.`], [nb(`x ${pm(b)}`), nb(`${b} ${M} x`.replace(/^−(\d+) − x$/, "−x − $1")), `f(g(1)) is ${sZ(2 * b - 1)}, not 1.`]], A = pick(r, good);
    return P(r, l, form(r, "Which two functions are inverse functions?", "For which pair is f(g(x)) = x and g(f(x)) = x?"), t(...A), shuffled(r, bad).map(([f, g, w]): [string, string] => [t(f, g), w]), `g takes back every step of f, in the opposite order. So ${YES}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5]), h = z(r, 1, 9), up1 = half(r), S: [string, string, string][] = [["multiplies x by " + a, "divide by " + a, "multiply by " + a], [`${h > 0 ? "adds" : "subtracts"} ${abs(h)}`, `${h > 0 ? "subtract" : "add"} ${abs(h)}`, `${h > 0 ? "add" : "subtract"} ${abs(h)}`], up1 ? ["takes the cube root", "take the cube", "take the cube root"] : ["takes the cube", "take the cube root", "take the cube"]], o = half(r) ? [S[0], S[1], S[2]] : [S[0], S[2], S[1]], j = (l1: string[]) => { const t = `${l1[0]}, then ${l1[1]}, then ${l1[2]}`; return t[0].toUpperCase() + t.slice(1); }
    return P(r, l, `f ${o[0][0]}, then ${o[1][0]}, then ${o[2][0]}. ${form(r, "What does the inverse function do?", "Which steps does the inverse function take?")}`, j([o[2][1], o[1][1], o[0][1]]), [[j([o[0][1], o[1][1], o[2][1]]), "The steps are right, but the order is not. The last step of f is taken back first."], [j([o[2][2], o[1][2], o[0][2]]), "Each step needs its opposite, too, not only the order."], [j([o[0][2], o[1][2], o[2][2]]), "Those are the steps of f itself."], [j([o[2][1], o[0][1], o[1][1]]), "The order is not right. Begin with the last step of f, and go back one by one."]], `The inverse function goes back: opposite steps, in the opposite order.`);
  }),
  retry((r, l) => {
    const a = int(r, 2, 9), h = z(r, 1, 9), k = z(r, 1, 9), H = T([1, -h]), R = (m: number, p: number, q: number) => nb(`${m}/${p ? `(${T([1, -p])})` : "x"}${tq(q)}`); if (abs(h) === abs(k)) return undefined;
    return P(r, l, `${nb(`f(x) = ${R(a, h, k)}`)}. ${form(r, "For which function g is f(g(x)) = x?", "Which function g takes every step of f back?")}`, nb(`g(x) = ${R(a, k, h)}`), [[nb(`g(x) = ${R(a, -k, -h)}`), `Look at the signs: first ${off(k)}, and at the end ${on(h)}.`], [nb(`g(x) = ${fr(H, String(a))}${tq(k)}`), `f divides ${a} by ${nb(`(${H})`)}. So the inverse must divide ${a}, too.`], [nb(`g(x) = ${R(a, h, -k)}`), `The ${sZ(k)} at the end of f is taken back first, so it stands below the line.`], [nb(`g(x) = ${R(a, k, -h)}`), `At the end, ${on(h)}.`], [nb(`g(x) = ${R(a, -k, h)}`), `The first step back is to ${off(k)}.`]], `Go back: ${off(k)}, and ${nb(`${a}/(${H})`)} is left. Divide ${a} by it, and ${on(h)}.`);
  }),
  retry((r, l) => {
    const h = z(r, 0, 9), k = z(r, 1, 12), right = half(r), f = nb(`f(x) = ${xh(h)}²${tq(k)}`), g = nb(`g(x) = ${h ? `${sZ(h)} ${right ? "+" : M} ` : right ? "" : M}√(x${tq(-k)})`), A = nb(`x ${right ? "≥" : "≤"} ${sZ(h)}`);
    return P(r, l, `${f} and ${g}. ${form(r, "For which x is g(f(x)) = x?", "For which x does g bring f(x) back to x?")}`, `Only for ${A}`, [["For every x", `Try ${nb(`x = ${sZ(h + (right ? -1 : 1))}`)}: g(f(x)) is ${sZ(h + (right ? 1 : -1))}.`], [`Only for ${nb(`x ${right ? "≤" : "≥"} ${sZ(h)}`)}`, `g(x) is ${right ? "never less" : "never greater"} than ${sZ(h)}. So these x do not come back.`], [`Only for ${nb(`x ≥ ${sZ(k)}`)}`, `${sZ(k)} is the least value of f(x). Here you need the x that you begin with.`], [`Only for ${nb(`x ${right ? "≥" : "≤"} ${sZ(-h || 1)}`)}`, `The square is 0 at x = ${sZ(h)}. Look at the sign.`]], `g(f(x)) is ${nb(`${h ? `${sZ(h)} ${right ? "+" : M} ` : right ? "" : M}√(${xh(h)}²) = ${h ? `${sZ(h)} ${right ? "+" : M} ` : right ? "" : M}|x${tq(-h)}|`)}. This is x only when ${nb(`x${tq(-h)}`)} is ${right ? "not negative" : "not positive"}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5, -2, -3]), b = z(r, 1, 12), x = z(r, 1, 9), y = a * x + b, c = z(r, 1, 9), k = r(); if (abs(y) > 80 || y === x) return undefined;
    return k < 0.5 ? N(r, l, `f and g are inverse functions. ${nb(`f(${sZ(x)}) = ${sZ(y)}`)}. ${wh(r, nb(`g(${sZ(y)}) ${pm(c)}`))}`, x + c, [[y + c, `g(${sZ(y)}) is ${sZ(x)}, not ${sZ(y)}.`], [-x + c, "An inverse function does not change the sign."], [x, `The ${sZ(c)} counts, too.`], [x - c, "Look at the sign of the last number."]], `f takes ${sZ(x)} to ${sZ(y)}. So g takes ${sZ(y)} back to ${sZ(x)}: ${nb(`${sZ(x)} ${pm(c)} = ${sZ(x + c)}`)}.`)
      : N(r, l, `f and g are inverse functions, and ${nb(`g(${sZ(x)}) = ${sZ(y)}`)}. ${form(r, `For which x is ${nb(`g(x ${pm(c)}) = ${sZ(y)}`)}?`, `${nb(`g(x ${pm(c)}) = ${sZ(y)}`)}. What is x?`)}`, x - c, [[x + c, `Solve ${nb(`x ${pm(c)} = ${sZ(x)}`)}.`], [x, `${nb(`x ${pm(c)}`)} must be ${sZ(x)}, not x.`], [y - c, `${sZ(y)} is the value of g. Look at what goes into g.`], [y + c, `${sZ(y)} is the value of g. Look at what goes into g.`]], `g has an inverse function, so it has the value ${sZ(y)} only at ${sZ(x)}. So ${nb(`x ${pm(c)} = ${sZ(x)}`)}, and x = ${sZ(x - c)}.`);
  }),
];

// ======================= 5.6.2 find values of inverse functions from graphs =======================
const I = (n: string, v: number | string) => `${n}⁻¹(${typeof v === "number" ? sZ(v) : v})`;
type Mo = ReturnType<typeof mono>;
const at = (m: Mo, x: number) => m.at.find(([a]) => a === x)?.[1], bk = (m: Mo, y: number) => m.at.find(([, b]) => b === y)?.[0];
const wrongs = (l: [number | undefined, string][]): NC => l.filter((c): c is [number, string] => c[0] !== undefined);
const fgP = (r: Rnd) => { const s = sg(r), f = mono(r, s, 5), g = mono(r, pick(r, [1, -1]), 5), crs = f.at.filter(([x, y]) => at(g, x) === y).length; return crs > 1 || f.p.some(([a, b]) => g.p.some(([c, d]) => a === c && b === d)) ? undefined : { f, g, pic: two(f.f, g.f, f.p, g.p) }; };
const LOOK = (y: number) => `Look for the height ${sZ(y)}, and read the x-value there.`;
const ig: Gen[] = [
  retry((r, l) => {
    const m = mono(r, sg(r), 5), [[x1, y1], [x2, y2]] = shuffled(r, m.p), A = x1 + x2; if (x1 === y1 || x2 === y2) return undefined;
    return N(r, l, `${form(r, "This is the graph of f.", "The picture shows f.")} ${wh(r, nb(`${I("f", y1)} + ${I("f", y2)}`))}`, A, [[y1 + y2, "Those are the heights. Read the x-values of these points."], ...wrongs([[at(m, y1) !== undefined && at(m, y2) !== undefined ? at(m, y1)! + at(m, y2)! : undefined, `That is ${nb(`f(${sZ(y1)}) + f(${sZ(y2)})`)}. For the inverse, begin with the height.`]]), [-A, "The ⁻¹ does not change the sign."], [x1 - x2, "Here you add the two values."]], `${nb(`f(${sZ(x1)}) = ${sZ(y1)}`)} and ${nb(`f(${sZ(x2)}) = ${sZ(y2)}`)}. So the sum is ${nb(`${sZ(x1)} + ${pq(x2)} = ${sZ(A)}`)}.`, { pic: graph([m.f], { pts: m.p }) });
  }),
  retry((r, l) => {
    const m = mono(r, sg(r), 5), v = pick(r, [-4, -3, -2, -1, 0, 1, 2, 3, 4]), a = bk(m, v), b = at(m, v); if (a === undefined || b === undefined || a === b || !m.p.some(([, y]) => y === v)) return undefined;
    return N(r, l, `${form(r, "This is the graph of f.", "The picture shows f.")} ${wh(r, nb(`${I("f", v)} ${M} f(${sZ(v)})`))}`, a - b, [[b - a, "That is the difference in the other order."], [a + b, "Here you subtract the second value."], [0, `${I("f", v)} and f(${sZ(v)}) are not the same. ${LOOK(v)}`], [a, `That is only ${I("f", v)}.`], [-b, `That is only the second part. ${LOOK(v)}`]], `The height is ${sZ(v)} at x = ${sZ(a)}, so ${nb(`${I("f", v)} = ${sZ(a)}`)}. And ${nb(`f(${sZ(v)}) = ${sZ(b)}`)}. ${nb(`${sZ(a)} ${M} ${pq(b)} = ${sZ(a - b)}`)}.`, { pic: graph([m.f], { pts: m.at }) });
  }),
  retry((r, l) => {
    const t = fgP(r); if (!t) return undefined; const { f, g, pic } = t, [x, y] = pick(r, f.p), A = at(g, x); if (A === undefined || A === y || x === y || A === x) return undefined;
    return N(r, l, `${form(r, "You see the graphs of f and g.", "The picture shows f and g.")} ${wh(r, `g(${I("f", y)})`)}`, A, [[x, `That is only ${I("f", y)}. Now read g there.`], ...wrongs([[at(f, y) === undefined ? undefined : at(g, at(f, y)!), `That is g(f(${sZ(y)})). ${LOOK(y)}`], [at(g, y), `That is g(${sZ(y)}). Begin with ${I("f", y)}.`], [bk(g, x), `The second step is g(${sZ(x)}), not ${I("g", x)}.`]]), [-A, WR]], `f has the height ${sZ(y)} at x = ${sZ(x)}, so ${nb(`${I("f", y)} = ${sZ(x)}`)}. At x = ${sZ(x)}, g has the height ${sZ(A)}.`, { pic });
  }),
  retry((r, l) => {
    const t = fgP(r); if (!t) return undefined; const { f, g, pic } = t, [x, v] = pick(r, g.at), A = bk(f, v); if (A === undefined || A === v || x === A || !f.p.some(([, b]) => b === v)) return undefined;
    return N(r, l, `${form(r, "You see the graphs of f and g.", "The picture shows f and g.")} ${wh(r, `f⁻¹(g(${sZ(x)}))`)}`, A, [[v, `That is only g(${sZ(x)}). Now look for this height on the graph of f.`], ...wrongs([[at(f, v), `That is f(g(${sZ(x)})). ${LOOK(v)}`], [at(f, x), `That is f(${sZ(x)}). Begin with g.`], [bk(f, x) === undefined ? undefined : at(g, bk(f, x)!), `That is g(${I("f", x)}). ${ORDER}`]]), [-A, WR]], `At x = ${sZ(x)}, g has the height ${sZ(v)}. f has this height at x = ${sZ(A)}.`, { pic });
  }),
  retry((r, l) => {
    const m = mono(r, sg(r), 5), [x, y] = pick(r, m.p), c = z(r, 1, 6), k = pick(r, [1, 2, 3]), S = k * x + c; if (x === y || !x && k > 1) return undefined;
    return N(r, l, `${form(r, "This is the graph of f.", "The picture shows f.")} ${form(r, `For which x is ${nb(`${k === 1 ? "" : k}f⁻¹(x) ${pm(c)} = ${sZ(S)}`)}?`, `${nb(`${k === 1 ? "" : k}f⁻¹(x) ${pm(c)} = ${sZ(S)}`)}. What is x?`)}`, y, [[x, `That is f⁻¹(x). The x that you need is the height there.`], ...wrongs([[bk(m, x), `That is ${I("f", x)}. If f⁻¹(x) is ${sZ(x)}, then x is f(${sZ(x)}).`], [at(m, S), `First bring ${sZ(c)} to the other side.`]]), [-y, WR], [S, `${sZ(S)} is the value of the whole left side.`]], `${nb(`f⁻¹(x) = ${sZ(x)}`)}. So x is ${nb(`f(${sZ(x)}) = ${sZ(y)}`)}.`, { pic: graph([m.f], { pts: m.p }) });
  }),
  retry((r, l) => {
    const m = mono(r, sg(r), 5), [x, y] = pick(r, m.p), a = pick(r, [2, 3, -2, 4, 5]), v = z(r, 1, 6), c = y - a * v; if (x === y || !c || abs(c) > 20) return undefined; const e = nb(`f⁻¹(${T([a, c])}) = ${sZ(x)}`);
    return N(r, l, `${form(r, "This is the graph of f.", "The picture shows f.")} ${form(r, `For which x is ${e}?`, `${e}. What is x?`)}`, v, [[y, `That is ${T([a, c])}. Now solve for x.`], [(x - c) / a, `${T([a, c])} is the height of the point, not its x-value.`], [-v, WR], [(y + c) / a, `Bring ${sZ(c)} to the other side with the other sign.`]], `${nb(`f(${sZ(x)}) = ${sZ(y)}`)}, so ${nb(`f⁻¹(${sZ(y)}) = ${sZ(x)}`)}. So ${nb(`${T([a, c])} = ${sZ(y)}`)}, and x = ${sZ(v)}.`, { pic: graph([m.f], { pts: m.p }) });
  }),
];

// ======================= 5.6.3 find inverse functions and relations =======================
const finv = "f⁻¹(x)", SW = "Switch x and y, and then solve for y.";
const rel = (p: XY[]) => `{${p.map(([a, b]) => nb(`(${sZ(a)}, ${sZ(b)})`)).join(", ")}}`;
const ge = (n: number, up1 = true) => nb(`x ${up1 ? "≥" : "≤"} ${sZ(n)}`);
const fi: Gen[] = [
  retry((r, l) => {
    const h = z(r, 1, 9), k = z(r, 0, 9), w = half(r), t = (s: string) => s; if (abs(h) === abs(k)) return undefined;
    return w ? P(r, l, `${F(CU3(h, k))}. ${wh(r, finv)}`, t(CB(k, h)), [[CB(-k || h, -h), `Look at the signs: first ${off(k)}, and at the end ${on(h)}.`], [CB(h, k), "The last step of f is taken back first."], [CB(k, -h), `At the end, ${on(h)}.`], [CU3(k, h), "The opposite of a cube is a cube root."], [CB(0, h - k), `${Up(off(k))} before you take the cube root.`]], `${SW} ${nb(`x = ${xh(h, "y")}³${tq(k)}`)}, so ${nb(`${xh(h, "y")}³ = x${tq(-k)}`)}, and ${nb(`y = ${CB(k, h)}`)}.`)
      : P(r, l, `${F(CB(h, k))}. ${wh(r, finv)}`, t(CU3(k, h)), [[CU3(-k || h, -h), `Look at the signs: first ${off(k)}, and at the end ${on(h)}.`], [CU3(h, k), "The last step of f is taken back first."], [CU3(k, -h), `At the end, ${on(h)}.`], [CB(k, h), "The opposite of a cube root is a cube."], [CU3(0, h - k), `${Up(off(k))} before you take the cube.`]], `${SW} ${nb(`x = ∛${xh(h, "y")}${tq(k)}`)}, so ${nb(`∛${xh(h, "y")} = x${tq(-k)}`)}, and ${nb(`y = ${CU3(k, h)}`)}.`);
  }),
  retry((r, l) => {
    const fnc = half(r), xs = shuffled(r, [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 4), ys = shuffled(r, [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4); if (!fnc) ys[3] = ys[int(r, 0, 2)]; const p = xs.map((x, i): XY => [x, ys[i]]).sort((a, b) => a[0] - b[0]), sw = p.map(([a, b]): XY => [b, a]), ng = sw.map(([a, b]): XY => [-a, -b]), F1 = (q: XY[], y: boolean) => `${rel(q)}, ${y ? "a function" : "not a function"}`; if (ng.every((e, i) => e.join() === sw[i].join())) return undefined;
    return P(r, l, `The relation is ${rel(p)}. ${form(r, "What is its inverse, and is the inverse a function?", "Find the inverse relation. Is it a function?")}`, F1(sw, fnc), [[F1(sw, !fnc), fnc ? "Every x-value of the inverse stands there only once. So it is a function." : `The x-value ${sZ(ys[3])} stands there with two different y-values.`], [F1(ng, fnc), "Switch the two numbers of each pair. The signs stay."], [F1(p.map(([a, b]): XY => [-a, -b]), true), "Switch the two numbers of each pair. Do not change the signs."], [F1(p, true), "That is the relation itself. Switch the two numbers of each pair."]], `Switch x and y in each pair. ${fnc ? "Every new x-value has only one y-value, so the inverse is a function." : `Now ${sZ(ys[3])} has two y-values, so the inverse is not a function.`}`);
  }),
  retry((r, l) => {
    const h = z(r, 0, 9), k = z(r, 1, 9), a = pick(r, [1, 1, 2, 3]), R = `√${h ? `(x${tq(-h)})` : "x"}`, S = (p: number, q: number, n = k, up1 = true, m = a) => nb(`${m === 1 ? "" : `(1/${m * m})`}${xh(p)}²${tq(q)}, ${ge(n, up1)}`); if (abs(h) === abs(k)) return undefined;
    return P(r, l, `${F(`${a === 1 ? "" : a}${R}${tq(k)}`)}. ${wh(r, finv)}`, S(k, h), [[S(k, h, h), `f(x) is never less than ${sZ(k)}. These values are the domain of the inverse.`], [S(-k, h, k), `The ${sZ(k)} at the end is taken back first: ${nb(`x${tq(-k)}`)}.`], [S(h, k, h), "The last step of f is taken back first."], [S(k, h, k, false), `f(x) has only values from ${sZ(k)} up. So the domain of the inverse goes up, too.`], [h ? S(k, -h) : a > 1 ? S(k, h, k, true, 1) : "", h ? `At the end, ${on(h)}.` : `The ${a} must be taken back, too.`]].filter(([t]) => t) as TC, `${SW} ${nb(`x${tq(-k)} = ${a === 1 ? "" : a}√${h ? `(y${tq(-h)})` : "y"}`)}. ${a > 1 ? `Divide by ${a}, square` : "Square"} both sides${h ? `, and bring ${sZ(-h)} to the other side` : ""}. The range of f is ${nb(`y ≥ ${sZ(k)}`)}, so the domain of the inverse is ${ge(k)}.`);
  }),
  retry((r, l) => {
    const h = z(r, 0, 9), k = z(r, 1, 12), right = half(r), S = (s: number, p: number, q: number) => nb(`${q ? `${sZ(q)} ${s > 0 ? "+" : M} ` : s < 0 ? M : ""}√(x${tq(-p)})`), s = right ? 1 : -1; if (abs(h) === abs(k)) return undefined;
    return P(r, l, `${nb(`f(x) = ${xh(h)}²${tq(k)}`)} for ${ge(h, right)}. ${wh(r, finv)}`, S(s, k, h), [[S(-s, k, h), `f is given for ${ge(h, right)}. So the values of the inverse are ${right ? "not less" : "not greater"} than ${sZ(h)}.`], [S(s, -k, h), `The ${sZ(k)} at the end is taken back first: ${nb(`x${tq(-k)}`)}.`], [h ? S(s, k, -h) : S(s, 0, -k), h ? `At the end, ${on(h)}.` : `${Up(off(k))} before you take the root.`], [h ? S(s, h, k) : S(-s, -k, h), h ? "The last step of f is taken back first." : "Look at both signs."]], `${SW} ${nb(`${xh(h, "y")}² = x${tq(-k)}`)}. Because of ${nb(`y ${right ? "≥" : "≤"} ${sZ(h)}`)}, only the ${right ? "positive" : "negative"} root counts: ${nb(`y = ${S(s, k, h)}`)}.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 6), b = z(r, 1, 12), c = z(r, 1, 9); if (a * c === b || a === -c) return undefined; const q = (n: Pl, d: Pl) => fr(T(n), T(d)), A = q([-c, b], [1, -a]); // y = (ax + b)/(x + c) → y = (b − cx)/(x − a)
    return V(r, l, `${F(q([a, b], [1, c]))}. ${wh(r, finv)}`, A, [[q([1, c], [a, b]), "That is 1 divided by f(x). The inverse function is not the same."], [q([-c, b], [1, a]), `Look at the sign of ${sZ(a)}: collect all terms with y on one side.`], [q([c, b], [1, -a]), `The term ${nb(`${T([c, 0])}`)} changes its side, so its sign changes.`], [q([a, -b], [1, -c]), "Changing the signs does not take back the steps of f."], [q([-c, -b], [1, -a]), `Look at the sign of ${sZ(b)}.`]], `${SW} ${nb(`x(y ${pm(c)}) = ${T([a, b], "y")}`)}. Collect the terms with y: ${nb(`y(x ${pm(-a)}) = ${T([-c, b])}`)}. Then divide.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5]), h = z(r, 1, 6), k = z(r, 1, 9), w = half(r), C1 = (p: number, n: number, q: number) => nb(`∛(${fr(T([1, -p]), String(n))})${tq(q)}`), C2 = (p: number, n: number, q: number) => nb(`(${fr(T([1, -p]), String(n))})³${tq(q)}`); if (abs(h) === abs(k)) return undefined;
    return w ? P(r, l, `${F(`${a}${xh(h)}³${tq(k)}`)}. ${wh(r, finv)}`, C1(k, a, h), [[C1(-k, a, h), `The ${sZ(k)} at the end is taken back first: ${nb(`x${tq(-k)}`)}.`], [C1(k, a, -h), `At the end, ${on(h)}.`], [nb(`∛(x${tq(-k)})/${a}${tq(h)}`), `The ${a} stands outside of the cube. So divide by ${a} before you take the cube root.`], [C1(h, a, k), "The last step of f is taken back first."]], `${SW} ${Up(off(k))}, divide by ${a}, take the cube root, and ${on(h)}.`)
      : P(r, l, `${F(`${a}∛(x${tq(-h)})${tq(k)}`)}. ${wh(r, finv)}`, C2(k, a, h), [[C2(-k, a, h), `The ${sZ(k)} at the end is taken back first: ${nb(`x${tq(-k)}`)}.`], [C2(k, a, -h), `At the end, ${on(h)}.`], [nb(`(x${tq(-k)})³/${a}${tq(h)}`), `The ${a} stands outside of the cube root. So divide by ${a} before you take the cube.`], [C2(h, a, k), "The last step of f is taken back first."]], `${SW} ${Up(off(k))}, divide by ${a}, take the cube, and ${on(h)}.`);
  }),
];

// ======================= 5.6.4 graphs of inverse functions =======================
const swp = (p: XY[]): XY[] => p.map(([a, b]): XY => [b, a]).sort((a, b) => a[0] - b[0]);
const gph = (p: XY[], t: string): Gr => ({ t, pic: graph([path(p)], { pts: p, sm: true }) });
const nmG = (p: XY[]) => `Graph through ${p.map(([a, b]) => `(${sZ(a)}, ${sZ(b)})`).join(", ")}`;
const gi: Gen[] = [
  retry((r, l) => {
    const m = mono(r, sg(r), 3), p = m.p, o = (q: XY[]): Gr => { const s = [...q].sort((a, b) => a[0] - b[0]); return gph(s, nmG(s)); }, s = swp(p), K = new Set([p, s, p.map(([a, b]): XY => [-a, b]), p.map(([a, b]): XY => [a, -b]), s.map(([a, b]): XY => [-a, -b])].map((q) => o(q).t)); if (K.size < 5) return undefined;
    return G(r, l, form(r, "This is the graph of f. Which graph shows f⁻¹?", "The picture shows f. Which graph is the inverse of f?"), o(s), [[o(p.map(([a, b]): XY => [-a, b])), "That is a reflection over the y-axis. The mirror of the inverse is the line y = x."], [o(p.map(([a, b]): XY => [a, -b])), "That is a reflection over the x-axis. The mirror of the inverse is the line y = x."], [o(s.map(([a, b]): XY => [-a, -b])), "The two numbers of each point are switched, but their signs stay."]], `Each point changes its two numbers: ${nb(`(${sZ(p[0][0])}, ${sZ(p[0][1])})`)} becomes ${nb(`(${sZ(p[0][1])}, ${sZ(p[0][0])})`)}. That is a reflection over the line y = x.`, { pic: graph([path(p)], { pts: p }) });
  }),
  retry((r, l) => {
    const c = (f: (x: number) => number, t: string): Gr => ({ t, pic: graph([f], { sm: true }) }), h = z(r, 0, 2), k = z(r, 0, 2), s = sg(r), ok = [c((x) => s * ((x - h) ** 3) / 2 + k, `Cubic curve that ${s > 0 ? "rises" : "falls"} through (${sZ(h)}, ${sZ(k)})`), c((x) => s * 2 * Math.cbrt(x - h) + k, `Cube root curve that ${s > 0 ? "rises" : "falls"} through (${sZ(h)}, ${sZ(k)})`), c((x) => (x >= h - 3 ? k - 2 * s + s * 2 * Math.sqrt(x - h + 3) : NaN), `Root curve that ${s > 0 ? "rises" : "falls"} from (${sZ(h - 3)}, ${sZ(k - 2 * s)})`), c((x) => -s * (x - h) * 1.5 + k, `Straight line that ${s < 0 ? "rises" : "falls"} through (${sZ(h)}, ${sZ(k)})`)], no: [Gr, string][] = [[c((x) => s * (x - h) ** 2 - s * 3, `Parabola with the vertex (${sZ(h)}, ${sZ(-3 * s)})`), "A horizontal line can meet this parabola two times."], [c((x) => s * 2 * abs(x - h) - s * 2, `V with the corner (${sZ(h)}, ${sZ(-2 * s)})`), "A horizontal line can meet this V two times."], [c((x) => s * ((x - h) ** 3 / 2 - 2 * (x - h)), `Wave through (${sZ(h - 2)}, 0), (${sZ(h)}, 0) and (${sZ(h + 2)}, 0)`), "A horizontal line can meet this curve three times."], [c((x) => s * 3 - (s * (x - h) ** 4) / 8, `Flat curve with its turn at (${sZ(h)}, ${sZ(3 * s)})`), "A horizontal line can meet this curve two times."]];
    return G(r, l, form(r, "The inverse of which function is a function, too?", "Which graph belongs to a function that has an inverse function?"), pick(r, ok), shuffled(r, no), "Use the horizontal line test: every horizontal line meets the graph at most once. So each height belongs to only one x.");
  }),
  retry((r, l) => {
    const h = z(r, 0, 3), a = sg(r), k = a > 0 ? int(r, -4, 1) : int(r, -1, 4), right = half(r), f = (x: number) => a * (x - h) ** 2 + k; if (abs(h) === 0 && half(r)) return undefined;
    return P(r, l, form(r, "The whole graph has no inverse function. With which domain does f have one?", "f has no inverse function. Which part of the domain can you take, so that it has one?"), right ? ge(h) : ge(h, false), [[ge(h - 2), `The vertex lies at x = ${sZ(h)}. This part contains points on both sides of it.`], [ge(h + 2, false), `The vertex lies at x = ${sZ(h)}. This part contains points on both sides of it.`], [h ? (h > 0 === right ? ge(-h, true) : ge(-h, false)) : ge(-1), `Look at the sign of the x-value of the vertex: it is ${sZ(h)}.`], [nb(`${sZ(h - 2)} ≤ x ≤ ${sZ(h + 2)}`), "This part contains points on both sides of the vertex."]].filter(([t]) => { const m = /x ([≥≤]) (−?\d+)$/.exec(t.replace(/\u00a0/g, " ")), v = m ? Number(m[2].replace(M, "-")) : 0; return t.includes("≤ x ≤") || !m || (m[1] === "≥" ? v < h : v > h); }) as TC, `The vertex lies at x = ${sZ(h)}. On one side of it, each height appears only once. So take ${right ? ge(h) : ge(h, false)}.`, { pic: graph([f], { pts: [[h, k]] }) });
  }),
  retry((r, l) => {
    const m = mono(r, sg(r), 4), p = m.p, [a, b] = [p[0][0], p[3][0]], [c, d] = [Math.min(p[0][1], p[3][1]), Math.max(p[0][1], p[3][1])], t = (x: number, y: number, v: number, w: number, o = false) => `Domain ${iv(x, o, y, o)}, range ${iv(v, o, w, o)}`; if (a === c && b === d) return undefined;
    return P(r, l, form(r, "The graph of f ends at its first and its last point. What are the domain and the range of f⁻¹?", "f ends at its first and its last point. Which domain and range does f⁻¹ have?"), t(c, d, a, b), [[t(a, b, c, d), "Those are the domain and the range of f. For f⁻¹, they change places."], [t(-d, -c, -b, -a), "The signs stay. Only the domain and the range change places."], [t(c, d, a, b, true), `The end points belong to the graph. ${BR}`], [t(c, d, -b, -a), "The signs of the range stay."], [t(a, b, a, b), "The domain of f⁻¹ is the range of f."]], `The x-values of f go from ${sZ(a)} to ${sZ(b)}, and its heights from ${sZ(c)} to ${sZ(d)}. In f⁻¹, they change places.`, { pic: graph([path(p)], { pts: p }) });
  }),
  retry((r, l) => {
    const h = int(r, -3, 2), k = z(r, 0, 3), s = sg(r), g = (x: number) => (x >= h - 1e-9 ? k + s * Math.sqrt(Math.max(0, x - h)) : NaN), S = (p: number, q: number, n: number, u1: boolean) => nb(`f(x) = ${xh(p)}²${tq(q)}, ${ge(n, u1)}`); if (h === k || !h && !k) return undefined;
    return P(r, l, form(r, "This is the graph of f⁻¹, not of f. What is f(x)?", "The picture shows f⁻¹. Which function is f?"), S(k, h, k, s > 0), [[S(k, h, k, s < 0), `The heights of f⁻¹ go ${s > 0 ? "up" : "down"} from ${sZ(k)}. They are the domain of f.`], [S(h, k, h, true), "Switch the two numbers of the starting point."], [S(-k, h, -k, s > 0), `The starting point is ${nb(`(${sZ(h)}, ${sZ(k)})`)}. Look at the signs.`], [S(k, -h || 1, k, s > 0), `The starting point is ${nb(`(${sZ(h)}, ${sZ(k)})`)}. Look at the signs.`]], `f⁻¹ starts at ${nb(`(${sZ(h)}, ${sZ(k)})`)}, so f has the vertex ${nb(`(${sZ(k)}, ${sZ(h)})`)}. The heights of f⁻¹ give the domain of f: ${ge(k, s > 0)}.`, { pic: graph([g], { pts: [[h, k], [h + 1, k + s]] }) });
  }),
  retry((r, l) => {
    const w = half(r), L1 = (m: number, b: number): Gr => ({ t: `Line y = ${T([m, b])}`, pic: graph([(x) => m * x + b], { sm: true }) }), H = (k: number, a: number, b: number): Gr => ({ t: `Curve y = ${k}/${a ? `(${T([1, -a])})` : "x"}${tq(b)}`.replace("y = -", `y = ${M}`), pic: branch((x) => k / (x - a) + b, [a], b, { sm: true }) as Gr["pic"] }), b = z(r, 1, 3), c = z(r, 1, 3), q = pick(r, [1, 2, 3, 4]);
    return w ? G(r, l, form(r, "Which function is its own inverse, so that f⁻¹ and f have the same graph?", "For which function are the graphs of f and f⁻¹ the same?"), L1(-1, b), shuffled(r, [[L1(1, c), `The reflection over the line y = x has the equation y = ${T([1, -c])}.`], [L1(-2, b), "The reflection over the line y = x is not as steep."], [L1(2, c), "The reflection over the line y = x is not as steep."], [L1(-0.5, b), "The reflection over the line y = x is steeper."]] as [Gr, string][]), `Switch x and y in ${nb(`y = ${T([-1, b])}`)}: ${nb(`x = ${T([-1, b], "y")}`)}. Solve for y, and you get the same line again. Its graph does not change when you reflect it over the line y = x.`)
      : G(r, l, form(r, "Which function is its own inverse, so that f⁻¹ and f have the same graph?", "For which function are the graphs of f and f⁻¹ the same?"), H(q, 0, 0), shuffled(r, [[H(q, b, 0), `The reflection over the line y = x has the center ${nb(`(0, ${sZ(b)})`)}.`], [H(q, 0, c), `The reflection over the line y = x has the center ${nb(`(${sZ(c)}, 0)`)}.`], [H(q, 2, -2), `The reflection over the line y = x has the center ${nb(`(${M}2, 2)`)}.`]] as [Gr, string][]), `Switch x and y in ${nb(`y = ${q}/x`)}: ${nb(`x = ${q}/y`)}, and that is ${nb(`y = ${q}/x`)} again. Its graph does not change when you reflect it over the line y = x.`);
  }),
];

// ======================= 5.6.5 find values of inverse functions from tables =======================
/** f and g share many numbers with the x-values, and no value stands there twice */
export const tabs = (r: Rnd) => { const x0 = int(r, -3, 1), xs = [0, 1, 2, 3, 4, 5].map((k) => x0 + k), pool = Array.from({ length: 9 }, (_, i) => x0 - 1 + i), f = shuffled(r, pool).slice(0, 6), g = shuffled(r, pool).slice(0, 6), L1 = (l: number[]) => ({ v: (x: number | undefined): number | undefined => (x === undefined ? undefined : l[xs.indexOf(x)]), i: (y: number | undefined): number | undefined => (y === undefined ? undefined : xs[l.indexOf(y)]) }); return { xs, f: L1(f), g: L1(g), fy: f, gy: g, pic: tab2(xs, f, g) }; };
const TB = (r: Rnd) => form(r, "Use the table of f and g.", "The table belongs to f and g."), ROW = (n: string, y: number) => `Look for ${sZ(y)} in the row of ${n}(x), and read the x above it.`;
const it: Gen[] = [
  retry((r, l) => {
    const t = tabs(r), a = pick(r, t.fy), b = pick(r, t.gy), k = sg(r), p = t.f.i(a)!, q = t.g.i(b)!, A = p + k * q; if (p === a || q === b) return undefined;
    return N(r, l, `${TB(r)} ${wh(r, nb(`${I("f", a)} ${k < 0 ? M : "+"} ${I("g", b)}`))}`, A, [[a + k * b, "Those are the values that you look for. Read the x above them."], ...wrongs([[t.f.v(a) !== undefined && t.g.v(b) !== undefined ? t.f.v(a)! + k * t.g.v(b)! : undefined, "For the inverse, begin in the lower row, and read the x."]]), [p - k * q, "Look at the sign in the middle."], [q - p, "Look at the order and at the signs."]], `${nb(`f(${sZ(p)}) = ${sZ(a)}`)} and ${nb(`g(${sZ(q)}) = ${sZ(b)}`)}. So you get ${nb(`${sZ(p)} ${k < 0 ? M : "+"} ${pq(q)} = ${sZ(A)}`)}.`, { pic: t.pic });
  }),
  retry((r, l) => {
    const t = tabs(r), y = pick(r, t.fy), x = t.f.i(y)!, A = t.g.v(x)!; if (x === y || A === y || A === x) return undefined;
    return N(r, l, `${TB(r)} ${wh(r, `g(${I("f", y)})`)}`, A, [[x, `That is only ${I("f", y)}. Now look up g there.`], ...wrongs([[t.g.v(y), `That is g(${sZ(y)}). Begin with ${I("f", y)}.`], [t.g.v(t.f.v(y)), `That is g(f(${sZ(y)})). ${ROW("f", y)}`], [t.f.v(x), `That is f(${sZ(x)}). The second step uses g.`]])], `${nb(`f(${sZ(x)}) = ${sZ(y)}`)}, so ${nb(`${I("f", y)} = ${sZ(x)}`)}. Then ${nb(`g(${sZ(x)}) = ${sZ(A)}`)}.`, { pic: t.pic });
  }),
  retry((r, l) => {
    const t = tabs(r), x = pick(r, t.xs), v = t.g.v(x)!, A = t.f.i(v); if (A === undefined || A === v || A === x || v === x) return undefined;
    return N(r, l, `${TB(r)} ${wh(r, `f⁻¹(g(${sZ(x)}))`)}`, A, [[v, `That is only g(${sZ(x)}). ${ROW("f", v)}`], ...wrongs([[t.f.v(v), `That is f(g(${sZ(x)})). ${ROW("f", v)}`], [t.f.v(x), `That is f(${sZ(x)}). Begin with g.`], [t.g.v(t.f.i(x)), `That is g(${I("f", x)}). ${ORDER}`]])], `${nb(`g(${sZ(x)}) = ${sZ(v)}`)}. And ${nb(`f(${sZ(A)}) = ${sZ(v)}`)}, so ${nb(`${I("f", v)} = ${sZ(A)}`)}.`, { pic: t.pic });
  }),
  retry((r, l) => {
    const t = tabs(r), y = pick(r, t.gy), x = t.g.i(y)!, A = t.f.i(x); if (A === undefined || x === y || A === x || A === y) return undefined;
    return N(r, l, `${TB(r)} ${wh(r, `f⁻¹(${I("g", y)})`)}`, A, [[x, `That is only ${I("g", y)}. ${ROW("f", x)}`], ...wrongs([[t.f.v(x), `The second step is ${I("f", x)}, not f(${sZ(x)}).`], [t.g.i(t.f.i(y)), `That is g⁻¹(${I("f", y)}). ${ORDER}`], [t.f.v(t.g.v(y)), "Both steps use inverse functions. Look in the lower rows."]])], `${nb(`g(${sZ(x)}) = ${sZ(y)}`)}, so ${nb(`${I("g", y)} = ${sZ(x)}`)}. And ${nb(`f(${sZ(A)}) = ${sZ(x)}`)}, so ${nb(`${I("f", x)} = ${sZ(A)}`)}.`, { pic: t.pic });
  }),
  retry((r, l) => {
    const t = tabs(r), c = z(r, 1, 6), a = pick(r, [1, 2, 3]), y = pick(r, t.fy), x = t.f.i(y)!, v = a * y + c; if (x === v || x === y || v === y) return undefined;
    return N(r, l, `${TB(r)} ${nb(`h(x) = ${a === 1 ? "" : a}f(x) ${pm(c)}`)}. ${wh(r, I("h", v))}`, x, [[y, `That is the value f(x). ${ROW("f", y)}`], ...wrongs([[t.f.i(v), `First take back the steps of h: f(x) is not ${sZ(v)}.`], [t.f.v(y), `That is f(${sZ(y)}). ${ROW("f", y)}`], [t.f.i(y + 1), `f(x) must be ${sZ(y)}.`], [t.g.i(y), "That is the row of g. Here you need f."]])], `h(x) must be ${sZ(v)}: ${nb(`${a === 1 ? "" : a}f(x) ${pm(c)} = ${sZ(v)}`)}. So f(x) = ${sZ(y)}, and the table gives x = ${sZ(x)}.`, { pic: t.pic });
  }),
  retry((r, l) => {
    const t = tabs(r), n = pick(r, t.xs), x = t.g.v(n)!, A = t.f.v(x); if (A === undefined || A === x || x === n) return undefined;
    return N(r, l, `${TB(r)} ${form(r, `For which x is ${nb(`f⁻¹(x) = g(${sZ(n)})`)}?`, `${nb(`f⁻¹(x) = g(${sZ(n)})`)}. What is x?`)}`, A, [[x, `That is g(${sZ(n)}), the value of f⁻¹(x). The x is f(${sZ(x)}).`], ...wrongs([[t.f.i(x), `That is ${I("f", x)}. If f⁻¹(x) is ${sZ(x)}, then x is f(${sZ(x)}).`], [t.f.v(n), `That is f(${sZ(n)}). Begin with g(${sZ(n)}).`], [t.g.v(x), `The last step uses f, not g.`]])], `${nb(`g(${sZ(n)}) = ${sZ(x)}`)}, so ${nb(`f⁻¹(x) = ${sZ(x)}`)}. This means ${nb(`x = f(${sZ(x)}) = ${sZ(A)}`)}.`, { pic: t.pic });
  }),
];
export const QB = { fo, c1, c2, c3, c4, ii, ig, fi, gi, it };
export { at, bk, CB, CU3, fg, fgP, fn, gph, I, ORDER, tabs as tables, TB, wh };
