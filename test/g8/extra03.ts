// Grade 8 Topic 3: the extra hard questions (src/math/g8/extra03.ts), worked out again from their text, their table and their graph.
import type { Question } from "../../src/math/course";
import type { CountPic } from "../../src/render/art-count";
import { type Checks, only, pred } from "../g5/kit";
import { onlyP, onlyS, pairs, sn, SV } from "../g6/num";
import { clean, ev } from "./check01";
import { line, root, through } from "./check02";
import { curveFn, meet } from "./check03";

type XY = [number, number];
type Q4 = Extract<CountPic, { kind: "quad4" }>;
const near = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
const val = (e: string, x: Record<string, number> = {}) => ev(clean(e), x);
const sol = (e: string) => { const x = root(clean(e).trim()); if (typeof x !== "number") throw new Error(`no solution: ${e}`); return x; };
const find = (lo: number, hi: number, f: (n: number) => boolean) => { const l: number[] = []; for (let n = lo; n <= hi; n++) if (f(n)) l.push(n); if (l.length !== 1) throw new Error(`${l.length} numbers fit: ${l.slice(0, 4)}`); return l[0]; };
const table = (q: Question) => (q.pic as Extract<CountPic, { kind: "rtab" }>).rows.map((r) => r.map((c) => (c === "?" ? NaN : val(String(c)))));
/** the line of a table of a linear function; every column must fit */
const tline = (q: Question) => { const [x, y] = table(q), l = through([x[0], y[0]], [x[1], y[1]]); if (!x.every((v, i) => near(l.m * v + l.b, y[i]))) throw new Error("not linear"); return l; };
const ln1 = (q: Question) => { const p = (q.pic as Extract<CountPic, { kind: "plane" | "quad4" }>).lns![0].p as XY[], l = through(p[0], p[p.length - 1]); if (!p.every(([x, y]) => near(l.m * x + l.b, y))) throw new Error("bent"); return l; };
const isLine = (q: Question, m: number, b: number) => pred(q, (o0) => { const o = clean(o0); if (!o.startsWith("y =")) throw new Error(o); const l = line(o); return near(l.m, m) && near(l.b, b); });
const W: Record<string, number> = { twice: 2, "three times": 3, "four times": 4, "five times": 5 };
const shape = (o: string) => o.toLowerCase().split(", then ").map((w) => (w.startsWith("rises") ? "+" : "-") + (w.endsWith("fast") ? "f" : "s")).join("");

