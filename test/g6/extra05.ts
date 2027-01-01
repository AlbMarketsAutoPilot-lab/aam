// Grade 6 Topic 5: the extra hard questions (src/math/g6/extra05.ts), worked out again from their text and their picture.
import type { Question } from "../../src/math/course";
import { type Checks, eq, only, pred, V } from "../g5/kit";

type Pic = { rows: [string, number][]; lns: { p: [number, number][] }[] };
const pic = (q: Question) => q.pic as unknown as Pic;
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
/** a ratio in simplest form, the same as a:b */
const ratio = (q: Question, a: number, b: number) => pred(q, (o) => { const [x, y] = o.split(":").map(Number); return gcd(x, y) === 1 && x * b === y * a; });
const US = (t: string) => /gallon|mile|inch|feet|yard|pound|ounce|quart/.test(t);
const per: Record<string, [string, number]> = { meters: ["centimeters", 100], liters: ["milliliters", 1000], kilograms: ["grams", 1000], feet: ["inches", 12], gallons: ["quarts", 4], pounds: ["ounces", 16] };
export const X: Checks = {
  "5.1.1": (q, _, [T, a, b]) => ratio(q, T - a - b, a + b),
  "5.1.2": (q, _, [K]) => { const [a, b, c] = pic(q).rows.map((r) => r[1]); return only(q, (K / (a + b)) * (c - a)); },
  "5.1.3": (q, t, [e, n]) => { const r = pic(q).rows, w = /more (\w+) are/.exec(t)![1], [a, b] = r.map(([s, k]) => k * e + (s.toLowerCase() === w ? n : 0)); return ratio(q, a, b); },
  "5.2.1": (q, t) => { const [s, x, p, y] = [...t.matchAll(/(\d+):(\d+)/g)].flatMap((m) => [Number(m[1]), Number(m[2])]), f = /the first number/.test(t); return only(q, f ? (x * p) / y - s : (s * y) / p - x); },
  "5.2.2": (q, _, [A, B, p, r]) => only(q, (A * p) / r + (B * r) / p),
  "5.2.3": (q, _, [d]) => { const [[a], [b]] = (q.pic as unknown as { rows: number[][] }).rows; return only(q, (d / (b - a)) * (a + b)); },
  "5.2.4": (q, _, [a, b, A, B]) => only(q, A - (B / b) * a),
  "5.3.1": (q, _, [a, b, c, d]) => ratio(q, a + c, b + d),
  "5.4.1": (q, _, [c, n]) => { const [x, y] = pic(q).lns[0].p[1]; return only(q, (y / x) * n * c); },
  "5.5.1": (q, _, [a, s, b, t]) => only(q, (a + b) / (s + t)),
  "5.5.2": (q, _, [a, t, o, T]) => only(q, T / (a / t - o)),
  "5.6.1": (q, _, [a, s, b, t, T]) => only(q, T / (a / s) - T / (a / s + b / t)),
  "5.6.2": (q, _, [n, a, m, b, x, y]) => only(q, (a / n) * x + (b / m) * y),
  "5.7.1": (q, _, [T, a, b, c, d]) => only(q, T * d * b / (a * c + b * c + d * b)),
  "5.7.2": (q, t, [T, h, a, b]) => { const one = /first hour/.test(t), s = one ? 1 : a, v = one ? a : b; return only(q, (T - s * v) / (h - s)); },
  "5.8.1": (q, t, [v]) => { const [, b, s] = /\d+ (\w+).* per minute\. How many (\w+) is/.exec(t)!; return per[b][0] === s && only(q, (v * per[b][1]) / 60); },
  "5.8.2": (q, t, [g, w, W]) => only(q, US(t) ? ((W * 4) / w) * g / 16 : ((W * 1000) / w) * g / 1000),
  "5.8.3": (q, t, [n, k, g, B]) => { const size = /of ([\d.]+) gallon/.test(t) ? 128 : /of ([\d.]+) quart/.test(t) ? 32 * B : B * 1000; return only(q, Math.ceil((n * k * g) / size)); },
  "5.9.1": (q, t, [L, a, c]) => only(q, US(t) ? L * 36 - a * 12 - c : L * 100 - a - c / 10),
  "5.9.2": (q, t, [, e, c, v]) => only(q, ((c * e) / (US(t) ? 1 : 1000) / v) * 60),
  "5.9.3": (q, t, [a, b, s]) => only(q, ((a + b) * 2 * (US(t) ? 3 : 100)) / s),
  "5.10.1": (q, _, [, k, x, y, t]) => { if (/mile/.test(q.question)) return only(q, Math.abs(x * k - y) * t); const d = x * 2.2 - y; return pred(q, (o) => { const m = /^Store ([AB]), by about (.*)$/.exec(o)!; return m[1] === (d < 0 ? "A" : "B") && eq(V(m[2]), Math.abs(d)); }); },
};
