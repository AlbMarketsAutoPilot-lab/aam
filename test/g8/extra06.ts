// Grade 8 Topic 6: the extra hard questions (src/math/g8/extra06.ts), worked out again from their text and their picture.
import { expect } from "vitest";
import { type Checks, nums, only, pred } from "../g5/kit";
import { onlyP, onlyS, sn, SV } from "../g6/num";
import { clean } from "./check01";
import { type Angs, move, NAME, type P, pts, type Quad, size, spot } from "./check06";

const abs = Math.abs, near = (a: number, b: number) => abs(a - b) < 1e-6, add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]], sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
type Q = Parameters<Checks[string]>[0];
/** the drawn corner with this letter */
const at = (q: Q, c: string): P => { const f = (q.pic as Quad).figs![0], i = f.n!.indexOf(c); expect(i, c).toBeGreaterThan(-1); return f.p[i] as P; };
/** "2x − 5", "−k", "x" as [factor, number] */
const lin = (t: string): [number, number] => { const m = /^(−?\d*)[a-z](?: ([+−]) ([\d,]+))?$/.exec(t.trim()); expect(m, t).not.toBeNull(); const a = m![1]; return [a === "" ? 1 : a === "−" ? -1 : SV(a), m![3] ? SV(m![3]) * (m![2] === "−" ? -1 : 1) : 0]; };
const ln = (t: string) => lin(/line y = (.+?)[.?]/.exec(t)![1]), Pt = (p: P) => `(${p.map((v) => String(v).replace("-", "−")).join(", ")})`;
const fr = (t: string) => { const m = /^(\d+)(?:\/(\d+))?$/.exec(t)!; return Number(m[1]) / Number(m[2] ?? 1); };
/** x with one equation: the only whole number from 1 to 400 that fits */
const find = (f: (x: number) => boolean, lo = 1, hi = 400) => { const l: number[] = []; for (let x = lo; x <= hi; x++) if (f(x)) l.push(x); expect(l.length, "one x").toBe(1); return l[0]; };
/** the angle with this number in the drawing */
const ang = (q: Q, k: string) => { const g = q.pic as Angs, l = g.labs!.find((x) => x[3] === k)!; expect(l, k).toBeTruthy(); return { g, l, s: spot(g, l), m: Math.round(size(g, l)) }; };

