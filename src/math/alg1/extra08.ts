// Algebra 1 Topic 8: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra08.ts works every answer out again.
import { int, pick } from "../gk";
import type { Question } from "../course";
import { abs, type Maker, nb2, pm, pol, pZ, quad, sZ, whole, xn } from "./build";
import { D, half, M, re, u, X, z } from "./shared";

const SI = { int: true, below: true } as const, IN = { int: true } as const, WR = "The number is right, but its sign is wrong.";
const mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
/** (x − 3), (x + 3); a(x − 3)² + k */
const bx = (h: number) => `(x ${h < 0 ? "+" : M} ${abs(h)})`, cf = (a: number) => (a === 1 ? "" : a === -1 ? M : sZ(a)), vf = (a: number, h: number, k: number) => `${cf(a)}${bx(h)}² ${pm(k)}`;

/** 8.1.1: equal heights give the axis, the axis gives the other zero */
const cqg: Maker = mk((r) => {
  const h = z(r, 1, 7), d = int(r, 2, 9), e = int(r, 1, 11), s = half(r) ? 1 : -1, p = h - d, q = h + d, o = h - s * e, w = h + s * e; if (d === e || !o || !w || !p || !q) return undefined;
  return xn(r, `f is a quadratic function, and ${nb2(`f(${sZ(p)}) = f(${sZ(q)})`)}. One zero of f is ${nb2(`x = ${sZ(o)}`)}. What is the other zero?`, w, [
    [h, "That is the axis of symmetry. The other zero is just as far from it on the other side."], [-o, `The axis of symmetry is x = ${sZ(h)}, not the y-axis.`], [o + 2 * d * s, `${sZ(p)} and ${sZ(q)} are ${2 * d} apart. The two zeros have another distance.`], [p + q, "Add the two numbers, and take half: that is the axis."], [e, "That is the distance from the axis to a zero."], [-w, WR], [w + 1, "Both zeros must have the same distance from the axis."], [w - 1, "Both zeros must have the same distance from the axis."],
  ], `Equal heights lie at equal distances from the axis. So the axis is in the middle of ${sZ(p)} and ${sZ(q)}: x = ${sZ(h)}. The zero ${sZ(o)} is ${e} to the ${s > 0 ? "left" : "right"} of it. So the other one is ${e} to the ${s > 0 ? "right" : "left"}: ${sZ(h)} ${s > 0 ? "+" : M} ${e} = ${sZ(w)}.`, SI);
});
/** 8.1.2: how far may the graph go without a new height */
const drq: Maker = mk((r) => {
  const a = half(r) ? 1 : -1, h = z(r, 1, 6), k = z(r, 1, 9), d = int(r, 2, 7), s = h - d, e = k + a * d * d, n = h + d, cnt = half(r), lo = Math.min(k, e), hi = Math.max(k, e), w = cnt ? d + 1 : n; if (!s || !n || !e) return undefined;
  return xn(r, `The graph of f is a part of a parabola with the vertex (${sZ(h)}, ${sZ(k)}). It goes from x = ${sZ(s)} to x = n, and both ends belong to it. The range is ${nb2(`${sZ(lo)} ≤ y ≤ ${sZ(hi)}`)}. ${cnt ? "How many whole numbers, positive, negative or 0, can n be?" : "What is the greatest possible number n?"}`, w, cnt ? [
    [d, `Count ${sZ(h)} and ${sZ(n)}, too.`], [2 * d + 1, `The height ${sZ(k)} must be in the range. So the graph must reach the vertex.`], [2 * d, `The height ${sZ(k)} must be in the range. So the graph must reach the vertex.`], [d - 1, `Both x = ${sZ(h)} and x = ${sZ(n)} are possible.`], [hi - lo + 1, "Those are the whole numbers in the range. The question is about x."], [d + 2, "One of these gives a height that is not in the range."], [1, "The graph may also stop before the mirror point."],
  ] : [
    [h, "The graph may go on after the vertex, as long as no new height comes."], [-s, `The mirror line is x = ${sZ(h)}, not the y-axis.`], [hi, "That is a height. The question is about x."], [n + 1, `There the graph is ${d + 1} from the axis, and its height is not in the range.`], [n - 1, "The graph can go one step farther."], [d, "That is the distance from the axis to the end."], [s + d * d, "That mixes up x and y. Use the axis of symmetry."],
  ], `At x = ${sZ(s)}, the graph is ${d} from the axis x = ${sZ(h)}, and there its height is ${sZ(e)}. It has the same height at the mirror point, x = ${sZ(n)}. Farther on, new heights would come. ${cnt ? `It must reach the vertex, too. So n is a number from ${sZ(h)} to ${sZ(n)}: ${d + 1} numbers.` : `So n is at most ${sZ(n)}.`}`, cnt ? IN : SI);
});
/** 8.2.1: two points of the same height after the move */
const trq: Maker = mk((r) => {
  const a = pick(r, [1, 2, 3]), h = int(r, 2, 9) * (half(r) ? 1 : -1), d = int(r, 1, 6), k = int(r, 2, 30), up = half(r), v = a * d * d + (up ? k : -k), p = h - d, q = h + d; if (!p || !q || !v) return undefined;
  return xn(r, `The graph of f(x) = x² is ${a > 1 ? `stretched vertically by the factor ${a} and then ` : ""}moved ${h > 0 ? "right" : "left"} and ${up ? "up" : "down"}. Now it goes through (${sZ(p)}, ${sZ(v)}) and (${sZ(q)}, ${sZ(v)}). How many units was it moved ${up ? "up" : "down"}?`, k, [
    [abs(v), "That is the height of the two points. The vertex is lower."], [abs(h), `That is the move to the ${h > 0 ? "right" : "left"}.`], [abs(v - a * d), `Square the distance to the axis, ${d}.`], [a > 1 ? abs(v - d * d) : abs(v - 2 * d), a > 1 ? `Multiply the square by ${a}, too.` : `The square of ${d} is ${d * d}.`], [a * d * d, "That is the height of the two points above the vertex."], [abs(v - a * 4 * d * d), `The distance to the axis is half of ${2 * d}.`], [abs(v + a * d * d), "The vertex is lower than the two points. So subtract."],
  ], `The axis is in the middle of ${sZ(p)} and ${sZ(q)}: x = ${sZ(h)}. Both points are ${d} from it, so they are ${a > 1 ? `${a} ${X} ${d}² = ${a * d * d}` : `${d}² = ${d * d}`} higher than the vertex. The vertex has the height ${sZ(v)} ${M} ${a * d * d} = ${sZ(up ? k : -k)}. So the graph was moved ${k} units ${up ? "up" : "down"}.`, IN);
});
/** 8.2.2: a triangle of the vertex and two points */
const gvf: Maker = mk((r) => {
  const a = pick(r, [1, 2, 3, 4, -1, -2, -3, -4]), h = z(r, 2, 9), k = z(r, 1, 30), d = int(r, 1, 5), p = h - d, q = h + d, H = abs(a) * d * d, w = d * H; if (!p || !q || H < 2) return undefined;
  return xn(r, `The vertex of the graph of ${nb2(`f(x) = ${vf(a, h, k)}`)} and its two points at ${nb2(`x = ${sZ(p)}`)} and ${nb2(`x = ${sZ(q)}`)} are the corners of a triangle. What is its area?`, w, [
    [2 * w, "That is base times height. A triangle has half of it."], [H, `That is the height of the triangle. Its base is ${2 * d}.`], [abs(k + a * d * d) * d, "The height of the triangle goes from the vertex to the two points, not to the x-axis."], [d * d * d, `Multiply the square by ${sZ(a)}, too: that is the number in front.`], [d * abs(a) * d, `Square the distance to the vertex, ${d}.`], [2 * d + H, "Multiply base and height. Do not add them."], [abs(k) * d, "The height of the triangle goes from the vertex to the two points, not to the x-axis."],
  ].filter(([v]) => v !== w) as [number, string][], `The vertex is (${sZ(h)}, ${sZ(k)}). Both points are ${d} beside it and ${abs(a) > 1 ? `${abs(a)} ${X} ` : ""}${d}² = ${H} ${a > 0 ? "higher" : "lower"}. So the base is ${2 * d}, and the height of the triangle is ${H}. Its area is ${2 * d} ${X} ${H} ${D} 2 = ${w}.`, IN);
});
/** 8.2.3: two equal heights and the least value */
const wvp: Maker = mk((r) => {
  const a = z(r, 1, 4), h = z(r, 1, 7), k = z(r, 1, 20), d = int(r, 1, 5), t = z(r, 1, 6), p = h - d, q = h + d, v = k + a * d * d, w = k + a * t * t, x = h + t; if (!p || !q || !v || abs(t) === d || !w) return undefined;
  return xn(r, `The ${a > 0 ? "least" : "greatest"} value of a quadratic function f is ${sZ(k)}, and ${nb2(`f(${sZ(p)}) = f(${sZ(q)}) = ${sZ(v)}`)}. What is f(${sZ(x)})?`, w, [
    [a, `That is the number in front of the square. Now put x = ${sZ(x)} in.`], [k + t * t, `The number in front of the square is ${sZ(a)}, not 1.`], [a * t * t, `Then ${k < 0 ? "subtract" : "add"} ${abs(k)}${k < 0 ? "" : ", too"}.`], [k + a * d * t * t, `Divide ${sZ(v - k)} by the square of ${d}, not by ${d}.`], [k - a * t * t, `The graph opens ${a > 0 ? "up" : "down"}.`], [k + a * x * x, `The axis is x = ${sZ(h)}. Use the distance from there.`], [k + a * abs(t), `Square the distance to the axis, ${abs(t)}.`],
  ], `The axis is in the middle of ${sZ(p)} and ${sZ(q)}: x = ${sZ(h)}. So the vertex is (${sZ(h)}, ${sZ(k)}). At x = ${sZ(q)}: ${sZ(v)} = ${d === 1 ? "a" : `a ${X} ${d}²`} ${pm(k)}, so a = ${sZ(a)}. Then f(${sZ(x)}) = ${abs(a) === 1 ? cf(a) : `${sZ(a)} ${X} `}${pZ(t)}² ${pm(k)} = ${sZ(w)}.`, SI);
});
/** 8.2.4: what the steps do to the least or greatest value */
const dft: Maker = mk((r) => {
  const a = z(r, 2, 6), q = z(r, 2, 12), c = z(r, 1, 25), b = z(r, 1, 9), mn = half(r), m = a * q + c, F = mn ? "least" : "greatest", G = (a > 0) === mn ? "least" : "greatest"; if (!m) return undefined;
  return xn(r, `The ${F} value of f is ${sZ(q)}. The ${G} value of ${nb2(`g(x) = ${sZ(a)}f(x ${pm(b)}) + c`)} is ${sZ(m)}. What is c?`, c, [
    [m - q, `The values of f are multiplied by ${sZ(a)} first.`], [a * q, `That is ${sZ(a)} times the value of f. How far is it to ${sZ(m)}?`], [m + a * q, `Subtract ${sZ(a)} times ${sZ(q)}. Look at the signs.`], [-c, WR], [m - a * (q + b), `The ${abs(b)} next to x moves the graph to the side. The heights stay.`], [m - q - a, `Multiply ${sZ(q)} by ${sZ(a)}. Do not add them.`], [c + 1, `Test it: then the ${G} value of g is 1 too high.`], [c - 1, `Test it: then the ${G} value of g is 1 too low.`],
  ], `The move to the side does not change any height. Every height is multiplied by ${sZ(a)}: ${sZ(a)} ${X} ${pZ(q)} = ${sZ(a * q)}. Then c is added. So ${nb2(`${sZ(a * q)} + c = ${sZ(m)}`)}, and c = ${sZ(c)}.`, SI);
});
/** 8.3.1: the axis gives b, and then the vertex */
const gsf: Maker = mk((r) => {
  const a = z(r, 1, 5), h = z(r, 1, 7), c = z(r, 1, 30), b = -2 * a * h, w = c - a * h * h; if (!w) return undefined;
  return xn(r, `The graph of ${nb2(`f(x) = ${pol([a, "x²"])} + bx ${pm(c)}`)} has the axis of symmetry ${nb2(`x = ${sZ(h)}`)}. What is the height of its vertex?`, w, [
    [b, "That is b. Now put x into the rule."], [c, "That is the height at x = 0."], [c + 3 * a * h * h, `The sign of b is wrong: ${M}b/(2a) must be ${sZ(h)}.`], [h, "That is the x-value of the vertex."], [c - a * abs(h), `Square ${sZ(h)} when you put it in.`], [c + a * h * h, "Work out the term with b again, and mind its sign."], [c - 2 * a * h * h, `The term ${pol([a, "x²"])} counts, too.`], [-w, WR],
  ], `${M}b/(2a) = ${sZ(h)}, and 2a = ${sZ(2 * a)}. So b = ${sZ(b)}. The height is f(${sZ(h)}) = ${sZ(a * h * h)} ${pm(b * h)} ${pm(c)} = ${sZ(w)}.`, SI);
});
/** 8.3.2: zeros and the greatest value give the height on the y-axis */
const cqe: Maker = mk((r) => {
  const a = z(r, 1, 5), p = z(r, 1, 9), d = int(r, 1, 6), q = p + 2 * d, h = p + d, m = -a * d * d, w = a * p * q; if (!q || !h || abs(w) > 400) return undefined;
  return xn(r, `A quadratic function f has the zeros ${sZ(p)} and ${sZ(q)}. Its ${a > 0 ? "least" : "greatest"} value is ${sZ(m)}. At which height does its graph cross the y-axis?`, w, [
    [p * q, `The number in front of the parentheses is ${sZ(a)}, not 1.`], [a, "That is the number in front of the parentheses. Now put in x = 0."], [-w, WR], [m, "That is the height of the vertex."], [h, "That is the axis of symmetry."], [m * p * q, "Find the number in front first: put the vertex into the factors."], [a * (p + q), "At x = 0, the two numbers in the parentheses are multiplied, not added."], [a * d * p * q, `Divide ${sZ(m)} by the product of both factors, ${sZ(-d * d)}.`],
  ].filter(([v]) => v !== w) as [number, string][], `f(x) = a${bx(p)}${bx(q)}. The vertex is in the middle of the zeros, at x = ${sZ(h)}. There the factors are ${d} and ${sZ(-d)}: ${nb2(`${sZ(-d * d)}a = ${sZ(m)}`)}, so a = ${sZ(a)}. At x = 0, f(x) = ${abs(a) === 1 ? cf(a) : `${sZ(a)} ${X} `}${pZ(-p)} ${X} ${pZ(-q)} = ${sZ(w)}.`, SI);
});
/** 8.3.3: how many whole numbers are in the range */
const drqe: Maker = mk((r) => {
  const a = half(r) ? 1 : -1, h = z(r, 1, 6), k = z(r, 1, 12), e1 = int(r, 1, 6), e2 = int(r, 1, 7), lo = h - e1, hi = h + e2, E = Math.max(e1, e2), s = Math.min(e1, e2), c = k + a * h * h, w = E * E + 1, far = e2 > e1 ? hi : lo; if (e1 === e2 || !c || !lo || !hi) return undefined;
  const ends = [k, k + a * E * E].sort((x, y) => x - y);
  return xn(r, `The domain of ${nb2(`f(x) = ${quad(a, -2 * a * h, c)}`)} is ${nb2(`${sZ(lo)} ≤ x ≤ ${sZ(hi)}`)}. How many whole numbers, positive, negative or 0, are in its range?`, w, [
    [E * E, "Count both ends of the range."], [s * s + 1, "Look at the end that is farther from the vertex."], [E * E - s * s + 1, "The vertex is in the domain, too. So its height is an end of the range."], [e1 + e2 + 1, "Those are the whole numbers in the domain."], [E * E - 1, "Both ends of the range belong to it."], [E * E + 2, "Work out the height of the vertex again."], [abs(c - k - a * E * E) + 1, `${sZ(c)} is the height at x = 0. The vertex has another one.`],
  ], `The vertex is at x = ${sZ(h)}, and f(${sZ(h)}) = ${sZ(k)}. The end farther from it is x = ${sZ(far)}, and f(${sZ(far)}) = ${sZ(k + a * E * E)}. So the range is ${nb2(`${sZ(ends[0])} ≤ y ≤ ${sZ(ends[1])}`)}. With both ends, there are ${E * E} + 1 = ${w} whole numbers.`, IN);
});
/** 8.4.1: what the form shows, and one step more */
const ipq: Maker = mk((r) => {
  if (half(r)) {
    const g = u(5, 16), U = u("meters", "feet"), p = int(r, 3, 6), q = pick(r, [1, 2, 3]), dd = p - q, m = ((p + q) / 2) ** 2 * g, s = g * p * q, t = (p - q) / 2, f = pick(r, ["A model rocket starts from the roof of a house.", "A water balloon is thrown up from a tower.", "A tennis ball is thrown up from a bridge."]), k = int(r, 0, 1); if (dd % 2 || dd < 2 || dd > 4 || g === 16 && dd > 4) return undefined;
    return xn(r, `${f} After t seconds, its height is ${nb2(`h(t) = ${M}${g}(t ${M} ${p})(t + ${q})`)} ${U}. ${k ? `What is its greatest height, in ${U}?` : `How much higher than the start is its highest point, in ${U}?`}`, k ? m : m - s, [
      [k ? s : m, k ? "That is the height at the start, for t = 0." : "That is the greatest height. Subtract the height at the start."], [k ? m - s : s, k ? "That is how far it rises from the start." : "That is the height at the start, for t = 0."], [t, `That is the time of the highest point. Put it into the rule.`], [g * p, `It lands after ${p} seconds. The highest point comes earlier.`], [k ? ((p + q) / 2) ** 2 : t * t, `Multiply by the ${g} in front, too.`], [k ? m + g : m - s + g, "Work out the middle of the two zeros again."], [g * (p + q), "Put the time of the highest point into both factors, and multiply."],
    ], `h(t) is 0 at t = ${p} and t = ${sZ(-q)}. The highest point is in the middle: t = ${t}. There h(t) = ${M}${g} ${X} ${pZ(t - p)} ${X} ${t + q} = ${m}. ${k ? `So its greatest height is ${m} ${U}.` : `At the start, t = 0, it is ${s} ${U} high. The difference is ${m} ${M} ${s} = ${m - s}.`}`, IN);
  }
  const P = 2 * int(r, 5, 15), x = int(r, 1, P / 2 - 2), b = P - 2 * x, k = pick(r, [2, 3, 4, 5, 10]), N = b * k, [o, one] = pick(r, [["T-shirts", "T-shirt"], ["posters", "poster"], ["books", "book"], ["tickets", "ticket"]]); if (b < 4 || N > 200 || P / 2 === x) return undefined; const w = P - x;
  return xn(r, `A shop sells ${N} ${o} a week at $${P} each. For each $1 less, it sells ${k} more. At which price for one ${one}, in dollars, does it take in the most money?`, w, [
    [x, `That is how many dollars the price goes down. Subtract it from $${P}.`], [P / 2, "That is half of the old price. The number sold at the start counts, too."], [P - 2 * x, `The middle of the zeros is ${x}, not ${2 * x}.`], [P + x, "The price goes down, not up."], [w + 1, `Then the shop takes in less: $${sZ((w + 1) * (N + k * (x - 1)))}.`], [w - 1, `Then the shop takes in less: $${sZ((w - 1) * (N + k * (x + 1)))}.`], [b, `That is ${N} ${D} ${k}.`],
  ].filter(([v]) => v !== w) as [number, string][], `After x steps, the shop takes in ${nb2(`(${P} ${M} x)(${N} + ${k}x)`)} dollars. This is 0 at x = ${P} and at x = ${sZ(-b)}. The greatest value is in the middle: x = ${x}. So the price is ${P} ${M} ${x} = ${w} dollars.`, IN);
});
/** 8.5.1: two kinds of functions through the same two points */
const wlqe: Maker = mk((r) => {
  const a = int(r, 1, 12), b = pick(r, [2, 3, 4, 5]), n = int(r, 3, 5), L = a + n * a * (b - 1), E = a * b ** n, w = E - L; if (E > 9999) return undefined;
  return xn(r, `f is a linear function, and g is an exponential function. ${nb2(`f(0) = g(0) = ${a}`)} and ${nb2(`f(1) = g(1) = ${a * b}`)}. What is ${nb2(`g(${n}) ${M} f(${n})`)}?`, w, [
    [E, `That is g(${n}). Subtract f(${n}).`], [L, `That is f(${n}).`], [a * b ** (n - 1) - L, `g(${n}) has the factor ${b} exactly ${n} times.`], [E - (a + (n - 1) * a * (b - 1)), `From x = 0 to x = ${n} are ${n} steps, also for f.`], [E - n * a * (b - 1), `f starts at ${a}, not at 0.`], [a * b * n - L, `g multiplies by ${b} in each step. Do not add.`], [E + L, "Subtract the two values. Do not add them."], [0, "The two functions are equal only at x = 0 and x = 1."],
  ], `f adds ${a * (b - 1)} in each step: f(${n}) = ${a} + ${n} ${X} ${a * (b - 1)} = ${sZ(L)}. g multiplies by ${b} in each step: g(${n}) = ${a} ${X} ${b}^(${n}) = ${sZ(E)}. The difference is ${sZ(E)} ${M} ${sZ(L)} = ${sZ(w)}.`, { ...IN, f: sZ });
});
/** 8.5.2: the average rate of change tells where the step ends */
const clq: Maker = mk((r) => {
  const a = int(r, 2, 6) * (half(r) ? 1 : -1), b = half(r) ? 0 : z(r, 1, 9), m = int(r, 1, 6), n = m + int(r, 1, 8), R = a * (m + n) + b; if (!R) return undefined; const f = (x: number) => a * x * x + b * x;
  return xn(r, `From ${nb2(`x = ${m}`)} to ${nb2("x = n")}, the average rate of change of ${nb2(`f(x) = ${pol([a, "x²"], ...(b ? [[b, "x"] as [number, string]] : []))}`)} is ${sZ(R)}, and n is greater than ${m}. What is n?`, n, [
    [n + m, `That is n + ${m}.`], [n - m, `That is how far x goes. Add ${m}.`], [(R + b) / a - m, `Take ${sZ(b)}x with its sign.`], [R / a, `That leaves out ${m}${b ? ` and the term ${pol([b, "x"])}` : ""}.`], [n + 1, `Test it: then the rate is ${sZ(a * (m + n + 1) + b)}.`], [n - 1 > m ? n - 1 : n + 2, `Test it: then the rate is ${sZ(a * (m + (n - 1 > m ? n - 1 : n + 2)) + b)}.`], [n + 3, `Test it: then the rate is ${sZ(a * (m + n + 3) + b)}.`],
  ].filter(([v]) => v as number > 0 && whole(v as number)) as [number, string][], `The change is ${nb2(`f(n) ${M} f(${m})`)}, and you divide it by ${nb2(`n ${M} ${m}`)}. Because ${nb2(`n² ${M} ${m === 1 ? 1 : `${m}²`} = (n + ${m})(n ${M} ${m})`)}, the rate is ${nb2(`${sZ(a)}(n + ${m})${b ? ` ${pm(b)}` : ""}`)}. So ${nb2(`${sZ(a)}(n + ${m}) = ${sZ(R - b)}`)}, n + ${m} = ${n + m} and n = ${n}. Check: f(${m}) = ${sZ(f(m))} and f(${n}) = ${sZ(f(n))}.`, IN);
});
/** 8.5.3: a gap between the given values */
const ilq: Maker = mk((r) => {
  const c = z(r, 1, 15), d = z(r, 1, 12), s = 2 * z(r, 1, 6), y1 = c + d, y2 = y1 + d + s, y3 = y2 + d + 2 * s; if (!y1 || !y2 || !y3 || y3 === y1) return undefined;
  return xn(r, `f is a quadratic function: ${nb2(`f(0) = ${sZ(c)}`)}, ${nb2(`f(1) = ${sZ(y1)}`)} and ${nb2(`f(3) = ${sZ(y3)}`)}. Its second differences are all ${sZ(s)}${half(r) ? "" : " for steps of 1"}. What is f(2)?`, y2, [
    [(y1 + y3) / 2, "That is the middle of f(1) and f(3). It fits only a linear function."], [y1 + d, `The first difference is ${sZ(d)}, but the next one is not equal to it.`], [d + s, "That is the difference from f(1) to f(2). Add it to f(1)."], [y1 + s, `The second difference is added to the difference before it, ${sZ(d)}, not to the value.`], [y3 - d - s, `The difference from f(2) to f(3) is ${sZ(d + 2 * s)}.`], [-y2, WR], [y2 + 1, "Work out the differences again."], [y2 - 1, "Work out the differences again."],
  ], `The first difference is ${sZ(y1)} ${M} ${pZ(c)} = ${sZ(d)}. The next one is ${sZ(d)} + ${pZ(s)} = ${sZ(d + s)}. So f(2) = ${sZ(y1)} + ${pZ(d + s)} = ${sZ(y2)}. Check: the third difference is ${sZ(d + 2 * s)}, and ${sZ(y2)} + ${pZ(d + 2 * s)} = ${sZ(y3)}.`, SI);
});
/** 8.5.4: from a residual to the curve, and on to another prediction */
const ere: Maker = mk((r) => {
  const b = pick(r, [2, 3, 2, 4]), a = int(r, 2, 25), m = int(r, 1, 3), n = m + int(r, 1, 3), e = z(r, 1, 9), P = a * b ** m, Y = P + e, w = a * b ** n, who = pick(r, ["the visitors of a blog after x weeks", "the plants in a pond after x weeks", "the members of a club after x months", "the bacteria in a dish after x hours"]); if (Y < 1 || w > 9999 || abs(e) * 3 > P) return undefined;
  return xn(r, `Exponential regression for ${who} gives ${nb2(`y = a ${X} ${b}^(x)`)}. The point (${m}, ${sZ(Y)}) of the data has the residual ${sZ(e)}. What does the curve predict for x = ${n}?`, w, [
    [Y * b ** (n - m), "That starts from the measured value. Find the predicted one first."], [(Y + e) * b ** (n - m), "The residual is the measured value minus the predicted one. Look at its sign."], [P, `That is the prediction for x = ${m}.`], [a, "That is a, the value for x = 0."], [P * b * (n - m), `Multiply by ${b} once for each step${n - m > 1 ? `, and the steps are multiplied, not added` : ""}.`], [w + e, "The residual belongs only to one point of the data."], [P * b ** n, `From x = ${m} to x = ${n}, ${n - m > 1 ? `there are only ${n - m} steps` : "there is only 1 step"}.`], [w / b, "That is one step too early."],
  ], `The predicted value for x = ${m} is ${sZ(Y)} ${M} ${pZ(e)} = ${sZ(P)}. From x = ${m} to x = ${n}, the curve multiplies by ${b} ${n - m === 1 ? "once" : n - m === 2 ? "two times" : "three times"}: ${sZ(P)} ${X} ${b ** (n - m)} = ${sZ(w)}.`, { ...IN, f: sZ });
});
export const EXTRA8 = { cqg, drq, trq, gvf, wvp, dft, gsf, cqe, drqe, ipq, wlqe, clq, ilq, ere };
