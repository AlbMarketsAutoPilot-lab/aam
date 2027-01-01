// Algebra 1 Topic 3: the extra hard questions (src/math/alg1/extra03.ts), worked out again from their text and picture.
import type { Question } from "../../src/math/course";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, pairs, type Pt, SV } from "../g6/num";
import { ev } from "./check01";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-7;
const rows = (q: Question) => (q.pic as unknown as { rows: string[][] }).rows, lns = (q: Question) => (q.pic as unknown as { lns: { p: [Pt, Pt] }[] }).lns[0].p;
const mb = ([x, y]: Pt, [u, v]: Pt): [number, number] => { const m = (v - y) / (u - x); return [m, y - m * x]; };
const SUB = "₀₁₂₃₄₅₆₇₈₉", sub = (t: string) => Number([...t].map((c) => SUB.indexOf(c)).join("")), rhs = (t: string) => t.split(" = ")[1];
const span = (t: string) => { const m = /^(\S+) ≤ (\S+) ≤ (\S+)$/.exec(t)!; return [SV(m[1]), SV(m[3])]; };

export const X: Checks = {
  "3.1.1": (q, t) => { const m = /of y = (\S+) \+ b is (\S+) ≤ x ≤ (\S+), and its range is (\S+) ≤ y ≤ (\S+)\. W/.exec(t)!, s = ev(m[1], { x: 1 }), [a, b, c, d] = m.slice(2).map(SV); return pred(q, (o) => { const v = [s * a + SV(o), s * b + SV(o)].sort((x, y) => x - y); return near(v[0], c) && near(v[1], d); }); },
  "3.1.2": (q, t) => { const m = /\((\w)\) = (.+?) is .* (\S+) ≤ \w\(\w\) ≤ (\S+)\. W/.exec(t)!; return pred(q, (o) => { const v = span(o).map((x) => ev(m[2].replace(/,(?=\d{3})/g, ""), { [m[1]]: x })).sort((a, b) => a - b); return near(v[0], SV(m[3])) && near(v[1], SV(m[4])); }); },
  "3.1.3": (q, t) => { const m = /^\((.+?), (\S+)\), \((.+?), (\S+)\) and \((\S+), (\S+)\) are/.exec(t)!; if (new Set([m[2], m[4], m[6]]).size < 3) throw new Error(t); return pred(q, (o) => { const k = SV(o), xs = [ev(m[1], { k }), ev(m[3], { k }), SV(m[5])]; return new Set(xs).size < 3; }); },
  "3.1.4": (q) => { const p = q.pic as unknown as { l: string[]; to: Pt[] }; return only(q, p.l.reduce((v, _, i) => v * p.to.filter((a) => a[0] === i).length, 1)); },
  "3.1.5": (q, t) => { const m = /y = (.+?) for x ≤ (\S+), and y = (.+?) for x ≥ (\S+)\. F/.exec(t)!, x = SV(m[2]); if (m[2] !== m[4]) throw new Error(t); return pred(q, (o) => near(ev(m[1], { x }), ev(m[3], { x, c: SV(o) }))); },
  "3.2.1": (q, t) => { const [x, y] = rows(q).map((l) => l.map(SV)), [m, b] = mb([x[0], y[0]], [x[1], y[1]]); if (!near(m * x[2] + b, y[2])) throw new Error("not linear"); const k = Number(/is (\d+) times/.exec(t)![1]), w = SV(/g\((\S+)\)\?/.exec(t)![1]); return onlyS(q, k * m * w + b); },
  "3.2.2": (q, t) => { const [m, b] = mb(...lns(q)), e = /g\(x\) = (.+?)\. For/.exec(t)![1].replace("f(x)", "y"), c = SV(/g\(x\) = (\S+)\?/.exec(t)![1]); return pred(q, (o) => near(ev(e, { y: m * SV(o) + b }), c)); },
  "3.2.3": (q, t) => { const [m, b] = mb(...lns(q)), n = Number(/takes \$(\d+)/.exec(t)![1]); return only(q, b / (n - m)); },
  "3.2.4": (q) => { const [x, y] = rows(q); return pred(q, (o) => { const v = x.map((e) => ev(e, { k: SV(o) })), w = y.map(SV); return near((w[1] - w[0]) * (v[2] - v[1]), (w[2] - w[1]) * (v[1] - v[0])) && v[1] !== v[2]; }); },
  "3.2.5": (q) => { const [f, g] = rows(q), [m, b] = mb([SV(f[0]), SV(g[0])], [SV(f[1]), SV(g[1])]); return onlyS(q, m * SV(f[2]) + b); },
  "3.2.6": (q, t) => { const m = /(\w)\((\d+)\) = ([\d,]+), and .*?\(\w \+ (\d+)\) = \w\(\w\) \+ ([\d,]+)\. What is \w\((\d+)\)/.exec(t)!, [x, y, s, a, w] = m.slice(2).map(SV); let v = y; for (let i = x; i < w; i += s) v += a; return only(q, v); },
  "3.3.1": (q, t) => { const m = /f\(x\) = (.+?) is moved (\d+) (up|down) and k units to the (right|left)\. .* g\(x\) = (.+?)\. W/.exec(t)!; return pred(q, (o) => [-3, 0, 2].every((x) => near(ev(m[1], { x: x + (m[4] === "right" ? -1 : 1) * SV(o) }) + (m[3] === "up" ? 1 : -1) * Number(m[2]), ev(m[5], { x })))); },
  "3.4.1": (q, t) => { const m = /difference is (\S+), and a(\S+) \+ a(\S+) = (\S+)\. W/.exec(t)!; return pred(q, (o) => { const f = (n: number) => ev(rhs(o), { n }); return near(f(5) - f(4), SV(m[1])) && near(f(sub(m[2])) + f(sub(m[3])), SV(m[4])); }); },
  "3.4.2": (q, t) => { const m = /a₁ = (.+?), aₙ = aₙ₋₁ \+ k, and a(\S+) = (\S+)\. W/.exec(t)!; return pred(q, (o) => { const k = SV(o); let v = ev(m[1], { k }); for (let i = 1; i < sub(m[2]); i++) v += k; return near(v, SV(m[3])); }); },
  "3.4.3": (q, t) => { const m = /aₙ = (.+?)\. .*b₁ = (\S+), bₙ = bₙ₋₁ ([+−]) (\d+)\. F/.exec(t)!; return pred(q, (o) => { let v = SV(m[2]); for (let i = 1; i < SV(o); i++) v += (m[3] === "+" ? 1 : -1) * Number(m[4]); return SV(o) >= 1 && near(v, ev(m[1], { n: SV(o) })); }); },
  "3.4.4": (q, t) => { const m = /sequence (\d+), (\d+), (\d+), … are between (\d+) and (\d+)\?/.exec(t)!.slice(1).map(Number), d = m[1] - m[0]; if (m[2] - m[1] !== d) throw new Error(t); let n = 0; for (let v = m[0]; v < m[4]; v += d) if (v > m[3]) n++; return only(q, n); },
  "3.5.1": (q, t) => { const [p, u] = pairs(t), [m, b] = mb(p, u), k = /dot at x = (\S+) lies (\d+) (above|below)/.exec(t)!; return only(q, m * SV(k[1]) + b + (k[3] === "above" ? 1 : -1) * Number(k[2])); },
  "3.5.2": (q, t) => { const [p, u] = pairs(t), [m, b] = mb(p, u), y = SV(/value y = (\S+)\?/.exec(t)![1]); return only(q, (y - b) / m); },
  "3.5.3": (q, t) => { const [p, u] = pairs(t), y0 = SV(/starts at (\d+)\./.exec(t)![1]), k = Number(/ is (\d+) spaces above/.exec(t)![1]); return only(q, (u[1] - y0) / ((p[1] - y0) / k)); },
  "3.6.1": (q, t) => { const p = pairs(t), m = ev(/y = (\S+) \+ b/.exec(t)![1], { x: 1 }); return pred(q, (o) => near(p.reduce((s, [x, y]) => s + y - m * x - SV(o), 0), 0)); },
  "3.6.2": (q, t) => { const m = [...t.matchAll(/: (\d+) and (\d+)\./g)].map((x) => x[1] === x[2]); if (m.length !== 2 || m[0] !== m[1]) throw new Error(t); return pred(q, (o) => (m[0] ? /^Only .* is behind the correlation$/ : / alone does not explain it$/).test(o)); },
  "3.6.3": (q, t) => { const p = pairs(t), n = p.length, mx = p.reduce((s, a) => s + a[0], 0) / n, my = p.reduce((s, a) => s + a[1], 0) / n, S = (f: (a: Pt) => number) => p.reduce((s, a) => s + f(a), 0); return onlyS(q, S((a) => (a[0] - mx) * (a[1] - my)) / Math.sqrt(S((a) => (a[0] - mx) ** 2) * S((a) => (a[1] - my) ** 2))); },
};
