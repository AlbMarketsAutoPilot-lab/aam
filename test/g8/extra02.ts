// Grade 8 Topic 2: the extra hard questions (src/math/g8/extra02.ts), worked out again from their text, their table and their
// graph. Equations are solved with the tools of check02.ts, other numbers are found by trying.
import type { Question } from "../../src/math/course";
import type { CountPic } from "../../src/render/art-count";
import { type Checks, only, pred } from "../g5/kit";
import { onlyP, onlyS, pairs, sn, SV } from "../g6/num";
import { clean, ev } from "./check01";
import { line, root, through } from "./check02";

const near = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
const val = (e: string, x: Record<string, number> = {}) => ev(clean(e), x);
const is = (q: Question, v: number) => pred(q, (o) => near(val(o), v));
const sol = (e: string) => { const x = root(clean(e).trim()); if (typeof x !== "number") throw new Error(`no solution: ${e}`); return x; };
/** the number in [lo, hi] that f is true for; there must be only one */
const find = (lo: number, hi: number, f: (n: number) => boolean) => { const l: number[] = []; for (let n = lo; n <= hi; n++) if (f(n)) l.push(n); if (l.length !== 1) throw new Error(`${l.length} numbers fit: ${l.slice(0, 4)}`); return l[0]; };
/** the lines of the picture as m and b, by name */
const lns = (q: Question) => { const p = q.pic as Extract<CountPic, { kind: "quad4" | "plane" }>; return Object.fromEntries((p.lns ?? []).map((l) => { const a = l.p as [number, number][]; return [l.n ?? "", through(a[0], a[a.length - 1])]; })); };
const table = (q: Question) => (q.pic as Extract<CountPic, { kind: "rtab" }>).rows.map((r) => r.map((c) => val(String(c))));
const W: Record<string, number> = { once: 1, twice: 2, "three times": 3, "four times": 4 };
const lin2 = (e: string, a: string) => { const [l, r] = clean(e).split(" = "); return (x: Record<string, number>) => val(l, x) - val(r, x) + 0 * a.length; };

