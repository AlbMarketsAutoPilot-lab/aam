// Algebra 2 Topic 4, Lessons 4.1 to 4.3: inverse variation, graphs of rational functions, products and quotients (Common Core A-CED.A.2, A-APR.D.6, D.7,
// A-SSE.A.2, F-IF.C.7d). All of it is new after Algebra 1, which has only direct variation and polynomials; factoring comes from Topics 2 and 3.
import { int, pick, type Rnd } from "../gk";
import { tb, TX } from "../g7/t02";
import { F, li, type Pl, same, sum, T, up0, WR } from "./poly03";
import { N, P, sg } from "./quad02";
import { cut, fr, fT, L, marks, mT, pf, plusT, ra, type Ra, rg, RQ, slips, times, turn, X1 } from "./rat04";
import { abs, form, G, type Gen, gcd, half, imp, isI, M, nb, pt, retry, sZ, type TC, u, X, z } from "./shared";

const some = (r: Rnd, n: number, hi: number): number[] => { const s = new Set<number>(); while (s.size < n) s.add(z(r, 1, hi)); return [...s]; };
const nice = (v: number, d = 12) => { for (let i = 1; i <= d; i++) if (abs(v * i - Math.round(v * i)) < 1e-9) return true; return false; };
const UP = "That is upside down: look at what stands above the line.";
const sim = (r: Rnd, e: string) => form(r, `Which expression is equal to ${e} in simplest form?`, `Simplify ${e}.`);

