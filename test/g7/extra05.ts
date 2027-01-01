// Grade 7 Topic 5: the extra hard questions (src/math/g7/extra05.ts), worked out again from their text and their picture. Numbers
// are found by trying whole numbers; equations and inequalities are tested for numbers, never solved as in the generator.
import type { CountPic } from "../../src/render/art-count";
import type { XBar } from "../../src/render/art-vol";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, sn, SV } from "../g6/num";
import { ev } from "./check04";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b));
const fit = (f: (n: number) => boolean, to = 700) => { const l: number[] = []; for (let n = -to; n <= to; n++) if (f(n)) l.push(n); return l; };
const find = (f: (n: number) => boolean, to = 700) => { const l = fit(f, to); if (l.length !== 1) throw new Error(`${l.length} numbers fit: ${l.slice(0, 5)}`); return l[0]; };
const clean = (t: string) => t.replace(/\$/g, "").replace(/(\d),(?=\d{3})/g, "$1");
/** is "left = right" (or <, ≤ …) true for these letters? */
const holds = (e: string, v: Record<string, number>): boolean => { const [l, s, r] = clean(e).split(/ ([=<>≤≥]) /), a = ev(l, v), b = ev(r, v); return s === "=" ? near(a, b) : near(a, b) ? s === "≤" || s === "≥" : s === "<" || s === "≤" ? a < b : a > b; };
type Ray = Extract<CountPic, { kind: "ray" }>;
const on = (p: unknown, x: number) => { const r = p as Ray; return near(x, r.at) ? !r.open : r.dir > 0 ? x > r.at : x < r.at; };
/** numbers near the circle and far from it, also between the integers */
const near0 = (p: unknown) => { const { at } = p as Ray; return [at, at - 0.01, at + 0.01, at - 1, at + 1, at - 50, at + 50]; };
/** the only number for the letter `l` with which the inequality has this graph */
const byGraph = (p: unknown, e: string, l: string) => find((n) => near0(p).every((x) => holds(e, { x, [l]: n }) === on(p, x)), 300);
export const X: Checks = {
  "5.1.1": (q, t) => { const [p, c, s, T] = sn(t.replace(/\$/g, "").replace(/[345] times as/, "")), m = /twice/.test(t) ? 2 : Number(/(\d) times as/.exec(t)![1]); const at = (n: number) => n * p + n * m * c + s; return pred(q, (o) => { const [l, r] = clean(o).split(" = "); return near(Number(r), T) && [1, 7, 20].every((n) => near(ev(l, { n }), at(n))); }); },
  "5.1.2": (q, t) => { const [, a, d, v, b, i, c, T] = /^.(\d+) times the (sum|difference) of (\w) and (\d+), (increased|decreased) by (\d+) times \w, is (−?\d+)\./.exec(t)!.map(String), at = (x: number) => Number(a) * (d === "sum" ? x + Number(b) : x - Number(b)) + (i === "increased" ? 1 : -1) * Number(c) * x; return pred(q, (o) => { const [l, r] = clean(o).split(" = "); return near(SV(r), SV(T)) && [1, 7, -4].every((x) => near(ev(l, { [v]: x }), at(x))); }); },
  "5.2.1": (q, t) => { const [, a, b, L] = /^(.+) and (.+) have the same solution\. Which number is (\w)\?/.exec(t)!, v = /[a-z]/.exec(a)![0], x = find((n) => holds(a, { [v]: n })); return onlyS(q, find((k) => holds(b, { [v]: x, [L]: k }))); },
  "5.2.2": (q, t) => { const [, a, b, c, d, l] = /spends (\d+)\/(\d+) .* and (\d+)\/(\d+) .*\$([\d,]+) are left/.exec(t)!.map((x) => x.replace(/,/g, "")).map(Number); return only(q, find((n) => near(n - (n * a) / b - (n * c) / d, l), 2000)); },
  "5.2.3": (q) => { const [l, r] = (q.pic as XBar).rows, s = (w: string[], x: number) => w.reduce((z, c) => z + ev(c, { x }), 0); return onlyS(q, find((x) => s(l, x) === s(r, x), 100)); },
  "5.3.1": (q, t) => { const [, a, b] = /^(.+) and (.+)\. Which number is y\?/.exec(t)!, x = find((n) => holds(a, { x: n })); return onlyS(q, find((y) => holds(b, { x, y }))); },
  "5.3.2": (q, t) => { const [, a, v, b] = /^(a\((\w) .+) becomes (.+) in the next line/.exec(t)!, ok: number[] = []; for (const x of fit(() => true, 60)) for (const k of fit((n) => n !== 0, 12)) if (holds(a, { a: k, [v]: x }) && holds(b, { a: k, [v]: x })) ok.push(x, k); const same = ok.filter((_, i) => i % 2 === 0 && [1, 3].every((z) => { const side = (e: string) => ev(e.split(" = ")[0], { a: ok[i + 1], [v]: z }); return near(side(a), side(b)); })); if (same.length !== 1) throw new Error(`${same.length} numbers fit`); return onlyS(q, same[0]); },
  "5.3.3": (q, _t, [d, a, c, T]) => only(q, find((p) => near(a * p + c * (p - d), T))),
  "5.3.4": (q, _t, [c, f, s, T]) => only(q, find((p) => near((p - c) * f + s, T), 2000)),
  "5.4.1": (q, t) => both(q, t),
  "5.4.2": (q, t) => { const [, a, b] = /solutions of (.+)\. What is the .* makes (.+) true/.exec(t)!, k = byGraph(q.pic, a, "a"), l = fit((x) => holds(b, { x, a: k }), 400); return onlyS(q, /least/.test(t) ? l[0] : l[l.length - 1]); },
  "5.4.3": (q, t) => { const [, a, b] = /both (.+) and (.+) true/.exec(t)!; return onlyS(q, fit((x) => holds(a, { x }) && holds(b, { x })).reduce((s, x) => s + x, 0)); },
  "5.4.4": (q, t) => { const [, w, c] = /also (less|greater) than (.+)\?/.exec(t)!, v = SV(c); return only(q, fit((x) => on(q.pic, x) && (w === "less" ? x < v : x > v), 400).length); },
  "5.5.1": (q, t) => both(q, t),
  "5.5.2": (q, t) => onlyS(q, byGraph(q.pic, /solutions of (.+)\. Which/.exec(t)![1], "k")),
  "5.5.3": (q, _t, [c, n, e]) => only(q, first((s) => c * (e + s) >= n)),
  "5.5.4": (q, t) => { const [, a, b] = /^(.+) and (.+) have the same solutions/.exec(t)!, v = /[a-z]/.exec(a)![0], at = find((n) => holds(a.replace(/[<>≤≥]/, "="), { [v]: n })); return onlyS(q, find((k) => [0, 0.01, -0.01, 30, -30].every((d) => holds(a, { [v]: at + d }) === holds(b, { [v]: at + d, a: k })))); },
  "5.5.5": (q, t) => { const [, a, b] = /solutions of (.+) and also of (.+)\. What/.exec(t)!; return onlyS(q, byGraph(q.pic, a, "a") + byGraph(q.pic, b, "b")); },
  "5.6.1": (q, _t, [m, f, g, l]) => only(q, first((n) => m - f - g * (n + 1) < l)),
  "5.6.2": (q, t) => onlyS(q, byGraph(q.pic, /solutions of (.+)\. Which/.exec(t)![1], "a")),
  "5.7.1": (q, t) => { const [, e, w, T] = /wide and (.+) long\. Its perimeter must be (less than|at most) (\d+)/.exec(t)!, ok = (n: number) => { const p = n + n + ev(e, { n }) + ev(e, { n }); return w === "at most" ? p <= Number(T) : p < Number(T); }; return only(q, first((n) => ok(n) && !ok(n + 1))); },
  "5.7.2": (q, t) => onlyS(q, byGraph(q.pic, /solutions of (.+)\. Which/.exec(t)![1], "b")),
};
function first(f: (k: number) => boolean) { for (let k = 1; k < 5000; k++) if (f(k)) return k; throw new Error("nothing fits"); }
function both(q: Parameters<Checks[string]>[0], t: string) { const [, v, a, b] = /integers (\w) are solutions of both (.+) and (.+)\?/.exec(t)!; return only(q, fit((x) => holds(a, { [v]: x }) && holds(b, { [v]: x })).length); }
