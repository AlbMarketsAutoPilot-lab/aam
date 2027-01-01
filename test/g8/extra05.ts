// Grade 8 Topic 5: the extra hard questions (src/math/g8/extra05.ts), worked out again from their text, equations and picture.
import type { CountPic } from "../../src/render/art-count";
import { type Checks, only, pred } from "../g5/kit";
import { onlyP, onlyS, pairs, SV } from "../g6/num";
import { clean } from "./check01";
import { line, type P, through } from "./check02";
import { type Eq, eqn, kindOf, solve } from "./check05";

const abs = Math.abs, near = (a: number, b: number) => abs(a - b) < 1e-7, N = (t: string) => SV(t);
/** the equations of a question by their letter */
const eqs = (t: string) => [...clean(t).matchAll(/(?:^|\s)([ABC]): ([^:]+?)(?=\s[ABC]:|$)/g)].map((m) => m[2].trim()), E2 = (t: string): Eq[] => eqs(t).map((e) => eqn(e));
const cross = (e: Eq, f: Eq): P => solve(e, f);
type Plane = Extract<CountPic, { kind: "plane" }>;

export const X: Checks = {
  "5.1.1": (q, t) => { const [a, b] = eqs(t), A = eqn(a), c = N(b.split(" = ")[1]), k = c / A.c, B = { a: A.a * k, b: A.b * k, c }; if (b.split(" = ")[0] !== "ax + by" || kindOf(A, B) !== "all") throw new Error("one line"); return onlyS(q, B.a + B.b); },
  "5.1.2": (q, t) => { const x = N(/pair \((.+?), k\)/.exec(clean(t))![1]), [a, b] = eqs(t), l = line(a), k = l.m * x + l.b, c = N(b.split(" = ")[1]); return onlyS(q, (c - k * x) / k); },
  "5.2.1": (q, t) => { const [a, b, c, d] = pairs(t), l = through(a, b), m = through(c, d), x = (m.b - l.b) / (l.m - m.m); return onlyP(q, [x, l.m * x + l.b]); },
  "5.2.2": (q, t) => { const p = (q.pic as Plane).lns!, L = Object.fromEntries(p.map((l) => [l.n!, through(l.p[0], l.p[l.p.length - 1])])), m = /(?:rental|shop|account) ([AB]) (?:cost|hold) \$([\d,]+) .* ([AB])\?/.exec(t) ?? /car ([AB]) lead car ([AB]) by ([\d,]+) /.exec(t)!.map((_, i, a) => a[[0, 1, 3, 2][i]]), g = L[m[1]], l = L[m[3]]; return only(q, (N(m[2]) - g.b + l.b) / (g.m - l.m)); },
  "5.2.3": (q, t) => { const e = E2(t), s: P[] = []; if (e.length !== 3) throw new Error(t); for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) { const k = kindOf(e[i], e[j]); if (k === "all") throw new Error("the same line"); if (k === "one") { const p = cross(e[i], e[j]); if (!s.some((o) => near(o[0], p[0]) && near(o[1], p[1]))) s.push(p); } } return pred(q, (o) => (o === "None" ? 0 : parseInt(o)) === s.length); },
  "5.3.1": (q, t) => { const [a, b, c] = eqs(t), l = line(a), k = /^z = (\d*)y ([+−]) (\d+)$/.exec(b)!, n = Number(k[1] || 1), d = (k[2] === "+" ? 1 : -1) * Number(k[3]), s = N(c.split(" = ")[1]), f = (x: number) => { const y = l.m * x + l.b; return [x + y + n * y + d, n * y + d]; }, [o] = f(0), x = (s - o) / (f(1)[0] - o); return onlyS(q, f(x)[1]); },
  "5.3.2": (q, t) => { const T = N(/(?:of|weigh) ([\d,]+) /.exec(t)![1]), k = /twice/.test(t) ? 2 : Number(/(\d) times/.exec(t)![1]), m = /(\d+) [a-z]+ (longer|shorter|farther|less|heavier|lighter) than/.exec(t)!, d = (/shorter|less|lighter/.test(m[2]) ? -1 : 1) * Number(m[1]), x = (T - d) / (1 + 2 * k); return only(q, k * x + d); },
  "5.4.1": (q, t) => { const [[x, y]] = pairs(t), e = Object.fromEntries(eqs(t).map((s) => { const [l, r] = s.split(" = "); return [l, N(r)]; })), p = e["ax + by"], m = e["ax − by"]; return pred(q, (o) => { const k = /^a = (.+), b = (.+)$/.exec(clean(o))!; return near(N(k[1]) * x + N(k[2]) * y, p) && near(N(k[1]) * x - N(k[2]) * y, m); }); },
  "5.4.2": (q, t) => { const [s, d, h, l] = [...t.matchAll(/(\d+)/g)].map((m) => Number(m[1])); return only(q, l / ((d / s + d / h) / 2)); },
  "5.4.3": (q, t) => { const [a, b] = E2(t), [x] = cross(a, b); return only(q, (abs(a.c / a.b - b.c / b.b) * abs(x)) / 2); },
  "5.4.4": (q, t) => { const m = /time, ([\d,]+) .* is (\d+) .* after (\d+) hours/.exec(t)!, S = N(m[1]) / Number(m[3]); return only(q, ((S + Number(m[2])) / 2) * Number(m[3])); },
};
