// Algebra 2 Topic 4: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/alg2/extra04.ts works every answer out again.
import { int, pick, type Rnd } from "../gk";
import type { Maker } from "./build";
import { ev, F, mu, near, type Pl, same, syn, T, WR } from "./poly03";
import { N as N0, P as P0 } from "./quad02";
import { fr, L, mT, pf, ra, type Ra, RQ, slips, turn } from "./rat04";
import { abs, form, type Gen, gcd, half, imp, isI, M, nb, type NC, pm, re, sZ, type TC, u, X, z } from "./shared";
import { hrs, spd, way } from "./t04b";

const XL = "extra" as Parameters<Gen>[1];
const N = (r: Rnd, q: string, a: number, c: NC, why: string, o: Parameters<typeof N0>[6] = {}) => N0(r, XL, q, a, c, why, o), P = (r: Rnd, q: string, a: string, c: TC, why: string) => P0(r, XL, q, a, c, why);
const mk = (f: (r: Rnd) => ReturnType<typeof N>): Maker => (r) => re(() => f(r));
const some = (r: Rnd, n: number, hi: number): number[] => { const s = new Set<number>(); while (s.size < n) s.add(z(r, 1, hi)); return [...s]; };
/** the number in front of a letter: "3", "−", "" */
const one = (n: number) => (n === 1 ? "" : n === -1 ? M : sZ(n));
const den = (v: number, d: number) => { for (let i = 1; i <= d; i++) if (abs(v * i - Math.round(v * i)) < 1e-9) return i; return 0; };

