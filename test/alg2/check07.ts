// The check of Algebra 2 Topic 7 (Trigonometric Functions): every question is worked out again from its words or its picture. Expressions
// with sin, cos, tan, csc, sec, cot, π, roots and degrees are read here by their own small reader, and every angle is a number in radians.
// A rule is compared with another one, or with the picture, at many places; highest points, zeros and solutions are looked for step by step.
// Nothing is taken from the generators.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import type { CountPic } from "../../src/render/art-count";
import { waveY, type RTri, type UCirc, type Wave } from "../../src/render/art-trig";
import { opic, plain, words, type Row } from "./kit";

type V = Record<string, number>;
type F = (x: number) => number;
type Ok = (o: string) => boolean;
const abs = Math.abs, PI = Math.PI, near = (a: number, b: number, e = 1e-7) => abs(a - b) <= e * Math.max(1, abs(a), abs(b));
const FN: Record<string, F> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, csc: (x) => 1 / Math.sin(x), sec: (x) => 1 / Math.cos(x), cot: (x) => Math.cos(x) / Math.sin(x) };
const TR = "(sin|cos|tan|csc|sec|cot)", TOK = /sin|cos|tan|csc|sec|cot|\d+(?:\.\d+)?|[a-zθπ√²°()+−×÷/]/g;

