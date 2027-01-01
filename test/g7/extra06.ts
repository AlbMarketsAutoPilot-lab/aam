// Grade 7 Topic 6: the extra hard questions (src/math/g7/extra06.ts), worked out again from their text and their picture.
import type { CountPic } from "../../src/render/art-count";
import { type Checks, only } from "../g5/kit";

type P<K extends string> = Extract<CountPic, { kind: K }>;
const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b));
/** the only whole number that fits */
const find = (f: (n: number) => boolean, to = 200000) => { const l: number[] = []; for (let n = 1; n <= to; n++) if (f(n)) l.push(n); if (l.length !== 1) throw new Error(`${l.length} numbers fit`); return l[0]; };
const avg = (l: number[]) => l.reduce((a, b) => a + b, 0) / l.length;
const list = (from: number, xs: number[]) => xs.flatMap((k, i) => Array.from({ length: k }, () => from + i));
export const X: Checks = {
  "6.1.1": (q, _t, [n, a, b]) => only(q, find((x) => near(x / b, n / a), 10000)),
  "6.1.2": (q, _t, [a, b, k]) => only(q, find((x) => near(x / (100 - a - b), k / a), 1000)),
  "6.2.1": (q, t) => { const [n, N, k, p] = [...t.matchAll(/\$?(\d[\d,]*)/g)].map((m) => Number(m[1].replace(/,/g, ""))); return only(q, (k * N * p) / n); },
  "6.2.2": (q, t, [d]) => { const v = (q.pic as P<"bars">).vals as number[], s = t.includes("higher") ? 1 : -1; return only(q, find((x) => near(avg([...v, x]), avg(v) + s * d), 500)); },
  "6.2.3": (q, t) => { const [, n, f, w, m] = /^(\d+) .* is (\d+) times .* (over|under|more than|fewer than) (\d+) /.exec(t)!, b = (q.pic as P<"bplot">).boxes[0], less = b.indexOf(Number(m)) * 0.25; if (less <= 0) throw new Error("not a mark of the box"); return only(q, (Number(n) / 0.5) * Number(f) * (/over|more/.test(w) ? 1 - less : less)); },
  "6.2.4": (q, t) => { const [, n, N, a, b, E] = /samples of (\d+) of the ([\d,]+) .* two, (\d+) and (\d+) .* estimate ([\d,]+)\./.exec(t)!.map((x) => Number(x.replace(/,/g, ""))); return only(q, find((x) => near(((a + b + x) / (3 * n)) * N, E), n)); },
  "6.2.5": (q, _t, [x, y, k, c]) => only(q, find((z) => near((x + y) / (x + y + z), k / c), 20000)),
  "6.3.1": (q, t) => { const [, k, P, Q] = /is ([\d.]+) interquartile ranges of (\w) greater .* median of (\w)\?$/.exec(t)!, b = (q.pic as P<"bplot">).boxes, [p, o] = P === "A" ? [b[0], b[1]] : [b[1], b[0]]; if (P === Q) throw new Error("the same group"); return only(q, p[2] + Number(k) * (p[3] - p[1]) - o[2]); },
  "6.4.1": (q, t) => { const p = q.pic as P<"dplot">, a = list(p.from, p.xs), b = list(p.from, p.two!), m = /MADs of A are/.test(t) ? a : b, c = avg(m); return only(q, Math.abs(avg(a) - avg(b)) / avg(m.map((v) => Math.abs(v - c)))); },
};