/** 4.1.1: some of the machines stop */
const iv = mk((r) => {
  const n = int(r, 4, 12), h = int(r, 5, 20), a = int(r, 2, h - 2), b = int(r, 1, n - 2), rest = n * (h - a), t = rest / (n - b), A = a + t, [w, W] = pick(r, [["machines", "make a large order"], ["printers", "print a school's yearbooks"], ["robots", "pack an order"], ["pumps", "empty a pool"]]); if (!isI(t) || A > 40) return undefined;
  return N(r, `${n} equal ${w} ${W} in ${h} hours. Today all ${n} start together, but after ${a} hours, ${b} of them ${b === 1 ? "stops" : "stop"}. ${form(r, "How many hours does the whole job take today?", "How long does the whole job take today?")}`, A, [[t, `That is the time after the stop. The first ${a} hours count, too.`], [(n * h) / (n - b), `For the first ${a} hours, all ${n} ${w} worked.`], [h + b, "Work with the product of machines and hours, not with a sum.".replace("machines", w)], [a + rest / n, `After ${a} hours, only ${n - b} ${w} are left.`], [a + rest / b, `${b} ${b === 1 ? "stops" : "stop"}, so ${n - b} are left.`]], `The job takes ${nb(`${n} ${X} ${h} = ${n * h}`)} hours of one of the ${w}. In the first ${a} hours, ${nb(`${n} ${X} ${a} = ${n * a}`)} are done. The other ${rest} take ${nb(`${rest} ÷ ${n - b} = ${t}`)} hours. Together: ${nb(`${a} + ${t} = ${A}`)} hours.`, { f: hrs, below: false });
});
/** 4.2.1: the rule from both asymptotes and a point */
const ar = mk((r) => {
  const h = z(r, 1, 6), k = z(r, 1, 5), a = z(r, 2, 12), [s, t] = some(r, 2, 6), y = a / s + k, A = a / t + k, b = a - k * h; if (!isI(y) || abs(s) < 2 || abs(t) < 2 || abs(s) === abs(t) || !b || !A || den(A, 6) === 0 || !y || abs(k) === abs(h)) return undefined; const x1 = h + s, x2 = h + t;
  return N(r, `${F(nb("(ax + b)/(x + c)"))}. The graph has the asymptotes x = ${sZ(h)} and y = ${sZ(k)}, and it goes through (${sZ(x1)}, ${sZ(y)}). ${form(r, `What is f(${sZ(x2)})?`, `Find f(${sZ(x2)}).`)}`, A, [[(k * x2 - b) / t, `Put the point into the rule to find b: here b = ${sZ(b)}.`], [(k * x2 + b) / (x2 + h || NaN), `The denominator is 0 at x = ${sZ(h)}, so it is ${nb(T(L(h)))}.`], [(h * x2 + b) / t, `The horizontal asymptote gives a = ${sZ(k)}.`], [y + k * (t - s), "The graph is not a straight line. Find the rule first."], [-A, WR]].filter(([v]) => den(v as number, 12) > 0) as NC, `The asymptotes give a = ${sZ(k)} and the denominator ${nb(T(L(h)))}. At x = ${sZ(x1)}, ${nb(`(${sZ(k * x1)} + b)/${s < 0 ? `(${sZ(s)})` : s} = ${sZ(y)}`)}, so b = ${sZ(b)}. Then f(${sZ(x2)}) = ${nb(`(${sZ(k * x2)} ${pm(b)})/${t < 0 ? `(${sZ(t)})` : t} = ${imp(A)}`)}.`);
});
/** 4.3.1: the number k lets the fraction disappear */
const sr = mk((r) => {
  const c = z(r, 1, 5), m = z(r, 1, 7), n = z(r, 1, 9), p = mu(L(c), [1, m, n]), k = p[1]; if (!p[2] || !k || ev([1, m, n], c) === 0) return undefined;
  const Q = (q: number, d: number): Pl => syn([1, q, p[2], p[3]], d).slice(0, 3), K2 = (-((-c) ** 3) - p[2] * -c - p[3]) / (c * c), a: Pl = [1, m, n], w: [Pl, string][] = [[isI(K2) ? Q(K2, -c) : [0], `The denominator is 0 at x = ${sZ(c)}. So put in ${sZ(c)} to find k.`], [[1, k, p[2]], "First find k, then divide the whole numerator."], [[1, -m, n], "Check the sign of the term with x."], [[1, m, -n], "Check the sign of the number without x."]], l: TC = [];
  for (const [q, t] of [...w, ...near(a, r).map(([, t], i): [Pl, string] => [[1, i ? m : m + 1, i ? n + 1 : n], t])]) if (l.length < 3 && q.length === 3 && q[1] && !same(q, a) && !l.some(([o]) => o === T(q))) l.push([T(q), t]);
  return P(r, `For one number k, ${fr(nb(`x³ + kx² ${pm(p[2], "x")} ${pm(p[3])}`), T(L(c)))} can be simplified to a polynomial. ${form(r, "Which polynomial is it?", "What is this polynomial?")}`, T(a), l, `The factor (${T(L(c))}) must cancel, so the numerator is 0 at x = ${sZ(c)}: ${nb(`${sZ(c ** 3)} + ${c * c === 1 ? "" : c * c}k ${pm(p[2] * c)} ${pm(p[3])} = 0`)}. This gives k = ${sZ(k)}. Divide ${T(p)} by ${T(L(c))}.`);
});
/** 4.3.2: the missing expression */
const md = mk((r) => {
  const [a, b, c, d, e, f] = some(r, 6, 6), P1 = ra([L(a)], [L(b)]), A = ra([L(a), L(c)], [L(b), L(d)]), B = ra([L(c), L(e)], [L(d), L(f)]), R: Ra = ra([L(e)], [L(f)]); if (a === -b || e === -f) return undefined;
  return RQ(r, XL, `You divide an expression by ${mT(A)}. Then you multiply by ${mT(B)} and get ${mT(R)}. ${form(r, "Which expression did you begin with?", "What was the first expression?")}`, P1, [[turn(P1), "That is upside down: go back with the opposite steps, in the opposite order."], [ra([L(-a)], [L(-b)]), "Look at the signs when you factor."], [ra([L(d)], [L(c)]), "That is the result after the first step. Go back one step more."], [ra([L(a)], [L(f)]), `The factor (${T(L(f))}) cancels when you go back.`]], `Go back: divide the result by the second fraction. That gives ${fr(T(L(d)), T(L(c)))}. Then multiply by the first one: ${nb(`${fr(T(L(d)), T(L(c)))} ${X} ${fr(pf(1, A.n), pf(1, A.d))}`)}.`, slips(P1));
});
/** 4.4.1: one fraction becomes two */
const ad = mk((r) => {
  const [p, q] = some(r, 2, 7), A = z(r, 1, 9), B = z(r, 1, 9), c = A + B, d = -A * q - B * p, w = (a: number, b: number) => `A = ${sZ(a)} and B = ${sZ(b)}`; if (!c || !d || A === B || p === -q || -d / c === p || -d / c === q || gcd(abs(c), abs(d)) > 1) return undefined;
  return P(r, `${nb(`${fr(T([c, d]), T(mu(L(p), L(q))))} = A/(${T(L(p))}) + B/(${T(L(q))})`)} for every x that is allowed. ${form(r, "What are A and B?", "Find A and B.")}`, w(A, B), [[w(B, A), `For x = ${sZ(p)}, the term with B is 0. This gives A.`], [w(-A, -B), `A and B together must be ${sZ(c)}, the number in front of x.`], [w(c, d), "Write both fractions with a common denominator first, then compare the numerators."], [w(A + 1, B - 1), `Put in x = ${sZ(p)}: the two sides are not equal.`]], `With the common denominator, ${nb(`${T([c, d])} = A(${T(L(q))}) + B(${T(L(p))})`)}. For x = ${sZ(p)}: ${nb(`${sZ(c * p + d)} = ${one(p - q)}A`)}, so A = ${sZ(A)}. For x = ${sZ(q)}: ${nb(`${sZ(c * q + d)} = ${one(q - p)}B`)}, so B = ${sZ(B)}.`);
});
/** 4.5.1: upstream and back */
const ROW = (lo: number, hi: number, cs: number[], top: number) => { const o: [number, number, number, number][] = []; for (let v = lo; v <= hi; v++) for (const c of cs) if (c * 2 <= v) for (let t = 2; t <= 9; t++) { const D = (t * (v * v - c * c)) / (2 * v); if (isI(D) && D <= top) o.push([v, c, t, D]); } return o; };
const KM = ROW(6, 24, [1, 2, 3, 4, 5, 6], 90), MI = ROW(4, 16, [1, 2, 3, 4], 60);
const rq = mk((r) => {
  const [v, c, t, D] = pick(r, u(KM, MI)), a = D / (v - c), b = D / (v + c), w = pick(r, ["boat", "ferry", "small ship"]);
  return N(r, `A ${w} goes ${way(D)} up a river and the same way back. In all, that takes ${t} hours. The current has a speed of ${spd(c)}. ${form(r, `What is the speed of the ${w} in still water?`, `How fast is the ${w} in still water?`)}`, v, [[(2 * D) / t, "That is the mean speed of the whole way. With a current, the two parts take different times."], [v + c, "That is the speed down the river."], [v - c, "That is the speed up the river."], [(2 * D) / t + c, "The two parts take different times. Write one fraction for each of them."]].filter(([x]) => den(x as number, 4) > 0) as NC, `With x for the speed in still water, ${nb(`${D}/(x ${M} ${c}) + ${D}/(x + ${c}) = ${t}`)}. Multiply by both denominators: ${nb(`${2 * D}x = ${t}(x² ${M} ${c * c})`)}. Only the positive solution counts: x = ${v}. The way up takes ${hrs(a)}, and the way back takes ${hrs(b)}.`, { f: spd, below: false });
});
/** 4.5.2: first the missing number, then the value */
const e1 = mk((r) => {
  const k = z(r, 2, 9), b = z(r, 1, 12), c = z(r, 1, 9), [x, y] = some(r, 2, 6), m = x * x + c, v = (k * x + b) / m, d = y * y + c, A = (k * y + b) / d; if (!m || !d || !isI(v) || !v || !A || abs(x) === abs(y) || den(A, 30) === 0 || A === v || abs(x) === 1) return undefined; const g = (n: number) => (n * y + b) / d;
  return N(r, `For x = ${sZ(x)}, the value of ${fr(nb(`kx ${pm(b)}`), T([1, 0, c]))} is ${sZ(v)}. ${form(r, `What is its value for x = ${sZ(y)}?`, `Find its value for x = ${sZ(y)}.`)}`, A, [[k, `That is k. Now put in x = ${sZ(y)}.`], [g(-k), `Look at the sign of k: it is ${sZ(k)}.`], [g(v * m), `Subtract ${sZ(b)} and divide by ${sZ(x)} to find k.`], [1 / A, "That is upside down."], [v, "With another x, the value changes."]].filter(([n]) => den(n as number, 40) > 0) as NC, `For x = ${sZ(x)}, the denominator is ${sZ(m)}, so the numerator is ${nb(`${sZ(v)} ${X} ${m < 0 ? `(${sZ(m)})` : m} = ${sZ(v * m)}`)}. So ${nb(`${sZ(x)}k ${pm(b)} = ${sZ(v * m)}`)}, and k = ${sZ(k)}. For x = ${sZ(y)}, the value is ${nb(`${sZ(k * y + b)} ÷ ${d < 0 ? `(${sZ(d)})` : d} = ${imp(A)}`)}.`);
});
/** 4.5.3: only the sum and the product are known */
const e2 = mk((r) => {
  const s = z(r, 2, 12), p = z(r, 2, 15), q = s * s - 2 * p, f = half(r), A = f ? q / p : q / (p * p), e = f ? nb("x/y + y/x") : nb("1/x² + 1/y²"); if (!q || s * s - 4 * p <= 0 || abs(s) === abs(p)) return undefined; const D = f ? p : p * p;
  return N(r, `x + y = ${sZ(s)} and xy = ${sZ(p)}. ${form(r, `What is the value of ${e}?`, `Find the value of ${e}.`)} You do not need x and y.`, A, [[(s * s) / D, `${nb("(x + y)² = x² + 2xy + y²")}. So take away 2xy.`], [(s * s - p) / D, "Take away 2xy, not only xy."], [(s * s + 2 * p) / D, "Take away 2xy, do not add it."], [(s * s - 4 * p) / D, "Take away 2xy once, not twice."], [(2 * s - 2 * p) / D, `${nb(`(x + y)²`)} is ${nb(`${s < 0 ? `(${sZ(s)})` : s}² = ${s * s}`)}, not ${nb(`2 ${X} ${s < 0 ? `(${sZ(s)})` : s}`)}.`], [s / p, `That is the value of ${nb("1/x + 1/y")}.`], [q, `That is ${nb("x² + y²")}. Divide it by ${f ? "xy" : nb("x²y²")}.`]], `With the common denominator, it is ${f ? nb("(x² + y²)/(xy)") : nb("(x² + y²)/(x²y²)")}. And ${nb(`x² + y² = (x + y)² ${M} 2xy = ${s * s} ${pm(-2 * p)} = ${sZ(q)}`)}. So the value is ${nb(`${sZ(q)} ÷ ${D < 0 ? `(${sZ(D)})` : D}`)}.`);
});
export const EXTRA04 = { iv, ar, sr, md, ad, rq, e1, e2 };
