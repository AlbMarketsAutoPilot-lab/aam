// Grade 6 Topic 8: the extra hard questions (src/math/g6/extra08.ts), worked out again from their text and their picture.
import type { Question } from "../../src/math/course";
import { type Checks, eq, nums, only, pred } from "../g5/kit";
import { isStat } from "./check08";

const S = (l: number[]) => l.reduce((a, b) => a + b, 0), mean = (l: number[]) => S(l) / l.length;
const mid = (l: number[]) => (l.length % 2 ? l[(l.length - 1) / 2] : (l[l.length / 2] + l[l.length / 2 - 1]) / 2), quarts = (l: number[]) => { const k = Math.floor(l.length / 2); return [mid(l.slice(0, k)), mid(l.slice(l.length - k))]; };
const mad = (l: number[]) => mean(l.map((v) => Math.abs(v - mean(l))));
const P = (q: Question) => q.pic as unknown as { from: number; xs: number[]; vals: number[]; w: number; boxes: number[][]; rows: [string, number][] };
/** every whole number that can stand for "?" so that `ok` holds: there must be one */
const the = (ok: (v: number) => boolean) => { const l = Array.from({ length: 400 }, (_, i) => i).filter(ok); if (l.length !== 1) throw new Error(`${l.length} numbers fit`); return l[0]; };
/** the list after a colon, with "?" as NaN */
const row = (t: string) => /: ([\d?, ]+)\./.exec(t)![1].split(", ").map((v) => (v === "?" ? NaN : Number(v)));
const put = (l: number[], ...v: number[]) => { let i = 0; return l.map((x) => (Number.isNaN(x) ? v[i++] : x)); };
const up = (l: number[]) => l.every((v, i) => !i || v > l[i - 1]);
const pc = (q: Question, v: number) => pred(q, (o) => o.endsWith("%") && eq(Number(o.slice(0, -1)), v));
export const X: Checks = {
  "8.1.1": (q, t) => only(q, t.split(/ ?[A-E]: /).slice(1).map((s) => s.replace(/ How many of these five.*$/, "")).filter(isStat).length),
  "8.1.2": (q, _, [k]) => { const p = P(q), at = p.xs.map((f, i) => [f, p.from + i]); return only(q, S(at.map(([f, v]) => (v >= k ? f * v : -f * v)))); },
  "8.1.3": (q, _, [n, T, a, , x, , y]) => only(q, the((z) => { const w = n - x - y - z; return w >= 0 && x * a + y * (a + 1) + w * (a + 2) + z * (a + 3) === T; })),
  "8.2.1": (q, _, [a, x, b, y]) => only(q, mean([...Array(a).fill(x), ...Array(b).fill(y)])),
  "8.2.2": (q, _, [n, m, p, w]) => only(q, (n * m - w + p) / n),
  "8.2.3": (q, t, [n, m, z]) => { const k = /Two new/.test(t) ? 2 : 3; return only(q, the((v) => eq((n * m + k * v) / (n + k), z))); },
  "8.3.1": (q, t) => { const l = row(t), [a, b] = nums(t.slice(t.indexOf("quartile"))); const g: number[] = []; for (let x = 0; x < 120; x++) for (let y = x; y < 120; y++) { const s = put(l, x, y); if (up(s) && eq(quarts(s)[0], a) && eq(quarts(s)[1], b)) g.push(y - x); } return g.length === 1 && only(q, g[0]); },
  "8.3.2": (q, t, [a, v]) => { const i = P(q).boxes[0].indexOf(v), over = / more than/.test(t.split(". ")[0]), one = a / (over ? 4 - i : i); return i > 0 && i < 4 && only(q, /in all/.test(t) ? 4 * one : 4 * one - a); },
  "8.4.1": (q, t) => { const r = P(q).rows.map(([g, f]) => [Number(g.split("–")[/greatest/.test(t) ? 1 : 0]), f]); return only(q, S(r.map(([v, f]) => v * f)) / S(r.map(([, f]) => f))); },
  "8.4.2": (q, t) => { const [, p, b, k] = /(\d+)% of the .*?, (\d+)% to .*? the other (\d+)/.exec(t)!.map(Number), n = (100 * k) / (100 - p - b); return only(q, (n * b) / 100); },
  "8.4.3": (q, _, [a, b]) => { const p = P(q), l = p.vals.map((f, i) => [p.from + i * p.w, f]).filter(([v]) => v >= a); return p.from + p.w === a && pc(q, (100 * S(l.filter(([v]) => v >= b).map(([, f]) => f))) / S(l.map(([, f]) => f))); },
  "8.4.4": (q, _, [m, n, a, b, c]) => only(q, ((m + a + b + c) * n) / m),
  "8.5.1": (q, t, l) => { const m = l[l.length - 1], k = row(t.replace(". The", ".")); return only(q, mad(put(k, the((v) => eq(mean(put(k, v)), m))))); },
  "8.5.2": (q, t, l) => { const k = row(t), I = l[l.length - 1]; return only(q, the((v) => { const s = put(k, v), [a, b] = quarts(s); return up(s) && eq(b - a, I); })); },
  "8.5.3": (q, t) => { const [a, r, d, m] = nums(t.slice(t.indexOf("least"))); return only(q, 5 * m - a - d - (a + r)); },
  "8.6.1": (q, t) => { const l = nums(t).slice(0, 5).sort((a, b) => a - b); return only(q, mean(l) - l[2], "$"); },
  "8.6.2": (q, t) => { const l = row(t), [a, b] = quarts(l), k = 1.5 * (b - a); return up(l) && only(q, /greatest number of/.test(t) ? b + k : a - k); },
  "8.7.1": (q, _, [m, lo, hi, a, , b, , c, , f]) => { const col: Record<number, number> = { [lo]: a, [m - 1]: b, [m]: c, [m + 1]: b, [hi]: a }, at = Object.entries(col); return hi - m === m - lo && pc(q, (100 * S(at.filter(([v]) => Number(v) >= f).map(([, n]) => n))) / S(at.map(([, n]) => n))); },
};