export const X: Checks = {
  "6.1.1": (q, t) => { const [, i, j, k] = /so that ([A-Z]) lands exactly where ([A-Z]) was\. Where does ([A-Z]) land/.exec(t)!; return onlyP(q, add(at(q, k), sub(at(q, j), at(q, i)))); },
  "6.1.2": (q, t) => { const [a, b, p] = pts(t), k = Number(/(\d+) times in a row/.exec(t)![1]), v = sub(b, a); return onlyP(q, [p[0] + k * v[0], p[1] + k * v[1]]); },
  "6.1.3": (q, t) => { const [p] = pts(t), b = lin(/, (y [+−] \d+)\)/.exec(t)![1])[1], [m, c] = ln(t); return onlyS(q, (p[1] + b - c) / m - p[0]); },
  "6.2.1": (q, t) => { const p = at(q, /^([A-Z]) is/.exec(t)![1]); return only(q, (2 * abs(p[0]) * 2 * abs(p[1])) / 2); },
  "6.2.2": (q, t) => { const [, a, b] = /P\((.+?), (.+?)\)/.exec(t)!, yx = /of the y-axis/.test(t), e = lin(yx ? a : b), d = Number(/are (\d+) units/.exec(t)![1]) / 2, s = /to the right of|above/.test(t) ? 1 : -1; expect(/(to the (right|left) of) the y-axis|(above|below) the x-axis/.test(t)).toBe(true); return onlyS(q, (s * d - e[1]) / e[0]); },
  "6.3.1": (q, t) => { const [, d, i, j] = /^Rotate [A-Z]+ (.+?) about its corner ([A-Z]),.+Where does ([A-Z]) go/.exec(t)!, c = at(q, i); return onlyP(q, add(c, move(d)(sub(at(q, j), c)))); },
  "6.3.2": (q, t) => { const y = SV(/P\(k, (.+?)\)/.exec(t)![1]), f = move(/rotated (.+?) about/.exec(t)![1]), [m, b] = ln(t); return onlyS(q, find((k) => { const p = f([k, y]); return near(p[1], m * p[0] + b); }, -300, 300)); },
  "6.3.3": (q, t) => { const p = pts(t), A = p.slice(0, 3), B = p.slice(3); return pred(q, (o0) => { const o = clean(o0), m = /line ([xy]) = (.+)$/.exec(o), c = pts(o)[0], f = m ? move(`${m[1]} = ${m[2]}`) : c ? ([x, y]: P): P => [2 * c[0] - x, 2 * c[1] - y] : move(o); return A.every((a, i) => Pt(f(a)) === Pt(B[i])); }); },
  "6.3.4": (q, t) => { const f = move(/(\(x, y\) → \(.+?\)) is used/.exec(t)![1]), n = Number(/(\d+) times/.exec(t)![1]); let p = pts(t)[0]; for (let i = 0; i < n; i++) p = f(p); return onlyP(q, p); },
  "6.4.1": (q, t) => { const m = [...t.matchAll(/line ([xy] = −?\d+)/g)].map((x) => move(x[1])); expect(m.length).toBe(2); return pred(q, (o0) => { const o = clean(o0), h = /line ([xy] = .+)$/.exec(o), g = move(h ? h[1] : o); return ([[1, 2], [-3, 5]] as P[]).every((p) => Pt(g(p)) === Pt(m[1](m[0](p)))); }); },
  "6.4.2": (q, t) => { const f = move(/^A figure (.+?) and then translated/.exec(t)![1]), [a, e, b] = pts(t); return onlyP(q, add(f(b), sub(e, f(a)))); },
  "6.4.3": (q, t) => { const [, a, b] = /\) (is .+?) and then translated (.+?)\. After/.exec(t)!, f = move(a), g = move(b), h = (p: P) => g(f(p)); return onlyP(q, h(h(pts(t)[0]))); },
  "6.5.1": (q, t) => { const [, n, k] = /Triangles ([A-Z]+) and ([A-Z]+)/.exec(t)!, v: Record<string, [number, number]> = {}, key = (w: string) => { const s = n.includes(w[0]) && n.includes(w[1]) ? n : k; return [s.indexOf(w[0]), s.indexOf(w[1])].sort().join(""); }; for (const m of t.matchAll(/([A-Z]{2}) = ([^.,]+?)(?=,| and [A-Z]{2} =|\. )/g)) v[key(m[1])] = /[a-z]/.test(m[2]) ? lin(m[2]) : [0, Number(m[2])]; const P0 = Number(/is (\d+)\. How/.exec(t)![1]), s = Object.values(v), x = (P0 - s.reduce((a, e) => a + e[1], 0)) / s.reduce((a, e) => a + e[0], 0), S = s.map((e) => e[0] * x + e[1]); expect(s.length === 3 && 2 * Math.max(...S) < P0 && Math.min(...S) > 0).toBe(true); const w = v[key(/How long is ([A-Z]{2})/.exec(t)![1])]; return only(q, w[0] * x + w[1]); },
  "6.6.1": (q, t) => { const [, k, i, j] = /scale factor (\d+), but from its corner ([A-Z]),.+Where does ([A-Z]) go/.exec(t)!, c = at(q, i), v = sub(at(q, j), c); return onlyP(q, [c[0] + Number(k) * v[0], c[1] + Number(k) * v[1]]); },
  "6.6.2": (q, t) => { const [p] = pts(t), [m, b] = ln(t); return only(q, b / (p[1] - m * p[0])); },
  "6.6.3": (q, t) => { const [a, b, A] = nums(t); return pred(q, (o) => near(fr(o) ** 2 * a * b, A)); },
  "6.6.4": (q, t) => { const f = move(/(\(x, y\) → \(.+?\)) dilates/.exec(t)![1]); return pred(q, (o) => { const p = pts(clean(o))[0]; return Pt(f(p)) === Pt(p); }); },
  "6.6.5": (q, t) => { const [l, a, b, e] = nums(t), c = (((l * a) / 100) * b) / 100; return pred(q, (o) => near((c * SV(o)) / 100, e)); },
  "6.7.1": (q, t) => { const [a, b, P] = nums(t); return pred(q, (o) => { const [c, d] = nums(o); return near(2 * (c + d), P) && near(c * b, d * a); }); },
  "6.7.2": (q, t) => { const [p, P, d] = nums(t), s = (d * p) / (P - p); expect(s > p / 3 && s < p / 2, "a triangle").toBe(true); return only(q, /of the larger triangle\?$/.test(t) ? (s * P) / p : s); },
  "6.8.1": (q, t) => { const [, a, x, y, z] = /Start at angle (\d)\. Go to its (.+?)\. From there, go to the (.+?), and then to the (.+?)\./.exec(t)!; let k = a; for (const w of [x, y, z]) { const l = ["1", "2", "3", "4", "5", "6", "7", "8"].filter((j) => j !== k && NAME(ang(q, k).s, ang(q, j).s).toLowerCase().replace("angles", "angle") === w); expect(l.length, `${k} ${w}`).toBe(1); k = l[0]; } return pred(q, (o) => clean(o) === `Angle ${k}`); },
  "6.8.2": (q, t) => { const m = /Angles (\d), (\d) and (\d) make (\d+)° together\. How large is angle (\d)/.exec(t)!, w = m.slice(1, 4).map((k) => ang(q, k).m); expect(w[0] + w[1] + w[2]).toBe(Number(m[4])); return onlyS(q, ang(q, m[5]).m); },
  "6.8.3": (q, t) => { const a = [...t.matchAll(/angle (\d) is \((.+?)\)°/gi)].map((m) => ({ ...ang(q, m[1]), e: lin(m[2]) })), E = /^(Corr|Alt|Vert)/.test(NAME(a[0].s, a[1].s)), x = find((v) => { const [u, w] = [a[0], a[1]].map((z) => z.e[0] * v + z.e[1]); return E ? u === w : u + w === 180; }); expect(a[0].e[0] * x + a[0].e[1]).toBe(a[0].m); return only(q, (a[2].m - a[2].e[1]) / a[2].e[0]); },
  "6.9.1": (q) => { const g = q.pic as Angs, [a, b] = g.labs!; expect(b[3]).toBe("?"); expect(Math.round(size(g, a))).toBe(SV(a[3])); const s = (i: number) => g.p[i], h = (i: number, j: number) => Math.hypot(s(i)[0] - s(j)[0], s(i)[1] - s(j)[1]); expect(near(h(0, 1), h(0, 2)) && near(h(0, 3) / h(3, 2), h(1, 0) / h(1, 2))).toBe(true); return onlyS(q, Math.round(size(g, b))); },
  "6.9.2": (q, t) => { const [s, u] = nums(t); return onlyS(q, s + u - 180); },
  "6.9.3": (q, t) => { const m = /angle at ([A-Z]) is (\d+)°\. Angle ([A-Z]) is (\d) times as large as angle ([A-Z])\. How large is the exterior angle at ([A-Z])/.exec(t)!, k = Number(m[4]), b = Number(m[2]) / (k + 1); expect(new Set([m[1], m[3], m[5]]).size).toBe(3); return onlyS(q, 180 - (m[6] === m[3] ? k * b : m[6] === m[5] ? b : NaN)); },
  "6.10.1": (q, t) => { const m = /Angle [A-Z] is \((.+?)\)°, angle [A-Z] is \((.+?)\)°, and angle [A-Z] is (\d+)°/.exec(t)!, [a, b] = [lin(m[1]), lin(m[2])], x = (b[1] - a[1]) / (a[0] - b[0]); return onlyS(q, 180 - Number(m[3]) - (a[0] * x + a[1])); },
  "6.10.2": (q, t) => { const [h, d, s] = nums(t); return only(q, (h * (d + s)) / s); },
};
void sn;