// ---- the reader ----
const memo = new Map<string, ((v: V) => number) | null>();
const read = (t0: string): ((v: V) => number) | null => {
  const t = t0.trim(), old = memo.get(t); if (old !== undefined) return old;
  const T = t.match(TOK) ?? []; let i = 0, bad = !T.length || T.join("") !== t.replace(/ /g, "");
  type E = (v: V) => number;
  const atom = (): E => {
    const k = T[i++]; let x: E;
    if (k === undefined) { bad = true; return () => NaN; }
    if (k === "(") { x = sum(); if (T[i++] !== ")") bad = true; }
    else if (k === "√") { const y = atom(); return (v) => Math.sqrt(y(v)); }
    else if (k in FN) { const y = T[i] === "(" ? atom() : side(true); return (v) => FN[k](y(v)); }
    else if (k === "π") x = () => PI;
    else if (/^[a-zθ]$/.test(k)) x = (v) => v[k] ?? NaN;
    else if (/^\d/.test(k)) x = () => Number(k);
    else { bad = true; return () => NaN; }
    while (T[i] === "²" || T[i] === "°") { const y = x; x = T[i++] === "²" ? (v) => y(v) ** 2 : (v) => (y(v) * PI) / 180; } return x;
  };
  const begins = () => T[i] !== undefined && !/^[)+−×÷/²°]$/.test(T[i]);
  const side = (arg = false): E => { let x = atom(); while (begins() && !(arg && T[i] in FN)) { const a = x, b = atom(); x = (v) => a(v) * b(v); } return x; }; // things side by side
  const prod = (): E => { let neg = false; while (T[i] === "−") { neg = !neg; i++; } let x = side(); while (/^[×÷/]$/.test(T[i] ?? "")) { const o = T[i++], a = x; if (o === "/") { const b = atom(); x = (v) => a(v) / b(v); if (begins()) { const c = x, d = side(); x = (v) => c(v) * d(v); } } else { const b = side(); x = o === "×" ? (v) => a(v) * b(v) : (v) => a(v) / b(v); } } return neg ? (v) => -x(v) : x; };
  const sum = (): E => { let x = prod(); while (T[i] === "+" || T[i] === "−") { const o = T[i++], a = x, b = prod(); x = o === "+" ? (v) => a(v) + b(v) : (v) => a(v) - b(v); } return x; };
  const f = sum(), r = bad || i !== T.length ? null : f; memo.set(t, r); return r;
};
const UNIT = / (?:cm|mm|km|m|in\.?|ft|yd)$/, bare = (t: string) => t.replace(UNIT, "").replace(/^(?:[a-zD]|[a-zD]\([a-z]\)) = /, "");
/** the value of an expression; NaN if it is none */
const ev = (t: string, v: V = {}) => read(bare(t))?.(v) ?? NaN;
/** the value of something in the words of a question: it must have one */
const mu = (t: string, v: V = {}) => { const x = ev(t, v); expect(Number.isFinite(x), `a value: ${t}`).toBe(true); return x; };
const isV = (x: number, e = 1e-7): Ok => { expect(Number.isFinite(x), "a number to compare with").toBe(true); return (o) => near(ev(o), x, e); };
/** a rule as a function of its one letter */
const fun = (t: string): F => { const e = bare(t); expect(read(e), `a rule: ${t}`).not.toBeNull(); return (x) => ev(e, { x, t: x, θ: x }); };
const XS = [0.137, 0.713, 1.19, 1.93, 2.71, 3.37, 4.41, 5.23, 7.9, -0.83, -2.43, -5.1], sameF = (f: F, g: F) => XS.every((x) => near(f(x), g(x), 1e-6));
const isF = (f: F): Ok => (o) => read(bare(o)) !== null && sameF(fun(o), f);
const inner = (t: string) => { const m = /(?:sin|cos|tan)(?: ([a-z])|\((.+)\))/.exec(t); expect(m, `a wave: ${t}`).not.toBeNull(); return m![1] ?? m![2]; };
/** the number in front of x, without its sign */
const bOf = (t: string) => { const e = inner(t); return abs(mu(e, { x: 1, t: 1 }) - mu(e, { x: 0, t: 0 })); };
const pts = (t: string): [number, number][] => [...t.matchAll(/\(([^(),]+), ([^(),]+)\)/g)].map((m) => [mu(m[1]), mu(m[2])]);
/** the lowest and the highest value */
const ext = (f: F): [number, number] => { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= 20000; i++) { const y = f(i * 0.0026); if (y < lo) lo = y; if (y > hi) hi = y; } return [lo, hi]; };
const like = (a: number, b: number) => abs(a - b) < 2e-3;
/** how often f changes its sign between from and to */
const turns = (f: F, from: number, to: number, n = 9973) => { let c = 0, last = 0; for (let i = 0; i < n; i++) { const s = Math.sign(f(from + ((i + 0.5) * (to - from)) / n)); if (s && last && s !== last) c++; if (s) last = s; } return c; };
/** how many highest (or lowest) points there are between from and to */
const tops = (f: F, high: boolean, from: number, to: number) => { const n = 20011, g = (i: number) => (high ? 1 : -1) * f(from + ((i + 0.5) * (to - from)) / n); let c = 0; for (let i = 1; i < n - 1; i++) if (g(i) > g(i - 1) && g(i) >= g(i + 1)) c++; return c; };
/** is this point the first highest (or lowest) one to the right of the y-axis? */
const first = (f: F, high: boolean): Ok => { const e = ext(f)[high ? 1 : 0]; return (o) => { const [[x, y]] = pts(o); if (!(x > 0) || !like(y, e) || !like(f(x), e)) return false; for (let i = 0; i <= 2000; i++) { const t = x * (0.03 + (0.94 * i) / 2000); if (abs(f(t) - e) < 1e-3 * abs(ext1(f) || 1)) return false; } return true; }; };
const sizes = new Map<F, number>(), ext1 = (f: F) => { let v = sizes.get(f); if (v === undefined) { const [a, b] = ext(f); sizes.set(f, (v = (b - a) / 2)); } return v; };
const NTH: Record<string, number> = { first: 1, second: 2, third: 3 };
/** the nth place to the right of 0 where f crosses 0 */
const zero = (f: F, n: number): Ok => (o) => { const x = ev(o); return x > 0 && abs(f(x)) < 1e-6 && turns(f, 0, x * 0.9999) === n - 1; };
const QU: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4 }, turn = (a: number) => { const x = a % (2 * PI); return x < -1e-9 ? x + 2 * PI : abs(x) < 1e-9 ? 0 : x; };
const quad = (a: number) => Math.floor(turn(a) / (PI / 2) + 1e-9) + 1, ref = (a: number) => { const x = turn(a), q = quad(a); return q === 1 ? x : q === 2 ? PI - x : q === 3 ? x - PI : 2 * PI - x; };
const isQ = (n: number): Ok => (o) => QU[o.replace("Quadrant ", "")] === n, full = (a: number) => near(a / (2 * PI), Math.round(a / (2 * PI)), 1e-9);
/** x and y of a point on the unit circle, from one ratio and its quadrant */
const SX = [0, 1, -1, -1, 1], SY = [0, 1, 1, -1, -1];