// ======================= 4.1.1 inverse variation =======================
const hrs = (n: number) => `${imp(n)} ${n === 1 ? "hour" : "hours"}`;
const iv: Gen[] = [
  retry((r, l) => {
    const a = z(r, 2, 12), b = int(r, 2, 15), k = a * b;
    if (half(r)) return P(r, l, `y varies inversely with x. y is ${sZ(b)} when x is ${sZ(a)}. ${form(r, "Which equation fits?", "What is the equation?")}`, nb(`y = ${fr(sZ(k), "x")}`), [[b % a === 0 ? nb(`y = ${b / a === 1 ? "" : sZ(b / a)}x`) : nb(`y = ${b}x/${a < 0 ? `(${sZ(a)})` : a}`), "That is direct variation: y is a number times x. Here the product of x and y stays the same."], [nb(`y = ${sZ(k)}x`), "Then y would grow with x. Divide the product by x."], [nb(`y = ${fr(sZ(-k), "x")}`), `The product is ${nb(`${sZ(a)} ${X} ${b} = ${sZ(k)}`)}. Look at its sign.`], [nb(`y = ${fr(sZ(a + b), "x")}`), "Multiply x and y to find k, do not add them."]], `For inverse variation, the product of x and y is always k. Here ${nb(`k = ${sZ(a)} ${X} ${b} = ${sZ(k)}`)}.`);
    const c = z(r, 2, 15), A = k / c; if (abs(c) === abs(a) || !nice(A, 4)) return undefined;
    return N(r, l, `y varies inversely with x. y is ${sZ(b)} when x is ${sZ(a)}. ${form(r, `What is y when x is ${sZ(c)}?`, `Find y for x = ${sZ(c)}.`)}`, A, [[(b * c) / a, "That is direct variation. Here the product of x and y stays the same, not the quotient."], [k, `That is the product k. Divide it by ${sZ(c)}.`], [b + a - c, "The product stays the same, not the sum."], [-A, WR]], `The product is always ${nb(`${sZ(a)} ${X} ${b} = ${sZ(k)}`)}. So y = ${fr(sZ(k), sZ(c)).replace(/\/\(−(\d+)\)/, `/(${M}$1)`)}${isI(A) ? ` = ${sZ(A)}` : `, that is ${imp(A)}`}.`);
  }),
  retry((r, l) => {
    const k = pick(r, [12, 24, 30, 36, 48, 60, 72]), D = [1, 2, 3, 4, 5, 6, 8, 10, 12].filter((d) => k % d === 0), i = int(r, 0, D.length - 4), x = D.slice(i, i + 4), y = x.map((d) => k / d), c = int(r, 2, 6), s = y[0] + x[0], q = y[0], e = (Y: number[]) => ({ t: TX(x, Y), pic: tb(x, Y) }), w = y.map((v, j) => (j > 1 ? v + (j === 2 ? 1 : 2) : v)), dn = x.map((_, j) => q - j * Math.max(1, Math.floor(q / 6))); if (new Set([s, q]).size < 2 || dn.every((v, j) => v === y[j]) || dn.some((v) => v < 1)) return undefined;
    return G(r, l, form(r, "In which table does y vary inversely with x?", "Which table shows an inverse variation?"), e(y), [[e(x.map((v) => v * c)), `Here y is always ${c} times x. That is direct variation.`], [e(dn), `y falls, but the products x ${X} y are not equal.`], [e(w), `The first two products are ${k}, but the other ones are not.`]], `The product of x and y is always ${k}.`);
  }),
  retry((r, l) => {
    const k = sg(r) * int(r, 1, 8), f = (x: number) => k / x, p = marks(f, 2, [0]); if (p.length < 2) return undefined; const y = (t: string) => nb(`y = ${t}`), o = p[1];
    return P(r, l, form(r, "Which equation belongs to this graph?", "Which equation has this graph?"), y(fr(sZ(k), "x")), [[y(fr(sZ(-k), "x")), `At x = ${sZ(o[0])}, this gives ${sZ(-o[1])}, but the graph has the height ${sZ(o[1])}.`], [y(k === 1 ? "x" : k === -1 ? `${M}x` : `${sZ(k)}x`), "That is a straight line through the origin."], [y(fr(sZ(k + Math.sign(k)), "x")), `Multiply the numbers of a marked point: ${nb(`${sZ(o[0])} ${X} ${o[1] < 0 ? `(${sZ(o[1])})` : o[1]} = ${sZ(k)}`)}.`], [y(k < 0 ? `${M}x/${abs(k) + 1}` : `x/${k + 1}`), "That is a straight line. This graph has two branches."]], `The graph has two branches, so it shows an inverse variation. For the marked point ${pt(o)}, the product is ${nb(`${sZ(o[0])} ${X} ${o[1] < 0 ? `(${sZ(o[1])})` : o[1]} = ${sZ(k)}`)}.`, { pic: rg(f, [0], undefined, { pts: p }) });
  }),
  retry((r, l) => {
    const n = int(r, 0, 2);
    if (n === 0) {
      const a = int(r, u(4, 3), u(12, 7)) * 10, b = int(r, u(4, 3), u(12, 7)) * 10, t = int(r, 2, 9), A = (a * t) / b, s = (v: number) => `${v} ${u("km/h", "mph")}`, d = `${sZ(a * t)} ${u("kilometers", "miles")}`; if (a === b || !isI(A) || a * t > 900) return undefined;
      return N(r, l, `At ${s(a)}, a drive takes ${hrs(t)}. ${form(r, `How long does the same drive take at ${s(b)}?`, `How long does it take to drive the same way at ${s(b)}?`)}`, A, [[(b * t) / a, "That is direct variation. At a higher speed, the time is shorter."], [t + (a - b) / 10, "The product of speed and time stays the same, not the sum."], [t, "With another speed, the time changes, too."]], `The product of speed and time stays the same: ${d}. Divide it by the new speed: ${nb(`${sZ(a * t)} ÷ ${b} = ${A}`)}.`, { f: hrs, below: false });
    }
    if (n === 1) {
      const a = int(r, u(5, 10), u(12, 24)) * u(5, 5), b = int(r, u(5, 10), u(18, 36)) * 5, d = int(r, u(10, 10), u(20, 20)) * u(10, 4), A = (a * d) / b, m = u("kilograms", "pounds"), c = u("centimeters", "inches"); if (a === b || !isI(A) || A < u(60, 24) || A > u(200, 80)) return undefined;
      return N(r, l, `A seesaw is in balance when weight times distance from the middle is the same on both sides. A child of ${a} ${m} sits ${d} ${c} from the middle. ${form(r, `How far from the middle must a person of ${b} ${m} sit?`, `At which distance from the middle must a person of ${b} ${m} sit?`)}`, A, [[(b * d) / a, "The heavier one sits closer to the middle. This turns it around."], [d + a - b, "The product stays the same, not the sum."], [d, "With another weight, the distance changes, too."]], `The product is ${nb(`${a} ${X} ${d} = ${sZ(a * d)}`)} on both sides. So the distance is ${nb(`${sZ(a * d)} ÷ ${b} = ${A}`)} ${c}.`, { f: (v) => `${imp(v)} ${v === 1 ? u("centimeter", "inch") : c}`, below: false });
    }
    const a = int(r, 3, 12), t = int(r, 2, 15), b = int(r, 2, 15), A = (a * t) / b, w = pick(r, ["paint a fence", "plant the trees in a park", "pack all the boxes for a move", "decorate a hall"]); if (a === b || !isI(A) || A > 40 || A < 2) return undefined;
    return N(r, l, `${a} people need ${hrs(t)} to ${w}. All of them work equally fast. ${form(r, `How long do ${b} people need?`, `How many hours do ${b} people need?`)}`, A, [[(b * t) / a, `${b > a ? "More" : "Fewer"} people need ${b > a ? "less" : "more"} time, not ${b > a ? "more" : "less"}.`], [t + a - b, "The product of people and hours stays the same, not the sum."], [a * t, `That is how long one person needs. Divide by ${b}.`]], `The product of people and hours stays the same: ${nb(`${a} ${X} ${t} = ${a * t}`)}. So ${b} people need ${nb(`${a * t} ÷ ${b} = ${A}`)} hours.`, { f: hrs, below: false });
  }),
  retry((r, l) => {
    const a = int(r, 1, 6), b = int(r, 1, 8), m = pick(r, [1, 1, 2, 3, 4, 5, 1 / 2]), y = m * b * b, A = m * a * a; if (a === b || gcd(a, b) > 1 || !isI(y) || y > 200) return undefined;
    return N(r, l, `y varies inversely with the square of x. y is ${y} when x is ${a}. ${form(r, `What is y when x is ${b}?`, `Find y for x = ${b}.`)}`, A, [[m * a * b, `Square x first. The product of y and x² stays the same, not that of y and x.`], [(y * b * b) / (a * a), "y gets smaller when x gets greater, and the other way around."], [(y * a) / (b * b), `Square ${a}, too, when you work out the product.`], [y * a * a, `That is the product k. Divide it by ${nb(`${b}²`)}.`], [(y * a * a) / (2 * b), `${nb(`${b}²`)} means ${nb(`${b} ${X} ${b}`)}, not ${nb(`2 ${X} ${b}`)}.`]], `The product of y and x² is always ${nb(`${y} ${X} ${a * a} = ${sZ(y * a * a)}`)}. Divide it by ${nb(`${b}² = ${b * b}`)}.`, { below: false });
  }),
  retry((r, l) => {
    const [p, q, d] = pick(r, [[25, 20, 1], [100, 50, 1], [300, 75, 1], [150, 60, 1], [400, 80, 1], [900, 90, 1], [20, 25, 0], [50, 100, 0], [75, 300, 0], [60, 150, 0], [80, 400, 0], [90, 900, 0]]), up = d === 1, f = up ? 100 + p : 100 - p, g = up ? 100 - q : 100 + q, n = pick(r, ["y varies inversely with x.", "The product of x and y is always the same.", "x and y vary inversely."]), W = (v: number) => `It ${up ? "falls" : "grows"} by ${v}%`;
    return P(r, l, `${n} x ${up ? "grows" : "falls"} by ${p}%. ${form(r, "How does y change?", "What happens to y?")}`, W(q), [[W(p), `Try x = 100 and y = 100. The product must still be 10,000 when x is ${f}.`], [`It ${up ? "grows" : "falls"} by ${up ? p : Math.min(p, 99)}%`, `When x ${up ? "grows" : "falls"}, y ${up ? "falls" : "grows"}.`], [up ? W(100 - q === q ? 25 : 100 - q) : W(g), up ? (100 - q === q ? "Divide 100 by the new factor and compare with 100%." : `y is then ${g}% of the old value. The question asks for the change.`) : `y is then ${sZ(g)}% of the old value. That is a change of ${q}%.`], [W(q < 40 ? q + 10 : q - 10), "Divide 100 by the new factor and compare with 100%."]], `x is multiplied by ${imp(f / 100)}. So y is divided by ${imp(f / 100)}: it becomes ${sZ(g)}% of the old value.`);
  }),
];

