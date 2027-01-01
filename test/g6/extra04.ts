// Grade 6 Topic 4: the extra hard questions (src/math/g6/extra04.ts), worked out again from their text and their picture.
import type { Question } from "../../src/math/course";
import { type Checks, eq, ev, only, pred, V } from "../g5/kit";
import { onlyS, pairs, sn, SV } from "./num";

/** an expression with letters: the × that is not written is put in, then the letters become numbers */
const E = (e: string, vars: Record<string, number>) => ev(e.replace(/(\d|[a-z]|\))(?=[a-z(])/g, "$1 × ").replace(/\//g, " ÷ ").replace(/[a-z]/g, (c) => `(${vars[c]})`));
const VALS = [3, 7, 20].map((z) => Object.fromEntries([..."abcdefghijklmnopqrstuvwxyz"].map((c, j) => [c, ((j * 5) % 7) + z])));
const both = (o: string, f: (v: Record<string, number>) => number) => VALS.every((v) => eq(E(o, v), f(v)));
/** the one number from 0 to 20,000 that fits */
const find = (f: (n: number) => boolean, step = 1) => { for (let n = 0; n <= 20000; n++) if (f(n * step)) return Math.round(n * step * 1000) / 1000; throw new Error("none"); };
type Pic = Record<string, never> & { kind: string; rows: (number | string)[][]; parts: string[]; top: string; lns: { p: [number, number][]; n?: string }[]; at: number; open: boolean; dir: number; to: [number, boolean]; den?: number };
const pic = (q: Question) => q.pic as unknown as Pic;
const abs = Math.abs;
export const X: Checks = {
  "4.1.1": (q, t) => { const [, l, x] = /equations: (.*)\. Of .* x = (\d+)/.exec(t)!; return only(q, l.split(/, | and /).filter((e) => { const [a, b] = e.split(" = "); return eq(E(a, { x: Number(x) }), Number(b)); }).length); },
  "4.1.2": (q, t) => { const [, v, a, b] = /number (\w) is a solution of (.*) and of (.*)\. W/.exec(t)!, side = (e: string, o: Record<string, number>) => { const [l, r] = e.split(" = "); return eq(E(l, o), E(r, o)); }, x = find((n) => side(a, { [v]: n })); return pred(q, (o) => side(b, { [v]: x, k: V(o) })); },
  "4.1.3": (q, t) => { const m = /"(\d+) (less|more) than (\d+) times a number (\w) is the same as (\d+) (less|more) than/.exec(t)!, [a, k, b] = [1, 3, 5].map((i) => Number(m[i])); return pred(q, (o) => { const s = o.split(" = "); return s.length === 2 && both(s[0], (x) => k * x[m[4]] + (m[2] === "less" ? -a : a)) && both(s[1], (x) => x[m[4]] + (m[6] === "less" ? -b : b)); }); },
  "4.2.1": (q, t) => { const [, a, e, w] = /^(\w) = (.*?)\. .* equal to (.*)\?/.exec(t)!; return pred(q, (o) => both(o, (x) => E(w, { ...x, [a]: E(e, x) }))); },
  "4.3.1": (q, t) => { const [, a, b] = /^(.*), and (.*)\. What/.exec(t)!, side = (e: string, o: Record<string, number>) => { const [l, r] = e.split(" = "); return eq(E(l, o), E(r, o)); }, x = find((n) => side(a, { x: n })); return pred(q, (o) => side(b, { x, y: V(o) })); },
  "4.3.2": (q, t, [a, b, c]) => only(q, a + b + (/more than/.test(t) ? c : -c)),
  "4.3.3": (q, t, [d, a]) => { const p = pic(q); if (p.parts[0] !== `${a}` || !t.includes(`What is ${p.top}?`)) return false; return only(q, 2 * a + (/more than/.test(t) ? d : -d)); },
  "4.4.1": (q, _, [a, b, c]) => only(q, (a * b) / c),
  "4.4.2": (q, _, [k]) => only(q, pic(q).parts.reduce((s, x) => s + Number(x), 0) / k),
  "4.4.3": (q, _, [n, T, k]) => only(q, T - (T / n) * k),
  "4.4.4": (q, t) => { const a = Number(/(?:by|subtract|add) (\d+)/.exec(t)![1]), got = V(/gets ([\d,]+)/.exec(t)![1]), f = /but (multiplies|divides|adds|subtracts)/.exec(t)![1]; return only(q, f === "multiplies" ? got / a / a : f === "divides" ? got * a * a : f === "adds" ? got - 2 * a : got + 2 * a); },
  "4.4.5": (q, t, [a, b, T]) => { const v = /, (\w), as its/.exec(t)![1]; return pred(q, (o) => { const [l, r] = o.split(" = "); return eq(E(l, { [v]: T - a * b }), E(r, { [v]: T - a * b })); }); },
  "4.5.1": (q, t) => { const [, s, a, b, e, f] = /^x (.) ([\d.]+) = ([\d.]+), and (. − .) = (.*?)\. W/.exec(t)!, x = s === "+" ? Number(b) - Number(a) : Number(b) + Number(a); return only(q, e === "y − x" ? x + V(f) : x - V(f)); },
  "4.5.2": (q, t) => { const [, f, b, e] = /^(\S+) x = (\d+), and (.*) = x/.exec(t)!, x = Number(b) / V(f); return pred(q, (o) => eq(E(e, { y: V(o) }), x)); },
  "4.5.3": (q, _, [f, a, m]) => only(q, (a / f - a) / m),
  "4.6.1": (q, t) => { const [a, b] = sn(t); let c = 0; for (let i = -60; i <= 60; i++) if ((i > a || (i === a && t.includes("≥"))) && (i < b || (i === b && t.includes("≤")))) c++; return only(q, c); },
  "4.7.1": (q) => { const p = pic(q), cov = (x: number) => (x === p.at ? !p.open : (x - p.at) * p.dir > 0); return pred(q, (o) => { const [, s, n] = / (.) (.*)$/.exec(o)!, v = SV(n); for (let i = -60; i <= 60; i++) { const x = i / 2, fits = s === ">" ? x > v : s === "≥" ? x >= v : s === "<" ? x < v : x <= v; if (fits !== cov(-x)) return false; } return true; }); },
  "4.7.2": (q) => { const p = pic(q), d = p.den ?? 1; let c = 0; for (let i = -30; i <= 30; i++) { const x = i * d; if ((x > p.at || (x === p.at && !p.open)) && (x < p.to[0] || (x === p.to[0] && !p.to[1]))) c++; } return only(q, c); },
  "4.7.3": (q, _, [m, k, c]) => only(q, find((n) => m - (n + 1) * c < k)),
  "4.8.1": (q, t) => { const on = Object.fromEntries([...t.matchAll(/(\w) = (?:\d+(\w)|(\w)\/\d+)/g)].map((m) => [m[1], m[2] ?? m[3]])); return pred(q, (o) => { const [, a, b, c, d] = /^(\w) depends on (\w), and (\w) depends on (\w)\.$/.exec(o)!; return on[a] === b && on[c] === d; }); },
  "4.8.2": (q, t) => { const [x, y] = pic(q).rows as number[][], Y = V(/variable is ([\d,]+)\?/.exec(t)![1]); return only(q, (Y * x[1]) / y[1]); },
  "4.9.1": (q, _, [a]) => { const [[x1, x2], [y1]] = pic(q).rows as number[][]; return only(q, y1 + a * (x2 - x1)); },
  "4.9.2": (q, _, [Y]) => { const [x, y] = pic(q).rows as number[][], k = (y[1] - y[0]) / (x[1] - x[0]); return only(q, x[3] + (Y - y[3]) / k); },
  "4.9.3": (q, t) => { const [, a, b] = /w = (.*?) (?:liters|gallons) .* w = (.*?) (?:liters|gallons)/.exec(t)!; return only(q, find((m) => eq(E(a, { m }), E(b, { m })))); },
  "4.9.4": (q, t, [a, b, d]) => { const v = /orders (\w) /.exec(t)![1]; return pred(q, (o) => both(o.replace("c = ", ""), (x) => x[v] * a + x[v] * b + (/coupon/.test(t) ? -d : d))); },
  "4.9.5": (q, _, [n, s, T, m]) => only(q, ((T - s) / n) * m + s),
  "4.10.1": (q) => { const p = pic(q).lns[0].p, k = p[1][1] - p[0][1], y = V(/y = ([\d,]+)/.exec(q.question.replace(/\u00a0/g, " "))![1]); return only(q, p[0][0] + (y - p[0][1]) / k); },
  "4.10.2": (q, t) => { const [, a, b] = /y = (.*) and y = (.*) have/.exec(t)!; return pred(q, (o) => { const [[x, y]] = pairs(o); return eq(E(a, { x }), y) && eq(E(b, { x }), y); }); },
  "4.10.3": (q, _, [s, c, n, w]) => only(q, find((r) => s + c * (r + 1) > n * w)),
  "4.10.4": (q, t) => { const [[a, b], [c, d]] = pairs(t), n = Number(/\((\d+), y\)/.exec(t)![1]); return onlyS(q, b + ((d - b) / (c - a)) * (n - a)); },
  "4.10.5": (q, _, [T]) => { const [a, b] = pic(q).lns.map((l) => l.p[1][1]); return only(q, abs(T / a - T / b)); },
};