// ---- triangles ----
type T3 = { o: number; a: number; h: number };
const sides: Record<string, (p: number) => T3> = { sin: (p) => ({ o: p, h: 1, a: Math.sqrt(1 - p * p) }), cos: (p) => ({ a: p, h: 1, o: Math.sqrt(1 - p * p) }), tan: (p) => ({ o: p, a: 1, h: Math.hypot(p, 1) }), csc: (p) => ({ h: p, o: 1, a: Math.sqrt(p * p - 1) }), sec: (p) => ({ h: p, a: 1, o: Math.sqrt(p * p - 1) }), cot: (p) => ({ a: p, o: 1, h: Math.hypot(p, 1) }) };
const rat = (f: string, { o, a, h }: T3) => ({ sin: o / h, cos: a / h, tan: o / a, csc: h / o, sec: h / a, cot: a / o })[f]!, swap = ({ o, a, h }: T3): T3 => ({ o: a, a: o, h });
const rtri = (q: Question) => { const p = q.pic as RTri; expect(p?.kind, q.question).toBe("rtri"); return p; };
/** a triangle with the angle θ, one side may be missing */
const theta = (q: Question): T3 => {
  const p = rtri(q), g = (t?: string) => (t ? mu(t) : NaN); let b = g(p.b), v = g(p.v), s = g(p.s); expect((p.A ? 1 : 0) + (p.T ? 1 : 0), "one angle").toBe(1);
  if (Number.isNaN(b)) b = Math.sqrt(s * s - v * v); if (Number.isNaN(v)) v = Math.sqrt(s * s - b * b); if (Number.isNaN(s)) s = Math.hypot(b, v); expect(near(b * b + v * v, s * s), "a right triangle").toBe(true); return p.A ? { o: v, a: b, h: s } : { o: b, a: v, h: s };
};
/** the values given in the words, "sin 20° ≈ 0.34" */
const table = (t: string): Record<string, number> => Object.fromEntries([...t.matchAll(/(sin|cos|tan) (\d+)° ≈ (\d+(?:\.\d+)?)/g)].map((m) => { expect(abs(FN[m[1]]((+m[2] * PI) / 180) - +m[3]), m[0]).toBeLessThan(0.00501); return [m[1] + m[2], +m[3]]; }));
/** the length x: with the real values, or with the rounded ones of a table */
const lenX = (q: Question, tab?: Record<string, number>) => {
  const p = rtri(q), A = p.A ?? "", d = A ? Math.round((mu(A) * 180) / PI) : Math.round((mu(p.T!) * 180) / PI), nm: Record<string, string | undefined> = A ? { o: p.v, a: p.b, h: p.s } : { o: p.b, a: p.v, h: p.s };
  const X = Object.keys(nm).find((k) => nm[k] === "x")!, G = Object.keys(nm).find((k) => nm[k] && nm[k] !== "x")!, g = mu(nm[G]!), R = (f: string) => tab?.[f + d] ?? FN[f]((d * PI) / 180), w = [X, G].sort().join("");
  const f = w === "ho" ? "sin" : w === "ah" ? "cos" : "tan", up = X === (f === "sin" ? "o" : f === "cos" ? "a" : "o"); return up ? g * R(f) : g / R(f);
};
const SIDE: Record<string, keyof T3> = { "leg opposite θ": "o", "leg beside θ": "a", hypotenuse: "h" };
const ACUTE: Row = [new RegExp(`^θ is an acute angle, and ${TR} θ = (\\S+)\\. .*?${TR} θ[?.]$`), (m) => isV(rat(m[3], sides[m[1]](mu(m[2]))))];
const ABC: Row = [/opposite angle ([AB]) is (\d+) long, .*opposite angle ([AB]) is (\d+) long, and the hypotenuse is (\d+) long\. .*(?:ratio is|equal to) (\S+)\?$/, (m) => { const L: V = { [m[1]]: +m[2], [m[3]]: +m[4] }, v = mu(m[6]); return (o) => { const [f, X] = o.split(" "); return near(rat(f, { o: L[X], a: L[X === "A" ? "B" : "A"], h: +m[5] }), v); }; }];
const PICR: Row = [new RegExp(`(?:What is|Find) ${TR} θ(?: in simplest form)?[?.]$`), (m, q) => isV(rat(m[1], theta(q)))];
const EXACT: Row = [/(?:exact value of|value of|Work out) (.+?)[?.]$/, (m) => isV(mu(m[1]))];