// ======================= 4.2.1 asymptotes and excluded values =======================
const and = (...l: number[]) => li(up0(l));
const ar: Gen[] = [
  retry((r, l) => {
    const [p, q, a] = some(r, 3, 8), f = ra([L(a)], [L(p), L(q)]); if (p === -q || a === -p || a === -q) return undefined;
    return P(r, l, `${F(mT(f))}. ${form(r, "Which numbers can x not be?", "Which numbers are not in the domain of f?")}`, and(p, q), [[and(-p, -q), `Factor the denominator: ${pf(1, [L(p), L(q)])}. A factor is 0 when x has the opposite sign of its number.`], [sZ(a), "There the numerator is 0, and f(x) is 0. That is allowed."], [and(p, q, a), `At x = ${sZ(a)}, only the numerator is 0. That is allowed.`], [sZ(-p * q), "Set the whole denominator to 0, not only a part of it."]], `The denominator must not be 0. It is ${pf(1, [L(p), L(q)])}, so it is 0 at ${sZ(Math.min(p, q))} and at ${sZ(Math.max(p, q))}.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 9), d = int(r, 2, 9), c = z(r, 1, 9), g = z(r, 1, 9), b = z(r, 1, 9), e = z(r, 1, 9), k = pick(r, ["eq", "eq", "lo", "hi"]), y = (v: number) => nb(`y = ${imp(v)}`), none = "There is none", n: Pl = k === "lo" ? [a, c] : [a, b, c], m: Pl = k === "hi" ? [d, g] : [d, e, g]; if (abs(a) === d || abs(c / g) === abs(a / d) || abs(c / g) === abs(d / a)) return undefined;
    const deg = (v: Pl) => v.length - 1;
    return P(r, l, `${F(fr(T(n), T(m)))}. ${form(r, "What is the horizontal asymptote of the graph?", "Which horizontal asymptote does the graph have?")}`, k === "eq" ? y(a / d) : k === "lo" ? y(0) : none, ([[y(a / d), `Compare the degrees first: ${deg(n)} above the line and ${deg(m)} below it.`], [y(0), k === "hi" ? "The numerator has the higher degree, so f(x) grows or falls without end." : "The degrees are equal, so the numbers in front of the highest powers decide."], [none, k === "eq" ? "The degrees are equal. So f(x) comes closer and closer to one number." : "The denominator has the higher degree. So f(x) comes closer and closer to one number."], [y(c / g), "That is f(0). For an asymptote, look at very large x."], ...(k === "eq" ? [[y(d / a), UP]] as TC : [])] as TC).filter(([t]) => t !== (k === "eq" ? y(a / d) : k === "lo" ? y(0) : none)), k === "eq" ? `Above and below the line, the highest power is ${nb("x²")}. For very large x, only the numbers in front of it count: ${sZ(a)} and ${d}.` : k === "lo" ? "The denominator has the higher degree. For very large x, it is much greater than the numerator, so f(x) comes close to 0." : "The numerator has the higher degree. For very large x, f(x) grows or falls without end.");
  }),
  retry((r, l) => {
    const h = z(r, 1, 3), k = z(r, 1, 3), a = z(r, 1, 4), f = (x: number) => a / (x - h) + k, p = marks(f, 2, [h]), w = (A: number, H: number, K: number) => F(nb(`${sZ(A)}/(${T(L(H))})${plusT(K)}`)); if (p.length < 2 || abs(h) === abs(k)) return undefined;
    return P(r, l, form(r, "Which function belongs to this graph?", "Which rule matches this graph?"), w(a, h, k), [[w(a, -h, k), `The vertical asymptote is at x = ${sZ(h)}. There the denominator must be 0.`], [w(a, h, -k), `The horizontal asymptote is at y = ${sZ(k)}.`], [w(-a, h, k), `Put in a marked point: for x = ${sZ(p[0][0])}, f(x) must be ${sZ(p[0][1])}.`], [w(a, k, h), "The two asymptotes have changed places."]], `The dashed lines are the asymptotes x = ${sZ(h)} and y = ${sZ(k)}. So the rule has ${nb(T(L(h)))} below the line and ${k > 0 ? "adds" : "subtracts"} ${abs(k)}. The marked points fit the number ${sZ(a)}.`, { pic: rg(f, [h], k, { pts: p }) });
  }),
  retry((r, l) => {
    const [p, q, s] = some(r, 3, 7), f = ra([L(p), L(q)], [L(p), L(s)]), v = (p - q) / (p - s), x = (n: number) => nb(`x = ${sZ(n)}`); if (p === -s || p === -q || s === -q) return undefined; const e = `${F(mT(f))}.`, why = `${nb(`f(x) = ${fr(pf(1, f.n), pf(1, f.d))}`)}. The factor (${T(L(p))}) cancels`;
    return half(r) ? P(r, l, `${e} ${form(r, "Which vertical asymptote does the graph have?", "What is the vertical asymptote of the graph?")}`, x(s), [[`${x(Math.min(p, s))} and ${x(Math.max(p, s))}`, `The factor for x = ${sZ(p)} cancels, so there is only a hole.`], [x(p), "This factor is above and below the line. It cancels, so there is a hole."], [x(q), "There the numerator is 0. The graph crosses the x-axis."], [x(-s), "Look at the sign: where is the factor 0?"]], `${why}, so there is a hole at x = ${sZ(p)}. The asymptote belongs to the factor that stays below the line.`)
      : P(r, l, `${e} ${form(r, "Where does the graph have a hole?", "At which point does the graph have a hole?")}`, pt([p, v]), [[pt([p, 0]), "Put x into the simplified rule to find the height of the hole."], [pt([s, 0]), `At x = ${sZ(s)}, there is a vertical asymptote, not a hole.`], [pt([p, 1 / v]), "The height is upside down."], [pt([-p, (-p - q) / (-p - s)]), "Look at the sign: where is the common factor 0?"], [pt([q, 0]), "There the graph crosses the x-axis."]], `${why}. In the simplified rule ${fT(ra([L(q)], [L(s)]))}, put in x = ${sZ(p)}: the height is ${imp(v)}.`);
  }),
  retry((r, l) => {
    const h = z(r, 1, 3), k = z(r, 1, 3), a = z(r, 1, 4); if (abs(h) === abs(k) || a === k * h) return undefined;
    const g = (A: number, H: number, K: number) => { const f = (x: number) => A / (x - H) + K, p = marks(f, 2, [H]); return { t: nb(`x = ${sZ(H)}, y = ${sZ(K)}; through ${p.map(pt).join(" and ")}`), pic: rg(f, [H], K, { pts: p, sm: true }), n: p.length }; }, o = [g(a, h, k), g(a, -h, k), g(a, h, -k), g(-a, h, k), g(a, k, h)]; if (o.some((e) => !e.n)) return undefined; const e = o.map(({ t, pic }) => ({ t, pic }));
    return G(r, l, form(r, `Which graph belongs to ${F(fr(T([k, a - k * h]), T(L(h))))}?`, `Which is the graph of ${F(fr(T([k, a - k * h]), T(L(h))))}?`), e[0], [[e[1], `The denominator is 0 at x = ${sZ(h)}. There is the vertical asymptote.`], [e[2], `The horizontal asymptote comes from the numbers in front of x: y = ${sZ(k)}.`], [e[3], `Put in x = ${sZ(h + 1)}: f(x) is ${sZ(k + a)}. So the graph lies on the other side of its asymptotes.`], [e[4], "The two asymptotes have changed places."]], `The denominator is 0 at x = ${sZ(h)}, and the numbers in front of x give y = ${sZ(k)}. Then one point shows where the branches are: f(${sZ(h + 1)}) = ${sZ(k + a)}.`);
  }),
  retry((r, l) => {
    const [p, q, s] = some(r, 3, 8), k = pick(r, [1, 2, 3, -1, -2]), f = ra([L(p), L(q)], [L(p), L(s)], k); if (p === -s || p === -q || q === -s) return undefined;
    return N(r, l, `${F(mT(f))}. ${form(r, "At which x does the graph cross the x-axis?", "Where does the graph cross the x-axis? Give x.")}`, q, [[p, `There the denominator is 0, too. The graph has a hole at x = ${sZ(p)}.`], [s, "There the denominator is 0. That is the vertical asymptote."], [-q, WR]], `${nb(`f(x) = ${fr(pf(k, f.n), pf(1, f.d))}`)}. The numerator is 0 at ${sZ(p)} and ${sZ(q)}. But x = ${sZ(p)} is not in the domain, so only ${sZ(q)} is left.`, { int: true });
  }),
];

// ======================= 4.3.1 simplify rational expressions =======================
const TERM = `${nb("x²")} is a term, not a factor. Only common factors cancel.`;
const sr: Gen[] = [
  retry((r, l) => {
    const [c, a, b] = some(r, 3, 9), f = ra([L(c), L(a)], [L(c), L(b)]); if (c === -a || c === -b || a === -b) return undefined;
    return RQ(r, l, sim(r, mT(f)), f, [[ra([L(-a)], [L(-b)]), "Look at the signs when you factor."], [ra([L(b)], [L(a)]), UP], [ra([[-(c + a), c * a]], [[-(c + b), c * b]]), TERM], [ra([L(c)], [L(b)]), `The factor (${T(L(c))}) is above and below the line. It cancels.`]], `Factor both: ${fr(pf(1, f.n), pf(1, f.d))}. The common factor (${T(L(c))}) cancels.`);
  }),
  retry((r, l) => {
    const a = pick(r, [4, 6, 8, 9, 10, 12, 15]), b = pick(r, [6, 8, 9, 12, 14, 15, 20]), c = z(r, 2, 6), i = int(r, 1, 3), j = int(r, 1, 3), g = gcd(a, b), xs = (n: number) => Array.from({ length: n }, () => X1), f = ra([...xs(i), [1, c]], xs(j), a, b), w = (i1: number, j1: number, k = a, m = b) => ra([...xs(i1), [1, c]], xs(j1), k, m); if (g < 2 || a === b) return undefined;
    return RQ(r, l, sim(r, mT(f)), f, [[w(i + 1, j), "Count the factors x above and below the line once more."], [w(i, j + 1), "Count the factors x above and below the line once more."], [w(i, j, b, a), "The numbers are upside down."], [ra([...xs(i), [1, a * c]], xs(j), a, b), "Take the common factor out of both terms, not only out of the first one."], [ra(xs(i), xs(j), a * (c + 1), b), `${nb(`x ${c < 0 ? M : "+"} ${abs(c)}`)} is a sum. It cannot become one term.`]], `The numerator is ${pf(a, [...xs(i), [1, c]])}. Cancel ${g > 1 ? `the common factor ${g}` : ""}${Math.min(i, j) ? ` and every x that is above and below the line` : ""}.`);
  }),
  retry((r, l) => {
    const p = int(r, 2, 9), q = z(r, 1, 9), s = half(r) ? 1 : -1, d = [L(s * p), L(q)], f = ra([L(p), L(-p)], d, -1), K = ra([L(-s * p)], [L(q)], -1); if (abs(q) === p) return undefined;
    return RQ(r, l, sim(r, fr(sum([[p * p, ""], [-1, "x²"]]), T([1, -s * p - q, s * p * q]))), f, [[{ ...K, k: [1, 1] }, `The numerator has ${M}x², so a minus sign stays.`], [ra([L(s * p)], [L(q)], -1), `The factor (${T(L(s * p))}) cancels. The other factor stays.`], [ra([L(-s * p)], [L(-q)], -1), "Look at the signs when you factor the denominator."], [turn(K), UP]], `${nb(`${sum([[p * p, ""], [-1, "x²"]])} = ${M}(x² ${M} ${p * p}) = ${M}${pf(1, [L(p), L(-p)])}`)}, and the denominator is ${pf(1, d)}. The factor (${T(L(s * p))}) cancels.`);
  }),
  retry((r, l) => {
    const c = z(r, 1, 6), q = z(r, 1, 9), t = half(r) ? q : -c, f = ra([L(c), [1, c, c * c]], [L(c), L(t)]), w = (m: Pl) => ra([m], [L(t)]); if (t === c || (t === -c && abs(c) < 2)) return undefined;
    return RQ(r, l, sim(r, mT(f)), f, [[w([1, 2 * c, c * c]), `The middle term is ${sZ(c)} times x, not twice as much.`], [w([1, -c, c * c]), "Look at the sign of the middle term in the pattern for cubes."], [w([1, 0, c * c]), "The second factor of the pattern has three terms."], [ra([[1, c, c * c]], [L(-t)]), "Look at the sign in the denominator."]], `Use the pattern for cubes: ${nb(`${T([1, 0, 0, -(c ** 3)])} = ${pf(1, f.n)}`)}. The denominator is ${pf(1, f.d)}. The factor (${T(L(c))}) cancels.`);
  }),
  retry((r, l) => {
    const a = int(r, 2, 4), b = z(r, 1, 7), c = int(r, 1, 3), d = z(r, 1, 7), e = int(r, 1, 3), g = z(r, 1, 7), A: Pl = [a, b], C: Pl = [c, d], E: Pl = [e, g], f = ra([A, C], [A, E]); if (gcd(a, abs(b)) > 1 || gcd(c, abs(d)) > 1 || gcd(e, abs(g)) > 1 || c * e < 2 || same(A, C) || same(A, E) || c * g === d * e || same(C, [e, -g])) return undefined;
    return RQ(r, l, sim(r, mT(f)), f, [[ra([E], [C]), UP], [ra([[a * d + b * c, b * d]], [[a * g + b * e, b * g]], c, e), TERM], [ra([A], [E]), `The factor (${T(A)}) is above and below the line. It cancels.`]], `Factor both: ${fr(pf(1, f.n), pf(1, f.d))}. The common factor (${T(A)}) cancels.`, slips(ra([C], [E])));
  }),
  retry((r, l) => {
    const [p, q, s] = some(r, 3, 8), f = ra([L(p), L(q)], [L(p), L(s)]), ne = (...v: number[]) => up0(v).map((n) => nb(`x ≠ ${sZ(n)}`)).join(" and "), e = fT(cut(f)), o = (g: string, ...v: number[]) => `${g}, ${ne(...v)}`; if (p === -q || p === -s || q === -s) return undefined;
    return P(r, l, `Simplify ${mT(f)}. ${form(r, "Which numbers can x not be?", "Also say which numbers x cannot be.")}`, o(e, p, s), [[o(e, s), `The first expression is not defined at x = ${sZ(p)} either. The simplified one must say so.`], [o(e, q, s), `At x = ${sZ(q)}, only the numerator is 0. That is allowed.`], [o(e, -p, -s), "Look at the signs: where are the factors below the line 0?"], [o(fT(ra([L(-q)], [L(-s)])), p, s), "Look at the signs when you factor."]], `Factor: ${fr(pf(1, f.n), pf(1, f.d))}. The denominator is 0 at ${sZ(p)} and ${sZ(s)}. Both stay forbidden after you cancel (${T(L(p))}).`);
  }),
];

// ======================= 4.3.2 multiply and divide =======================
const PR = (a: string, b: string) => `${a} ${X} ${b}`, DV = (a: string, b: string) => `${a} ÷ ${b}`;
const KEEP = "To divide, multiply by the second fraction turned upside down.", FLIP = "Here you multiply. Do not turn the second fraction upside down.";
const md: Gen[] = [
  retry((r, l) => {
    const [a, b, d] = some(r, 3, 9), k = int(r, 2, 6), f = ra([L(a)], [L(b)]), g = ra([L(b)], [L(d)], k); if (a === -b || b === -d) return undefined;
    return RQ(r, l, sim(r, PR(mT(f), mT(g))), times(f, g), [[ra([L(a)], [L(d)]), `${nb(`${T([k, -k * b])} = ${pf(k, [L(b)])}`)}. The factor ${k} stays.`], [times(f, turn(g)), FLIP], [ra([L(a), L(b)], [L(d)], k), `The factor (${T(L(b))}) is also below the line. It cancels.`], [ra([L(a)], [L(d)], 1, k), `The factor ${k} stands above the line.`]], `${nb(`${T([k, -k * b])} = ${pf(k, [L(b)])}`)}. The factor (${T(L(b))}) cancels across the two fractions.`, slips(ra([L(a)], [L(d)], k)));
  }),
  retry((r, l) => {
    const p = z(r, 1, 9), a = int(r, 2, 9), b = int(r, 2, 9), m = int(r, 2, 6), f = ra([X1, X1], [L(p)], a), g = ra([X1], [L(p)], b, m), v = (a * m) / b, k = (c: number, d: number, n = 1): Ra => ra(Array.from({ length: n }, () => X1), [], c, d); if (v === 1 || a === b || m === b) return undefined;
    return RQ(r, l, sim(r, DV(mT(f), mT(g))), times(f, turn(g)), [[k(a, b), `${nb(`${T([m, -m * p])} = ${pf(m, [L(p)])}`)}. The factor ${m} stays.`], [k(a * b, m, 3), KEEP], [ra([], [X1], b, a * m), "You turned the first fraction upside down. Turn the second one."], [k(a * m, b, 2), `${nb("x²")} divided by x is x.`], [k(a, b * m), `After you turn the second fraction, the ${m} stands above the line.`]], `Turn the second fraction upside down: ${PR(mT(f), mT(turn(g)))}. Now (${T(L(p))}) and one x cancel, and ${m} stays above the line.`);
  }),
  retry((r, l) => {
    const [p, q, s, t, v] = some(r, 5, 6), f = ra([L(p), L(q)], [L(p), L(s)]), g = ra([L(s), L(t)], [L(q), L(v)]); if (t === -v || p === -q && s === -t) return undefined;
    return RQ(r, l, sim(r, PR(mT(f), mT(g))), times(f, g), [[ra([L(v)], [L(t)]), UP], [ra([L(-t)], [L(-v)]), "Look at the signs when you factor."], [ra([L(q)], [L(v)]), `The factor (${T(L(q))}) cancels, and (${T(L(t))}) stays.`], [ra([L(t)], [L(s)]), `The factor (${T(L(s))}) cancels, and (${T(L(v))}) stays.`]], `Factor all four parts: ${PR(fr(pf(1, f.n), pf(1, f.d)), fr(pf(1, g.n), pf(1, g.d)))}. Three factors stand above and below the line.`);
  }),
  retry((r, l) => {
    const p = int(r, 2, 9), [s, t] = some(r, 2, 7), k = int(r, 2, 5), f = ra([L(p), L(-p)], [L(s), L(t)]), g = ra([L(p)], [L(s)], -k), A = times(f, turn(g)); if (abs(s) === p || abs(t) === p || s === -t) return undefined; const e2 = fr(sum([[k * p, ""], [-k, "x"]]), T(L(s)));
    return RQ(r, l, sim(r, DV(mT(f), e2)), A, [[ra([L(-p)], [L(t)], 1, k), `${nb(`${sum([[k * p, ""], [-k, "x"]])} = ${M}${k}(${T(L(p))})`)}. The minus sign stays.`], [ra([L(-p)], [L(t)], -k), `The factor ${k} belongs to the second numerator. After you turn that fraction, it stands below the line.`], [ra([L(p)], [L(t)], -1, k), `The factor (${T(L(p))}) cancels, and (${T(L(-p))}) stays.`], [ra([L(-p)], [L(t)], -1), `Do not lose the factor ${k}.`], [times(f, g), KEEP]], `${nb(`${sum([[k * p, ""], [-k, "x"]])} = ${M}${k}(${T(L(p))})`)}. Turn the second fraction upside down. Then (${T(L(p))}) and (${T(L(s))}) cancel, and ${M}${k} stays below the line.`);
  }),
  retry((r, l) => {
    const [p, q, s, t, w] = some(r, 5, 7), k = int(r, 2, 5), a = ra([L(p), L(q)], [L(s)]), b = ra([L(s)], [L(q)], k), c = ra([L(p), L(t)], [L(w)]), A = ra([L(w)], [L(t)], k); if (t === -w) return undefined;
    return RQ(r, l, sim(r, DV(PR(mT(a), mT(b)), mT(c))), A, [[turn(A), "You turned the wrong fractions upside down. Only the last one is divided."], [ra([L(t)], [L(w)], k), "Turn the last fraction upside down. Its denominator comes above the line."], [ra([L(w)], [L(t)]), `Do not lose the factor ${k}.`], [ra([L(-w)], [L(-t)], k), "Look at the signs when you factor."]], `The product of the first two is ${pf(k, [L(p)])}. Now multiply by the last fraction turned upside down: ${fr(T(L(w)), pf(1, [L(p), L(t)]))}. The factor (${T(L(p))}) cancels.`, slips(A));
  }),
  retry((r, l) => {
    const [a, b, c, d] = some(r, 4, 9); if (c === -b || c === -d || b === -d || a === -c) return undefined;
    return P(r, l, `${DV(mT(ra([L(a)], [L(b)])), mT(ra([L(c)], [L(d)])))}. ${form(r, "Which numbers can x not be?", "For which x is this not defined?")}`, and(b, c, d), [[and(b, d), `At x = ${sZ(c)}, the second fraction is 0, and you cannot divide by 0.`], [and(b, c), `At x = ${sZ(d)}, the second fraction itself is not defined.`], [and(a, b, c, d), `At x = ${sZ(a)}, the first fraction is 0. That is allowed.`], [and(-b, -c, -d), "Look at the signs: where are the factors 0?"]], `Neither denominator can be 0, so x is not ${sZ(b)} and not ${sZ(d)}. The second fraction must not be 0 either, because you divide by it. So x is not ${sZ(c)}.`);
  }),
];
export const QA = { iv, ar, sr, md };
