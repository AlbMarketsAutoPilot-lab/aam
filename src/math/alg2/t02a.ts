// Algebra 2 Topic 2, Lessons 2.1 to 2.3: vertex form, standard form and factored form (Common Core F-IF.B.4, B.6, C.7a, C.8a, C.9, F-BF.A.1, B.3,
// A-SSE.A.2, B.3, A-REI.B.4b, A-APR.B.3). Past Algebra 1 (Topics 7 to 9): moves from any parabola to another, f(2x) and point rules; intervals; fractions
// in front; arches; income; a system from three points; x⁴ and other substitutions; three and four factors; quadratic inequalities; irrational zeros.
import { int, pick, type Rnd } from "../gk";
import { gA, qd } from "../alg1/t08";
import { sl } from "../alg1/t09";
import { fQ } from "../alg1/t07";
import { br, E0, FT, ld, N, P, pic, qv, sg, ST, tl, VT } from "./quad02";
import { abs, form, G, type Gen, gcd, type Gr, graph, half, imp, INF, isI, iv, M, nb, pm, pt, pZ, retry, sZ, type TC, two2, u, usd, X, type XY, z } from "./shared";

/** "3 left and 2 up" */
const mvT = (h: number, k: number) => [h ? `${abs(h)} ${h > 0 ? "right" : "left"}` : "", k ? `${abs(k)} ${k > 0 ? "up" : "down"}` : ""].filter(Boolean).map(nb).join(" and ");
const rises = (h: number) => iv(h, true, INF, true), falls = (h: number) => iv(-INF, true, h, true), up = (k: number) => iv(k, false, INF, true), down = (k: number) => iv(-INF, true, k, false);
const F = (e: string, f = "f") => nb(`${f}(x) = ${e}`);
/** numbers in front with fractions, and how far from the vertex a whole height comes back */
const FR: [number, number][] = [[1 / 2, 2], [-1 / 2, 2], [1 / 3, 3], [-1 / 3, 3], [2 / 3, 3], [-2 / 3, 3], [3 / 4, 2], [-3 / 4, 2], [1 / 4, 4], [3 / 2, 2], [-3 / 2, 2]];

