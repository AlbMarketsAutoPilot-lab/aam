// Algebra 1 Topic 2: the extra hard questions (src/math/alg1/extra02.ts), worked out again from their text and picture.
import type { Question } from "../../src/math/course";
import { type Checks, pred } from "../g5/kit";
import { onlyP, onlyS, pairs, type Pt, sn, SV } from "../g6/num";
import { ev, solve } from "./check01";
import { inter2, on, read, same, slope, thru, yi } from "./check02";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-7, min = (t: string) => { const [h, m] = t.split(":").map(Number); return 60 * h + m; };
const line = (q: Question): [Pt, Pt] => (q.pic as unknown as { lns: { p: [Pt, Pt] }[] }).lns[0].p;
const isLine = (q: Question, g: ReturnType<typeof read>, form?: RegExp) => pred(q, (o) => { if (form && !form.test(o)) throw new Error(`form of ${o}`); return same(read(o), g); });

export const X: Checks = {
  "2.1.1": (q, t) => { const m = /moved (\d+) to the (right|left) and (\d+) (up|down)/.exec(t)!, h = (m[2] === "right" ? 1 : -1) * Number(m[1]), w = (m[4] === "up" ? 1 : -1) * Number(m[3]), [a, b] = line(q).map(([x, y]): Pt => [x + h, y + w]); return isLine(q, thru(a, b), /^y = /); },
  "2.1.2": (q, t) => { const m = /At (\d+:\d+) the water is (\d+) .*? at (\d+:\d+) it is (\d+) .*? is it (\d+) /.exec(t)!, [a, h1, b, h2, e] = [min(m[1]), +m[2], min(m[3]), +m[4], +m[5]]; return pred(q, (o) => near(h1 + ((h2 - h1) / (b - a)) * (min(o) - a), e)); },
  "2.1.3": (q, t) => { const m = /L = −([\d.]*)h \+ ([\d.]+) is .* it is ([\d.]+) \S+ (longer|shorter)/.exec(t)!, T = Number(m[2]) / Number(m[1] || 1), B = Number(m[2]) + (m[4] === "longer" ? 1 : -1) * Number(m[3]); return pred(q, (o) => { const e = o.replace("S = ", ""); return near(ev(e, { h: 0 }), B) && near(ev(e, { h: T }), 0); }); },
  "2.1.4": (q, t) => { const k = SV(/is (−?\d+) times/.exec(t)![1]), [p] = pairs(t); return pred(q, (o) => { const g = read(o); return on(g, p) && near(-yi(g) / slope(g), k * yi(g)); }); },
  "2.1.5": (q) => { const [xs, ys] = (q.pic as unknown as { rows: string[][] }).rows, ps = xs.map((x, i) => [x, ys[i]]).filter(([x, y]) => x !== "b" && y !== "a").map(([x, y]): Pt => [SV(x), SV(y)]), g = thru(ps[0], ps[1]), m = slope(g), b = yi(g); return onlyS(q, m * SV(xs[ys.indexOf("a")]) + b + (SV(ys[xs.indexOf("b")]) - b) / m); },
  "2.1.6": (q, t) => { const m = /\((\S+), a\), \((\S+), (\S+)\) and \(b, (\S+)\) .* slope (\S+)\. What/.exec(t)!, [x1, x, y, y3, s] = m.slice(1).map((e) => ev(e)); return onlyS(q, y + s * (x1 - x) + x + (y3 - y) / s); },
  "2.2.1": (q, t) => { const e = /line (.+?) has exactly/.exec(t)![1]; return onlyS(q, solve(e.replace(/y/g, "x")) as number); },
  "2.2.2": (q, t) => { const [a, b] = pairs(t); for (const o of [q.answer]) if (!/^y = /.test(o)) throw new Error(o); return isLine(q, thru(a, b)); },
  "2.3.1": (q, t) => { const m = /In (.+?) = c, .* is (\d+) square/.exec(t)!, a = ev(m[1], { x: 1, y: 0 }), b = ev(m[1], { x: 0, y: 1 }); return pred(q, (o) => near(SV(o) ** 2 / (2 * a * b), Number(m[2])) && SV(o) > 0); },
  "2.3.2": (q, t) => { const c = SV(/= (−?\d+)\. What/.exec(t)![1]), g = line(q), p = g.find((w) => w[1] === 0)!, w = g.find((u) => u[0] === 0)!; return onlyS(q, c / p[0] + c / w[1]); },
  "2.3.3": (q, t) => { const m = /lines (.+?), (.+?), (.+?) and y = k .* of (\d+) square .* is (above|below)/.exec(t)!, [a, b, y] = [m[1], m[2], m[3]].map((e) => solve(e) as number); return onlyS(q, y + ((m[5] === "above" ? 1 : -1) * Number(m[4])) / Math.abs(a - b)); },
  "2.3.4": (q, t) => { const [[x, y], [u, v]] = pairs(t); let [a, b] = [v - y, x - u], c = a * x + b * y; const gg = (m: number, n: number): number => (n ? gg(n, m % n) : Math.abs(m)), d = gg(gg(a, b), c) * (a < 0 ? -1 : 1); a /= d; b /= d; c /= d; return onlyS(q, a + b + c); },
  "2.3.5": (q, t) => { const m = /the (left|right|lower|upper) part is (\d) times/.exec(t)!, v = m[1] === "left" || m[1] === "right" ? "x" : "y", [lo, hi] = [...t.matchAll(new RegExp(`${v} = (−?\\d+)`, "g"))].map((k) => SV(k[1])), n = Number(m[2]); if (!t.includes(v === "x" ? "A vertical" : "A horizontal")) throw new Error(t); return pred(q, (o) => { const [w, c] = o.split(" = "), s = (SV(c) - lo) / (hi - SV(c)); return w === v && near(s, m[1] === "left" || m[1] === "lower" ? n : 1 / n); }); },
  "2.4.1": (q, t) => { const [A, B] = pairs(t), y = sn(/\(k, (\S+)\)/.exec(t)![1])[0]; return pred(q, (o) => near((A[0] - B[0]) * (SV(o) - B[0]) + (A[1] - B[1]) * (y - B[1]), 0)); },
  "2.4.2": (q, t) => { const [p] = pairs(t), g = read(/to (y = .+?)\. At/.exec(t)![1]), m = slope(g), n = thru(p, [p[0] + m, p[1] - 1]); return onlyP(q, inter2(g, n) as Pt); },
};
