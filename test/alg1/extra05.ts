// Algebra 1 Topic 5: the extra hard questions (src/math/alg1/extra05.ts), worked out again from their text and picture.
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, pairs, type Pt, SV } from "../g6/num";
import { ev } from "./check01";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-7, abs = Math.abs, NUM = (t: string) => Number(t.replace(/,/g, ""));
const ints = (t: string) => [...t.matchAll(/\d[\d,]*/g)].map((m) => NUM(m[0].replace(/,$/, "")));
/** the one (a, h, k) with whole numbers in a range that fits all given facts */
const vee = (ok: (a: number, h: number, k: number) => boolean, as: number[], hs: number[]) => { const l: [number, number, number][] = []; for (const a of as) for (const h of hs) for (let k = -200; k <= 200; k++) if (a && ok(a, h, k)) l.push([a, h, k]); if (l.length !== 1) throw new Error(`${l.length} functions`); return l[0]; };
const span = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i), f = ([a, h, k]: [number, number, number], x: number) => a * abs(x - h) + k;

export const X: Checks = {
  "5.1.1": (q, t) => { const [p, s] = pairs(t), x = SV(/What is f\((.+?)\)/.exec(t)![1]), v = vee((a, h, k) => f([a, h, k], p[0]) === p[1] && f([a, h, k], s[0]) === s[1], span(-9, 9), [0]); return onlyS(q, f(v, x)); },
  "5.1.2": (q, t) => { const a = SV(/= (\S+)\|x/.exec(t)![1]), W = (q.pic as unknown as { rows: string[][] }).rows, R = W[0].map((x, i) => [x, W[1][i]]), g = R.filter(([, y]) => y !== "?").map((p) => p.map(SV)), x = SV(R.find(([, y]) => y === "?")![0]); return onlyS(q, f(vee((_, h, k) => g.every(([u, w]) => f([a, h, k], u) === w), [a], span(-40, 40)), x)); },
  "5.1.3": (q) => { const p = q.pic as unknown as { crv: Pt[][]; opn?: Pt[] }, [A, C, B] = p.crv[0]; let n = 0; for (let y = -9; y <= 9; y++) { const hit = new Set<number>(); for (const [u, w] of [[A, C], [C, B]]) { const s = (y - u[1]) / (w[1] - u[1]); if (s >= -1e-9 && s <= 1 + 1e-9) { const x = u[0] + s * (w[0] - u[0]); if (!(p.opn ?? []).some((o) => near(o[0], x) && near(o[1], y))) hit.add(Math.round(x * 1e6)); } } if (hit.size === 2) n++; } return only(q, n); },
  "5.1.4": (q, t) => { const m = /\|x (.) (\d+)\| \+ k opens (up|down)\. Its domain is (\S+) ≤ x ≤ (\S+), and its range is (\S+) ≤ y ≤ (\S+)\. What is f\((.+?)\)/.exec(t)!, h = (m[1] === "−" ? 1 : -1) * Number(m[2]), [lo, hi, c, d, x] = m.slice(4).map(SV); return onlyS(q, f(vee((a, hh, k) => { const g = span(lo, hi).map((w) => f([a, hh, k], w)); return a > 0 === (m[3] === "up") && Math.min(...g) === c && Math.max(...g) === d; }, span(-9, 9), [h]), x)); },
  "5.1.5": (q, t) => { const [d, a, e, b] = ints(t); return only(q, (d + e) / (d / a + e / b)); },
  "5.2.1": (q, t) => { const r = t.split("\n").slice(1), L = r.map((e) => /= (.+?) for (.+)$/.exec(e)!), p = SV(/< (\S+)$/.exec(L[0][2])![1]), s = SV(/> (\S+)$/.exec(L[2][2])![1]), g = (x: number) => ev(L[1][1], { x }), a = g(p) - ev(L[0][1], { x: p, a: 0 }), d = ev(L[2][1], { x: s, b: 0 }), b = (g(s) - d) / s; if (!L[1][2].includes(`${r[0].split("< ")[1]} ≤ x ≤ `)) throw new Error("ends"); return onlyS(q, a + b); },
  "5.2.2": (q, t) => { const m = /for \$(\d+) each up to (\d+) .*?for \$(\d+) for each.*takes \$(\d+) /.exec(t)!.slice(1).map(Number), A = (x: number) => (x <= m[1] ? m[0] * x : m[0] * m[1] + m[2] * (x - m[1])), ok = span(1, 900).filter((x) => A(x) === m[3] * x); if (ok.length !== 1) throw new Error(t); return only(q, ok[0]); },
  "5.3.1": (q, t) => { const [m, T, p, N] = ints(t); let k = 0; while (k * m < N) k++; return only(q, N * p - k * T); },
  "5.4.1": (q, t) => { const m = /moved (\d+) (right|left) and (\d+) (up|down)\. .* factor (\d+)(.*?)\. This .* g\((.+?)\)/.exec(t)!, h = (m[2] === "right" ? 1 : -1) * Number(m[1]), k = (m[4] === "up" ? 1 : -1) * Number(m[3]), y = Number(m[5]) * (abs(SV(m[7]) - h) + k); return onlyS(q, m[6].includes("reflected") ? -y : y); },
  "5.4.2": (q, t) => { const m = /at (\S+) and (\S+), and/.exec(t)!, [a, b] = m.slice(1).map(SV), [[x, y]] = pairs(t.split("goes through")[1]), v = vee((c, h, k) => f([c, h, k], a) === 0 && f([c, h, k], b) === 0 && f([c, h, k], x) === y, span(-9, 9), [(a + b) / 2]); return pred(q, (o) => SV(o) === v[2]); },
};