export const X: Checks = {
  "2.1.1": (q, t) => { const [, k, d, s] = /second angle is (twice|\d+ times) as large .* is (\d+) degrees (larger|smaller)/.exec(t)!, K = k === "twice" ? 2 : parseInt(k), D = Number(d) * (s === "larger" ? 1 : -1), x = (180 - D) / (K + 2); if (x + D <= 0 || !Number.isInteger(x)) throw new Error("no triangle"); return only(q, Math.max(x, K * x, x + D)); },
  "2.1.2": (q, t) => { const [, xs, a, b] = /^x = (−?\d+) satisfies both equations: (.+) and (.+)\. Which/.exec(t)!, x = SV(xs), fa = lin2(a, "k"), k = find(-99, 99, (k) => near(fa({ x, k }), 0)), fb = lin2(b.replace("mx", "m(x)"), "m"); return onlyS(q, find(-60, 60, (m) => near(fb({ x, k, m }), 0))); },
  "2.2.1": (q, t) => { const [, a, b, c] = /sides are (.+) and (.+) units long\. Another side is (.+) units long/.exec(t)!, x = sol(`${a} = ${b}`); if (val(a, { x }) <= 0 || val(c, { x }) <= 0) throw new Error("no rectangle"); return only(q, 2 * (val(a, { x }) + val(c, { x }))); },
  "2.2.2": (q, t) => { const [, p, a, m, c, g] = /^You add (\d+) to (.+) of a number\. The result is (\d+) less than (\S+) of the number\. What is (\S+) of the number\?/.exec(t)!, n = find(1, 600, (n) => near(val(a) * n + Number(p), val(c) * n - Number(m))); return only(q, n * val(g)); },
  "2.2.3": (q, t) => { const [, a, p, b, u, k] = /A holds (\d+) .* water, and (\d+) .* flow out .* B holds (\d+) \w+, and (\d+) .* hold (twice|three times) as much/.exec(t)!, A = (x: number) => Number(a) - Number(p) * x, B = (x: number) => Number(b) + Number(u) * x; const x = find(1, 90, (x) => A(x) > 0 && B(x) === W[k] * A(x)); return only(q, x); },
  "2.3.1": (q, t) => { const [, a, b] = /square is (.+) units long\. Each side of a triangle is (.+) units long/.exec(t)!, x = sol(`4(${a}) = 3(${b})`); if (val(a, { x }) <= 0 || val(b, { x }) <= 0) throw new Error("no shape"); return only(q, 4 * val(a, { x })); },
  "2.3.2": (q, t) => { const [, a, b] = t.split("\n"), x = sol(a), f = lin2(b, "k"); return onlyS(q, find(-90, 90, (k) => near(f({ x, k }), 0))); },
  "2.3.3": (q, t) => { const [, a, d, b] = /^For which number x is (.+) exactly (\d+) less than (.+)\?$/.exec(t)!; return onlyS(q, sol(`${a} + ${d} = ${b}`)); },
  "2.3.4": (q, t) => { const [, a, b] = /solution of (.+)\. Number b is the solution of (.+)\. What is a − b/.exec(t)!; return onlyS(q, sol(a) - sol(b)); },
  "2.3.5": (q, t) => { const [, p, r, , p2, w] = /in (\d+)\(x \+ \?\) = (.+)\. (\w+) multiplies only the x by (\d+), .* gets x = (−?\d+)\./.exec(t)!, x = SV(w), m = val(r, { x }) - Number(p) * x; if (p !== p2 || m <= 0) throw new Error("the missing number"); return onlyS(q, sol(`${p}(x + ${m}) = ${r}`)); },
  "2.4.1": (q, t) => {
    const [, e, want] = /^The equation (.+) is true for every x\. .* with (no solution|exactly one solution)\?/.exec(t)!; if (root(clean(e)) !== "all") throw new Error("not always true");
    return pred(q, (o) => { const [, a, b] = /^Change the (\d+) to (\d+)$/.exec(o)!; const hits = [...e.matchAll(new RegExp(`(?<!\\d)${a}(?!\\d)`, "g"))]; if (hits.length !== 1 || a === b) throw new Error(`${a} in ${e}`); const s = root(clean(e.replace(new RegExp(`(?<!\\d)${a}(?!\\d)`), b))); return want === "no solution" ? s === "no" : typeof s === "number"; });
  },
  "2.4.2": (q, t) => { const [, c, d, D, e] = /^a\((.+?)\) ([+−]) (\d+)x = (.*)x \+ b is true/.exec(t)!, B = val(c, { x: 1 }) - val(c, { x: 0 }), C = val(c, { x: 0 }), E = e === "" ? 1 : e === "−" ? -1 : SV(e), a = (E - (d === "+" ? 1 : -1) * Number(D)) / B; return onlyS(q, a + a * C); },
  "2.5.1": (q, t) => { const [, d, h, w, D] = /cycles (\d+) \w+ in (\d+) hours, .* d = (\d+)h: .* ride (\d+) /.exec(t)!.map(Number); return only(q, (60 * D) / w - (60 * D) / (d / h)); },
  "2.5.2": (q, t) => { const [, d, s, m, per] = /cycles (\d+) \w+ in (\d+) seconds\. .* in (\d+) minutes\? \(1 \w+ is ([\d,]+) /.exec(t)!; return only(q, (Number(d) / Number(s)) * 60 * Number(m) / SV(per)); },
  "2.5.3": (q, t) => { const [, g, s, d, x] = /grows by (\d+), y (falls|grows) by (\d+)\. What is y for x = (−?\d+)\?/.exec(t)!; return is(q, ((s === "falls" ? -1 : 1) * Number(d) * SV(x)) / Number(g)); },
  "2.5.4": (q, t) => { const l = lns(q), v = SV(/exactly ([\d,]+) /.exec(t)![1]); if (Math.abs(l.A.b) + Math.abs(l.B.b) > 1e-9) throw new Error("through (0, 0)"); return only(q, v / (l.A.m - l.B.m)); },
  "2.6.1": (q, t) => { const [, p, k, S, n] = /slope (\d+)\/(\d+)\. .* add up to (\d+) units\. How many units long is the (rise|run)/.exec(t)!, rise = (Number(S) * Number(p)) / (Number(p) + Number(k)); return only(q, n === "rise" ? rise : Number(S) - rise); },
  "2.6.2": (q, t) => { const [[x, y]] = pairs(t), Y = SV(/\(a, (−?\d+)\)/.exec(t)![1]), x2 = SV(/\((−?\d+), b\)/.exec(t)![1]); return onlyS(q, (Y * x) / y + (x2 * y) / x); },
  "2.6.3": (q, t) => { const P = pairs(t), m = [[0, 1], [1, 2], [2, 0]].map(([i, j]) => (P[j][1] - P[i][1]) / (P[j][0] - P[i][0])).sort((a, b) => Math.abs(b) - Math.abs(a)); if (Math.abs(m[0]) - Math.abs(m[1]) < 0.3) throw new Error("two steep sides"); return is(q, m[0]); },
  "2.6.4": (q, t) => { const [[x, y]] = pairs(t), m = val(/slope (\S+)\. /.exec(t)![1]); return onlyS(q, x - y / m); },
  "2.7.1": (q, t) => { const [, x, d, s] = /for x = (\d+) it is (\d+) units (above|below)/.exec(t)!, l = lns(q)[""]; if (Math.abs(l.b) > 1e-9) throw new Error("through (0, 0)"); const m = l.m + ((s === "above" ? 1 : -1) * Number(d)) / Number(x); return pred(q, (o) => { const k = line(clean(o)); return near(k.m, m) && near(k.b, 0); }); },
  "2.7.2": (q, t) => { const [, e, s] = /graph of (.+), one point .* add up to (−?\d+)\./.exec(t)!, m = line(clean(e)).m, x = SV(s) / (1 + m); return onlyP(q, [x, m * x]); },
  "2.7.3": (q, t) => { const [x, y] = table(q), k = y[0] / x[0], c = line(clean(/, (z = .+)\. Which/.exec(t)![1])).m; if (!x.every((v, i) => near(y[i], k * v))) throw new Error("not proportional"); return pred(q, (o) => { if (!/^z = .*x$/.test(clean(o))) throw new Error(o); const l = line(clean(o)); return near(l.m, k * c) && near(l.b, 0); }); },
  "2.7.4": (q, t) => { const [, a, p, b, r, C] = /^(\d+) \w+ of cherries cost \$(\d+), and (\d+) \w+ of apples cost \$(\d+)\. .* costs \$(\d+)\./.exec(t)!.map(Number); return only(q, (2 * C) / (p / a + r / b)); },
  "2.8.1": (q, t) => { const [S, n1, p, r] = /^A tank/.test(t) ? sn(t) : (() => { const m = /has \$(\d+) on it\. For (\d+) weeks, \$(\d+) .* Then it is \$(\d+)/.exec(t)!.map(Number); return m.slice(1); })(); let v = S, n = 0; while (v > 0 && n < 200) { v -= n < n1 ? p : r; n++; } if (v !== 0) throw new Error("never empty"); return only(q, n); },
  "2.9.1": (q, t) => { const [, x, a, y, b, c, m] = /: (\d+) \w+ cost \$(\d+), and (\d+) \w+ cost \$(\d+)\. Taxi B costs \$(\d+) at the start and \$(\d+) for/.exec(t)!.map(Number), l = through([x, a], [y, b]); return only(q, find(1, 99, (d) => near(l.m * d + l.b, c + m * d))); },
  "2.9.2": (q, t) => { const e = /graph of (.+) makes/.exec(t)![1], f = lin2(e, "x"), f0 = f({ x: 0, y: 0 }), x = -f0 / (f({ x: 1, y: 0 }) - f0), y = -f0 / (f({ x: 0, y: 1 }) - f0); return only(q, Math.abs(x * y) / 2); },
  "2.9.3": (q, t) => { const l = lns(q)[""], y = SV(/y = (−?\d+)/.exec(t)![1]); return onlyS(q, (y - l.b) / l.m); },
  "2.9.4": (q, t) => { const l = lns(q), x = Number(/x = (\d+)/.exec(t)![1]), v = (l.A.m - l.B.m) * x + l.A.b - l.B.b, w = /A above line B/.test(t) ? v : -v; if (w <= 0) throw new Error("below"); return only(q, w); },
  "2.9.5": (q, t) => { const [[x, y]] = pairs(t), [, m, n] = /slopes are (\S+) and (\S+)\. How/.exec(t)!; return only(q, Math.abs(y - x * val(m) - (y - x * val(n)))); },
  "2.9.6": (q) => { const [x, y] = table(q), fit = x.flatMap((_, i) => { const r = x.map((v, j) => [v, y[j]] as [number, number]).filter((_, j) => j !== i), l = through(r[0], r[1]); return r.every(([a, b]) => near(l.m * a + l.b, b)) ? [l.m * x[i] + l.b] : []; }); if (fit.length !== 1) throw new Error(`${fit.length} numbers can be wrong`); return onlyS(q, fit[0]); },
};
