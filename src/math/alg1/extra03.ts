// Algebra 1 Topic 3: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg1/extra03.ts works every answer out again.
import { int, pick, shuffled } from "../gk";
import type { Question } from "../course";
import { abs, dec, lin, type Maker, nb2, pm, pol, pZ, sZ, whole, xn, xq } from "./build";
import { D, half, M, NB, re, u, X, z } from "./shared";
import { arr } from "../g8/t03";
import { pg, q4, tab } from "./pics";

type XY = [number, number];
const SI = { int: true, below: true } as const, IN = { int: true } as const, WR = "The number is right, but its sign is wrong.";
const mk = (f: (r: () => number) => Question | undefined): Maker => (r) => re(() => f(r));
const P = ([x, y]: XY) => `(${sZ(x)},${NB}${sZ(y)})`, fx = (m: number, b: number, f = "f", x = "x") => nb2(`${f}(${x}) = ${lin(m, b, x)}`), plu = (a: number, b: number) => `${sZ(a)} + ${pZ(b)} = ${sZ(a + b)}`;
const pairs = (r: () => number, n: number, lo: number, hi: number) => { const s = new Set<number>(); while (s.size < n) s.add(int(r, lo, hi)); return [...s]; };

/** 3.1.1: from the range back to the rule */
const rel: Maker = mk((r) => {
  const m = z(r, 2, 6), b = z(r, 1, 15), lo = int(r, -6, 2), hi = lo + int(r, 2, 7), y = [m * lo + b, m * hi + b], [c, d] = m > 0 ? y : [y[1], y[0]];
  return xn(r, `The domain of ${nb2(`y = ${pol([m, "x"])} + b`)} is ${nb2(`${sZ(lo)} ≤ x ≤ ${sZ(hi)}`)}, and its range is ${nb2(`${sZ(c)} ≤ y ≤ ${sZ(d)}`)}. Which number is b?`, b, [
    [m > 0 ? d - m * lo : c - m * lo, `The factor ${sZ(m)} is ${m > 0 ? "positive" : "negative"}, so the greatest x gives the ${m > 0 ? "greatest" : "least"} y.`], [c, "That is the least y. It is b only if it belongs to x = 0."], [d, "That is the greatest y. It is b only if it belongs to x = 0."], [-b, WR], [c + m * (m > 0 ? lo : hi), `Subtract the product with ${sZ(m)} from y.`],
  ], `${sZ(m)} is ${m > 0 ? "positive" : "negative"}, so the least y, ${sZ(c)}, belongs to the ${m > 0 ? "least" : "greatest"} x, ${sZ(m > 0 ? lo : hi)}. ${sZ(m)} ${X} ${pZ(m > 0 ? lo : hi)} = ${sZ(c - b)}, and ${nb2(`${sZ(c - b)} + b = ${sZ(c)}`)}, so b = ${sZ(b)}.`, SI);
});
/** 3.1.2: from the range back to the domain */
const dwp: Maker = mk((r) => {
  const c = pick(r, [
    { t: (b: number, m: number) => `h(t) = ${sZ(b)} ${M} ${m}t is the height of a balloon in ${u("meters", "feet")} after t seconds.`, v: "t", f: "h(t)", s: -1, b: u([300, 900], [900, 2400]), m: u([2, 5], [6, 15]), x: [10, 90], w: "seconds" },
    { t: (b: number, m: number) => `V(t) = ${sZ(b)} ${M} ${m}t is the water in a tank in ${u("liters", "gallons")} after t minutes.`, v: "t", f: "V(t)", s: -1, b: u([400, 990], [120, 600]), m: u([6, 12], [2, 5]), x: [5, 50], w: "minutes" },
    { t: (b: number, m: number) => `T(d) = ${m}d + ${b} is the temperature of the rock under a town in degrees, d ${u("kilometers", "miles")} below the ground.`, v: "d", f: "T(d)", s: 1, b: u([5, 15], [45, 60]), m: u([22, 30], [60, 80]), x: [1, 4], w: u("kilometers", "miles") },
  ]);
  const b = int(r, c.b[0], c.b[1]), m = int(r, c.m[0], c.m[1]), [p, q] = pairs(r, 2, c.x[0], c.x[1]).sort((x, y) => x - y), F = (x: number) => b + c.s * m * x; if (F(q) <= 0 || F(p) <= 0 || q - p < 1) return undefined;
  const [lo, hi] = [F(p), F(q)].sort((x, y) => x - y), I = (x: number, y: number) => nb2(`${sZ(Math.min(x, y))} ≤ ${c.v} ≤ ${sZ(Math.max(x, y))}`), k = (q - p) * m;
  return xq(r, `${c.t(b, m)} In one part of the story, the range is ${nb2(`${sZ(lo)} ≤ ${c.f} ≤ ${sZ(hi)}`)}. Which domain belongs to it?`, I(p, q), [
    [I(0, c.s < 0 ? q : q - p), c.s < 0 ? `For ${c.v} = 0 the value is ${sZ(b)}, and that is more than ${sZ(hi)}.` : `For ${c.v} = 0 the value is ${b}, and that is less than ${sZ(lo)}.`], [I(lo, hi), `Those are the values of ${c.f}, not of ${c.v}.`], [I(0, q - p === q ? q + 1 : q - p), `${q - p} is how long this part is. Find both ends with the rule.`], [I(p, q + p), `Solve for both ends: put ${sZ(lo)} and ${sZ(hi)} into the rule.`], [I(p, k), `${sZ(k)} is the change of ${c.f}. Find both values of ${c.v}.`],
  ], `For the value ${sZ(hi)}: ${nb2(`${sZ(hi - b)} = ${sZ(c.s * m)}${c.v}`)}, so ${c.v} = ${c.s < 0 ? p : q}. For the value ${sZ(lo)}: ${nb2(`${sZ(lo - b)} = ${sZ(c.s * m)}${c.v}`)}, so ${c.v} = ${c.s < 0 ? q : p}. So ${c.v} goes from ${p} to ${q} ${c.w}.`);
});
/** 3.1.3: two first numbers with the same letter */
const idf: Maker = mk((r) => {
  const k = z(r, 1, 9), [a, c] = pairs(r, 2, 2, 7), b = z(r, 1, 12), x = a * k + b, d = x - c * k, e = z(r, 2, 20); if (!d || abs(d) > 40 || e === x || whole((e - b) / a) || whole((e - d) / c)) return undefined; const ys = pairs(r, 3, -9, 15), t = (m: number, n: number) => lin(m, n, "k");
  return xn(r, `(${t(a, b)},${NB}${sZ(ys[0])}), (${t(c, d)},${NB}${sZ(ys[1])}) and ${P([e, ys[2]])} are the pairs of a relation. For which integer k is this relation not a function?`, k, [
    [x, `That is the x-value that comes twice. The question is about k.`], [-k, WR], [(b - d) / (a + c), "Look at the signs when you bring k to one side."], [d - b, `After that, divide by the number in front of k.`], [ys[0], "That is a y-value. Two equal y-values are allowed in a function."], [e, `That is the x-value of the third pair, not k.`],
  ], `One x must come twice. ${nb2(`${t(a, b)} = ${t(c, d)}`)} gives ${nb2(`${pol([a - c, "k"])} = ${sZ(d - b)}`)}, so k = ${sZ(k)}. Then x = ${sZ(x)} has two y-values, ${sZ(ys[0])} and ${sZ(ys[1])}. With x = ${sZ(e)}, k would not be an integer.`, SI);
});
/** 3.1.4: how many functions are in an arrow diagram */
const cvt: Maker = mk((r) => {
  const n = int(r, 3, 4), m = int(r, 3, 4), deg = Array.from({ length: n }, () => int(r, 1, Math.min(3, m))), v = deg.reduce((a, b) => a * b, 1), s = deg.reduce((a, b) => a + b, 0); if (s > 9 || v < 4 || v === s) return undefined;
  const l = pairs(r, n, -6, 12).sort((a, b) => a - b), o = pairs(r, m, -9, 20).sort((a, b) => a - b), to = l.flatMap((_, i) => shuffled(r, o.map((_, j) => j)).slice(0, deg[i]).sort((a, b) => a - b).map((j): XY => [i, j])); if (new Set(to.map((t) => t[1])).size < m) return undefined;
  return xn(r, "Some arrows of this diagram are taken away, until exactly one arrow starts at each number on the left. How many different functions can you get in this way?", v, [
    [s, `That is the number of arrows. Count the choices at each number on the left, and multiply them.`], [s - n, `That is how many arrows are taken away.`], [n * m, "Not every number on the left has an arrow to every number on the right."], [n, "That is how many arrows stay."], [v / Math.max(...deg), "Each choice at one number goes together with each choice at the other numbers."], [2 ** n, "The numbers on the left do not all have two arrows."],
  ], `Multiply the choices. ${l.map((x, i) => `At ${sZ(x)} ${deg[i] === 1 ? "1 arrow starts" : `${deg[i]} arrows start`}`).join(", ").replace(/, At/g, ", at")}. And ${deg.join(` ${X} `)} = ${v}.`, { ...IN, pic: arr(l, o, to) });
});
/** 3.1.5: two closed pieces at the same x */
const vlt: Maker = mk((r) => {
  const m = z(r, 1, 5), b = z(r, 1, 9), n = z(r, 1, 5), x = z(r, 1, 6), y = m * x + b, c = y - n * x; if (m === n || !c || c === b || !y) return undefined;
  return xn(r, `A graph has two pieces: ${nb2(`y = ${lin(m, b)}`)} for ${nb2(`x ≤ ${sZ(x)}`)}, and ${nb2(`y = ${pol([n, "x"])} + c`)} for ${nb2(`x ≥ ${sZ(x)}`)}. For which number c is the whole graph a function?`, c, [
    [b, `Then both pieces have the y-intercept ${sZ(b)}, but they do not meet at x = ${sZ(x)}.`], [y, `That is the y-value at x = ${sZ(x)}. Put it into the second equation.`], [y + n * x, `Subtract ${sZ(n)} ${X} ${pZ(x)} from the y-value, do not add it.`], [-c, WR], [x, `That is the x-value that belongs to both pieces.`],
  ], `x = ${sZ(x)} belongs to both pieces, so both must have the same y there. The first piece has y = ${sZ(m)} ${X} ${pZ(x)} + ${pZ(b)} = ${sZ(y)}. In the second one, ${nb2(`${sZ(y)} = ${sZ(n * x)} + c`)}, so c = ${sZ(c)}.`, SI);
});
/** 3.2.1: a second function from the first one */
const sit: Maker = mk((r) => {
  const m = z(r, 2, 6), b = z(r, 1, 12), k = int(r, 2, 4), xs = [0, 1, 2].map((i) => i * int(r, 1, 3)).map((x, i) => x + i + 1), w = z(r, 2, 9), v = k * m * w + b; if (new Set(xs).size < 3 || v === b || abs(v) > 200) return undefined; const F = (x: number) => m * x + b, d = xs[1] - xs[0];
  return xn(r, `The table shows the linear function f. The linear function g has the same y-intercept as f, and its slope is ${k} times the slope of f. What is g(${sZ(w)})?`, v, [
    [F(w), `That is f(${sZ(w)}). The slope of g is ${k} times as large.`], [k * F(w), "Only the slope is multiplied. The y-intercept stays the same."], [k * m * w, "The y-intercept is missing."], [k * m * w + F(xs[0]), `${sZ(F(xs[0]))} is the value for x = ${xs[0]}, not for x = 0.`], [-k * m * w + b, "Look at the sign of the slope."], [k * m * w - b, "Look at the sign of the y-intercept."],
  ], `The slope of f is ${sZ(m * d)} ${D} ${d} = ${sZ(m)}. Go back from x = ${xs[0]} to 0: the y-intercept is ${sZ(b)}. So g has the slope ${sZ(k * m)}, and g(${sZ(w)}) = ${sZ(k * m)} ${X} ${pZ(w)} + ${pZ(b)} = ${sZ(v)}.`, { ...SI, pic: tab(xs, xs.map(F), ["x", "f(x)"]) });
});
/** 3.2.2: first find the value of f, and then look for it in the graph */
const fgv: Maker = mk((r) => {
  const [dx, dy] = pick(r, [[1, 1], [1, -1], [2, 1], [2, -1], [3, 1], [3, -2], [3, 2], [1, 2], [1, -2], [3, -1]] as XY[]), q: XY = [int(r, -3, 3), int(r, -2, 2)], ps: XY[] = []; for (let i = -6; i <= 6; i++) { const p: XY = [q[0] + i * dx, q[1] + i * dy]; if (abs(p[0]) <= 5 && abs(p[1]) <= 3) ps.push(p); }
  if (ps.length < 3) return undefined; const [x, y] = pick(r, ps), a = z(r, 2, 6), b = z(r, 1, 9), c = a * y + b, at = (t: number) => { const i = (t - q[1]) / dy; return q[0] + i * dx; }; if (!x || x === y) return undefined;
  return xn(r, `The graph shows f, and ${nb2(`g(x) = ${a === -1 ? M : sZ(a)}f(x) ${pm(b)}`)}. For which x is ${nb2(`g(x) = ${sZ(c)}`)}?`, x, [
    [y, `That is the value of f there. Now find the x that belongs to it.`], [-x, WR], [whole(at(c)) ? at(c) : x + 1, `There f(x) is ${whole(at(c)) ? sZ(c) : "another number"}. But the question is about g.`], [at(-y), `There f(x) is ${sZ(-y)}. Look at the signs.`], [c, `${sZ(c)} is the value of g, not x.`],
  ], `Solve for f(x) first: ${nb2(`${sZ(a)}f(x) = ${sZ(c - b)}`)}, so f(x) = ${sZ(y)}. In the graph, the height ${sZ(y)} is at x = ${sZ(x)}.`, { ...SI, pic: q4([{ p: [ps[0], ps[ps.length - 1]] }]) });
});
/** 3.2.3: a graph with a start, and a rival without one */
const ewg: Maker = mk((r) => {
  const sx = pick(r, [1, 2]), sy = pick(r, [5, 10, 20]), b0 = int(r, 1, 3), dy = int(r, 1, 3), dx = pick(r, [2, 3, 4, 6]), m = (dy * sy) / (dx * sx), b = b0 * sy, h = int(r, 2, 15), n = m + b / h; if (b0 + dy > 6 || !whole(m) || m < 2 || !whole(n) || n === m || h * n > 400 || h === dx * sx) return undefined;
  const c = pick(r, [["a boat", "hours"], ["a bike", "days"], ["a hall", "hours"], ["a tent", "days"]] as [string, string][]), y = b + dy * sy;
  return xn(r, `The graph shows the cost P(h) in dollars of ${c[0]} for h ${c[1]}. Another shop takes $${n} for each ${c[1].slice(0, -1)} and nothing else. For how many ${c[1]} do both shops cost the same?`, h, [
    [b / m, `That would be right without the $${n} of the other shop. Compare the two costs.`], [b, `$${b} is the cost at the start. Each ${c[1].slice(0, -1)} makes the difference smaller.`], [n - m, "That is the difference for each one. Divide the start by it."], [b / n, `The $${b} at the start are not everything: the first shop also takes $${m} for each ${c[1].slice(0, -1)}.`], [b + m, "That is a cost in dollars."], [h * n, `That is the cost of both shops then.`],
  ], `The first shop starts at $${b}. In ${dx * sx} ${c[1]} the cost grows by ${y} ${M} ${b} = ${dy * sy} dollars, so $${m} for each one. The difference is ${n} ${M} ${m} = ${n - m} dollars for each one, and ${b} ${D} ${n - m} = ${h}. Both cost $${sZ(h * n)} then.`, { ...IN, pic: pg([{ p: [[0, b], [dx * sx, y]] }], sx, sy, { xl: c[1], yl: "dollars" }) });
});
/** 3.2.4: the letter stands in two x-values */
const ilt: Maker = mk((r) => {
  const m = pick(r, [-4, -3, -2, -1, 2, 3, 4, 5]), k = z(r, 1, 9), d = int(r, 2, 5), e = int(r, 1, 6), c = k + d + e, y = z(r, 1, 20), ys = [y, y + m * d, y + m * (d + e)]; if (d === e || ys.some((v) => !v) || !c) return undefined;
  return xn(r, `f is a linear function. Which number is k?`, k, [
    [c - d, `From the second to the third column, x does not grow by 0. Use the slope.`], [c - 2 * d, `The steps of f(x) are not equal, so the steps of x are not equal, either.`], [c - e, `That is ${nb2(`k + ${d}`)}, the x-value of the second column.`], [-k, WR], [c, `That is the x-value of the last column.`], [c + d + e, "Go back from the last column, not forward."],
  ], `From k to ${nb2(`k + ${d}`)}, x grows by ${d} and f(x) changes by ${sZ(m * d)}, so the slope is ${sZ(m)}. From the second to the third column, f(x) changes by ${sZ(m * e)}, so x grows by ${e}: ${nb2(`k + ${d} + ${e} = ${sZ(c)}`)}. So k = ${sZ(k)}.`, { ...SI, pic: tab(["k", nb2(`k + ${d}`), c], ys, ["x", "f(x)"]) });
});
/** 3.2.5: both numbers of the rule are missing */
const cft: Maker = mk((r) => {
  const a = z(r, 2, 7), b = z(r, 1, 12), xs = pairs(r, 3, -9, 12), w = xs[2], v = a * w + b, [p, q] = xs; if (xs.some((x) => !x) || abs(p - q) < 2 || !v) return undefined; const G = (x: number) => a * x + b, e = G(q) - G(p);
  return xn(r, `In every column of this table, ${nb2("g(x) = a × f(x) + b")}, with the same numbers a and b. Which number is missing?`, v, [
    [a * w, "b is missing."], [G(q) + (w - q), "The changes of g(x) are not the same as the changes of f(x)."], [-v, WR], [a * w - b, "Look at the sign of b."], [w * (G(p) / p), "g(x) is not simply a multiple of f(x). There is a number b, too."], [-a * w + b, "Look at the sign of a."], [v + e, "Find a and b first, and then use the last column."],
  ], `From the first to the second column, f(x) changes by ${sZ(q - p)} and g(x) by ${sZ(e)}, so a = ${sZ(a)}. In the first column, ${sZ(a)} ${X} ${pZ(p)} = ${sZ(a * p)}, so b = ${sZ(G(p))} ${M} ${pZ(a * p)} = ${sZ(b)}. Then ${sZ(a)} ${X} ${pZ(w)} + ${pZ(b)} = ${sZ(v)}.`, { ...SI, pic: tab([p, q, w], [G(p), G(q), "?"], ["f(x)", "g(x)"]) });
});
/** 3.2.6: a rule in words of the function, and one value */
const iel: Maker = mk((r) => {
  const c = pick(r, [["V(w)", "w", "views of a video after w weeks", "V", 20, 90], ["S(d)", "d", "songs in an app after d days", "S", 11, 40], ["T(y)", "y", "trees in a park after y years", "T", 6, 30], ["M(m)", "m", "members of a club after m months", "M", 3, 14], ["B(w)", "w", "books in a library after w weeks", "B", 12, 35]] as [string, string, string, string, number, number][]);
  const s = pick(r, [1, 1, 2, 5]), m = int(r, c[4], c[5]), x = int(r, 3, 12), b = int(r, 20, 300), y = b + m * x, n = s * int(r, 2, 6), w = x + n, v = y + m * n, k = n / s;
  return xn(r, `${c[0]} is the number of ${c[2]}. ${nb2(`${c[3]}(${x}) = ${sZ(y)}`)}, and for every ${c[1]}, ${nb2(`${c[3]}(${c[1]} + ${s}) = ${c[0]} + ${sZ(s * m)}`)}. What is ${c[3]}(${w})?`, v, [
    [y + s * m, `That is ${c[3]}(${x + s}), only one step further.`], [y + s * m * n, s === 1 ? "Multiply the steps once." : `From ${x} to ${w} it is ${n}, and each step is ${s}. So there are only ${k} steps.`], [y + s * m * w, `Start at ${x}, not at 0.`], [s * m * w, `${c[3]}(${x}) is given. Start there.`], [y + n, `${n} is the change of ${c[1]}, not of the function.`], [y + s * m * (k - 1), "That is one step too few."], [s * m * k, "That is only the change."],
  ], `Each time ${c[1]} grows by ${s}, the value grows by ${sZ(s * m)}. From ${x} to ${w}, ${c[1]} grows by ${n}${s === 1 ? "" : `, and ${n} ${D} ${s} = ${k}`}. So add ${sZ(s * m)} ${k} times: ${sZ(y)} + ${k} ${X} ${sZ(s * m)} = ${sZ(v)}.`, IN);
});
/** 3.3.1: two moves, and one of them is unknown */
const tlf: Maker = mk((r) => {
  const m = z(r, 2, 7), b = z(r, 1, 12), k = int(r, 1, 7), rt = half(r), w = z(r, 1, 9), h = rt ? k : -k, c = b - m * h + w; if (!c || c === b) return undefined;
  return xn(r, `The graph of ${fx(m, b)} is moved ${abs(w)} ${w > 0 ? "up" : "down"} and k units to the ${rt ? "right" : "left"}. Now it is the graph of ${fx(m, c, "g")}. Which number is k?`, k, [
    [abs(c - b), `That is the change of the y-intercept. It comes from both moves.`], [abs(c - b - w), `That is the change that the move to the ${rt ? "right" : "left"} makes in the y-intercept. Divide it by the slope.`], [abs((c - b + w) / m), `The move ${w > 0 ? "up" : "down"} changes the y-intercept by ${sZ(w)}.`], [abs((c - b) / m), `The move ${w > 0 ? "up" : "down"} is not used yet.`], [k + abs(w), "Do not add the two moves. They go in different directions."],
  ], `After the move ${w > 0 ? "up" : "down"}, the y-intercept is ${plu(b, w)}. A move of k to the ${rt ? "right" : "left"} changes it by ${nb2(`${sZ(rt ? -m : m)}k`)}. So ${nb2(`${sZ(b + w)} ${pm(rt ? -m : m, "k")} = ${sZ(c)}`)}, and k = ${k}.`, IN);
});
const SUB = "₀₁₂₃₄₅₆₇₈₉", a_ = (n: number, a = "a") => a + [...String(n)].map((c) => SUB[Number(c)]).join(""), An = (d: number, c: number, a = "a") => nb2(`${a}ₙ = ${lin(d, c, "n")}`);
/** 3.4.1: the sum of two terms */
const afm: Maker = mk((r) => {
  const d = z(r, 2, 9), a1 = z(r, 1, 20), [i, j] = pairs(r, 2, 2, 9).sort((x, y) => x - y), A = (n: number) => a1 + d * (n - 1), s = A(i) + A(j), c = a1 - d; if (!c || !s) return undefined;
  return xq(r, `In an arithmetic sequence, the difference is ${sZ(d)}, and ${nb2(`${a_(i)} + ${a_(j)} = ${sZ(s)}`)}. What is the explicit formula?`, An(d, c), [
    [An(d, a1), `${sZ(a1)} is the first term. For n = 1, this formula gives ${sZ(a1 + d)}.`], [An(d, s), `${sZ(s)} is the sum of two terms.`], [An(d, c - d), "From the first term, go back only one step."], [An(d, s / 2 - d), `Half of the sum is not the first term.`], [An(-d, a1 + d), "The difference has the wrong sign."], [An(d, (s - (i + j) * d) / 2 + d * 2), `From the first term to ${a_(i)} there are ${i - 1} steps, not ${i}.`],
  ].filter(([t]) => !/\.\d/.test(t) && / [+−] \d/.test(t.replace(/\u00a0/g, " "))) as [string, string][], `${a_(i)} is ${i - 1} steps and ${a_(j)} is ${j - 1} steps after ${a_(1)}. So ${nb2(`2${a_(1)} ${pm((i + j - 2) * d)} = ${sZ(s)}`)}, and ${nb2(`${a_(1)} = ${sZ(a1)}`)}. One step before is ${sZ(a1)} ${M} ${pZ(d)} = ${sZ(c)}.`);
});
/** 3.4.2: the letter is in both parts of the formula */
const arf: Maker = mk((r) => {
  const k = z(r, 2, 9), c = pick(r, [1, 2, 3, 4, -1]), e = z(r, 1, 9), n = int(r, 4, 9), v = c * k + e + (n - 1) * k, t = c + n - 1; if (!v) return undefined;
  return xn(r, `A sequence has the formula ${nb2(`a₁ = ${pol([c, "k"], [e, ""])}`)}, ${nb2("aₙ = aₙ₋₁ + k")}, and ${nb2(`${a_(n)} = ${sZ(v)}`)}. Which number is k?`, k, [
    [c * k + e, "That is the first term, not k."], [(v - e) / (t + 1), `From the first to the ${n}th term there are ${n - 1} steps, not ${n}.`], [(v - e) / (n - 1), `The k in the first term counts, too.`], [v / t, `Subtract ${pZ(e)} first.`], [(v + e) / t, `Look at the sign of the ${abs(e)}.`], [-k, WR], [v - e, `That is ${t}k. Divide it by ${t}.`],
  ], `From the first to the ${n}th term there are ${n - 1} steps of k. So ${nb2(`${a_(n)} = ${pol([c, "k"], [e, ""])} + ${n - 1}k = ${pol([t, "k"], [e, ""])}`)}. Then ${nb2(`${t}k = ${sZ(v - e)}`)}, and k = ${sZ(k)}.`, SI);
});
/** 3.4.3: two sequences with the same term at the same place */
const cer: Maker = mk((r) => {
  const d = int(r, 2, 9), c = z(r, 1, 15), e = half(r) ? int(r, 2, 9) : -int(r, 2, 9), n = int(r, 4, 20), v = d * n + c, b1 = v - e * (n - 1); if (d === e || abs(b1) > 300 || !b1) return undefined;
  return xn(r, `One sequence has the formula ${An(d, c)}. Another one has the formula ${nb2(`b₁ = ${sZ(b1)}`)}, ${nb2(`bₙ = bₙ₋₁ ${pm(e)}`)}. For which n do both sequences have the same term?`, n, [
    [(b1 - c) / (d - e), `b₁ is the term for n = 1. The number without n is ${sZ(b1)} ${M} ${pZ(e)}.`], [n - 1, `That is the number of steps after the first term. The place is 1 more.`], [v, "That is the term that both have, not its place."], [(b1 - d - c) / (d - e), `That is how many steps it is after the first term. The place is 1 more.`], [(b1 - e - c) / (d + e), "Look at the sign when you bring n to one side."], [n + 1, `Put in n = ${n + 1}: the two terms are different.`],
  ], `As an explicit formula, the second sequence is ${An(e, b1 - e, "b")}. Set them equal: ${nb2(`${lin(d, c, "n")} = ${lin(e, b1 - e, "n")}`)}. So ${d - e === 1 ? "" : `${nb2(`${pol([d - e, "n"])} = ${sZ(b1 - e - c)}`)} and `}n = ${n}. Both terms are ${sZ(v)}.`, IN);
});
/** 3.4.4: the terms between two numbers */
const ars: Maker = mk((r) => {
  const a = int(r, 2, 20), d = int(r, 4, 15), lo = 10 * int(r, 5, 15), hi = lo + 10 * int(r, 8, 25), f = Math.floor((lo - a) / d) + 1, l = Math.ceil((hi - a) / d) - 1, v = l - f + 1, T = (k: number) => a + k * d; if (v < 5 || (lo - a) % d === 0 || (hi - a) % d === 0 || a >= d * 3) return undefined;
  return xn(r, `How many terms of the arithmetic sequence ${[0, 1, 2].map((k) => T(k)).join(", ")}, … are between ${lo} and ${hi}?`, v, [
    [v - 1, "That is the number of steps from the first to the last of them. There is one term more."], [l + 1, `That is the number of all terms below ${hi}. Some of them are below ${lo}.`], [l, `Leave out the terms below ${lo}, and look which place the last term has.`], [f, `That is the number of terms below ${lo}.`], [v + 1, "One of the terms is not between the two numbers."], [hi - lo, `Divide by the difference ${d}.`],
  ], `The difference is ${d}. The first term above ${lo} is ${a} + ${f} ${X} ${d} = ${T(f)}. The last term below ${hi} is ${a} + ${l} ${X} ${d} = ${T(l)}. From one to the other there are ${l} ${M} ${f} = ${v - 1} steps, so there are ${v} terms.`, IN);
});
/** 3.5.1: the line between two of its points, and a dot beside it */
const isp: Maker = mk((r) => {
  const c = pick(r, [["ads for a concert", "guests", 1, 3, 12, 40, 90], ["hours of practice", "points in a game", 1, 2, 9, 10, 40], ["visitors of a beach", "sold ice creams", 10, 1, 1, 10, 40], ["pages of a book", "hours to read it", 50, 1, 2, 2, 4], ["years of a car", "dollars for repairs", 1, 40, 90, 100, 300]] as [string, string, number, number, number, number, number][]);
  const x1 = c[2] * int(r, 2, 6), h = c[2] * int(r, 2, 6), st = (c[3] + int(r, 0, c[4] - c[3])) * (h / c[2]), y1 = int(r, c[5], c[6]), y2 = y1 + st, x2 = x1 + h, n = int(r, 1, 3), g = h / int(r, 1, 2), x = x2 + g * n; if (!whole(g) || !whole((st * g) / h)) return undefined; const p = y2 + (st * g * n) / h, e = int(r, 2, Math.max(3, Math.min(30, Math.round(p / 6)))), ab = half(r), v = p + (ab ? e : -e); if (v < 1) return undefined;
  return xn(r, `In a scatter plot, x is the number of ${c[0]} and y is the number of ${c[1]}. The trend line goes through ${P([x1, y1])} and ${P([x2, y2])}. The dot at x = ${sZ(x)} lies ${e} ${ab ? "above" : "below"} the line. Which y does this dot have?`, v, [
    [p, `That is the height of the line. The dot is ${e} ${ab ? "above" : "below"} it.`], [p + (ab ? -e : e), `The dot is ${ab ? "above" : "below"} the line, so its y is ${ab ? "greater" : "less"}.`], [y2 + (ab ? e : -e), `That would be right at x = ${sZ(x2)}. The line goes on to x = ${sZ(x)}.`], [y2 + st + (ab ? e : -e), `From ${sZ(x2)} to ${sZ(x)} it is ${sZ(x - x2)}, not ${sZ(h)}.`], [y2 + (x - x2) + (ab ? e : -e), "The line does not grow by 1 for each 1 across. Use its slope."],
  ], `From x = ${sZ(x1)} to ${sZ(x2)}, the line rises by ${sZ(st)}, so by ${dec(st / h)} for each 1. From ${sZ(x2)} to ${sZ(x)} it rises by ${sZ(p - y2)}, to ${sZ(p)}. The dot is ${e} ${ab ? "above" : "below"} it: ${sZ(p)} ${ab ? "+" : M} ${e} = ${sZ(v)}.`, IN);
});
/** 3.5.2: the line of fit, used the other way around */
const wlf: Maker = mk((r) => {
  const m = half(r) ? int(r, 2, 9) : -int(r, 2, 9), b = m > 0 ? int(r, 10, 90) : int(r, 150, 400), [x1, x2, x] = pairs(r, 3, 2, 25), F = (t: number) => m * t + b; if ([x1, x2, x].some((t) => F(t) < 5) || abs(x1 - x2) < 3 || x1 > x2 || x < x2) return undefined;
  return xn(r, `A line of fit goes through ${P([x1, F(x1)])} and ${P([x2, F(x2)])}. For which x does it predict the value y = ${sZ(F(x))}?`, x, [
    [(F(x) - F(x1)) / m, `That is the distance from x = ${x1}. Add it to ${x1}.`], [(F(x) - F(x2)) / m, `That is the distance from x = ${x2}. Add it to ${x2}.`], [b, "That is the y-intercept of the line."], [abs(F(x) - b), `Divide this by the slope, ${sZ(m)}.`], [abs(F(x) - F(x2)) + x2, "The slope is not 1. Divide the change of y by the slope."], [2 * x2 - x1, "That would be one more step of the same size. Compare the y-values."],
  ], `The slope is ${sZ(F(x2) - F(x1))} ${D} ${x2 - x1} = ${sZ(m)}. With ${P([x1, F(x1)])}, the line is ${nb2(`y = ${lin(m, b)}`)}. Then ${nb2(`${sZ(F(x) - b)} = ${sZ(m)}x`)}, and x = ${x}.`, IN);
});
/** 3.5.3: find the scale from one dot, and place another one */
const csp: Maker = mk((r) => {
  const y0 = 10 * int(r, 2, 40), s = pick(r, [2, 5, 10, 20, 25, 50]), [k, l] = pairs(r, 2, 2, 12), y1 = y0 + k * s, y2 = y0 + l * s, x0 = int(r, 1, 9); if (k < 2) return undefined;
  return xn(r, `The y-axis of a scatter plot starts at ${y0}. The dot ${P([x0, y1])} is ${k} spaces above the corner line y = ${y0}. How many spaces above this line is the dot ${P([x0 + int(r, 1, 5), y2])}?`, l, [
    [y2 / s, `The axis starts at ${y0}, not at 0. Subtract ${y0} first.`], [(y2 - y0) / k, `Divide by what one space stands for. It is ${s}, not ${k}.`], [abs(l - k), `That is how far it is from the first dot, not from the line y = ${y0}.`], [s, "That is what one space stands for."], [y2 - y0, `Divide by what one space stands for.`], [l + 1, `At y = ${y0}, you have gone 0 spaces.`],
  ], `${k} spaces stand for ${sZ(y1)} ${M} ${y0} = ${y1 - y0}, so one space stands for ${y1 - y0} ${D} ${k} = ${s}. The other dot is ${sZ(y2)} ${M} ${y0} = ${y2 - y0} above the line, and ${y2 - y0} ${D} ${s} = ${l}.`, IN);
});
/** 3.6.1: the residuals of the best line add up to 0 */
const rgl: Maker = mk((r) => {
  const m = z(r, 2, 6), b = int(r, 5, 40) + (m < 0 ? 40 : 0), n = int(r, 3, 4), xs = pairs(r, n, 1, 9).sort((x, y) => x - y), e = Array.from({ length: n - 1 }, () => z(r, 1, 6)), last = -e.reduce((a, c) => a + c, 0), res = [...e, last]; if (!last || abs(last) > 8) return undefined; const ys = xs.map((x, i) => m * x + b + res[i]), c = xs.map((x, i) => ys[i] - m * x); if (ys.some((y) => y < 1)) return undefined;
  return xn(r, `The data points are ${xs.map((x, i) => P([x, ys[i]])).join(", ")}. The regression line is ${nb2(`y = ${pol([m, "x"])} + b`)}, and its residuals add up to 0. Which number is b?`, b, [
    [c[0], `Then the residual of the first point is 0, but the others do not add up to 0.`], [c[n - 1], `Then the residual of the last point is 0, but the others do not add up to 0.`], [n * b, `That is the sum for all ${n} points. Divide it by ${n}.`], [ys.reduce((p, q) => p + q, 0) / n, `That is the mean of the y-values. Subtract what ${sZ(m)}x gives.`], [c[1], `Then the residual of the second point is 0, but the others do not add up to 0.`], [b + 1, "Then the residuals do not add up to 0. Test it."],
  ], `Without b, the line gives ${xs.map((x) => sZ(m * x)).join(", ")}. The differences to the real y-values are ${c.map(sZ).join(", ")}, together ${sZ(n * b)}. If the residuals add up to 0, b counts ${n} times in this sum: ${sZ(n * b)} ${D} ${n} = ${b}.`, IN);
});
/** 3.6.2: the same numbers, sorted by a third thing */
const cac: Maker = mk((r) => {
  const c = pick(r, [
    { a: "Children with large shoes", b: "children with small shoes", y: "words a minute they read", X: "large shoes", Y: "reading", zz: "age", g: ["Age 7", "Age 11"], v: [[45, 75], [115, 150]] },
    { a: "Homes with two TV sets", b: "homes with one TV set", y: "books in the home", X: "a second TV set", Y: "the number of books", zz: "the size of the family", g: ["Families of 2", "Families of 5"], v: [[20, 60], [90, 180]] },
    { a: "Towns with a zoo", b: "towns without a zoo", y: "dentists in the town", X: "a zoo", Y: "the number of dentists", zz: "the size of the town", g: ["Small towns", "Large towns"], v: [[3, 15], [60, 190]] },
    { a: "Workers with a tie", b: "workers without a tie", y: "dollars they earn per hour", X: "a tie", Y: "the pay", zz: "the kind of job", g: ["Jobs in a store", "Jobs in a bank"], v: [[15, 21], [34, 52]] },
    { a: "Runners with red shoes", b: "runners with other shoes", y: "minutes they need for a race", X: "red shoes", Y: "the time", zz: "the length of the race", g: ["Short race", "Long race"], v: [[18, 34], [95, 150]] },
  ]), eqv = half(r), [p, q] = c.v.map(([lo, hi]) => int(r, lo, hi)), d = Math.max(2, Math.round(p / int(r, 4, 7))), e = Math.max(3, Math.round(q / int(r, 4, 8))), [s, t] = eqv ? [p, q] : [p + d, q + e], Cc = (x: string) => x[0].toUpperCase() + x.slice(1);
  const A = `Only ${c.zz} is behind the correlation`, B = `${Cc(c.zz)} alone does not explain it`;
  return xq(r, `${c.a} are compared with ${c.b}. This is the mean number of ${c.y}, in the same order. ${c.g[0]}: ${s} and ${p}. ${c.g[1]}: ${t} and ${q}. All of them together show a correlation. What do the numbers say about it?`, eqv ? A : B, [
    [eqv ? B : A, eqv ? `In each group, the two means are equal. So ${c.zz} is enough to explain it.` : `Also in the same group, the two means are different. So something else counts, too.`], [`They prove that ${c.X} ${/shoes$/.test(c.X) ? "change" : "changes"} ${c.Y}`, eqv ? "In the same group, the two means are equal. So nothing changes." : "Only a test in which chance makes the groups can prove a cause."], ["There can be no correlation at all", `The two groups have very different means, so the numbers together can show a correlation.`], [`They prove that ${c.Y} ${/^the number/.test(c.Y) ? "leads to" : "brings"} ${c.X}`, "A comparison of groups does not show what causes what."],
  ], eqv ? `In the same group, both means are equal: ${s} and ${p}, and ${t} and ${q}. The difference appears only when the two groups are mixed.` : `In the same group, the means are still different: ${s} and ${p}, and ${t} and ${q}. So there must be more behind it than ${c.zz}.`);
});
/** 3.6.3: the whole calculation of r */
const ccc: Maker = mk((r) => {
  const dy = shuffled(r, [-2, -1, 0, 1, 2]), s = dy.reduce((a, y, i) => a + y * (i - 2), 0), kx = pick(r, [1, 2, 3, 5]), ky = pick(r, [1, 2, 3, 5, 10]), mx = 2 * kx + int(r, 1, 9), my = 2 * ky + int(r, 1, 30); if (!s || abs(s) === 10) return undefined; const v = s / 10, A = 10 * kx * kx, B = 10 * ky * ky, S = s * kx * ky, Q = Math.sqrt(A * B);
  return xn(r, `Calculate the correlation coefficient r of these five points: ${dy.map((y, i) => P([mx + (i - 2) * kx, my + y * ky])).join(", ")}.`, v, [
    [-v, "The sign is wrong. Look at the signs of the products."], [v * v, "That is r times r."], [S / A, "That is the slope of the regression line. For r, divide by the root of the product of both sums."], [1, "The dots do not all lie on one line."], [0, `The products add up to ${sZ(S)}, not to 0.`], [v > 0 ? 1 - v : -1 - v, `Divide ${sZ(S)} by ${sZ(Q)}.`],
  ], `The means are ${mx} and ${my}. The deviations are ${[-2, -1, 0, 1, 2].map((k) => sZ(k * kx)).join(", ")} for x and ${dy.map((k) => sZ(k * ky)).join(", ")} for y. Their products add up to ${sZ(S)}, and their squares to ${sZ(A)} and ${sZ(B)}. The root of ${sZ(A)} ${X} ${sZ(B)} is ${sZ(Q)}, and ${sZ(S)} ${D} ${sZ(Q)} = ${dec(v)}.`, { below: true, f: dec, u: 0.1 });
});
export const EXTRA3 = { rel, dwp, idf, cvt, vlt, sit, fgv, ewg, ilt, cft, iel, tlf, afm, arf, cer, ars, isp, wlf, csp, rgl, cac, ccc };