// ======================= 2.1.1 transformations of quadratic functions =======================
const tp: Gen[] = [
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5, -2, -3, -4]), h = z(r, 1, 9), k = z(r, 1, 12), m = z(r, 1, 9), n = z(r, 1, 9), H = h + m, K = k + n; if (!H || !K) return undefined;
    return P(r, l, `The graph of ${F(VT(a, h, k))} is moved ${mvT(m, n)}. ${form(r, "Which rule does the new graph have?", "What is the rule of the new graph?")}`, VT(a, H, K), [
      [VT(a, h - m, K), `The vertex moves from x = ${sZ(h)} to x = ${sZ(H)}. In the parentheses, its sign turns around.`], [VT(a, H, k - n), `The graph moves ${n > 0 ? "up, so add" : "down, so subtract"} ${abs(n)}.`], [VT(a, m, n), `That would be a move of ${nb(`${ld(a)}x²`)}. This graph starts at the vertex ${pt([h, k])}.`], [VT(a, -H, K), "In the parentheses stands x minus the x-value of the vertex."],
    ], `The vertex goes from ${pt([h, k])} to ${pt([H, K])}. The number in front stays ${sZ(a)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, -1, -2, 1 / 2]), h = z(r, 1, 8), k = z(r, 1, 9), m = z(r, 1, 12), n = z(r, 1, 12), H = h + m, K = k + n; if (!H || !K || abs(m) === abs(n)) return undefined;
    return P(r, l, `${F(VT(a, h, k))} and ${F(VT(a, H, K), "g")}. ${form(r, "Which move takes the graph of f to the graph of g?", "How do you move the graph of f to get the graph of g?")}`, mvT(m, n), [
      [mvT(-m, n), `The vertex goes from x = ${sZ(h)} to x = ${sZ(H)}. That is to the ${m > 0 ? "right" : "left"}.`], [mvT(m, -n), `The vertex goes from the height ${sZ(k)} to ${sZ(K)}. That is ${n > 0 ? "up" : "down"}.`], [mvT(-m, -n), "That is the way back, from g to f."], [mvT(H, K), `That would be the move from ${nb(`${ld(a)}x²`)}. Start at the vertex of f.`],
    ], `The vertex goes from ${pt([h, k])} to ${pt([H, K])}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 5, -2, -3, -4, 1 / 2]), h = z(r, 1, 9), k = z(r, 1, 12), x = half(r);
    return P(r, l, `The graph of ${F(VT(a, h, k))} is reflected over the ${x ? "x" : "y"}-axis. ${form(r, "Which rule does the new graph have?", "What is the rule of the new graph?")}`, x ? VT(-a, h, -k) : VT(a, -h, k), [
      [x ? VT(-a, h, k) : VT(-a, h, k), x ? `The vertex is reflected, too: its height ${sZ(k)} becomes ${sZ(-k)}.` : "A reflection over the y-axis does not turn the parabola upside down."], [x ? VT(a, -h, k) : VT(-a, h, -k), `That is the reflection over the ${x ? "y" : "x"}-axis.`], [VT(a, h, -k), x ? "The graph is turned upside down, so the number in front changes its sign, too." : "The heights stay the same. Only left and right change."], [VT(-a, -h, -k), "That is a reflection over both axes."],
    ], x ? `Every height gets the other sign. The vertex goes to ${pt([h, -k])}, and the parabola opens the other way.` : `Left and right change places. The vertex goes to ${pt([-h, k])}, and the parabola opens the same way.`);
  }),
  retry((r, l) => {
    const c = pick(r, [2, 3, 4]), v = z(r, 1, 5), h = c * v, a = pick(r, [1, 2, 3, -1, -2]), k = z(r, 1, 15), A = a * c * c;
    return P(r, l, `${F(VT(a, h, k))}. ${form(r, `Which rule does ${nb(`g(x) = f(${c}x)`)} have?`, `What is ${nb(`f(${c}x)`)} in vertex form?`)}`, VT(A, v, k), [
      [VT(a * c, v, k), `The ${c} is squared, too: ${nb(`(${c}x)² = ${c * c}x²`)}.`], [VT(A, h, k), `Take the ${c} out of the whole parentheses: ${nb(`${c}x ${pm(-h)} = ${c}(x ${pm(-v)})`)}.`], [VT(a, v, k), `The ${c} does not disappear. It comes out of the square as ${c * c}.`], [VT(a, h * c, k), `The graph is pressed together, so the vertex comes closer to the y-axis.`],
    ], `${nb(`${c}x ${pm(-h)} = ${c}(x ${pm(-v)})`)}. Squared, the ${c} becomes ${c * c}${a === 1 ? "." : `, and ${sZ(a)} ${X} ${c * c} = ${sZ(A)}.`}`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, -1, -2]), h = z(r, 1, 6), k = z(r, 1, 6), m = z(r, 1, 6), c = pick(r, [-1, 2, -2, 3, -3, -4]), H = h + m, K = k * c; if (!H) return undefined;
    return P(r, l, `${F(VT(a, h, k))}. Every point (x, y) of its graph goes to ${nb(`(x ${pm(m)}, ${c === -1 ? M : sZ(c)}y)`)}. ${form(r, "Which rule does the new graph have?", "What is the rule of the new graph?")}`, VT(a * c, H, K), [
      [VT(a * c, H, k), `The height of the vertex is multiplied by ${sZ(c)}, too.`], [VT(a * c, h - m, K), `The vertex moves from x = ${sZ(h)} to x = ${sZ(H)}.`], [VT(a, H, K), `All heights are multiplied by ${sZ(c)}, so the number in front is, too.`], [VT(a * c, -H, K), "In the parentheses stands x minus the x-value of the vertex."],
    ], `The vertex ${pt([h, k])} goes to ${pt([H, K])}. The number in front becomes ${sZ(a)} ${X} ${pZ(c)} = ${sZ(a * c)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, -1, -2]), h = z(r, 1, 9), k = z(r, 1, 9), c = pick(r, [2, 3, 4, 5]), n = z(r, 1, 9), first = half(r), K = first ? c * k + n : c * (k + n); if (!K || !(k + n)) return undefined; const mv = `moved ${mvT(0, n)}`, st = `stretched vertically by the factor ${c}`;
    return P(r, l, `The graph of ${F(VT(a, h, k))} is first ${first ? st : mv} and then ${first ? mv : st}. ${form(r, "Which rule does it have then?", "What is its new rule?")}`, VT(a * c, h, K), [
      [VT(a * c, h, first ? c * (k + n) : c * k + n), `The order counts. Here the ${first ? "stretch" : "move"} comes first.`], [VT(a * c, h, k + n), `The stretch also changes the height of the vertex: multiply it by ${c}.`], [VT(a, h, K), `The stretch multiplies all heights by ${c}, so the number in front changes, too.`], [VT(a * c, c * h, K), "A vertical stretch does not move the vertex left or right."],
    ], `Follow the height of the vertex: ${first ? `${c} ${X} ${pZ(k)} = ${sZ(c * k)}, and then ${nb(`${sZ(c * k)} ${pm(n)} = ${sZ(K)}`)}` : `${nb(`${sZ(k)} ${pm(n)} = ${sZ(k + n)}`)}, and then ${c} ${X} ${pZ(k + n)} = ${sZ(K)}`}. The number in front is ${sZ(a)} ${X} ${c} = ${sZ(a * c)}.`);
  }),
];

// ======================= 2.1.2 characteristics of quadratic functions: graphs =======================
/** a parabola with a vertex off the axes */
const rq = (r: Rnd, as = [1, -1, 2, -2, 1 / 2, -1 / 2]): [number, number, number] => [pick(r, as), z(r, 1, 4), z(r, 1, 4)];
/** the vertex and a point at each side */
const two = (a: number, h: number, k: number): XY[] => { const d = isI(a) ? 1 : 2; return [[h - d, qv(a, h, k, h - d)], [h, k], [h + d, qv(a, h, k, h + d)]]; };
const qg: Gen[] = [
  retry((r, l) => {
    const [a, h, k] = rq(r), ri = half(r), A = (a > 0) === ri ? rises(h) : falls(h); if (abs(h) === abs(k)) return undefined;
    return P(r, l, form(r, `The graph shows f. On which interval does f ${ri ? "rise" : "fall"}?`, `Where does this function ${ri ? "rise" : "fall"}?`), A, [
      [(a > 0) === ri ? falls(h) : rises(h), `There the graph ${ri ? "falls" : "rises"}. Read it from left to right.`], [(a > 0) === ri ? rises(k) : falls(k), `${sZ(k)} is the height of the vertex. The interval is about x.`], [(a > 0) === ri ? rises(-h) : falls(-h), `The vertex is at x = ${sZ(h)}. Look at the sign.`], [(a > 0) === ri ? falls(k) : rises(k), `The graph turns at x = ${sZ(h)}, not at x = ${sZ(k)}.`],
    ], `The graph turns at the vertex, at x = ${sZ(h)}. From left to right, it ${a > 0 ? "falls first and then rises" : "rises first and then falls"}.`, pic(a, h, k, two(a, h, k)));
  }),
  retry((r, l) => {
    const d = pick(r, [1, 1, 2]), a = d === 1 ? pick(r, [1, -1, 2, -2, 3, -3]) : pick(r, [1, -1, 1 / 2, -1 / 2]), h = int(r, -4, 4), k = -a * d * d, p = h - d, q = h + d, ab = half(r), inn = (a > 0) !== ab; if (!p || !q || p === -q) return undefined; const In = iv(p, true, q, true), Out = two2(p, true, q, true);
    return P(r, l, form(r, `For which x is this parabola ${ab ? "above" : "below"} the x-axis?`, `The graph shows f. For which x is f(x) ${ab ? ">" : "<"} 0?`), inn ? In : Out, [
      [inn ? Out : In, `There the graph is ${ab ? "below" : "above"} the x-axis.`], [inn ? iv(-q, true, -p, true) : two2(-q, true, -p, true), "Look at the signs of the zeros."], [ab ? rises(0) : falls(0), "Ask where the heights are, but answer with the x-values there."], [(a > 0) === ab ? rises(h) : falls(h), "Rising and falling is not the question. Look where the graph crosses the x-axis."],
    ], `The graph crosses the x-axis at x = ${sZ(p)} and x = ${sZ(q)}. ${inn ? "Between" : "Outside of"} these two zeros, it is ${ab ? "above" : "below"} the axis.`, pic(a, h, k, [[p, 0], [q, 0]]));
  }),
  retry((r, l) => {
    const [a, h, k] = rq(r, [1, -1, 1 / 2, -1 / 2]), s = isI(a) ? 1 : 2, p = h - s * int(r, 0, 2), q = p + s * int(r, isI(a) ? 2 : 1, 3), P1: XY = [p, qv(a, h, k, p)], P2: XY = [q, qv(a, h, k, q)], R = (P2[1] - P1[1]) / (q - p); if (q > h + 2 * s || [P1, P2].some((e) => abs(e[1] - k) > 4) || !R || abs(h) > 3) return undefined;
    return N(r, l, form(r, `What is the average rate of change of f between the two marked points?`, `The graph shows f. Find its average rate of change from x = ${sZ(p)} to x = ${sZ(q)}.`), R, [
      [-R, `From left to right, the height changes from ${sZ(P1[1])} to ${sZ(P2[1])}. Look at the sign.`], [P2[1] - P1[1], `Divide by the change of x, ${q - p}.`], [1 / R, "Divide the change of the height by the change of x, not the other way around."], [(P1[1] + P2[1]) / 2, "That is the middle of the two heights, not a rate."], [a, "That is the number in front of the square."],
    ], `From ${pt(P1)} to ${pt(P2)}, the height changes by ${sZ(P2[1] - P1[1])} and x by ${q - p}. ${sZ(P2[1] - P1[1])} ÷ ${q - p} = ${imp(R)}.`, pic(a, h, k, [P1, P2], isI(a) ? 3 : 5) as object);
  }),
  retry((r, l) => {
    const [a, h, k] = rq(r), d = int(r, 6, 20), x = half(r) ? h + d : h - d, y = qv(a, h, k, x), A = 2 * h - x; if (!isI(y) || !x || !A || x === -A) return undefined;
    return N(r, l, `The graph shows f. Far outside the picture, f(${sZ(x)}) = ${sZ(y)}. ${form(r, `For which other x is f(x) = ${sZ(y)}?`, `Which other x has the same height ${sZ(y)}?`)}`, A, [
      [-x, `The axis of symmetry is x = ${sZ(h)}, not the y-axis.`], [h - x, `That is the way from x = ${sZ(x)} to the axis. Go on from the axis.`], [x - h, `That is how far x = ${sZ(x)} is from the axis.`], [2 * k - x, `${sZ(k)} is the height of the vertex. The axis is x = ${sZ(h)}.`], [x - 2 * h, "Look at the sign: go to the other side of the axis."],
    ], `The axis of symmetry is x = ${sZ(h)}. x = ${sZ(x)} is ${d} away from it. On the other side, that is ${nb(`${sZ(h)} ${x > h ? M : "+"} ${d} = ${sZ(A)}`)}.`, pic(a, h, k, two(a, h, k)) as object);
  }),
  retry((r, l) => {
    const [a0, h, k] = rq(r), a = abs(a0), s = half(r), H = h + int(r, 2, 9) * (s ? 1 : -1), b = pick(r, [1, 2, 3, 4]), K = z(r, 1, 9), ri = half(r), fUp = s === ri, lo = Math.min(h, H), hi = Math.max(h, H), w = ri ? "rise" : "fall"; if (!H) return undefined;
    // the one on the left opens up when both rise between the two vertices
    const A = iv(lo, true, hi, true), fa = fUp ? a : -a, gb = fUp ? -b : b;
    return P(r, l, `The graph shows f, and ${F(VT(gb, H, K), "g")}. ${form(r, `On which interval do both functions ${w}?`, `Where do f and g both ${w}?`)}`, A, [
      [falls(lo), `There f and g do not both ${w}. Look at each vertex: x = ${sZ(h)} and x = ${sZ(H)}.`], [rises(hi), `There only one of them ${ri ? "rises" : "falls"}.`], [rises(lo), `From x = ${sZ(hi)} on, one of them ${ri ? "falls" : "rises"}.`], [falls(hi), `Up to x = ${sZ(lo)}, one of them ${ri ? "falls" : "rises"}.`], [iv(Math.min(-h, -H), true, Math.max(-h, -H), true), "Look at the signs of the two vertices."],
    ], `f turns at x = ${sZ(h)} and opens ${fa > 0 ? "up" : "down"}. g turns at x = ${sZ(H)} and opens ${gb > 0 ? "up" : "down"}. So both ${w} only between the two vertices.`, pic(fa, h, k, two(fa, h, k)));
  }),
  retry((r, l) => {
    const [a, h, k] = rq(r), d = int(r, 4, 9) * sg(r), x = h + d, A = qv(a, h, k, x); if (!isI(A) || !x) return undefined;
    return N(r, l, form(r, `The graph shows f. What is f(${sZ(x)})?`, `Find the rule of this parabola. What is f(${sZ(x)})?`), A, [
      [a * d * d, `Then add the height of the vertex, ${sZ(k)}.`], [-a * d * d + k, `The parabola opens ${a > 0 ? "up" : "down"}.`], [d * d + k, `The square is multiplied by ${imp(a)}.`], [a * (x + h) ** 2 + k, `The vertex is at x = ${sZ(h)}. So the distance is ${abs(d)}.`], [2 * a * abs(d) + k, `Square the distance ${abs(d)}, do not double it.`],
    ], `The vertex is ${pt([h, k])}, and ${isI(a) ? 1 : 2} to the right of it the height changes by ${sZ(a * (isI(a) ? 1 : 4))}. So f(x) = ${VT(a, h, k)}. x = ${sZ(x)} is ${abs(d)} away from the axis: ${nb(`${imp(a).includes("/") ? `(${imp(a)})` : sZ(a)} ${X} ${d * d} ${pm(k)} = ${sZ(A)}`)}.`, pic(a, h, k, two(a, h, k)) as object);
  }),
];

// ======================= 2.1.3 write a quadratic function in vertex form from its vertex and another point (Metric and US) =======================
/** a vertex, a point d beside it, and the number in front */
const vx = (r: Rnd, all = false) => { const [a, s] = all && half(r) ? [pick(r, [2, 3, -2, -3, 4, -4]), 1] : pick(r, FR), h = z(r, 1, 9), k = z(r, 1, 9), d = s * (s === 1 ? int(r, 2, 4) : int(r, 1, 2)) * sg(r), y = Math.round(qv(a, h, k, h + d)); return { a, h, k, d, x: h + d, y, D: y - k }; };
/** width and height of an arch: half the width, and the height */
const arc = (r: Rnd) => { const s = u(int(r, 3, 12), int(r, 8, 30)), H = u(int(r, 3, 14), int(r, 8, 40)), g = gcd(H, s * s); return (s * s) / g <= 50 && H / g < 10 && H <= 2 * s && H * 3 >= s ? { s, H, a: -H / (s * s) } : undefined; };
const me = () => u("meters", "feet");
const vp: Gen[] = [
  retry((r, l) => {
    const { a, h, k, d, x, y, D } = vx(r); if (!x || !y) return undefined;
    return N(r, l, `A parabola has the vertex ${pt([h, k])} and goes through ${pt([x, y])}. Its rule is ${nb(`y = a${VT(1, h, k)}`)}. ${form(r, "What is a?", "Find a.")}`, a, [
      [D / abs(d), `${nb(`${sZ(x)} ${pm(-h)} = ${sZ(d)}`)} must be squared.`], [y / (d * d), `First take the height of the vertex away: ${nb(`${sZ(y)} ${pm(-k)} = ${sZ(D)}`)}.`], [(d * d) / D, `Divide ${sZ(D)} by ${d * d}, not the other way around.`], [-a, `The point is ${D > 0 ? "above" : "below"} the vertex, so a is ${D > 0 ? "positive" : "negative"}.`], [D, `That is the change of the height. Divide it by ${d * d}.`],
    ], `Put the point in: ${nb(`${sZ(y)} = a ${X} ${pZ(d)}² ${pm(k)}`)}. So ${d * d}a = ${sZ(D)}, and a = ${imp(a)}.`, { int: false });
  }),
  retry((r, l) => {
    const { a, h, k, d, x, y, D } = vx(r, true); if (!x || !y) return undefined;
    return P(r, l, `A parabola has the vertex ${pt([h, k])}. ${form(r, `It goes through ${pt([x, y])}. Which rule does it have?`, `${pt([x, y])} is a point of it, too. What is its rule?`)}`, VT(a, h, k), [
      [VT(D / abs(d), h, k), `The ${abs(d)} units from the vertex to the point must be squared.`], [VT(a, -h, k), "In the parentheses stands x minus the x-value of the vertex."], [VT((d * d) / D, h, k), `Divide the change of the height, ${sZ(D)}, by ${d * d}.`], [VT(-a, h, k), `The point is ${D > 0 ? "above" : "below"} the vertex, so the parabola opens ${D > 0 ? "up" : "down"}.`], [VT(a, k, h), "The x-value of the vertex stands in the parentheses, and its height stands at the end."],
    ], `From the vertex to the point, x changes by ${sZ(d)} and the height by ${sZ(D)}. ${sZ(D)} ÷ ${pZ(d)}² = ${imp(a)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1 / 2, -1 / 2, 1 / 4, -1 / 4, 3 / 4, -3 / 4, 2, -2, 3, -3]), h = z(r, 1, 4), k = z(r, 1, 4), d = isI(a) ? 1 : abs(a) === 1 / 4 ? 4 : 2, x = h + d * sg(r), y = qv(a, h, k, x); if (abs(h) === abs(k)) return undefined;
    return P(r, l, form(r, "Which rule does this parabola have?", "The vertex and another point are marked. Which rule fits the graph?"), nb(`y = ${VT(a, h, k)}`), [
      [nb(`y = ${VT(a * d === a ? a * 2 : a * d, h, k)}`), d === 1 ? `1 beside the vertex, the height changes by ${sZ(y - k)}, not by ${sZ(2 * a)}.` : `${d} beside the vertex, the height changes by ${sZ(y - k)}. Divide it by ${d * d}.`], [nb(`y = ${VT(a, -h, k)}`), `The vertex is at x = ${sZ(h)}. Look at the sign in the parentheses.`], [nb(`y = ${VT(isI(a) ? 1 / a : 1 / (4 * a), h, k)}`), `Put the marked point ${pt([x, y])} in. The height must be ${sZ(y)}.`], [nb(`y = ${VT(-a, h, k)}`), `The parabola opens ${a > 0 ? "up" : "down"}.`], [nb(`y = ${VT(a, k, h)}`), "The height of the vertex stands at the end of the rule."],
    ], `The vertex is ${pt([h, k])}. ${d} beside it, the height changes by ${sZ(y - k)}${d === 1 ? `, so a = ${sZ(a)}` : `: ${sZ(y - k)} ÷ ${d * d} = ${imp(a)}`}.`, pic(a, h, k, [[h, k], [x, y]], Math.max(3, d + 1)));
  }),
  retry((r, l) => {
    const { a, h, k, x, y, D, d } = vx(r, true), e = (isI(a) ? int(r, 3, 6) : pick(r, FR.filter((f) => f[0] === a))[1] * int(r, 1, 3)) * sg(r), t = h + e, A = Math.round(qv(a, h, k, t)); if (!x || !y || !A || abs(e) === abs(d)) return undefined;
    return N(r, l, `The graph of a quadratic function f has the vertex ${pt([h, k])} and goes through ${pt([x, y])}. ${form(r, `What is f(${sZ(t)})?`, `Find f(${sZ(t)}).`)}`, A, [
      [A - k, `Then add the height of the vertex, ${sZ(k)}.`], [k + (D / abs(d)) * abs(e), "A parabola has no constant slope. Square the distance from the axis."], [k - a * e * e, `The point is ${D > 0 ? "above" : "below"} the vertex, so the parabola opens ${D > 0 ? "up" : "down"}.`], [e * e + k, `The square is multiplied by a = ${imp(a)}.`], [y, `That is the height at x = ${sZ(x)}.`],
    ], `a = ${sZ(D)} ÷ ${d * d} = ${imp(a)}. x = ${sZ(t)} is ${abs(e)} away from the axis, and ${isI(a) ? sZ(a) : `(${imp(a)})`} ${X} ${e * e} = ${sZ(A - k)}. So f(${sZ(t)}) = ${nb(`${sZ(A - k)} ${pm(k)} = ${sZ(A)}`)}.`);
  }),
  retry((r, l) => {
    const c = arc(r); if (!c) return undefined; const { s, H, a } = c, t = pick(r, ["An arch over a street", "The arch of an old bridge", "The arch of a tunnel"]);
    return P(r, l, `${t} has the shape of a parabola. It is ${2 * s} ${me()} wide at the ground and ${H} ${me()} high in the middle. x is the distance from its left end at the ground. ${form(r, "Which rule gives its height?", "Which rule gives the height y?")}`, nb(`y = ${VT(a, s, H)}`), [
      [nb(`y = ${VT(a, 0, H)}`), `This parabola has its highest point at x = 0. The middle is at x = ${s}.`], [nb(`y = ${VT(-H / s, s, H)}`), `The ${s} ${me()} from the middle to the end must be squared.`], [nb(`y = ${VT(-H / (4 * s * s), 2 * s, H)}`), `${2 * s} is the whole width. The highest point is in the middle, at x = ${s}.`], [nb(`y = ${VT(-a, s, H)}`), "An arch has its highest point in the middle, so a is negative."], [nb(`y = ${VT(a, H, s)}`), `The middle is at x = ${s}, and ${H} is the height there.`],
    ], `The vertex is ${pt([s, H])}. At x = 0, the height is 0: ${nb(`0 = a ${X} ${s}² + ${H}`)}, so a = ${imp(a)}.`, { pic: { kind: "arch", w: `${2 * s} ${u("m", "ft")}`, h: `${H} ${u("m", "ft")}` } });
  }),
  retry((r, l) => {
    const c = arc(r); if (!c) return undefined; const { s, H, a } = c, e = int(r, 1, s - 1), t = half(r) ? s - e : s + e, A = H + a * e * e, v = pick(r, ["A jet of water", "The water of a fountain"]); if (!isI(Math.round(A * 1e6) / 1e6) || t === s) return undefined; const R = Math.round(A);
    return N(r, l, `${v} leaves the ground and comes down again ${2 * s} ${me()} away. In the middle, it is ${H} ${me()} high. Its path is a parabola. ${form(r, `How high is it ${t} ${me()} from its start?`, `What is its height at a distance of ${t} ${me()} from its start?`)}`, R, [
      [H - R, `That is how far it is below the highest point there.`], [(H * (t < s ? t : 2 * s - t)) / s, "The path is no straight line. Use the square of the distance from the middle."], [Math.round((H * t * t) / (s * s)), `Measure the distance from the middle, at ${s} ${me()}.`], [H - e, `The height does not change by 1 for each of the ${e} ${me()}.`], [Math.round(H / 2), "Work with the rule of the parabola."],
    ], `The vertex is ${pt([s, H])}, and a = ${sZ(-H)} ÷ ${s}² = ${imp(a)}. ${t} is ${e} away from the middle, so the height is ${nb(`(${imp(a)}) ${X} ${e * e} + ${H} = ${R}`)}.`, { f: (v) => `${imp(v)} ${v === 1 ? u("meter", "foot") : me()}`, int: true, below: false });
  }),
];