// ---- waves ----
const wave = (p: CountPic | undefined): Wave => { expect(p?.kind).toBe("wave"); return p as Wave; }, graph = (q: Question) => waveY(wave(q.pic).fs[0]);
const PICF: Row = [/^(?:Which function has|Find the rule that belongs to) this graph[?.]$/, (_, q) => isF(graph(q))];
/** the picture of the answer shows the rule, and its words fit the picture */
const PICG: Row = [/^(?:Which graph belongs to (y = .+)\?|(y = .+?)\. Which graph is right\?)$/, (m, q) => { const r = m[1] ?? m[2], f = fun(r); return (o) => {
  const g = waveY(wave(opic(q, o)).fs[0]), l = pts(o.replace(/x = /g, ""));
  if (/^First highest/.test(o)) { const [a, b] = o.split(", first "); expect(first0(g, true, pts(a)[0]) && first0(g, false, pts(b)[0]), `${o}: the words and the picture`).toBe(true); }
  else { const A = /x = ([^,]+),/.exec(o); expect(A && abs(1 / g(mu(A[1]))) < 1e-6 && near(g(l[0][0]), l[0][1], 1e-6), `${o}: the words and the picture`).toBeTruthy(); } return sameF(f, g);
}; }];
const first0 = (g: F, high: boolean, [x, y]: [number, number]) => { const e = ext(g)[high ? 1 : 0]; if (!like(y, e) || !like(g(x), e)) return false; for (let i = 0; i <= 500; i++) if (abs(g((x * 0.97 * i) / 500) - e) < 1e-4) return false; return true; };
/** "π/4 to the right and 9 down" */
const move = (o: string): [number, number] => { let x = 0, y = 0; for (const p of o.split(" and ")) { const m = /^(\S+) (?:to the )?(left|right|up|down)$/.exec(p); expect(m, `a move: ${o}`).not.toBeNull(); const n = mu(m![1]); if (m![2] === "left") x -= n; else if (m![2] === "right") x += n; else y += m![2] === "up" ? n : -n; } return [x, y]; };
const MOVE: Row = [/^(?:How is the graph of (y = .+) moved to get (y = .+)\?|The graph of (y = .+?) is moved\. Now it belongs to (y = .+?)\. How was it moved\?)$/, (m) => { const f = fun(m[1] ?? m[3]), g = fun(m[2] ?? m[4]); return (o) => { const [h, k] = move(o); return sameF((x) => f(x - h) + k, g); }; }];
const MOVED: Row = [/^The graph of (.+ = .+) is moved (\S+) to the (left|right)\./, (m) => { const f = fun(m[1]), h = mu(m[2]) * (m[3] === "left" ? -1 : 1); return isF((x) => f(x - h)); }];
const TIP: Row = [/^(y = .+?)\. .*first (highest|lowest) point/, (m) => first(fun(m[1]), m[2] === "highest")];
const ZERO: Row = [/(y = .+?)(?:\.| starts) .*?(?:cross the x-axis for the|where is the) (first|second|third) (?:time|zero)/, (m) => zero(fun(m[1]), NTH[m[2]])];
const AT: Row = [/^f\(x\) = (.+?)\. (?:What is|Find) f\((.+)\)[?.]$/, (m) => isV(fun(m[1])(mu(m[2])))];
const span = (o: string) => { const m = /^(.+) < x < (.+)$/.exec(o); expect(m, `an interval: ${o}`).not.toBeNull(); return [mu(m![1]), mu(m![2])]; };
const MO = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const T: Record<string, Row[]> = {
  "7.1.1": [ACUTE, ABC, [new RegExp(`^In a right triangle, ${TR} θ = (\\S+), and the (leg opposite θ|leg beside θ|hypotenuse) is (\\d+) long\\. .*(leg opposite θ|leg beside θ|hypotenuse)[?.]$`), (m) => { const s = sides[m[1]](mu(m[2])); return isV((+m[4] / s[SIDE[m[3]]]) * s[SIDE[m[5]]]); }], PICR],
  "7.1.2": [
    [/equation/, (_, q) => { const x = lenX(q); return (o) => { const [a, b] = o.split(" = "); return near(mu(a), mu(b, { x })); }; }],
    [/ladder is (\d+) .* angle of (\d+)°/, (m, _, t) => isV(+m[1] * table(t)[`sin${m[2]}`], 0.007)],
    [/path is (\d+) .* angle of (\d+)°/, (m, _, t) => isV(+m[1] * table(t)[`sin${m[2]}`], 0.007)],
    [/stand (\d+) .* top is (\d+)°/, (m, _, t) => isV(+m[1] * table(t)[`tan${m[2]}`], 0.007)],
    [/angle of (\d+)° below .* top is ([\d.]+) /, (m, _, t) => isV(+m[2] / table(t)[`tan${m[1]}`], 0.002)],
    [/kite .* angle of (\d+)° .* kite is ([\d.]+) /, (m, _, t) => isV(+m[2] / table(t)[`sin${m[1]}`], 0.002)],
    [/^sin .*(?:length of x|side x)/, (_, q, t) => isV(lenX(q, table(t)), 0.007)],
  ],
  "7.1.3": [
    EXACT, [/exact length of x[?.]$/, (_, q) => isV(lenX(q))], [/^The hypotenuse of a 45-45-90 triangle is (\d+) long/, (m) => isV(+m[1] / Math.SQRT2)],
    [/long leg is (\d+) long\. .*(short leg|hypotenuse)/, (m) => isV((+m[1] / Math.sqrt(3)) * (m[2] === "hypotenuse" ? 2 : 1))],
  ],
  "7.1.4": [ACUTE, ABC, EXACT, PICR],
  "7.2.1": [
    [/^(?:How many radians are|Change) (.+?°)(?: to radians\.|\?)$/, (m) => { const v = mu(m[1]); return (o) => !o.includes("°") && near(ev(o), v); }],
    [/^(?:How many degrees are|Change) (.+?) radians/, (m) => { const v = mu(m[1]); return (o) => o.includes("°") && near(ev(o), v); }],
    [/makes (\d+)\/(\d+) of a full turn/, (m) => isV((2 * PI * +m[1]) / +m[2])],
    [/(greatest|smallest)\?$/, (m, q) => { const l = [q.answer, ...q.wrong.map((w) => w.option)].map((o) => mu(o)), v = m[1] === "greatest" ? Math.max(...l) : Math.min(...l); return isV(v); }],
    [/^An angle of ([\d.]+) radians? /, (m) => isQ(quad(+m[1]))],
  ],
  "7.2.2": [
    [/^(?:The angle of this slice is|The slice has the angle) (\S+)\. /, (m, q) => { const p = q.pic as UCirc; expect(p?.kind).toBe("ucirc"); expect(near(mu(m[1]), (p.d * PI) / 180)).toBe(true); return isV(mu(p.r!) * mu(m[1])); }],
    [/radius of (\d+) \w+\. .*?angle of ([\d.]+(?: radians|°))/, (m) => isV(+m[1] * mu(m[2].replace(" radians", "")))],
    [/^An angle of (\S+) cuts off an arc of (\S+) /, (m) => isV(mu(m[2]) / mu(m[1]))],
    [/hand of a clock is (\d+) .* in (\d+) minutes/, (m) => isV((+m[1] * 2 * PI * +m[2]) / 60)],
    [/radius of (\d+) \w+, an arc is (\S+) /, (m) => isV(mu(m[2]) / +m[1])],
  ],
  "7.2.3": [
    [/angle between 0°? and (?:360°|2π)/, (_, __, t) => { const a = mu(/coterminal with (\S+)\?$/.exec(t)?.[1] ?? /^(?:The|An) angle (?:of )?(\S+) ends/.exec(t)![1]); return (o) => { const v = ev(o); return v >= 0 && v <= 2 * PI && full(v - a); }; }],
    [/^Which negative angle .* (\S+)\?$/, (m) => (o) => ev(o) < 0 && full(ev(o) - mu(m[1]))],
    [/NOT coterminal with (\S+)\?$|same place as (\S+)\. Which one does not/, (m) => (o) => !full(mu(o) - mu(m[1] ?? m[2]))],
    [/(smallest positive|greatest negative)/, (m, _, t) => { const a = mu(/coterminal with (\S+), in/.exec(t)?.[1] ?? /^An angle is (\S+)\. /.exec(t)![1]), x = turn(a); expect(x).toBeGreaterThan(0); return isV(m[1] === "smallest positive" ? x : x - 2 * PI); }],
    [/^Which angle (?:is coterminal with|ends at the same place as) (\S+)\?$/, (m) => (o) => full(ev(o) - mu(m[1]))],
  ],
  "7.2.4": [
    [/^(?:What is|Find) the reference angle of (\S+)[?.]$/, (m) => isV(ref(mu(m[1])))], [/quadrant does the angle (\S+) end/, (m) => isQ(quad(mu(m[1])))],
    [/ends in Quadrant (\w+)\. Its reference angle is (\S+)\. /, (m) => (o) => { const v = ev(o); return v > 0 && v < 2 * PI && quad(v) === QU[m[1]] && near(ref(v), mu(m[2])); }],
  ],
  "7.3.1": [
    [new RegExp(`angle θ ends at the point \\((\\S+), (\\S+)\\)\\. .*${TR} θ[?.]$`), (m) => { const t = { a: mu(m[1]), o: mu(m[2]), h: 1 }; expect(near(t.a ** 2 + t.o ** 2, 1)).toBe(true); return isV(rat(m[3], t)); }],
    [/angle (\S+) ends? ?(?:at a point on the unit circle)?[.?]/, (m) => { const a = mu(m[1]); return (o) => { const [[x, y]] = pts(o); return near(x, Math.cos(a)) && near(y, Math.sin(a)); }; }],
    [/^(?:The point for the angle|The angle) .*(?:What is|Find) (.+)[?.]$/, (m, _, t) => { const a = mu(/angle (\S+) /.exec(t)![1]), [[x, y]] = pts(t.split(". ")[0].replace(/^.*?(?=\([^()]*, )/, "")); expect(near(x, Math.cos(a)) && near(y, Math.sin(a)), t).toBe(true); return isV(mu(m[1])); }],
    [/^(Sin|Cos|Tan) θ is (positive|negative), and (sin|cos|tan) θ is (positive|negative)\./, (m) => { const s = (f: string, n: number) => ({ sin: SY[n], cos: SX[n], tan: SX[n] * SY[n] })[f]! > 0, l = [1, 2, 3, 4].filter((n) => s(m[1].toLowerCase(), n) === (m[2] === "positive") && s(m[3], n) === (m[4] === "positive")); expect(l.length).toBe(1); return isQ(l[0]); }],
    [new RegExp(`has the ([xy])-coordinate (\\S+) and lies in Quadrant (\\w+)\\. .*${TR} θ[?.]$`), (m) => { const n = QU[m[3]], c = mu(m[2]), d = Math.sqrt(1 - c * c), t = m[1] === "x" ? { a: c, o: SY[n] * d, h: 1 } : { a: SX[n] * d, o: c, h: 1 }; expect(Math.sign(t.a) === SX[n] && Math.sign(t.o) === SY[n]).toBe(true); return isV(rat(m[4], t)); }],
    [/^Use the unit circle(?:\. What is| to find) (.+)[?.]$/, (m) => isV(mu(m[1]))],
  ],
  "7.3.2": [EXACT, [/(?:equal to|same value as) (.+)\?$/, (m) => isV(mu(m[1]))]],
  "7.3.3": [[/(csc|sec|cot) θ .*no value/i, (m) => (o) => abs(m[1].toLowerCase() === "sec" ? Math.cos(mu(o)) : Math.sin(mu(o))) < 1e-9], EXACT],
  "7.4.1": [
    PICF, [/amplitude/, (_, q) => { const [a, b] = ext(graph(q)); return (o) => like(ev(o), (b - a) / 2); }],
    [/period/, (_, q) => { const f = graph(q), p = (t: number) => sameF(f, (x) => f(x + t)); return (o) => { const t = mu(o); return t > 0 && p(t) && ![2, 3, 4, 5].some((k) => p(t / k)); }; }],
    [/^The graph shows a function f\. .* f\((.+)\)[?.]$/, (m, q) => isV(graph(q)(mu(m[1])), 1e-6)],
  ],
  "7.4.2": [
    PICF, [/^The graph shows f\(x\) = (.+)\. (?:What is|Find) b/, (m, q) => { const f = graph(q); return (o) => { const b = ev(o); return sameF(f, (x) => mu(m[1], { x, b })); }; }],
    [/^A cosine graph starts at the point (\(.+?\))\. Its first (highest|lowest) point is (\(.+?\))\. /, (m) => { const [[, y0]] = pts(m[1]), [p] = pts(m[3]); return (o) => { const f = fun(o); return near(f(0), y0) && first0(f, m[2] === "highest", p); }; }],
  ],
  "7.4.3": [
    PICF, PICG, MOVE, MOVED, [/^f\(x\) = (.+?)\. .*(?:range|values)/, (m) => { const [a, b] = ext(fun(m[1])); return (o) => { const r = /^\[(\S+), (\S+)\]$/.exec(o); return !!r && like(mu(r[1]), a) && like(mu(r[2]), b); }; }],
  ],
  "7.4.4": [
    PICG, [/How many (highest|lowest) points/, (m, _, t) => { const f = fun(/^(y = .+?)\. /.exec(t)![1]), X = mu(/x = 0 (?:and|to) x = ([^?.]+)/.exec(t)![1]); return isV(tops(f, m[1] === "highest", 0, X)); }],
    [/^(y = .+?)\. .*(rise|fall)/, (m) => { const f = fun(m[1]), s = m[2] === "rise" ? 1 : -1; return (o) => { const [a, b] = span(o); for (let i = 0; i < 200; i++) if (s * (f(a + ((b - a) * (i + 1)) / 200) - f(a + ((b - a) * i) / 200)) <= 0) return false; return true; }; }], ZERO, TIP,
  ],
  "7.4.5": [
    PICG, [/^(y = .+?)\. .*(below|above|positive|negative)/, (m) => { const f = fun(m[1]), s = /above|positive/.test(m[2]) ? 1 : -1; return (o) => { const [a, b] = span(o); for (let i = 0; i < 200; i++) if (s * f(a + ((b - a) * (i + 0.5)) / 200) <= 0) return false; return true; }; }],
    [/^(y = .+?)\. .*for x = ([^?]+?)[?.](?: Which|$)/, (m) => { const f = fun(m[1]), l = m[2].split(", ").map((x) => f(mu(x))); return (o) => { const g = o.split(", ").map((x) => mu(x)); return g.length === l.length && g.every((y, i) => near(y, l[i])); }; }], ZERO, TIP,
  ],
  "7.4.6": [
    PICF, PICG,
    [/^f\(x\) = (.+?) and g\(x\) = (.+?)\. /, (m) => { const [a, b] = [m[1], m[2]].map((e) => ext1(fun(e))), [c, d] = [bOf(m[1]), bOf(m[2])]; return (o) => { const r = /^f has the (greater|smaller) amplitude and the (longer|shorter) period\.?$/.exec(o); expect(r, o).not.toBeNull(); return (r![1] === "greater") === a > b && (r![2] === "shorter") === c > d && a !== b && c !== d; }; }],
    [/^A graph has its (?:highest|lowest) point at (\(.+?\)), and it first crosses the x-axis at (\(.+?\))\./, (m) => { const [[, y]] = pts(m[1]), [[x]] = pts(m[2]); return (o) => { const f = fun(o); return near(f(0), y) && like(ext1(f), abs(y)) && abs(f(x)) < 1e-7 && turns(f, 0, x * 0.999) === 0; }; }],
    [/^A graph goes through \(0, 0\), and its next (highest|lowest) point is (\(.+\))\. /, (m) => { const [p] = pts(m[2]); return (o) => { const f = fun(o); return abs(f(0)) < 1e-9 && first0(f, m[1] === "highest", p); }; }],
    [/^The blue graph is (y = .+?), and the red one is (y = .+?)\. /, (m, q) => { const f = fun(m[1]), g = fun(m[2]), p = wave(q.pic); expect(sameF(waveY(p.fs[0]), f) && sameF(waveY(p.fs[1]), g), "the two graphs").toBe(true); return isV(turns((x) => f(x) - g(x), 0, 2 * PI)); }],
  ],
  "7.4.7": [
    [/midline is y = k/, (_, __, t) => { const m = /value (\S+) and its highest value (\S+)\. /.exec(t)!; return isV((mu(m[1]) + mu(m[2])) / 2); }],
    [/value (\S+) and its highest value (\S+)\. .*amplitude/, (m) => isV((mu(m[2]) - mu(m[1])) / 2)],
    [/function has the amplitude (\S+) and the period ([^?.]+)[?.]/, (m, _, t) => { const k = /(sine|cosine) function/.exec(t)?.[1]; return (o) => like(ext1(fun(o)), mu(m[1])) && near(bOf(o), (2 * PI) / mu(m[2])) && (!k || o.includes(k === "sine" ? "sin" : "cos")); }],
    [/^A wave starts at its (?:highest|lowest) point, (\(.+?\))\. Its (?:highest|lowest) value is (\S+), and its period is (\S+)\. /, (m) => { const [[, y]] = pts(m[1]), z = mu(m[2]); return (o) => { const f = fun(o), [a, b] = ext(f); return near(f(0), y) && like(a, Math.min(y, z)) && like(b, Math.max(y, z)) && near(bOf(o), (2 * PI) / mu(m[3])); }; }],
    [/^A wave has a highest point at (\(.+?\))\. The next lowest point is (\(.+?\))\. /, (m) => isV(PI / (pts(m[2])[0][0] - pts(m[1])[0][0]))],
    [/between (\d+) and (\d+) \w+\. One whole wave takes (\d+) seconds, and it starts at the (highest|lowest) value/, (m) => (o) => { const f = fun(o), [a, b] = ext(f); return like(a, +m[1]) && like(b, +m[2]) && near(bOf(o), (2 * PI) / +m[3]) && near(f(0), m[4] === "highest" ? +m[2] : +m[1]); }],
  ],
  "7.4.8": [
    [new RegExp(`^${TR} x = (\\S+)\\. (?:What is|Find) (\\S.*\\))[?.]$`), (m) => { const v = mu(m[2]), x = m[1] === "sin" ? Math.asin(v) : m[1] === "cos" ? Math.acos(v) : Math.atan(v), y = m[1] === "sin" ? PI - x : m[1] === "cos" ? -x : x + PI, a = mu(m[3], { x }); expect(near(a, mu(m[3], { x: y })), "the same for every x").toBe(true); return isV(a); }],
    [/^A function f has the period (\d+), and f\((\S+)\) = (\S+)\. .*f\((\S+)\)/, (m) => { const n = (mu(m[4]) - mu(m[2])) / +m[1]; expect(Number.isInteger(n)).toBe(true); return isV(mu(m[3])); }],
    [/(even|odd)[.?]/, (m) => (o) => { const f = fun(o); return sameF((x) => f(-x), m[1] === "even" ? f : (x) => -f(x)); }], EXACT,
  ],
  "7.5.1": [
    PICF, PICG, [/period of (y = .+)[?.]$/, (m) => isV(PI / bOf(m[1]))],
    [/^(y = .+?)\. .*(first|second) vertical asymptote/, (m) => isV(((2 * NTH[m[2]] - 1) * PI) / 2 / bOf(m[1]))],
    [/^(y = .+?)\. .*(asymptotes|zeros)/, (m, _, t) => { const X = mu(/x = 0 (?:and|to) x = ([^?.,]+)/.exec(t)![1]), n = (X * bOf(m[1])) / PI; expect(near(n, Math.round(n)), "whole periods").toBe(true); return isV(Math.round(n) + (m[2] === "zeros" ? 1 : 0)); }], AT,
  ],
  "7.6.1": [PICF, PICG, MOVE, [/^(y = .+?)\. .*(greatest|smallest) value/, (m) => { const e = ext(fun(m[1]))[m[2] === "greatest" ? 1 : 0]; return (o) => like(ev(o), e); }], TIP],
  "7.6.2": [
    PICF, PICG, [/^(y = .+?)\. .*(highest|lowest) point/, (m) => { const f = fun(m[1]), e = ext(f)[m[2] === "highest" ? 1 : 0]; return (o) => { const [[x, y]] = pts(o); return like(y, e) && like(f(x), e); }; }],
    [/^A cosine graph has the amplitude (\d+) and the period (\S+), and starts at its highest point\. It is moved (.+ and .+?)\. /, (m) => { const [h, k] = move(m[3]); return isF((x) => +m[1] * Math.cos(((2 * PI) / mu(m[2])) * (x - h)) + k); }],
    [/^(?:Take \S+ out of the parentheses in (.+?)\. |Which expression is equal to (.+)\?$)/, (m) => isF(fun(m[1] ?? m[2]))], AT,
  ],
  "7.6.3": [
    PICF, PICG, MOVED, [/^(y = .+?)\. Write it as a (sine|cosine)|^Which (sine|cosine) function has the same graph as (y = .+)\?$/, (m) => { const f = fun(m[1] ?? m[4]), k = m[2] ?? m[3]; return (o) => o.includes(k === "sine" ? "sin" : "cos") && isF(f)(o); }],
    [/^In a town, D\(t\) = (.+?) gives .* in (January|February|March|April|May|June|July|August|September|October|November|December)[,?]/, (m) => isV(mu(m[1], { t: MO.indexOf(m[2]) + 1 }))],
  ],
};
const SIGNS = /(?:sin|cos|tan|csc|sec|cot|[\d.√π²°()+−×÷/= ])+/g;
/** every calculation with "=" in an explanation is right */
const worked = (t0: string) => { const t = t0.replace(/[.:,;?](?=\s|$)/g, "; ");
  for (const m of t.matchAll(SIGNS)) { if (!m[0].includes("=")) continue; const l = m[0].split("=").map((x) => x.trim()), b = t.slice(0, m.index).slice(-1), a = t[m.index + m[0].length] ?? " "; if (/[A-Za-zθ]/.test(b) || /^[+×÷/−] /.test(l[0])) l.shift(); if (/[A-Za-zθ]/.test(a) && !m[0].endsWith(" ")) l.pop();
    const v = l.filter((x) => x && read(x)).map((x) => ev(x)).filter((x) => abs(x) < 1e9); for (const x of v) expect(near(x, v[0], 1e-6), `${m[0]} in: ${t0}`).toBe(true); } };
/** finds the kind of a question in the table of its chapter, and works it out; null: no such question */
export const run7 = (rows: Row[] | undefined, q0: Question): boolean | null => {
  const q = plain(q0), t = q.question, r = rows?.map(([x, f]) => [x.exec(t), f] as const).find(([m]) => m); if (!r) return null;
  words(q, t, r[1](r[0]!, q, t)); worked(q.right); return true;
};
export { abs, ev, ext, first, fun, FN, isF, isV, MO, mu, near, NTH, PI, pts, QU, quad, rat, ref, rtri, sameF, sides, swap, SX, SY, table, TR, turns, zero };
export const checkT7 = (q: Question, id: string): boolean | null => run7(T[id.slice(5).replace("/us", "")], q);