export const X: Checks = {
  "3.1.1": (q, t) => { const P = [...t.matchAll(/\(([^(),]+), (−?\d+)\)/g)].map((m) => [m[1], SV(m[2])] as [string, number]); if (P.length !== 3 || new Set(P.map((p) => p[1])).size !== 3) throw new Error("three outputs"); return only(q, find(1, 200, (n) => new Set(P.map(([e]) => val(e, { n }))).size < 3)); },
  "3.2.1": (q) => { const P = (q.pic as Q4).pts; let best = 99; for (let s = 0; s < 1 << P.length; s++) { const k = P.filter((_, i) => s & (1 << i)); if (new Set(k.map((p) => p[0])).size === k.length) best = Math.min(best, P.length - k.length); } return only(q, best); },
  "3.2.2": (q, t) => { const b = val(/y = kx (.+)\. What/.exec(t)![1].replace(/^([+−]) /, "0 $1 ")), [x, y] = table(q), i = y.findIndex((v) => !Number.isNaN(v)), k = (y[i] - b) / x[i]; return onlyS(q, k * x[1 - i] + b); },
  "3.2.3": (q, t) => { const e = /graph of (y = .+?) has/.exec(t)![1], k = /the same number/.test(t) ? 1 : W[/that is (.+) its/.exec(t)![1]], l = line(clean(e)), x = l.b / (k - l.m); return onlyP(q, [x, k * x]); },
  "3.2.4": (q, t) => { const c = (q.pic as Q4).crv as XY[][], [, w, h] = /is y (greater|less) than (−?\d+)\?/.exec(t)!, H = SV(h); if (!curveFn(c)) throw new Error("no function"); let n = 0; for (let x = -5; x <= 5; x++) { const y = meet(c, x, 0); if (y.length !== 1 || Math.abs(y[0] - Math.round(y[0])) > 0.02) throw new Error(`x = ${x}: ${y}`); if (w === "greater" ? y[0] > H + 0.1 : y[0] < H - 0.1) n++; } return only(q, n); },
  "3.2.5": (q, t) => { const l = ln1(q); return only(q, (SV(/y = ([\d,]+)/.exec(t)![1]) - l.b) / l.m); },
  "3.2.6": (q, t) => { const [[a, b]] = pairs(t), c = SV(/and \((−?\d+), n\)/.exec(t)![1]), [, A, C] = /of (\d+)x \+ ky = (−?\d+)\./.exec(t)!, k = (SV(C) - Number(A) * a) / b; return onlyS(q, (SV(C) - Number(A) * c) / k); },
  "3.2.7": (q, t) => { const [[a, y]] = pairs(t.replace(/(\d),(\d{3})(?!\d)/g, "$1$2")), [, p, s, b, x] = /y = kx([²³]) ([+−]) (\d+)\. What is y for x = (−?\d+)\?/.exec(t)!, e = p === "²" ? 2 : 3, B = (s === "+" ? 1 : -1) * Number(b), k = (y - B) / a ** e; return onlyS(q, k * SV(x) ** e + B); },
  "3.3.1": (q, t) => { const A = tline(q), [p, s] = pairs(t), B = through(p, s), x = Number(/For x = (\d+)/.exec(t)![1]), d = A.m * x + A.b - B.m * x - B.b; if (d <= 0) throw new Error("A is not greater"); return only(q, d); },
  "3.3.2": (q, t) => { const e = clean(/^(y = .+) is linear/.exec(t)![1]).slice(4), f = (k: number, x: number) => val(e, { k, x }), k = find(-60, 60, (k) => near(f(k, 2) - 2 * f(k, 1) + f(k, 0), 0)); return onlyS(q, f(k, 1) - f(k, 0)); },
  "3.3.3": (q, t) => { const [, a, b, w] = /(y = .+?)(?:,? then | and )(z = .+?)\. .*z = (−?[\d,]+)\?/.exec(t.replace(/^First /, ""))!, f = line(clean(a)), g = line(clean(b.replace(/y/g, "x").replace(/^z/, "y"))); return onlyS(q, ((SV(w) - g.b) / g.m - f.b) / f.m); },
  "3.3.4": (q, t) => { const l = ln1(q), [a, b] = sn(t), k = W[/twice|three times/.exec(t)![0]]; return only(q, l.b + l.m * a + k * l.m * (b - a)); },
  "3.4.1": (q, t) => { const [a, b] = pairs(t), l = through(a, b); return onlyS(q, -l.b / l.m); },
  "3.4.2": (q, t) => { const l = tline(q), k = /opposite/.test(t) ? -1 : W[/its slope is (.+?) as/.exec(t)![1]], x = Number(/for x = (\d+)\?/.exec(t)![1]); return onlyS(q, k * l.m * x + l.b); },
  "3.4.3": (q, t) => { const [x, y, p, v, w] = sn(t), l = through([x, y], [p, v]); return only(q, (w - l.b) / l.m); },
  "3.4.4": (q, t) => { const l = ln1(q), [, h, H, v, V] = /moves (\d+) units? to the (right|left) and (\d+) units? (up|down)\./.exec(t)!, dx = Number(h) * (H === "right" ? 1 : -1), dy = Number(v) * (V === "up" ? 1 : -1), n = through([dx, l.b + dy], [dx + 1, l.m + l.b + dy]); return isLine(q, n.m, n.b); },
  "3.4.5": (q, t) => { const [[x, y]] = pairs(t), [, e] = /parallel to (.+) and goes/.exec(t)!, [L, C] = clean(e).split(" = "), A = val(L, { x: 1, y: 0 }), B = val(L, { x: 0, y: 1 }), m = -A / B; void C; return isLine(q, m, y - m * x); },
  "3.4.6": (q, t) => { const [, e] = /[hVd] = (.+?) is the/.exec(t)!, n = sol(`${clean(e)} = 0`), w = /drone/.test(t) ? "on the ground" : /tank/.test(t) ? "empty" : "over", u = /after t (second|minute|hour)s/.exec(t)![1]; return pred(q, (o0) => { const o = clean(o0); return o.startsWith("After ") && SV(/After ([\d,]+) /.exec(o)![1]) === n && o.includes(w) && o.includes(` ${u}s,`); }); },
  "3.5.1": (q, t) => { const p = (q.pic as Extract<CountPic, { kind: "sketch" }>).p as XY[], d = (s: number) => p.slice(1).reduce((a, [x, y], i) => a + (Math.sign(y - p[i][1]) === s ? x - p[i][0] : 0), 0), k = /does the .+ rise than fall/.test(t) ? 1 : -1, v = k * (d(1) - d(-1)); if (v <= 0) throw new Error("not longer"); return only(q, v); },
  "3.6.1": (q, t) => {
    const [, d, io] = /^A .+? is (.+)\. Water runs steadily (into|out)/.exec(t)!, w = [/(\w+) at the bottom/, /(\w+) in the middle/, /(\w+) at the top/].flatMap((x) => x.exec(d)?.[1] ?? []), f = (io === "into" ? w : [...w].reverse()).map((x) => (io === "into" ? "+" : "-") + (x === "narrow" ? "f" : "s")).join("");
    for (const [o, p] of Object.entries(q.optionPics!)) { const P = (p as Extract<CountPic, { kind: "sketch" }>).p as XY[], s = P.slice(1).map(([x, y], i) => (y - P[i][1]) / (x - P[i][0])), hi = Math.max(...s.map(Math.abs)); if (s.map((v) => (v > 0 ? "+" : "-") + (Math.abs(v) > hi * 0.6 ? "f" : "s")).join("") !== shape(o)) throw new Error(`the picture of ${o}`); }
    return pred(q, (o) => shape(o) === f);
  },
};