// ======================= 2.2.1 characteristics of quadratic functions: equations =======================
const qe: Gen[] = [
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5, -2, -3, -4]), b = z(r, 1, 15), c = z(r, 1, 20), h = -b / (2 * a); if (isI(h) || gcd(abs(b), 2 * abs(a)) > 3) return undefined;
    return N(r, l, `${F(ST(a, b, c))}. ${form(r, "At which x is the vertex of its graph?", "Its axis of symmetry is the line x = h. What is h?")}`, h, [
      [-h, `The formula is x = ${M}b/(2a). Look at the minus sign.`], [-b / a, "Divide by 2a, not by a."], [b / a, "Divide by 2a, and look at the minus sign."], [-c / (2 * a), `b is the number in front of x. Here it is ${sZ(b)}.`], [(-2 * a) / b, "Divide b by 2a, not the other way around."], [-b / 2, `Divide by 2a = ${sZ(2 * a)}, not by 2.`],
    ], `x = ${M}b/(2a). Here b = ${sZ(b)} and 2a = ${sZ(2 * a)}, so x = ${imp(h)}.`, { int: false });
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, -1, -2, -3]), h = z(r, 1, 7), c = z(r, 1, 20), b = -2 * a * h, ri = half(r), R = (a > 0) === ri;
    return P(r, l, `${F(ST(a, b, c))}. ${form(r, `On which interval does f ${ri ? "rise" : "fall"}?`, `Where does this function ${ri ? "rise" : "fall"}?`)}`, R ? rises(h) : falls(h), [
      [R ? falls(h) : rises(h), `The number in front of x² is ${a > 0 ? "positive" : "negative"}, so f ${a > 0 ? "falls first and then rises" : "rises first and then falls"}.`], [R ? rises(-h) : falls(-h), `The vertex is at x = ${M}b/(2a). Look at the signs.`], [R ? rises(2 * h) : falls(2 * h), "Divide by 2a, not by a."], [R ? rises(c) : falls(c), `${sZ(c)} is the height on the y-axis. It does not tell where f turns.`],
    ], `The vertex is at x = ${nb(`${sZ(-b)} ÷ ${pZ(2 * a)} = ${sZ(h)}`)}. The parabola opens ${a > 0 ? "up" : "down"}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, -1, -2, -3]), h = z(r, 1, 6), k = z(r, 1, 20), b = -2 * a * h, c = a * h * h + k, f = a > 0 ? up : down; if (!c || abs(k) === abs(h)) return undefined;
    return P(r, l, `${form(r, "What is the range of", "Which interval is the range of")} ${F(ST(a, b, c))}?`, f(k), [
      [(a > 0 ? down : up)(k), `The parabola opens ${a > 0 ? "up" : "down"}, so ${sZ(k)} is its ${a > 0 ? "least" : "greatest"} value.`], [f(c), `${sZ(c)} is the height on the y-axis, not the one of the vertex.`], [f(h), `${sZ(h)} is the x-value of the vertex. The range holds the heights.`], [f(-k), "Work out the height of the vertex again. Look at the signs."], [f(c - b * h), `Put x = ${sZ(h)} into both parts with x.`],
    ], `The vertex is at x = ${sZ(h)}, and f(${sZ(h)}) = ${sZ(k)}. The parabola opens ${a > 0 ? "up" : "down"}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 1, -1, 2, -2, 3]), b = z(r, 1, 11), c = z(r, 1, 15), k = c - (b * b) / (4 * a), m = a > 0 ? "least" : "greatest"; if (isI(k) || abs(k) > 45) return undefined; const h = -b / (2 * a);
    return N(r, l, form(r, `What is the ${m} value of ${F(ST(a, b, c))}?`, `${F(ST(a, b, c))}. Find its ${m} value.`), k, [
      [h, `That is the x-value of the vertex. Put it into the rule.`], [c, `That is f(0). The vertex is at x = ${imp(h)}.`], [c + (b * b) / (4 * a), `Look at the signs: at x = ${imp(h)}, the part with x is ${b * h < 0 ? "negative" : "positive"}.`], [c - (b * b) / (2 * a), `Add the square part, too: ${nb(`${ld(a)}x²`)}.`], [c - (b * b) / a, `Put x = ${imp(h)} into the rule, not x = ${imp(2 * h)}.`],
    ], `The vertex is at x = ${M}b/(2a) = ${imp(h)}. Put it in: f(${imp(h)}) = ${imp(k)}.`, { int: false });
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 1 / 2]) * sg(r), h = z(r, 1, 4), k = z(r, 1, 4), b = pick(r, [1, 2, 3, 4]) * Math.sign(a), H = z(r, 1, 6), K = k + z(r, 2, 15), B = -2 * b * H, Cc = b * H * H + K, D = abs(K - k), m = a > 0 ? "least" : "greatest"; if (!Cc || !K) return undefined;
    return N(r, l, `The graph shows f, and ${F(ST(b, B, Cc), "g")}. ${form(r, `How far apart are the ${m} value of f and the ${m} value of g?`, `What is the difference between the ${m} values of f and g?`)}`, D, [
      [abs(Cc - k), `${sZ(Cc)} is g(0), not the ${m} value of g.`], [abs(H - h), "That is the distance between the two axes. Compare the heights of the vertices."], [abs(K + k), `Look at the signs of the two heights, ${sZ(k)} and ${sZ(K)}.`], [abs(K), `That is the ${m} value of g without its sign. Compare it with that of f.`], [abs(Cc - K), "Compare the vertex of g with the vertex of f."],
    ], `The vertex of f has the height ${sZ(k)}. g has its vertex at x = ${sZ(H)}, and g(${sZ(H)}) = ${sZ(K)}. From ${sZ(k)} to ${sZ(K)}, the difference is ${D}.`, { ...(pic(a, h, k, two(a, h, k)) as object), int: true, below: false });
  }),
  retry((r, l) => {
    const m = int(r, 2, 8), p = int(r, 6, 20), b = 2 * m * p, K = m * p * p, t = pick(r, [["A museum", "ticket"], ["A theater", "ticket"], ["A shop", "backpack"], ["A small zoo", "ticket"]]), one = half(r);
    return N(r, l, `${t[0]} sells ${t[1]}s. At a price of x dollars per ${t[1]}, it takes in ${nb(`f(x) = ${ST(-m, b, 0)}`)} dollars a day. ${one ? form(r, "Which price brings in the most money?", "At which price does it take in the most?") : form(r, "What is the most it can take in on one day?", "How much does it take in at the best price?")}`, one ? p : K, one ? [
      [2 * p, "At that price, it takes in 0 dollars. The best price is in the middle between both zeros."], [b / m / 4, `The vertex is at x = ${M}b/(2a).`], [b / 2, `Divide ${b} by ${2 * m}, not by 2.`], [m * 2, "That is 2a without its sign. Divide b by it."], [p + m, "Work out the axis of symmetry again."],
    ] : [[b * p, `Take away the part with x², too: ${nb(`${m} ${X} ${p}²`)}.`], [p, "That is the best price. Put it into the rule."], [b, "That is only the number in front of x."], [2 * K - b, "Put the x-value of the vertex into both parts."], [K / 2, "Put the best price into the whole rule."]], `The vertex is at x = ${b} ÷ ${2 * m} = ${p}. ${one ? "The parabola opens down, so there f is greatest." : `f(${p}) = ${nb(`${M}${m} ${X} ${p * p} + ${sZ(b)} ${X} ${p} = ${sZ(K)}`)}.`}`, { f: usd, below: false });
  }),
];

