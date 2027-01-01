// Grade 7 Topic 8: the extra hard questions (src/math/g7/extra08.ts), worked out again from their text and their picture. Unknown
// lengths and angles are found by trying, and a few areas by adding up small parts.
import { type Checks, only } from "../g5/kit";

const PI = 3.14, near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b));
/** the only number n/q that fits */
const find = (f: (n: number) => boolean, to = 400, q = 1) => { const l: number[] = []; for (let n = 1; n <= to * q; n++) if (f(n / q)) l.push(n / q); if (l.length !== 1) throw new Error(`${l.length} numbers fit`); return l[0]; };
const first = (f: (n: number) => boolean) => { for (let n = 1; n < 9999; n++) if (f(n)) return n; throw new Error("nothing fits"); };
const num = (t: string) => Number(t.replace(/[$,]/g, ""));
/** the numbers of a text, without "Use 3.14 for π." */
const ns = (t: string) => [...t.replace(/Use 3\.14 for π\./, "").matchAll(/\$?\d+(?:,\d{3})*(?:\.\d+)?/g)].map((m) => num(m[0]));
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
export const X: Checks = {
  "8.1.1": (q, t) => { const [one, k, a, b, c] = ns(t); return only(q, (a / one) * k * ((b / one) * k) * c); },
  "8.1.2": (q, t) => { const [w, h, p] = ns(t), k = find((k) => near(w * k + h * k + w * k + h * k, p), 20, 10); return only(q, w * k * (h * k)); },
  "8.2.1": (q, t) => { const big = /the greater angle/.test(t), d = ns(t)[0], s = find((x) => (/twice/.test(t) ? near(3 * x, 180) : / times as/.test(t) ? near(x + d * x, 180) : near(x + x + d, 180)), 180); return only(q, big ? 180 - s : s, "°"); },
  "8.3.1": (q, t) => { const [a, b] = ns(t), l = range(1, 200).filter((c) => a + b > c && a + c > b && b + c > a).map((c) => a + b + c); return only(q, Math.max(...l) - Math.min(...l)); },
  "8.4.1": (q, t) => { const w = [...t.matchAll(/are (vertical|supplementary|complementary)/g)].map((m) => m[1]); if (w.length !== 3) throw new Error("three pairs"); return only(q, w.reduce((x, k) => (k === "vertical" ? x : (k === "supplementary" ? 180 : 90) - x), ns(t)[0]), "°"); },
  "8.4.2": (q, t) => { const [a, b, c] = ns(t), T = /straight line/.test(t) ? 180 : 90, k = find((k) => near(a * k + b * k + c * k, T), 90, 2); return only(q, Math.max(a, b, c) * k - Math.min(a, b, c) * k, "°"); },
  "8.4.3": (q) => { const p = q.pic as unknown as { dirs: number[]; labs: [number, number, string][] }, e = (s: string, x: number) => { const [, k, m, n] = /^\((\d*)x ([+−]) (\d+)\)°$/.exec(s)!; return (k ? Number(k) : 1) * x + (m === "+" ? 1 : -1) * Number(n); }, [A, B, Q] = p.labs, x = find((x) => near(e(A[2], x), e(B[2], x)), 60), v = e(A[2], x), w = (l: [number, number, string]) => (p.dirs[l[1]] - p.dirs[l[0]] + 360) % 360; if (Q[2] !== "?" || !near(w(A), v) || !near(w(B), v) || !near(w(Q), 180 - v)) throw new Error("the picture does not fit"); return only(q, 180 - v, "°"); },
  "8.5.1": (q, t) => { const [n, P] = ns(t); return only(q, find((r) => near(2 * (n * 2 * r + 2 * r), P), 50, 2)); },
  "8.5.2": (q, t) => { const [d, k, m] = ns(t); return only(q, d * PI * k * m * 60); },
  "8.6.1": (q, t) => { const [s] = ns(t), r = s / 4; return only(q, 4 * ((2 * r) ** 2 - PI * r * r)); },
  "8.6.2": (q, t) => { const [a, p, c] = ns(t), r = (/a radius/.test(t) ? a : a / 2) + p; return only(q, 2 * r * PI * c); },
  "8.6.3": (q, t) => { const [C, b] = ns(t), r = find((r) => near(2 * PI * r, C), 90, 2); return only(q, first((n) => n * b >= PI * r * r)); },
  "8.6.4": (q, t) => { const [s, L] = ns(t), r = find((r) => near(2 * s + 2 * PI * r, L), 90, 2); return only(q, 2 * r * s + PI * r * r); },
  "8.7.1": (q, t) => { const [H, a, h] = ns(t); return only(q, (a * (1 - h / H)) ** 2); },
  "8.8.1": (q, t) => { const [w, H, h, x, y] = ns(t); return only(q, ((h + H) / 2) * w - x * y); },
  "8.8.2": (q, t) => { const [n, e] = ns(t); return only(q, 2 * (n * e * e + n * e * e + e * e)); },
  "8.9.1": (q, t) => { const [S, B] = ns(t), e = find((e) => near(6 * e * e, S), 50); return only(q, find((h) => near(h * B, e * e * e))); },
  "8.9.2": (q, t) => { const [n, y, x, w] = ns(t); return only(q, range(1, n).reduce((s, i) => s + i * y * x * w, 0)); },
  "8.9.3": (q, t) => { const [L, W, d, n, e] = ns(t); return only(q, (L * W * e - L * W * d) / n); },
};