// ======================= 2.2.2 graph a quadratic function in vertex form =======================
const gr = (a: number, h: number, k: number) => gA(qd(a, h, k)) as Gr | undefined;
/** graphs as the answers; the mistakes that fit the window */
const GQ = (r: Rnd, l: Parameters<Gen>[1], q: string, a: [number, number, number], c: [[number, number, number], string][], why: string, x = {}) => { const A = gr(...a), w = c.flatMap(([m, t]): [Gr, string][] => { const g = gr(...m); return g && !(m[0] === a[0] && m[1] === a[1] && m[2] === a[2]) ? [[g, t]] : []; }); return A ? G(r, l, q, A, w, why, x) : undefined; };
const sm = (r: Rnd): [number, number, number] => [pick(r, [1, 2, 1 / 2, -1, -2, -1 / 2]), z(r, 1, 2), z(r, 1, 3)];
/** the piece of a parabola from p to q */
const pcs = (a: number, h: number, k: number, p: number, q: number, o: boolean): Gr | undefined => {
  const f = (x: number) => (x >= p - 1e-9 && x <= q + 1e-9 ? qv(a, h, k, x) : NaN), A: XY = [p, qv(a, h, k, p)], B: XY = [q, qv(a, h, k, q)]; if ([A, B, [h, k] as XY].some(([x, y]) => abs(x) > 4 || abs(y) > 5 || !isI(y))) return undefined;
  return { t: `From ${pt(A)} to ${pt(B)}, vertex ${pt([h, k])}, open circle on the ${o ? "left" : "right"}`, pic: graph([f], { x: [-4, 4], pts: [o ? B : A], opn: [o ? A : B], sm: true }) };
};
const gv: Gen[] = [
  retry((r, l) => {
    const [a, h, k] = sm(r);
    return GQ(r, l, form(r, `Which graph shows ${F(VT(a, h, k))}?`, `You graph ${F(VT(a, h, k))}. Which graph is right?`), [a, h, k], [[[a, -h, k], `The vertex is at x = ${sZ(h)}: there the parentheses are 0.`], [[a, h, -k], `The vertex has the height ${sZ(k)}.`], [[-a, h, k], `The number in front is ${a > 0 ? "positive, so the parabola opens up" : "negative, so the parabola opens down"}.`], [[abs(a) === 2 ? a / 4 : abs(a) === 1 / 2 ? a * 4 : a * 2, h, k], `The vertex is right, but 1 beside it the height must change by ${imp(a)}.`]], `The vertex is ${pt([h, k])}, and ${isI(a) ? 1 : 2} beside it, the height changes by ${sZ(a * (isI(a) ? 1 : 4))}.`);
  }),
  retry((r, l) => {
    const [a, s] = pick(r, FR), h = z(r, 1, 9), k = z(r, 1, 9), e = s * sg(r), x = h + e, D = Math.round(a * s * s), y = k + D; if (!x) return undefined; const W = (p: XY): string => (abs(qv(a, h, k, p[0]) - p[1]) < 1e-9 ? "" : pt(p));
    return P(r, l, form(r, `Which point lies on the graph of ${F(VT(a, h, k))}?`, `You graph ${F(VT(a, h, k))}. Which point can you mark?`), pt([x, y]), [
      [W([x, k - D]), `The number in front is ${a > 0 ? "positive" : "negative"}, so all other points are ${a > 0 ? "above" : "below"} the vertex.`], [W([x, D]), `Then add ${sZ(k)}, too.`], [W([x, k + s * s]), `Multiply the square by ${imp(a)}.`], [W([e - h, y]), `The vertex is at x = ${sZ(h)}. Look at the sign in the parentheses.`], [W([-h, k]), `The vertex is ${pt([h, k])}.`],
    ], `${nb(`${sZ(x)} ${pm(-h)} = ${sZ(e)}`)}, squared that is ${s * s}. (${imp(a)}) ${X} ${s * s} = ${sZ(D)}, and ${nb(`${sZ(D)} ${pm(k)} = ${sZ(y)}`)}.`);
  }),
  retry((r, l) => {
    const [a, h, k] = sm(r), y = half(r);
    return GQ(r, l, `${F(VT(a, h, k))}. ${form(r, `Which graph shows ${nb(y ? `g(x) = f(${M}x)` : `g(x) = ${M}f(x)`)}?`, `Which is the graph of ${nb(y ? `f(${M}x)` : `${M}f(x)`)}?`)}`, y ? [a, -h, k] : [-a, h, -k], [[[a, h, k], "That is the graph of f itself."], [y ? [-a, h, -k] : [a, -h, k], y ? `Here the minus sign stands beside x, so left and right change places.` : "Here the minus sign stands in front of f, so all heights change their sign."], [[-a, -h, -k], "That is a reflection over both axes."], [[-a, h, k], "The vertex is reflected, too."]], y ? `f(${M}x) is the reflection over the y-axis. The vertex goes to ${pt([-h, k])}.` : `${M}f(x) is the reflection over the x-axis. The vertex goes to ${pt([h, -k])}, and the parabola opens the other way.`);
  }),
  retry((r, l) => {
    const [a, h, k] = sm(r), w = a === 1 || a === -1 ? a * 2 : a; if (half(r)) { const A = nb(`y = ${VT(a, h, k)}`); return P(r, l, form(r, "Which rule belongs to this graph?", "Which rule fits this parabola?"), A, [[nb(`y = ${VT(a, -h, k)}`), `The vertex is at x = ${sZ(h)}. Look at the sign in the parentheses.`], [nb(`y = ${VT(abs(a) === 2 ? a / 4 : abs(a) === 1 / 2 ? a * 4 : w, h, k)}`), `1 beside the vertex, the height changes by ${imp(a)}.`], [nb(`y = ${VT(-a, h, k)}`), `The parabola opens ${a > 0 ? "up" : "down"}.`], [nb(`y = ${VT(a, h, -k)}`), `The vertex has the height ${sZ(k)}.`]], `The vertex is ${pt([h, k])}, and ${isI(a) ? 1 : 2} beside it, the height changes by ${sZ(a * (isI(a) ? 1 : 4))}.`, pic(a, h, k, two(a, h, k))); }
    const m = z(r, 1, 3), n = z(r, 1, 4), H = h + m, K = k + n; if (!H || !K) return undefined;
    return GQ(r, l, `${F(VT(a, h, k))}. ${form(r, `Which graph shows ${nb(`g(x) = f(x ${pm(-m)}) ${pm(n)}`)}?`, `Which is the graph of ${nb(`f(x ${pm(-m)}) ${pm(n)}`)}?`)}`, [a, H, K], [[[a, h, k], "That is the graph of f itself."], [[a, h - m, K], `f(x ${pm(-m)}) is moved to the ${m > 0 ? "right" : "left"}.`], [[a, H, k - n], `The ${nb(pm(n))} moves the graph ${n > 0 ? "up" : "down"}.`], [[-a, H, K], `The parabola still opens ${a > 0 ? "up" : "down"}.`], [[a, m, n], `The vertex of f is ${pt([h, k])}. Start there.`]], `The graph of f is moved ${mvT(m, n)}. Its vertex goes from ${pt([h, k])} to ${pt([H, K])}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, -1, 1 / 2, -1 / 2]), h = int(r, -2, 2), k = int(r, -4, 4), s = isI(a) ? 1 : 2, i = int(r, 0, 2), j = i === 0 ? int(r, 2, 3) : int(r, 1, 2), p = h - i * s, q = h + j * s, o = half(r), A = pcs(a, h, k, p, q, o); if (i === j || !A) return undefined;
    const w = ([[pcs(a, h, k, p, q, !o), "Look at the brackets: a parenthesis leaves its end out, so it gets the open circle."], [pcs(a, h, k, 2 * h - q, 2 * h - p, o), "The domain tells where the graph begins and ends. Here both ends are on the wrong side."], [pcs(-a, h, k, p, q, o), `The number in front is ${a > 0 ? "positive, so the parabola opens up" : "negative, so the parabola opens down"}.`], [h ? pcs(a, -h, k, -h - i * s, -h + j * s, o) : undefined, `The vertex is at x = ${sZ(h)}. Look at the sign in the parentheses.`], [k ? pcs(a, h, -k, p, q, o) : undefined, `The vertex has the height ${sZ(k)}.`]] as [Gr | undefined, string][]).filter((e): e is [Gr, string] => !!e[0]);
    return G(r, l, `${F(VT(a, h, k))} has the domain ${iv(p, o, q, !o)}. ${form(r, "Which graph shows all of f?", "Which is its graph?")}`, A, w, `The vertex is ${pt([h, k])}. The graph goes from ${pt([p, qv(a, h, k, p)])} to ${pt([q, qv(a, h, k, q)])}, with an open circle on the ${o ? "left" : "right"}.`);
  }),
  retry((r, l) => {
    const [a, h, k] = [pick(r, [1, -1, 1 / 2, -1 / 2]), z(r, 1, 2), z(r, 1, 3)], c = pick(r, [2, -2, -1]), n = z(r, 1, 4), A = a * c, K = c * k + n; if (abs(A) < 1 / 2 || !K) return undefined; const e = nb(`${c === -1 ? M : sZ(c)}f(x) ${pm(n)}`);
    return GQ(r, l, `${F(VT(a, h, k))}. ${form(r, `Which graph shows ${nb(`g(x) = ${e}`)}?`, `Which is the graph of ${e}?`)}`, [A, h, K], [[[A, h, k + n], `The height ${sZ(k)} of the vertex is multiplied by ${sZ(c)}, too.`], [[a, h, K], `All heights are multiplied by ${sZ(c)}, so the parabola has another width or opens the other way.`], [[-A, h, K], `${imp(a).includes("/") ? `(${imp(a)})` : sZ(a)} ${X} ${pZ(c)} = ${imp(A)}, so the parabola opens ${A > 0 ? "up" : "down"}.`], [[A, h, c * k], `Then move it ${mvT(0, n)}, too.`], [[A, -h, K], `The vertex stays at x = ${sZ(h)}.`], [[A, h, c * (k + n)], "Multiply first, and move then."]], `The vertex ${pt([h, k])} gets the height ${nb(`${sZ(c)} ${X} ${pZ(k)} ${pm(n)} = ${sZ(K)}`)}. The number in front becomes ${imp(A)}.`);
  }),
];

// ======================= 2.2.3 write a quadratic function from three points =======================
const q3 = (a: number, b: number, c: number) => (x: number) => a * x * x + b * x + c;
const pts = (l: XY[]) => { const t = l.map(pt); return `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}`; };
/** a x² + b x + c with a small slip; the first ones are real mistakes */
const near = (r: Rnd, a: number, b: number, c: number): TC => [[ST(a, -b, c), "Put one of the points in. The sign of the part with x is wrong."], [ST(-a, b, c), "Put one of the points in. The sign in front of x² is wrong."], [ST(b, a, c), "The numbers in front of x² and x have changed places."], [ST(a, b + sg(r), c), "This graph goes through only one of the points. Put the others in, too."], [ST(a, b, -c), "Put x = 0 in, or one of the points. The last number is wrong."]];
const tp3: Gen[] = [
  retry((r, l) => {
    const a = z(r, 1, 6), b = z(r, 1, 9), c = z(r, 1, 12), x = z(r, 2, 5), y = q3(a, b, c)(x), e = (p: number, q: number, v: number) => nb(`${ST(p, 0, 0, "a").replace("²", "")} ${q < 0 ? M : "+"} ${abs(q) === 1 ? "" : abs(q)}b + c = ${sZ(v)}`); if (!y) return undefined;
    return P(r, l, `${pt([x, y])} lies on the graph of ${nb("y = ax² + bx + c")}. ${form(r, "Which equation do you get from this point?", "Which equation tells this about a, b and c?")}`, e(x * x, x, y), [
      [e(2 * x, x, y), `${nb(`${pZ(x)}² = ${x * x}`)}, not ${sZ(2 * x)}.`], [e(x, x * x, y), "The number with a is the square of x."], [e(x * x, -x, y), `b is multiplied by x = ${sZ(x)}.`], [e(x * x, x, -y), `The height is ${sZ(y)}.`], ...(x < 0 ? [[e(-x * x, x, y), "The square of a negative number is positive."]] as TC : []),
    ], `Put x = ${sZ(x)} and y = ${sZ(y)} in: ${nb(`${pZ(x)}² = ${x * x}`)}.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 6), b = z(r, 1, 9), c = z(r, 1, 12), d = int(r, 1, 3), f = q3(a, b, c), Y = f(d), Z = f(-d), one = half(r); if (!Y || !Z) return undefined;
    return N(r, l, `The graph of ${nb("y = ax² + bx + c")} goes through ${pts([[-d, Z], [0, c], [d, Y]])}. ${one ? form(r, "What is a?", "Find a.") : form(r, "What is b?", "Find b.")}`, one ? a : b, one ? [
      [(Y + Z) / (2 * d * d), `c = ${sZ(c)} is in both heights. Subtract it first.`], [(Y + Z - 2 * c) / (d * d), `The sum of both equations has ${2 * d * d}a.`], [b, "That is b."], [-a, "Look at the signs when you subtract c."], [Y + Z - 2 * c, `That is ${2 * d * d}a.`],
    ] : [[Y - Z, `That is ${2 * d}b.`], [a, "That is a."], [-b, "Subtract in the right order: the height on the right minus the one on the left."], [(Y + Z) / (2 * d), "Subtract the two heights, so that a and c disappear."], [(Y - c) / d, "The part with x² is still in this number."]], one ? `The point ${pt([0, c])} gives c = ${sZ(c)}. Add the equations of the other two points: ${nb(`${2 * d * d}a ${pm(2 * c)} = ${sZ(Y + Z)}`)}, because b disappears. So a = ${sZ(a)}.` : `Subtract the equations of the first and the last point. a and c disappear: ${nb(`${2 * d}b = ${sZ(Y)} ${pm(-Z)} = ${sZ(Y - Z)}`)}. So b = ${sZ(b)}.`, { int: true });
  }),
  retry((r, l) => {
    const a = z(r, 1, 4), b = z(r, 1, 8), c = z(r, 1, 12), f = q3(a, b, c), p = z(r, 1, 3), q = z(r, 1, 4); if (p === q || p === -q || !f(p) || !f(q)) return undefined; const L = ([[0, c], [p, f(p)], [q, f(q)]] as XY[]).sort((m, n) => m[0] - n[0]);
    return P(r, l, `${form(r, "Which quadratic function goes through", "The graph of which function goes through")} ${pts(L)}?`, ST(a, b, c), near(r, a, b, c), `x = 0 gives c = ${sZ(c)}. The other two points give ${nb(`${ST(p * p, 0, 0, "a").replace("²", "")} ${p < 0 ? M : "+"} ${abs(p) === 1 ? "" : abs(p)}b = ${sZ(f(p) - c)}`)} and ${nb(`${ST(q * q, 0, 0, "a").replace("²", "")} ${q < 0 ? M : "+"} ${abs(q) === 1 ? "" : abs(q)}b = ${sZ(f(q) - c)}`)}. So a = ${sZ(a)} and b = ${sZ(b)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, -1, -2, 1 / 2, -1 / 2]), h = z(r, 1, 6), d = int(r, 1, 4), p = h - d, q = h + d, v = z(r, 1, 9), e = int(r, 1, 5), t = h + e * sg(r), D = a * (e * e - d * d), y = v + D; if (e === d || !isI(y) || !y || !p || !q || !t) return undefined; const A = (b: number, w = v, s = 1) => nb(`y = ${FT(b, s * p, s * q)}${tl(w)}`);
    return P(r, l, `A parabola goes through ${pts([[p, v], [q, v], [t, y]])}. ${form(r, "Which rule does it have?", "What is its rule?")}`, A(a), [
      [A(a, v, -1), "Look at the signs in the parentheses: x minus the x-value of each point."], [A(-a), `Put x = ${sZ(t)} in. The height must be ${sZ(y)}.`], [A(y / (D / a)), `At the first two points the height is ${sZ(v)}. Subtract it from ${sZ(y)} before you divide.`], [A(a, -v), `Put x = ${sZ(p)} in. The height must be ${sZ(v)}.`], [A(abs(a) === 1 ? 2 * a : 1), `Put x = ${sZ(t)} in to find the number in front.`],
    ], `The first two points have the same height ${sZ(v)}, so ${nb(`y = a${FT(1, p, q)}${tl(v)}`)}. At x = ${sZ(t)}, the product in parentheses is ${sZ(D / a)}: ${nb(`${sZ(D / a)}a ${pm(v)} = ${sZ(y)}`)}, so a = ${imp(a)}.`);
  }),
  retry((r, l) => {
    const a = z(r, 1, 4), b = z(r, 1, 8), c = z(r, 1, 12), f = q3(a, b, c), x = [...new Set([int(r, -4, -1), int(r, 1, 2), int(r, 3, 5)])]; if (x.some((v) => !f(v)) || x[2] - x[1] === x[1] - x[0] && half(r)) return undefined;
    return P(r, l, `${form(r, "Which quadratic function goes through", "The graph of which function goes through")} ${pts(x.map((v): XY => [v, f(v)]))}?`, ST(a, b, c), near(r, a, b, c), `Each point gives one equation. Subtract them, so that c disappears, and solve for a and b: a = ${sZ(a)}, b = ${sZ(b)}. Then c = ${sZ(c)}.`);
  }),
  retry((r, l) => {
    const line = () => { const m = z(r, 1, 5), n = z(r, 0, 9), x = [int(r, -5, -1), int(r, 0, 2), int(r, 3, 6)]; return x.map((v): XY => [v, m * v + n]); }, A = line(), w = [1, 2, 3, 4].map(() => { const L = line(), i = int(r, 0, 2); return L.map((p, j): XY => (i === j ? [p[0], p[1] + z(r, 1, 3)] : p)); });
    return P(r, l, form(r, "Through which three points does no quadratic function go?", "One of these sets of three points fits no quadratic function. Which one?"), pts(A), w.map((L): [string, string] => [pts(L), "These three points do not lie on one line, and their x-values are different. So one quadratic function goes through them."]), `These three points lie on one line: the slope is ${sZ((A[1][1] - A[0][1]) / (A[1][0] - A[0][0]))} between all of them. A parabola meets a line at most twice.`);
  }),
];

// ======================= 2.2.4 graph a quadratic function =======================
const gq: Gen[] = [
  retry((r, l) => {
    const d = int(r, 1, 2), a = d === 1 ? pick(r, [1, 2, 3, -1, -2, -3]) : pick(r, [1 / 2, -1 / 2]), h = int(r, -2, 2), k = -a * d * d, p = h - d, q = h + d; if (!h) return undefined;
    return GQ(r, l, form(r, `Which graph shows ${F(FT(a, p, q))}?`, `You graph ${F(FT(a, p, q))}. Which graph is right?`), [a, h, k], [[[a, -h, k], `The zeros are x = ${sZ(p)} and x = ${sZ(q)}. Look at the signs.`], [[-a, h, -k], `The number in front is ${a > 0 ? "positive, so the parabola opens up" : "negative, so the parabola opens down"}.`], [[-a, -h, -k], "Look at the signs of the zeros and at the number in front."], [[a, h, -k], `The graph must cross the x-axis at x = ${sZ(p)} and x = ${sZ(q)}.`], [[a, h, k + (k > 0 ? -1 : 1)], `In the middle, at x = ${sZ(h)}, the height is ${imp(k)}.`]], `The zeros are x = ${sZ(p)} and x = ${sZ(q)}. In the middle between them, at x = ${sZ(h)}, the height is ${imp(k)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [2, 3, -2, -3, 4]), h = z(r, 2, 7), k = z(r, 2, 9), d = int(r, 1, 3), p = h - d, q = h + d, t = int(r, 0, 2); if (!p || !q || p === -q) return undefined; const e = t === 0 ? VT(a, h, k) : t === 1 ? FT(a, p, q) : ST(a, -2 * a * h, k), v = (x: number, y: number) => `The vertex is ${pt([x, y])}`, y0 = (y: number) => `The graph meets the y-axis at ${pt([0, y])}`, ze = (m: number, n: number) => `The zeros are ${sZ(Math.min(m, n))} and ${sZ(Math.max(m, n))}`;
    return P(r, l, form(r, `You want to graph ${F(e)}. What can you read from this rule at once?`, `What does the rule ${F(e)} show at once?`), t === 0 ? v(h, k) : t === 1 ? ze(p, q) : y0(k), t === 0 ? [[v(-h, k), "In the parentheses stands x minus the x-value of the vertex."], [y0(k), `${sZ(k)} is the height of the vertex. At x = 0 the square is not 0.`], [ze(h, k), "This is no product. The zeros must be worked out."], [v(k, h), "The height of the vertex stands at the end."]] : t === 1 ? [[ze(-p, -q), "A factor is 0 where x is the opposite of the number after it."], [v(p, q), "A product shows the zeros. The vertex is in the middle between them."], [y0(p * q), `Multiply by the number in front, too: ${sZ(a)}.`], [v(-p, -q), "A product shows the zeros, not the vertex."]] : [[v(2 * a * h, k), "Standard form does not show the vertex. Work it out."], [y0(-2 * a * h), "At x = 0, both parts with x are 0."], [v(0, k), `There is a part with x, too. So the vertex is not on the y-axis.`], [y0(a), `${sZ(a)} tells how wide the parabola is and that it opens ${a > 0 ? "up" : "down"}.`]], t === 0 ? "This is vertex form." : t === 1 ? "This is factored form. A product is 0 where one of its factors is 0." : "This is standard form. At x = 0, only the last number is left.");
  }),
  retry((r, l) => {
    const a = pick(r, [1, -1, 1 / 2, -1 / 2, 2, -2]), h = z(r, 1, 3), c = z(r, 1, 4), k = c - a * h * h, b = -2 * a * h, s = (x: number) => (x > 0 ? "> 0" : "< 0"), t = (x: number, y: number, w: number) => nb(`a ${s(x)}, b ${s(y)}, c ${s(w)}`); if (!isI(k) || abs(c - k) > 4 || abs(k) > 5) return undefined;
    return P(r, l, form(r, `The graph shows ${nb("f(x) = ax² + bx + c")}. Which signs do a, b and c have?`, `This is the graph of ${nb("y = ax² + bx + c")}. What is true?`), t(a, b, c), [[t(a, -b, c), `The vertex is at x = ${M}b/(2a). It is on the ${h > 0 ? "right" : "left"} of the y-axis.`], [t(-a, -b, c), `The parabola opens ${a > 0 ? "up" : "down"}.`], [t(a, b, -c), `c is the height on the y-axis: ${sZ(c)}.`], [t(a, -b, -c), "Check b with the vertex and c with the y-axis."], [t(-a, b, c), `The parabola opens ${a > 0 ? "up" : "down"}.`]], `The parabola opens ${a > 0 ? "up" : "down"}, so a ${s(a)}. It meets the y-axis at ${sZ(c)}, so c ${s(c)}. The vertex at x = ${M}b/(2a) is ${h > 0 ? "positive, so a and b have different signs" : "negative, so a and b have the same sign"}.`, pic(a, h, k, [[0, c]], Math.max(3, abs(h) + 1)));
  }),
  retry((r, l) => {
    const a = pick(r, [1 / 2, -1 / 2, 1 / 2, -1 / 2, 2, -2]), h = z(r, 1, 2), k = int(r, -3, 3), b = -2 * a * h, c = a * h * h + k;
    return GQ(r, l, form(r, `Which graph shows ${F(ST(a, b, c))}?`, `You graph ${F(ST(a, b, c))}. Which graph is right?`), [a, h, k], [[[a, -h, k], `The vertex is at x = ${M}b/(2a) = ${sZ(h)}.`], [[-a, h, k], `The number in front of x² is ${a > 0 ? "positive" : "negative"}, so the parabola opens ${a > 0 ? "up" : "down"}.`], [[a, h, -k], `Put x = ${sZ(h)} in: the height is ${sZ(k)}.`], [[abs(a) === 2 ? a / 4 : a * 4, h, k], `The number in front of x² is ${imp(a)}. So the parabola is ${abs(a) < 1 ? "wide" : "narrow"}.`], [[a, h, k + 2 * (k > 0 ? -1 : 1)], `Put x = ${sZ(h)} in: the height is ${sZ(k)}.`]], `The vertex is at x = ${M}b/(2a) = ${sZ(h)}, and f(${sZ(h)}) = ${sZ(k)}. The number in front is ${imp(a)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, 3, -1, -2, -3, 1 / 2, -1 / 2]), h = z(r, 1, 6), d = int(r, 1, 7), p = h - d, q = h + d, c = a * p * q; if (!p || !q || !c || !isI(c) || p === -q || p === q) return undefined;
    return P(r, l, `A parabola has the axis of symmetry x = ${sZ(h)}. One zero is ${sZ(p)}, and it meets the y-axis at ${sZ(c)}. ${form(r, "Which rule does it have?", "What is its rule?")}`, nb(`y = ${FT(a, p, q)}`), [
      [nb(`y = ${FT(a, p, h)}`), `x = ${sZ(h)} is the axis. The other zero is as far from it as ${sZ(p)}.`], [nb(`y = ${FT(a, -p, -q)}`), "Look at the signs: x minus the zero."], [nb(`y = ${FT(-a, p, q)}`), `Put x = 0 in. The height must be ${sZ(c)}.`], [nb(`y = ${FT(abs(c) <= 30 && c !== a ? c : 4 * a, p, q)}`), `At x = 0, the parentheses are not 1. Their product is ${sZ(p * q)}.`], [nb(`y = ${FT(a, p, -q)}`), `The other zero is ${nb(`${sZ(h)} ${h > p ? "+" : M} ${d} = ${sZ(q)}`)}.`],
    ], `${sZ(p)} is ${d} away from the axis, so the other zero is ${sZ(q)}. At x = 0, the product of the parentheses is ${sZ(p * q)}, and a = ${sZ(c)} ÷ ${pZ(p * q)} = ${imp(a)}.`);
  }),
  retry((r, l) => {
    const a = pick(r, [1, 2, -1, -2, 1 / 2, -1 / 2]), h = z(r, 1, 2), k = z(r, 1, 3), c = a * h * h + k, b = -2 * a * h, s = (x: number) => (x > 0 ? "positive" : "negative"); if (!c) return undefined; const ok = (A: number, H: number, K: number) => Math.sign(A) === Math.sign(a) && Math.sign(-2 * A * H) === Math.sign(b) && Math.sign(A * H * H + K) === Math.sign(c);
    const W = ([[[a, -h, k], `For this graph, b is ${s(-b)}: the vertex is on the other side of the y-axis.`], [[-a, h, k], `For this graph, a is ${s(-a)}: it opens the other way.`], [[-a, -h, -k], `For this graph, a is ${s(-a)}: it opens the other way.`], [[a, h, k - 3 * Math.sign(c)], `For this graph, c is not ${s(c)}: look at the height on the y-axis.`], [[a, h, -k], `For this graph, c is not ${s(c)}: look at the height on the y-axis.`], [[-a, -h, k], `For this graph, a is ${s(-a)}: it opens the other way.`]] as [[number, number, number], string][]).filter(([m]) => !ok(...m) && (m[0] * m[1] * m[1] + m[2] !== 0));
    return GQ(r, l, `For ${nb("f(x) = ax² + bx + c")}, a is ${s(a)}, b is ${s(b)} and c is ${s(c)}. ${form(r, "Which graph can it be?", "Which graph fits?")}`, [a, h, k], W, `a is ${s(a)}, so the parabola opens ${a > 0 ? "up" : "down"}. a and b have ${h > 0 ? "different signs" : "the same sign"}, so the vertex is on the ${h > 0 ? "right" : "left"}. It meets the y-axis ${c > 0 ? "above" : "below"} 0.`);
  }),
];

// ======================= 2.3.1 factor quadratics =======================
const fa: Gen[] = [
  retry((r, l) => {
    const a = pick(r, [2, 3, 4, 5]), c = pick(r, [1, 1, 2, 3]), p = z(r, 1, 7), s = z(r, 1, 7), k = pick(r, [2, 3, 4, 5, 10]); if (gcd(a, abs(p)) > 1 || gcd(c, abs(s)) > 1 || a * s + c * p === 0 || a === c && abs(p) === abs(s)) return undefined; const T = [a * c * k, (a * s + c * p) * k, p * s * k] as const; if (abs(T[2]) > 200) return undefined;
    return fQ(r, l, form(r, `Factor ${ST(...T)} completely.`, `Which product is ${ST(...T)}, factored completely?`), [a, p, c, s], ["x", ""], k, {}, `First take out the common factor ${k}: ${nb(`${k}(${ST(a * c, a * s + c * p, p * s)})`)}. Then factor what is left.`);
  }),
  retry((r, l) => {
    const h = z(r, 1, 12), m = int(r, 2, 12), c = pick(r, [1, 1, 2, 3]), v = pick(r, ["x", "n", "t"]), p = m - h, q = -m - h; if (!p || !q || gcd(c, abs(h)) > 1 || gcd(c, abs(p)) > 1 || gcd(c, abs(q)) > 1) return undefined; const f = (a: number, b: number) => nb(br(c, a, v) + br(c, b, v)), T = nb(`${br(c, -h, v)}² ${M} ${m * m}`);
    return P(r, l, form(r, `Factor ${T}.`, `Which product is equal to ${T}?`), f(p, q), [[f(-p, -q), `Both signs are wrong: one factor is ${nb(`${br(c, -h, v)} + ${m}`)}.`], [f(p, p).replace(/^(.+?\))\(.+$/, "$1²"), `A difference of two squares has two different factors, one with + ${m} and one with ${M} ${m}.`], [f(-h + m * m, -h - m * m), `Take the square root of ${m * m}: ${m}.`], [f(m, -m), `The ${sZ(-h)} in the parentheses stays in both factors.`], [f(p, -q), "Look at the sign in the second factor."]], `This is a difference of two squares: ${nb(`(${br(c, -h, v).slice(1, -1)} + ${m})(${br(c, -h, v).slice(1, -1)} ${M} ${m})`)}.`);
  }),
  retry((r, l) => {
    const p = int(r, 1, 8), q = int(r, p + 1, 9), k = pick(r, [1, 1, 2, 3]), v = pick(r, ["x", "x", "n"]), S = p * p + q * q, e = (w: number) => (w === 1 ? "" : String(w)), T = nb(`${e(k)}${v}⁴ ${M} ${sZ(k * S)}${v}² + ${sZ(k * p * p * q * q)}`), g = (a: number) => `(${v} + ${a})(${v} ${M} ${a})`;
    return P(r, l, form(r, `Factor ${T} completely.`, `Which product is ${T}, factored completely?`), `${e(k)}${g(p)}${g(q)}`.replace(/ /g, "\u00a0"), [
      [`${e(k)}(${v}²\u00a0+\u00a0${p * p})(${v}²\u00a0+\u00a0${q * q})`, `The middle term is negative, so both factors have a minus sign.`], [`${e(k)}(${v}\u00a0${M}\u00a0${p})²(${v}\u00a0${M}\u00a0${q})²`, `${nb(`${v}² ${M} ${p * p}`)} is a difference of squares, not a squared difference.`], [`${e(k)}${g(p * p)}${g(q * q)}`.replace(/ /g, "\u00a0"), `Take the square roots: ${p * p} = ${p}² and ${q * q} = ${q}².`], [`${e(k)}(${v}²\u00a0${M}\u00a0${p * p})(${v}²\u00a0+\u00a0${q * q})`, `The last term is positive, so both factors have the same sign.`], [`${e(k)}(${v}²\u00a0+\u00a0${p * p})${g(q)}`.replace(/ /g, "\u00a0"), "The last term is positive, so both factors have the same sign."],
    ], `Two numbers with the product ${sZ(p * p * q * q)} and the sum ${S}: ${p * p} and ${q * q}. So you get ${nb(`(${v}² ${M} ${p * p})(${v}² ${M} ${q * q})`)}, two differences of squares.`);
  }),
  retry((r, l) => {
    const V = pick(r, [["x", "y"], ["a", "b"], ["m", "n"]] as [string, string][]), a = pick(r, [2, 3, 4, 5]), c = pick(r, [1, 2, 3]), p = z(r, 1, 6), s = z(r, 1, 6), k = pick(r, [1, 2, 3]); if (gcd(a, abs(p)) > 1 || gcd(c, abs(s)) > 1 || a * s + c * p === 0 || a === c && abs(p) === abs(s)) return undefined; const B = k * (a * s + c * p), T = nb(`${k * a * c}${V[0]}² ${B < 0 ? M : "+"} ${abs(B) === 1 ? "" : abs(B)}${V[0]}${V[1]} ${p * s < 0 ? M : "+"} ${abs(k * p * s) === 1 ? "" : abs(k * p * s)}${V[1]}²`);
    return fQ(r, l, form(r, `Factor ${T} completely.`, `Which product is ${T}, factored completely?`), [a, p, c, s], V, k);
  }),
  retry((r, l) => {
    const h = z(r, 1, 6), a = pick(r, [2, 3, 5]), p = z(r, 1, 5), s = z(r, 1, 6), B = a * s + p, C = p * s, v = pick(r, ["x", "n"]); if (gcd(a, abs(p)) > 1 || !B) return undefined; const U = `(${v} ${pm(h)})`, T = nb(`${a}${U}² ${pm(B, U)} ${pm(C)}`), x = a * h + p, y = h + s; if (!x || !y || !(h + p) || !(a * h - p) || !(h - s) || !(a * h + s)) return undefined; const f = (m: number, n: number) => nb(br(a, m, v) + br(1, n, v));
    return P(r, l, form(r, `Factor ${T}.`, `Which product is equal to ${T}?`), f(x, y), [[f(p, s), `That is the product with u. Now put ${nb(`${v} ${pm(h)}`)} in for u.`], [f(h + p, h + s), `The ${a} multiplies both parts of ${nb(`${v} ${pm(h)}`)}.`], [f(a * h - p, h - s), "Look at the signs of the two numbers."], [f(a * h + s, h + p), `With u, the factors are ${nb(`(${a}u ${pm(p)})(u ${pm(s)})`)}.`]], `Write u for ${nb(`${v} ${pm(h)}`)}: ${nb(`${a}u² ${pm(B, "u")} ${pm(C)}`)} = ${nb(`(${a}u ${pm(p)})(u ${pm(s)})`)}. Then put ${nb(`${v} ${pm(h)}`)} back in.`);
  }),
  retry((r, l) => {
    const k = pick(r, [1, 2, 3, 4, 5]), p = int(r, 2, 7), q = int(r, 1, 9), B = q - p * p, v = pick(r, ["x", "t"]); if (!B || [1, 4, 9].includes(q) && half(r) || q === p * p) return undefined; const e = k === 1 ? "" : String(k), T = nb(`${e}${v}⁴ ${pm(k * B, `${v}²`)} ${M} ${sZ(k * p * p * q)}`), f = (...x: string[]) => (e + x.join("")).replace(/ /g, "\u00a0"), g = (a: number) => `(${v} + ${a})(${v} ${M} ${a})`;
    return P(r, l, form(r, `Factor ${T} completely with whole numbers.`, `Which product is ${T}, factored completely with whole numbers?`), f(g(p), `(${v}² + ${q})`), [
      [f(`(${v}² + ${p * p})`, `(${v}² ${M} ${q})`), `The middle term would be ${ld(k * (p * p - q))}${v}². The signs have changed places.`], [f(g(p * p), `(${v}² + ${q})`), `Take the square root of ${p * p}: ${p}.`], [f(`(${v} ${M} ${p})²`, `(${v}² + ${q})`), `${nb(`${v}² ${M} ${p * p}`)} is a difference of squares: one factor with +, one with ${M}.`], [f(g(p), `(${v}² ${M} ${q})`), "The last term is negative, so the two factors have different signs."],
    ], `${k > 1 ? `Take out ${k} first. ` : ""}Two numbers with the product ${sZ(-p * p * q)} and the sum ${sZ(B)}: ${sZ(-p * p)} and ${q}. ${nb(`${v}² ${M} ${p * p}`)} can be factored again, but ${nb(`${v}² + ${q}`)} cannot.`);
  }),
];

// ======================= 2.3.2 solve a quadratic equation using the zero product property =======================
type Z2 = [number, number];
/** dx − n with the zero n/d */
const fz1 = ([n, d]: Z2) => br(d, -n), zr = (r: Rnd, dens = [1, 2, 3, 4, 5]): Z2 => { for (;;) { const d = pick(r, dens), n = z(r, 1, 9); if (gcd(abs(n), d) === 1) return [n, d]; } }, neg = ([n, d]: Z2): Z2 => [-n, d], inv = ([n, d]: Z2): Z2 => (n < 0 ? [-d, -n] : [d, n]);
const T = (...l: (number | Z2)[]) => sl(...l).t;
const zp: Gen[] = [
  retry((r, l) => {
    const a = zr(r, [2, 3, 4, 5]), b = zr(r, [1]), k = int(r, 2, 9), e = nb(`${k}x${fz1(a)}${fz1(b)} = 0`);
    return P(r, l, form(r, `What are the solutions of ${e}?`, `Solve ${e}.`), T(0, a, b), [[T(a, b), `The factor ${k}x can be 0, too: at x = 0.`], [T(k, a, b), `${k}x is 0 at x = 0, not at x = ${k}.`], [T(0, neg(a), neg(b)), "Look at the signs: each factor must become 0."], [T(0, a[0], b), `${nb(`${fz1(a).slice(1, -1)} = 0`)}: divide by ${a[1]}, too.`], [T(0, inv(a), b), `${nb(`${a[1]}x = ${sZ(a[0])}`)}, so divide by ${a[1]}.`]], `One of the three factors must be 0: ${nb(`${k}x = 0`)}, ${nb(`${fz1(a).slice(1, -1)} = 0`)} or ${nb(`${fz1(b).slice(1, -1)} = 0`)}.`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 9), q = z(r, 1, 9), m = int(r, 1, 9), c = int(r, 2, 9), t = pick(r, [`x${br(1, -p)}²(x² + ${m})`, `${c}x²${br(1, -p)}${br(1, -q)}`, `${br(1, -p)}²${br(1, -q)}`, `${c}${br(1, -p)}²(x² + ${m})`, `x³${br(1, -p)}²${br(1, -q)}(x² + ${m})`, `${c}x${br(1, -p)}${br(1, -q)}(x² + ${m})${br(1, -p - q)}`]), n = [/x[³²]?\(/.test(t.replace(/^\d/, "")) || /^\d?x/.test(t), t.includes(br(1, -p)), t.includes(br(1, -q)) && q !== p, t.includes(br(1, -p - q)) && !!(p + q)].filter(Boolean).length, sq = /\)²|x²\(|x³/.test(t); if (p === q || p === -q) return undefined;
    return P(r, l, form(r, `How many different real solutions does ${nb(`${t} = 0`)} have?`, `Count the different real solutions of ${nb(`${t} = 0`)}. How many are there?`), String(n), [1, 2, 3, 4, 5].filter((v) => v !== n && abs(v - n) < 4).map((v): [string, string] => [String(v), v > n ? `Count each solution once${sq ? ", also if its factor is squared" : ""}.${/x² \+/.test(t) ? ` ${nb(`x² + ${m}`)} is never 0.` : ""}` : "Look at every factor that has an x in it. Can it be 0?"]), `${n === 1 ? "Only one factor" : `${["", "", "Two", "Three", "Four"][n]} different factors`} can be 0.${sq ? " A square is 0 at the same x as its base." : ""}${/x² \+/.test(t) ? ` ${nb(`x² + ${m}`)} is always positive.` : ""}`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 9), q = p + int(r, 2, 12), w = pick(r, ["<", ">", "≤", "≥"]), inn = /[<≤]/.test(w), o = /[<>]/.test(w), A = inn ? iv(p, o, q, o) : two2(p, o, q, o); if (!q || p === -q) return undefined; const e = nb(`${half(r) ? br(1, -p) + br(1, -q) : br(1, -q) + br(1, -p)} ${w} 0`);
    return P(r, l, form(r, `What is the solution of ${e}?`, `For which x is ${e}?`), A, [[inn ? two2(p, o, q, o) : iv(p, o, q, o), inn ? "Outside of the zeros, both factors have the same sign. Then the product is positive." : "Between the zeros, the factors have different signs. Then the product is negative."], [inn ? iv(-q, o, -p, o) : two2(-q, o, -p, o), "Look at the signs of the zeros."], [inn ? iv(-INF, true, p, o) : iv(q, o, INF, true), inn ? "There both factors are negative, so the product is positive." : `For x less than ${sZ(p)}, both factors are negative. That product is positive, too.`], [inn ? iv(p, !o, q, !o) : two2(p, !o, q, !o), `The sign is ${w}, so the zeros ${o ? "do not belong" : "belong"} to the solution.`]], `The zeros are ${sZ(p)} and ${sZ(q)}. Between them the factors have different signs, so the product is negative. Outside it is positive.`);
  }),
  retry((r, l) => {
    const m = int(r, 2, 12), a = zr(r, [1, 2, 3, 4]); if (a[1] === 1 && abs(a[0]) === m) return undefined; const e = nb(`(x² ${M} ${m * m})${fz1(a)} = 0`);
    return P(r, l, form(r, `What are the solutions of ${e}?`, `Solve ${e}.`), T(-m, m, a), [[T(m, a), `${nb(`x² = ${m * m}`)} has two solutions, one of them negative.`], [T(-m * m, m * m, a), `Take the square root of ${m * m}.`], [T(-m, m, neg(a)), "Look at the sign in the last factor."], [T(m * m, a), `${nb(`x² = ${m * m}`)}: take the square root, with both signs.`], [T(-m, m), "The last factor can be 0, too."]], `The first factor is 0 for x² = ${m * m}, that is x = ${M}${m} or x = ${m}. The last one is 0 for x = ${imp(a[0] / a[1])}.`);
  }),
  retry((r, l) => {
    const p = int(r, -9, 2), q = p + int(r, 2, 6), s = q + int(r, 2, 6), w = pick(r, [">", "<"]), pos = w === ">"; if (!p || !q || !s) return undefined; const A = pos ? `${iv(p, true, q, true)} or ${iv(s, true, INF, true)}` : `${iv(-INF, true, p, true)} or ${iv(q, true, s, true)}`, B = pos ? `${iv(-INF, true, p, true)} or ${iv(q, true, s, true)}` : `${iv(p, true, q, true)} or ${iv(s, true, INF, true)}`, e = nb(`${[p, q, s].map((v) => br(1, -v)).join("")} ${w} 0`);
    return P(r, l, form(r, `What is the solution of ${e}?`, `For which x is ${e}?`), A, [[B, `There the product is ${pos ? "negative" : "positive"}. Count the negative factors.`], [pos ? iv(s, true, INF, true) : iv(-INF, true, p, true), `Two negative factors make a positive product. So there is ${pos ? "a part with two negative factors" : "a part with one negative factor"}, too.`], [two2(p, true, s, true), `Look at each of the four parts between ${M}∞, the zeros and ∞.`], [pos ? iv(p, true, q, true) : iv(q, true, s, true), pos ? `For x greater than ${sZ(s)}, all factors are positive.` : `For x less than ${sZ(p)}, all three factors are negative.`]], `The zeros are ${sZ(p)}, ${sZ(q)} and ${sZ(s)}. The sign changes at each of them. On the far right, all factors are positive.`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 9), a = int(r, 2, 6), c = int(r, 1, 5), m = z(r, 1, 12), n = z(r, 1, 12), d = a - c, x: Z2 = [(n - m) * Math.sign(d), abs(d)]; if (a === c || m === n || x[0] / x[1] === p || x[1] > 5 || gcd(abs(x[0]), x[1]) > 1 && x[1] > 1 && !isI(x[0] / x[1])) return undefined; const e = nb(`${br(a, m)}${br(1, -p)} = ${br(c, n)}${br(1, -p)}`);
    return P(r, l, form(r, `What are the solutions of ${e}?`, `Solve ${e}.`), T(p, x), [[T(x), `Do not divide by ${br(1, -p)}: it can be 0. x = ${sZ(p)} is a solution, too.`], [T(p), `The other factors can be equal, too: ${nb(`${br(a, m).slice(1, -1)} = ${br(c, n).replace(/^\(|\)$/g, "")}`)}.`], [T(-p, x), `The factor ${br(1, -p)} is 0 at x = ${sZ(p)}.`], [T(p, [-x[0], x[1]]), "Look at the signs when you bring the terms to one side."], [T(p, [-m, a]), "The right side is not 0. Bring everything to one side first."]], `Bring everything to one side and take out ${br(1, -p)}: ${nb(`${br(1, -p)}${br(d, m - n)} = 0`)}. So x = ${sZ(p)} or x = ${imp(x[0] / x[1])}.`);
  }),
];

// ======================= 2.3.3 solve a quadratic equation by factoring =======================
const sf: Gen[] = [
  retry((r, l) => {
    const a = zr(r, [2, 3, 5]), b = zr(r, [1]), A = a[1], B = -(a[0] + a[1] * b[0]), C0 = a[0] * b[0], m = int(r, 1, 4), n = z(r, 1, 6), k = z(r, 1, 9); if (!(B + n) || !(C0 + k) || !B) return undefined; const e = nb(`${ST(A + m, B + n, C0 + k)} = ${ST(m, n, k)}`);
    return P(r, l, form(r, `What are the solutions of ${e}?`, `Solve ${e}.`), T(a, b), [[T(neg(a), neg(b)), "Look at the signs: each factor must become 0."], [T(a[0], b), `${nb(`${A}x = ${sZ(a[0])}`)}: divide by ${A}, too.`], [T(neg(a), b), `Check x = ${imp(-a[0] / A)}: the two sides are not equal.`], [T(a, neg(b)), `Check x = ${sZ(-b[0])}: the two sides are not equal.`], [T(b), "The other factor can be 0, too."]], `Bring everything to one side: ${E0(A, B, C0)}. Factored, that is ${nb(`${fz1(a)}${fz1(b)} = 0`)}.`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 9), q = z(r, 1, 9), k = pick(r, [1, 1, 2, 3, 5]); if (p === q || p === -q) return undefined; const e = nb(`${k === 1 ? "" : k}x³ ${pm(-k * (p + q), "x²")} ${pm(k * p * q, "x")} = 0`);
    return P(r, l, form(r, `What are the solutions of ${e}?`, `Solve ${e}.`), T(0, p, q), [[T(p, q), "x is a common factor. So x = 0 is a solution, too."], [T(0, -p, -q), "Look at the signs: each factor must become 0."], [T(0, p, -q), `Check x = ${sZ(-q)}: the left side is not 0.`], [T(0, -p, q), `Check x = ${sZ(-p)}: the left side is not 0.`]], `Take out ${k === 1 ? "" : k}x: ${nb(`${k === 1 ? "" : k}x(${ST(1, -p - q, p * q)}) = 0`)}. The parentheses are ${FT(1, p, q)}.`);
  }),
  retry((r, l) => {
    const p = int(r, 1, 7), q = int(r, p + 1, 9), e = nb(`x⁴ ${M} ${p * p + q * q}x² + ${sZ(p * p * q * q)} = 0`);
    return P(r, l, form(r, `What are the solutions of ${e}?`, `Solve ${e}.`), T(-q, -p, p, q), [[T(p, q), "Each square has two roots, one of them negative."], [T(p * p, q * q), `Those are the values of x². Take the square roots.`], [T(-q * q, -p * p, p * p, q * q), `x² is ${p * p} or ${q * q}. Take the square roots.`], [T(-q, -p), "The positive numbers have the same squares."]], `With u = x²: ${nb(`u² ${M} ${p * p + q * q}u + ${sZ(p * p * q * q)} = 0`)}, so u = ${p * p} or u = ${q * q}. Then x² = ${p * p} or x² = ${q * q}.`);
  }),
  retry((r, l) => {
    const p = int(r, -9, 6), q = p + int(r, 2, 13), w = pick(r, ["<", ">", "≤", "≥"]), inn = /[<≤]/.test(w), o = /[<>]/.test(w); if (!p || !q || p === -q) return undefined; const A = inn ? iv(p, o, q, o) : two2(p, o, q, o), e = nb(`${ST(1, -p - q, p * q)} ${w} 0`);
    return P(r, l, form(r, `What is the solution of ${e}?`, `For which x is ${e}?`), A, [[inn ? two2(p, o, q, o) : iv(p, o, q, o), `${inn ? "Outside of" : "Between"} the zeros, this parabola is ${inn ? "above" : "below"} the x-axis.`], [inn ? iv(-q, o, -p, o) : two2(-q, o, -p, o), "Look at the signs of the zeros."], [inn ? iv(p, !o, q, !o) : two2(p, !o, q, !o), `The sign is ${w}, so the zeros ${o ? "do not belong" : "belong"} to the solution.`], [inn ? iv(-INF, true, q, o) : iv(q, o, INF, true), "Look at the parabola: it crosses the x-axis twice."]], `Factored: ${FT(1, p, q)}. The zeros are ${sZ(p)} and ${sZ(q)}, and the parabola opens up. So it is ${inn ? "below" : "above"} the x-axis ${inn ? "between" : "outside of"} them.`);
  }),
  retry((r, l) => {
    const n = int(r, 3, 14), m = pick(r, [2, 3]), k = z(r, 1, 9), b = m * n + k, Pp = n * b, big = half(r), lo = Math.min(n, b), hi = Math.max(n, b); if (b < 2 || b === n || Pp > 400) return undefined;
    return N(r, l, `Two positive numbers have the product ${Pp}. One of them is ${abs(k)} ${k > 0 ? "more" : "less"} than ${m === 2 ? "twice" : "three times"} the other. ${form(r, `What is the ${big ? "greater" : "smaller"} one?`, `Find the ${big ? "greater" : "smaller"} number.`)}`, big ? hi : lo, [
      [big ? lo : hi, `That is the ${big ? "smaller" : "greater"} number.`], [lo + hi, "That is the sum of both numbers."], [m * n, `Then ${k > 0 ? "add" : "subtract"} ${abs(k)}.`], [m * n - k, `One number is ${abs(k)} ${k > 0 ? "more" : "less"}, not ${k > 0 ? "less" : "more"}.`], [n + k, `It is ${abs(k)} ${k > 0 ? "more" : "less"} than ${m === 2 ? "twice" : "three times"} the other number.`],
    ], `x is the first number: ${nb(`x(${m}x ${pm(k)}) = ${Pp}`)}, so ${E0(m, k, -Pp)}. Its positive solution is x = ${n}. The other number is ${nb(`${m} ${X} ${n} ${pm(k)} = ${b}`)}.`, { int: true, below: false });
  }),
  retry((r, l) => {
    const n = pick(r, [6, 8, 10, 12, 15, 18, 20, 24]), s = z(r, 1, 6), c = int(r, 1, 12), D = s * s + 4 * n * c, w = Math.sqrt(D); if (!isI(w) || n % abs(s) || n === abs(s)) return undefined; const p = (s - w) / 2, q = (s + w) / 2, e = nb(`x²/${n} ${s > 0 ? M : "+"} x/${n / abs(s)} = ${c}`); if (abs(p) === abs(q)) return undefined;
    return P(r, l, form(r, `What are the solutions of ${e}?`, `Solve ${e}.`), T(p, q), [[T(-p, -q), "Both signs are wrong: each factor must become 0."], [T(q), "There is a negative solution, too. The second factor can be 0."], [T(p / n === Math.trunc(p / n) ? 2 * p : p, -q), `Check x = ${sZ(-q)}: it does not fit.`], [T(-p, q), `Check x = ${sZ(-p)}: it does not fit.`], [T(p), "The second factor can be 0, too."]], `Multiply everything by ${n}: ${nb(`x² ${pm(-s, "x")} = ${sZ(n * c)}`)}. Bring all to one side and factor: ${nb(`${FT(1, p, q)} = 0`)}.`);
  }),
];

// ======================= 2.3.4 write a quadratic function from its zeros =======================
const fz: Gen[] = [
  retry((r, l) => {
    const a = zr(r, [2, 3, 4, 5]), b = zr(r, [1, 1, 2, 3]), A = a[1] * b[1], B = -(a[0] * b[1] + a[1] * b[0]), C0 = a[0] * b[0]; if (!B || a[1] === b[1] && a[0] === b[0] || a[0] === -b[0] && a[1] === b[1]) return undefined;
    return P(r, l, `${form(r, "Which function has the zeros", "You look for a function with whole numbers in its rule. Which one has the zeros")} ${imp(a[0] / a[1])} and ${imp(b[0] / b[1])}?`, F(ST(A, B, C0)), [
      [F(ST(A, -B, C0)), "This function has the opposite zeros. Look at the signs."], [F(ST(1, -a[0] - b[0], C0)), "The denominators belong in front of x."], [F(ST(A, B, -C0)), `The product of the last numbers is ${sZ(C0)}.`], [F(ST(A, -(a[0] * b[1] - a[1] * b[0]), -C0)), `Only one sign is turned around. Put x = ${imp(b[0] / b[1])} in.`], [F(ST(C0, B, A)), "The first and the last number have changed places."],
    ], `The factors are ${fz1(a)} and ${fz1(b)}. Multiplied out, they give ${ST(A, B, C0)}.`);
  }),
  retry((r, l) => {
    const p = z(r, 2, 8), a = pick(r, [1, 2, 3, -1, -2, -3, 1 / 2, -1 / 2]), c = a * p * p; if (!isI(c) || a === 1 && half(r)) return undefined;
    return P(r, l, `The graph of a quadratic function only touches the x-axis, at x = ${sZ(p)}. It meets the y-axis at ${sZ(c)}. ${form(r, "Which rule does it have?", "What is its rule?")}`, F(VT(a, p, 0)), [
      [F(VT(a, -p, 0)), `This graph touches the x-axis at x = ${sZ(-p)}.`], [F(VT(c, p, 0)), `At x = 0, the square is ${p * p}. Divide ${sZ(c)} by it.`], [F(VT(-a, p, 0)), `At x = 0, the height must be ${sZ(c)}.`], [F(VT(a === 1 ? 2 : 1, p, 0)), `Put x = 0 in. The height must be ${sZ(c)}.`], [F(VT(1, 0, 0).replace("x²", `x²${tl(c)}`)), `Put x = ${sZ(p)} in. The value must be 0.`],
    ], `It touches the axis, so ${sZ(p)} is a double zero: ${nb(`f(x) = a(x ${pm(-p)})²`)}. At x = 0: ${nb(`${p * p}a = ${sZ(c)}`)}, so a = ${imp(a)}.`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 9), n = pick(r, [2, 3, 5, 6, 7, 10, 11, 13]), c = p * p - n; if (!c) return undefined; const Z = (v: string) => nb(`${sZ(p)} ${v} √${n}`);
    return P(r, l, `${form(r, "Which function has the zeros", "The zeros of a function are given. Which one has the zeros")} ${Z("+")} and ${Z(M)}?`, F(ST(1, -2 * p, c)), [
      [F(ST(1, 2 * p, c)), `The sum of the zeros is ${sZ(2 * p)}. In the rule, its sign turns around.`], [F(ST(1, -2 * p, p * p + n)), `${nb(`(${Z("+")})(${Z(M)}) = ${p * p} ${M} ${n}`)}.`], [F(ST(1, -p, c)), `The two zeros add up to ${sZ(2 * p)}, not to ${sZ(p)}.`], [F(ST(1, -2 * p, p * p - n * n)), `The square of √${n} is ${n}, not ${n * n}.`], [F(ST(1, 0, -n)), `That function has the zeros √${n} and ${M}√${n}.`],
    ], `From ${nb(`x ${pm(-p)} = ±√${n}`)} you get ${nb(`(x ${pm(-p)})² = ${n}`)}. Multiplied out: ${E0(1, -2 * p, c)}.`);
  }),
  retry((r, l) => {
    const S = z(r, 1, 15), Q = z(r, 1, 30); if (S === Q || abs(S) === abs(Q) || S * S - 4 * Q < 0) return undefined;
    return P(r, l, `${nb("f(x) = x² + bx + c")}. ${form(r, `Its two zeros have the sum ${sZ(S)} and the product ${sZ(Q)}. Which function is it?`, `The sum of its zeros is ${sZ(S)}, and their product is ${sZ(Q)}. What is f(x)?`)}`, ST(1, -S, Q), [
      [ST(1, S, Q), `${nb("(x − p)(x − q) = x² − (p + q)x + pq")}. The sum gets a minus sign.`], [ST(1, -Q, S), "The product stands at the end, and the sum stands beside x."], [ST(1, -S, -Q), "The product keeps its sign."], [ST(1, Q, S), "The product stands at the end, and the sum stands beside x, with a minus sign."],
    ], `${nb("(x − p)(x − q) = x² − (p + q)x + pq")}. So b = ${sZ(-S)} and c = ${sZ(Q)}.`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 5), q = z(r, 1, 5), s = z(r, 1, 6), a = pick(r, [1, 2, 3, -1, -2, 1 / 2]), c = -a * p * q * s; if (new Set([p, q, s]).size < 3 || !isI(c) || abs(c) > 150) return undefined; const L = [p, q, s].sort((x, y) => x - y);
    return P(r, l, `${nb("f(x) = a(x − p)(x − q)(x − r)")} has the zeros ${sZ(L[0])}, ${sZ(L[1])} and ${sZ(L[2])}, and f(0) = ${sZ(c)}. ${form(r, "Which rule is it?", "What is f(x)?")}`, FT(a, ...L), [
      [FT(-a, ...L), `Put x = 0 in. The value must be ${sZ(c)}.`], [FT(a, ...L.map((x) => -x)), "Look at the signs: x minus each zero."], [FT(a === 1 ? 2 : 1, ...L), `Put x = 0 in. The value must be ${sZ(c)}.`], [FT(-a, ...L.map((x) => -x)), "Look at the signs in the parentheses: x minus each zero."],
    ], `At x = 0, the product of the three parentheses is ${nb(`${L.map((x) => pZ(-x)).join(` ${X} `)} = ${sZ(-p * q * s)}`)}. a = ${sZ(c)} ÷ ${pZ(-p * q * s)} = ${imp(a)}.`);
  }),
  retry((r, l) => {
    const p = z(r, 1, 5), n = pick(r, [2, 3, 5, 6, 7]), a = pick(r, [1, 2, 3, -1, -2, -3]), c = a * (p * p - n), t = p + int(r, 1, 4) * sg(r), A = a * ((t - p) ** 2 - n); if (!c || !t || !A) return undefined; const Z = (v: string) => nb(`${sZ(p)} ${v} √${n}`);
    return N(r, l, `A quadratic function f has the zeros ${Z("+")} and ${Z(M)}, and f(0) = ${sZ(c)}. ${form(r, `What is f(${sZ(t)})?`, `Find f(${sZ(t)}).`)}`, A, [
      [(t - p) ** 2 - n, `Use f(0) = ${sZ(c)} to find the number in front.`], [a * ((t - p) ** 2 + n), `The square is equal to ${n} at the zeros, so subtract ${n}.`], [a * (t - p) ** 2, `Then subtract ${n} inside the parentheses, too.`], [a * ((t + p) ** 2 - n), `The axis is x = ${sZ(p)}. Look at the sign.`], [-A, "Look at the sign of the number in front."],
    ], `${nb(`f(x) = a((x ${pm(-p)})² ${M} ${n})`)}. f(0) = ${nb(`${p * p - n === 1 ? "" : p * p - n === -1 ? M : sZ(p * p - n)}a = ${sZ(c)}`)}, so a = ${sZ(a)}. Then f(${sZ(t)}) = ${nb(`${sZ(a)} ${X} (${(t - p) ** 2} ${M} ${n}) = ${sZ(A)}`)}.`);
  }),
];

// ======================= 2.3.5 match quadratic functions and graphs =======================
/** a parabola with whole zeros that fits a picture */
const zq = (r: Rnd) => { const d = int(r, 1, 3), a = (d === 1 ? pick(r, [1, 2, 3, 4]) : d === 2 ? pick(r, [1, 1 / 2]) : pick(r, [1 / 3, 1 / 3])) * sg(r), h = z(r, 1, 3); return { a, h, d, k: Math.round(-a * d * d * 1e6) / 1e6, p: h - d, q: h + d }; };
const mg: Gen[] = [
  retry((r, l) => {
    const { a, h, k, p, q } = zq(r); if (!p || !q || abs(a) < 0.4) return undefined; const e = (A: number, x: number, y: number) => nb(`y = ${FT(A, x, y)}`);
    return P(r, l, form(r, "Which function belongs to this graph?", "Which rule matches this graph?"), e(a, p, q), [[e(a, -p, -q), "Look at the signs: x minus each zero."], [e(-a, p, q), `The parabola opens ${a > 0 ? "up" : "down"}.`], [e(abs(a) === 1 ? 2 * a : a / abs(a), p, q), `The zeros fit, but the height at x = ${sZ(h)} must be ${sZ(k)}.`], [e(a, p, -q), `The second zero is ${sZ(q)}.`]], `The zeros are ${sZ(p)} and ${sZ(q)}. At x = ${sZ(h)}, the height is ${sZ(k)}, so the number in front is ${imp(a)}.`, pic(a, h, k, [[p, 0], [h, k], [q, 0]]));
  }),
  retry((r, l) => {
    const a = pick(r, [1, 1, -1, 2, -2]), h = z(r, 1, 2), c = int(r, -4, 4), k = c - a * h * h, b = -2 * a * h; if (!c || abs(k) > 5 || abs(c - k) > 4) return undefined; const e = (A: number, B: number, D: number) => nb(`y = ${ST(A, B, D)}`);
    return P(r, l, form(r, "Which function belongs to this graph?", "Which rule matches this graph?"), e(a, b, c), [[e(a, -b, c), `The vertex is at x = ${M}b/(2a). It must be ${sZ(h)}.`], [e(-a, b, c), `The parabola opens ${a > 0 ? "up" : "down"}.`], [e(a, b, k), `The last number is the height on the y-axis: ${sZ(c)}.`], [e(a, b, -c), `The graph meets the y-axis at ${sZ(c)}.`]], `It meets the y-axis at ${sZ(c)}. The vertex is ${pt([h, k])}: ${M}b/(2a) = ${sZ(h)}. Put x = ${sZ(h)} in, and you get ${sZ(k)}.`, pic(a, h, k, [[0, c], [h, k]], Math.max(3, abs(h) + 1)));
  }),
  retry((r, l) => {
    const a = pick(r, [1, -1, 1 / 2, -1 / 2]), d = isI(a) ? 1 : 2, h = z(r, 1, 2), k = -a * d * d, w = pick(r, [0, 1]), e = w ? ST(a, -2 * a * h, a * h * h + k) : FT(a, h - d, h + d); if (w && !(a * h * h + k)) return undefined;
    return GQ(r, l, form(r, `Which graph matches ${nb(`y = ${e}`)}?`, `Which graph belongs to ${nb(`y = ${e}`)}?`), [a, h, k], [[[a, -h, k], `The vertex is at x = ${sZ(h)}. Look at the signs.`], [[-a, h, -k], `The number in front is ${a > 0 ? "positive" : "negative"}, so the parabola opens ${a > 0 ? "up" : "down"}.`], [[-a, -h, -k], "Check where it opens and where the vertex is."], [[a, h, -k], `Put x = ${sZ(h)} in. The height is ${sZ(k)}.`], [[a, k > 0 ? 2 : -2, k], `The axis of symmetry is x = ${sZ(h)}.`]], `It opens ${a > 0 ? "up" : "down"}, its axis is x = ${sZ(h)}, and there its height is ${sZ(k)}.`);
  }),
  retry((r, l) => {
    const { a, h, k, p, q } = zq(r); if (!p || !q || abs(a) < 0.4 || abs(a) > 3 || p === -q) return undefined; const fs = [(A: number, H: number, K: number) => VT(A, H, K), (A: number, H: number, K: number) => ST(A, -2 * A * H, A * H * H + K)], f = (A: number, H: number, K: number) => nb(`y = ${pick(r, fs)(A, H, K)}`);
    return P(r, l, form(r, "The rules stand in different forms. Which one matches this graph?", "Look at the vertex and the zeros. Which of these rules matches the graph?"), pick(r, [f(a, h, k), nb(`y = ${FT(a, p, q)}`)]), [[f(a, -h, k), `The axis of this one is x = ${sZ(-h)}, not x = ${sZ(h)}.`], [f(-a, h, k), `The parabola opens ${a > 0 ? "up" : "down"}.`], [nb(`y = ${FT(a, -p, -q)}`), `The zeros are ${sZ(p)} and ${sZ(q)}. Look at the signs.`], [f(a, h, -k), `At x = ${sZ(h)}, the height must be ${sZ(k)}.`], [nb(`y = ${FT(-a, p, q)}`), `The zeros fit, but the parabola opens ${a > 0 ? "up" : "down"}.`]], `The vertex is ${pt([h, k])}, the zeros are ${sZ(p)} and ${sZ(q)}, and the number in front is ${imp(a)}.`, pic(a, h, k, [[p, 0], [h, k], [q, 0]]));
  }),
  retry((r, l) => {
    const a = pick(r, [1, -1, 1 / 2, -1 / 2, 2, -2]), h = z(r, 1, 3), t = int(r, -1, 1), k = t === 0 ? 0 : t * Math.sign(a) * (t > 0 ? int(r, 1, 3) : pick(r, [1, 2, 3, 4])), s = (A: number, D: number) => nb(`a ${A > 0 ? ">" : "<"} 0`) + " and " + nb(`b² ${M} 4ac ${D > 0 ? ">" : D < 0 ? "<" : "="} 0`), D = -t, W = [1, -1, 0].filter((x) => x !== D), n = t > 0 ? "does not meet the x-axis" : t ? "crosses the x-axis twice" : "touches the x-axis once";
    return P(r, l, form(r, `The graph shows ${nb("y = ax² + bx + c")}. What is true?`, `This is the graph of ${nb("y = ax² + bx + c")}. Which statement fits?`), s(a, D), [[s(a, W[0]), `The graph ${n}.`], [s(a, W[1]), `The graph ${n}.`], [s(-a, D), `The parabola opens ${a > 0 ? "up" : "down"}.`], [s(-a, W[0]), `The parabola opens ${a > 0 ? "up" : "down"}, and it ${n}.`]], `The parabola opens ${a > 0 ? "up" : "down"}. It ${n}, so the discriminant ${nb(`b² ${M} 4ac`)} is ${D > 0 ? "positive" : D ? "negative" : "0"}.`, pic(a, h, k, [[h, k]]));
  }),
  retry((r, l) => {
    const a = pick(r, [1 / 2, -1 / 2, 1 / 4, -1 / 4, 3 / 4, -3 / 4]), d = abs(a) === 1 / 4 ? 4 : 2, h = z(r, 1, 3), k = z(r, 1, 3), b = -2 * a * h, c = a * h * h + k; if (!c) return undefined; const e = (A: number, B: number, D: number) => nb(`y = ${ST(A, B, D)}`);
    return P(r, l, form(r, "Which function belongs to this graph?", "Three points are marked. Which rule matches the graph?"), e(a, b, c), [[e(a, -b, c), `The axis must be x = ${M}b/(2a) = ${sZ(h)}.`], [e(a, b, k), `${sZ(k)} is the height of the vertex, not the one on the y-axis.`], [e(-a, -b, 2 * k - c), `The parabola opens ${a > 0 ? "up" : "down"}.`], [e(a * 2, b * 2, 2 * a * h * h + k), `${d} beside the vertex, the height changes by ${sZ(a * d * d)}. So a = ${imp(a)}.`]], `The vertex is ${pt([h, k])}. ${d} beside it, the height changes by ${sZ(a * d * d)}, so a = ${imp(a)}. Then ${nb(`y = ${VT(a, h, k)}`)}, multiplied out.`, pic(a, h, k, [[h - d, k + a * d * d], [h, k], [h + d, k + a * d * d]], Math.max(3, d + 1)));
  }),
];

export const QA = { tp, qg, vp, qe, gv, tp3, gq, fa, zp, sf, fz, mg };
