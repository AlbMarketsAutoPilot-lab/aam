// The check of Algebra 2 Topic 6 (Exponential and Logarithmic Functions): every question is worked out again from its words, its series or
// its graph. Logarithms are read here by their own small reader: an expression must have the same value as another one for several letters,
// an equation is tried out, a story is read for its start, its factor and its step, a recursive rule is followed term by term, and a sum
// with ∑ is added. Nothing is taken from the generators.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { abs, at, INF, is, isP, isS, must, num, nums, opic, pairs, run, S, sets, steps, sub, takes, where, win, type F, type P, type Row, type Set1, type Win } from "./kit";

type V = Record<string, number>;
type Fn = (v: V) => number;
const UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", LOG = "(?:log(?:[₀-₉]+|_[a-z]|_\\((?:[^()]|\\([^()]*\\))*\\))?|ln)", TOK = new RegExp(`${LOG}|\\d+(?:\\.\\d+)?|[⁴-⁹]√|⁻?[⁰¹²³⁴-⁹]+|[a-z√∛()+−×÷/^]`, "g");
const near = (a: number, b: number, lo = 1) => a === b || abs(a - b) <= 1e-7 * Math.max(lo, abs(a), abs(b)), NUM = "(−?\\d+(?:\\.\\d+)?(?:/\\d+)?)";
const rx = (t: string) => new RegExp(t.replace(/#/g, NUM)), memo = new Map<string, { f: Fn; args: Fn[] } | null>();

// ---- the reader: numbers, letters, e, powers, roots and logarithms with any base ----
const read = (t0: string): { f: Fn; args: Fn[] } | null => {
  const t = t0.trim(), old = memo.get(t); if (old !== undefined) return old;
  const T = t.match(TOK) ?? [], args: Fn[] = []; let i = 0, bad = !T.length || T.join("").replace(/ /g, "") !== t.replace(/ /g, "");
  const root = (x: number, n: number) => (x < 0 ? (n % 2 ? -(abs(x) ** (1 / n)) : NaN) : n === 2 ? Math.sqrt(x) : n === 3 ? Math.cbrt(x) : x ** (1 / n));
  const atom = (): Fn => {
    const k = T[i++]; if (k === undefined) { bad = true; return () => NaN; }
    if (k === "(") { const x = sum(); if (T[i++] !== ")") bad = true; return x; }
    if (k.startsWith("log") || k === "ln") {
      const bt = k === "ln" ? "e" : k === "log" ? "10" : k[3] === "_" ? k.slice(4) : String(sub(k.slice(3))), b = read(bt), x = atom(); if (!b) { bad = true; return x; } args.push(x);
      return (v) => { const B = b.f(v), X = x(v); return B > 0 && B !== 1 && X > 0 ? Math.log(X) / Math.log(B) : NaN; };
    }
    if (k === "√" || k === "∛" || k.endsWith("√")) { const n = k === "√" ? 2 : k === "∛" ? 3 : UP.indexOf(k[0]), x = atom(); return (v) => root(x(v), n); }
    if (/^[a-z]$/.test(k)) return (v) => v[k] ?? (k === "e" ? Math.E : NaN);
    if (/^\d/.test(k)) { const n = +k; return () => n; } bad = true; return () => NaN;
  };
  const pw = (): Fn => { let x = atom(); for (;;) { const k = T[i], b = x; if (k === "^") { i++; if (T[i] !== "(") bad = true; const e = atom(); x = (v) => b(v) ** e(v); } else if (k && /^⁻?[⁰¹²³⁴-⁹]+$/.test(k)) { i++; const n = (k[0] === "⁻" ? -1 : 1) * +[...k.replace("⁻", "")].map((c) => UP.indexOf(c)).join(""); x = (v) => b(v) ** n; } else return x; } };
  const fac = (): Fn => { let x = pw(); while (T[i] === "/" || (T[i] && !/^[)+−×÷^]$/.test(T[i]))) { const a = x; if (T[i] === "/") { i++; const y = pw(); x = (v) => a(v) / y(v); } else { const y = pw(); x = (v) => a(v) * y(v); } } return x; };
  const sg = (): Fn => { if (T[i] === "−") { i++; const x = fac(); return (v) => -x(v); } return fac(); };
  const prod = (): Fn => { let x = sg(); while (T[i] === "×" || T[i] === "÷") { const o = T[i++], a = x, y = sg(); x = o === "×" ? (v) => a(v) * y(v) : (v) => a(v) / y(v); } return x; };
  const sum = (): Fn => { let x = prod(); while (T[i] === "+" || T[i] === "−") { const o = T[i++], a = x, y = prod(); x = o === "+" ? (v) => a(v) + y(v) : (v) => a(v) - y(v); } return x; };
  const f = bad ? () => NaN : sum(), r = bad || i < T.length ? null : { f, args }; if (memo.size > 50000) memo.clear(); memo.set(t, r); return r;
};
/** the value of an expression; NaN if it has none */
export const L = (e: string, v: V = {}) => { const r = read(e); expect(r, `an expression: ${e}`).not.toBeNull(); return r!.f(v); };
const mustL = (e: string, v: V = {}) => { const x = L(e, v); expect(Number.isFinite(x), `a value: ${e}`).toBe(true); return x; };
const isL = (x: number) => { expect(Number.isFinite(x), "a number to compare with").toBe(true); return (o: string) => near(L(o), x); };
/** a rule "f(x) = …" as a function, with x or t */
const body = (t: string) => t.replace(/^[a-zA-Z](?:⁻¹)?\([a-z]\) = /, "");
export const fL = (t: string): F => { const e = body(t); expect(read(e), `a rule: ${t}`).not.toBeNull(); return (x) => L(e, { x, t: x }); };
/** values for the letters: positive, and large enough for "x > 7"; t stands in exponents and stays small */
const LET: V[] = [0, 1, 2].map((k) => Object.fromEntries([..."abcdfghijklmnopqrstuvwxyz"].map((c, i) => [c, c === "t" ? 0.7 + 0.4 * k : 12.3 + ((i * 7 + 3 * k) % 11) * 2.37 + k * 0.61])));
const same = (a: string, b: string) => LET.every((v) => { const x = L(a, v), y = L(b, v); expect(Number.isFinite(x), `a value: ${a}`).toBe(true); return near(x, y); });
const logs = (e: string) => e.match(new RegExp(LOG, "g")) ?? [];

// ---- equations ----
const left = (s: string) => s.split(" = ") as [string, string];
const trueEq = (s: string) => same(...left(s));
/** the values of an answer: "Only 5", "−12 and 2", "ln 9 and ln 11", "No solution" */
const vals = (o: string) => (/^No /.test(o) ? [] : o.replace(/^Only /, "").split(" and ").map((e) => mustL(e)));
/** the solutions of an equation: the letter is tried out with whole numbers and with every number of the options */
const solves = (eqn: string, x: string) => {
  const [l, r] = left(eqn), many = new RegExp(`(?<![a-z])[a-z](?![a-z])`, "g"), others = [...eqn.replace(new RegExp(LOG, "g"), (m) => m.slice(3)).matchAll(many)].some((m) => m[0] !== x && m[0] !== "e");
  expect(read(l) && read(r), `an equation: ${eqn}`).not.toBeNull();
  const ex = /\^\([^)]*[a-z]/.test(eqn), lo = ex && l !== "0" && r !== "0" ? 0 : 1, ok = (w: number, v: V = {}) => { const a = L(l, { ...v, [x]: w }), b = L(r, { ...v, [x]: w }); return Number.isFinite(a) && Number.isFinite(b) && near(a, b, lo); };
  if (others) return () => (o: string) => LET.every((v) => ok(L(o, v), v));
  return (q: Question) => {
    const c = [q.answer, ...q.wrong.map((w) => w.option)].flatMap((o) => vals(o)); for (let i = ex ? -12 : -300; i <= (ex ? 60 : 3000); i++) c.push(i);
    const s: number[] = []; for (const w of c) if (ok(w) && !s.some((y) => near(w, y))) s.push(w); s.sort((a, b) => a - b);
    return (o: string) => { const g = vals(o).sort((a, b) => a - b); return g.length === s.length && g.every((w, i) => near(w, s[i])); };
  };
};
export const EQN: Row = [/^(?:Solve )?([^.?]*(?:\.\d[^.?]*)* = [^.?]*(?:\.\d[^.?]*)*?)(?: for ([a-z])\.|\. (?:What is|Which expression is equal to|Find(?: the base)?|Solve for) ([a-z])[?.])$/, (m, q) => solves(m[1], m[2] ?? m[3])(q)];
const EQS: Row = [/^(.+? = .+?)\. What are the solutions\?$/, (m, q) => solves(m[1], "x")(q)];

// ---- logarithms in words ----
export const VALUE: Row = [/^(?:What is the value of|Work out) (.+?)[?.]$/, (m) => isL(mustL(m[1]))];
/** "logarithm = exponent" or "power = number" as base, exponent and number */
const tri = (s: string, v: V): { log: string; t: number[] } => {
  const m = new RegExp(`^(${LOG}) ?(.+) = (.+)$`).exec(s); if (m) return { log: m[1], t: [L(m[1] === "ln" ? "e" : m[1] === "log" ? "10" : m[1][3] === "_" ? m[1].slice(4) : String(sub(m[1].slice(3))), v), L(m[3], v), L(m[2], v)] };
  const p = /^(\([^()]*\)|[a-z]|\d+)(\^\(.+?\)|⁻?[⁰¹²³⁴-⁹]+) = (.+)$/.exec(s); expect(p, `a power or a logarithm: ${s}`).not.toBeNull(); return { log: "", t: [L(p![1], v), Math.log2(L(`2${p![2]}`, v)), L(p![3], v)] };
};
const SMALL = LET.map((v) => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x / 3])));
const form = (s: string, log: boolean, ln = false) => (o: string) => SMALL.every((v) => { const a = tri(s, v), b = tri(o, v); return (log ? (ln ? b.log === "ln" : b.log !== "") : b.log === "") && a.t.every((x, i) => near(x, b.t[i])); });
const FORM: Row[] = [
  [/^(?:Write (.+) in logarithmic form\.|Which logarithm says the same as (.+)\?)$/, (m) => form(m[1] ?? m[2], true)],
  [/^(?:Write (.+) as a natural logarithm\.|Which natural logarithm says the same as (.+)\?)$/, (m) => form(m[1] ?? m[2], true, true)],
  [/^(?:Write (.+) (?:in exponential form|as a power)\.|Which power says the same as (.+)\?)$/, (m) => form(m[1] ?? m[2], false)],
];
/** one logarithm without a number in front */
const single = (o: string) => logs(o).length === 1 && /^(?:log|ln)/.test(o) && /^(?: \S+|\(.*\))$/.test(o.slice(logs(o)[0]!.length));
export const SAME: Row[] = [
  [/(?:^|\. )(?:Write (.+) as one logarithm|Which single logarithm is equal to (.+)\?$)/, (m) => (o) => single(o) && same(m[1] ?? m[2], o)],
  [/Which expression is equal to (.+)\?$/, (m) => (o) => same(m[1], o)],
  [/(?:numbers\. |positive\. |> −?\d+\. |^)((?:log|ln|\d).*?) is equal to one of these expressions/, (m) => (o) => same(m[1], o)],
];
/** the base that an answer must have, in words */
const based = (w: string) => (o: string) => { const l = logs(o), n = /base (\d+)/.exec(w), b = /natural/.test(w) ? "ln" : /common/.test(w) ? "log" : ""; expect(n || b, w).toBeTruthy(); return l.length > 0 && l.every((x) => (n ? x !== "ln" && x !== "log" && x[3] !== "_" && sub(x.slice(3)) === +n[1] : x === b)); };
const WITH: Row[] = [
  [/Which expression with (.+?) is equal to (.+)\?$/, (m) => (o) => based(m[1])(o) && same(m[2], o)],
  [/(?:How do you write|Write) (.+?) with (.+?)[?.]$/, (m) => (o) => based(m[2])(o) && same(m[1], o)],
];
/** the logarithm of T as a sum of the known ones: T is a product of powers of their numbers */
const mix = (T: number, g: [number, number][]) => {
  const l = Math.log(T), ks = Array.from({ length: 33 }, (_, i) => (i - 16) / 2).sort((a, b) => abs(a) - abs(b)), go = (i: number, rest: number): number | undefined => {
    if (i === g.length - 1) { const k = rest / Math.log(g[i][0]); return near(k * 2, Math.round(k * 2)) ? k * g[i][1] : undefined; } for (const k of ks) { const s = go(i + 1, rest - k * Math.log(g[i][0])); if (s !== undefined) return s + k * g[i][1]; } return undefined;
  };
  const r = go(0, l); expect(r, `a product of the known numbers: ${T}`).toBeDefined(); return r!;
};
const splitLog = (e: string) => { const m = new RegExp(`^(${LOG}) ?(.+)$`).exec(e.trim()); expect(m, `a logarithm: ${e}`).not.toBeNull(); return [m![1], m![2]] as const; };
/** "log_b m = 6 and log_b n = −5": the value of another expression with them, for values v of the letters in the answer */
const given = (g: string, ask: string, v: V = {}) => {
  const l = g.split(/ and |, (?=log|ln)/).map((s) => { const [a, r] = left(s), [b, x] = splitLog(a); return { b, x, r: mustL(r, v) }; });
  const w: V = { ...v }, bl = /^log_([a-z])$/.exec(l[0].b)?.[1], lets = l.every((y) => /^[a-z]$/.test(y.x));
  if (!lets && l.length > 1) { const [b, x] = splitLog(ask); expect(l.every((y) => y.b === b), `one base: ${g}`).toBe(true); return mix(mustL(x), l.map((y) => [mustL(y.x), y.r])); }
  if (lets) { if (bl) w[bl] = 1.7; for (const y of l) w[y.x] = (y.b === "ln" ? Math.E : y.b === "log" ? 10 : bl ? 1.7 : sub(y.b.slice(3))) ** y.r; } else w[bl!] = mustL(l[0].x) ** (1 / l[0].r);
  return mustL(ask, w);
};
export const GIVEN: Row[] = [
  [/^((?:log|ln)[^=≈]* = [^=≈]+?(?: and (?:log|ln)[^=≈]* = [^=≈]+?)?)\. (?:What is|Find) ((?:log|ln).+?)[?.]$/, (m) => isL(given(m[1], m[2]))],
  [/^(.+? = .+? and .+? = .+?)\. (?:Write (.+) with p and q\.|Which expression is equal to (.+)\?)$/, (m) => (o) => LET.every((v) => near(L(o, v), given(m[1], m[2] ?? m[3], { p: v.p, q: v.q })))],
];
/** the rounded logarithms of a question: [name, number, value] */
const approx = (t: string) => [...t.matchAll(new RegExp(`(log|ln) ?(\\([^)]*\\)|\\d+(?:\\.\\d+)?) ≈ (−?\\d+(?:\\.\\d+)?)`, "g"))].map((m) => { const x = mustL(m[2]), v = must(m[3]); expect(abs(v - (m[1] === "ln" ? Math.log(x) : Math.log10(x))), `a rounded logarithm: ${m[0]}`).toBeLessThan(0.0056); return [m[1], x, v] as const; });
const ap = (t: string, x: number) => { const r = approx(t).find((y) => near(y[1], x)); expect(r, `the logarithm of ${x} in: ${t}`).toBeDefined(); return r![2]; };
const DIG: Record<string, number> = { one: 1, two: 2, three: 3 }, round = (x: number, w: string) => { const p = 10 ** DIG[w]; return is(Math.round(x * p + 1e-9) / p); };
const ABOUT: Row[] = [
  [/(?:What is|Find) (log(?:[₀-₉]+)) (\d+)[?.] Round to (\w+) decimal/, (m, _, t) => round(ap(t, +m[2]) / ap(t, sub(m[1].slice(3))), m[3])],
  [/(?:What is|Find) log ?(\([^)]*\)|\d+),? to (\w+) decimal/, (m, _, t) => round(mix(mustL(m[1]), [...approx(t).map((y) => [y[1], y[2]] as [number, number]), [10, 1]]), m[2])],
];

// ---- graphs ----
/** the numbers inside the logarithms of a rule are positive */
export const domL = (t: string): Set1 => {
  const a = read(body(t))!.args, cuts: number[] = []; for (const g of a) { const f = (x: number) => g({ x }), m = f(1) - f(0); if (near(f(2) - f(1), m) && near(f(-3), f(0) - 3 * m)) cuts.push(-f(0) / m); else for (let x = -200; x <= 200; x++) if (near(f(x), 0)) cuts.push(x); }
  return where((x) => a.every((g) => g({ x }) > 1e-9), cuts);
};
const isLog = (t: string) => read(body(t))!.args.length > 0;
/** the height that an exponential function comes close to, and its range */
const low = (f: F) => { const a = f(-60), b = f(60), k = abs(a) < abs(b) ? a : b; return Math.round(k * 1e6) / 1e6; };
const ranL = (t: string): Set1 => { if (isLog(t)) return [[-INF, false, INF, false]]; const f = fL(t), k = low(f); return f(0) > k ? [[k, false, INF, false]] : [[-INF, false, k, false]]; };
const asyOf = (t: string): [string, number] => { if (!isLog(t)) return ["y", low(fL(t))]; const s = domL(t)[0]; return ["x", s[0] === -INF ? s[2] : s[0]]; };
/** the picture shows this function, with its dashed line; an asymptote on an axis is not drawn */
const shows = (w: Win, t: string) => { const f = fL(t), [l, k] = asyOf(t), d = (l === "y" ? w.asy?.y : w.asy?.x[0]) ?? 0, c = w.crv[0]; expect(w.crv.length === 1 && c.length > 10, `one curve with its asymptote: ${t}`).toBe(true); return near(d, k) && c.every(([x, y]) => abs(y) > 4.99 || abs(f(x) - y) < 0.02); };
/** a × b^x + k from a graph, with its marked line y = k */
const expOf = (w: Win): F => {
  const k = w.asy?.y ?? 0, f = at(w.crv[0]), xs = [-4, -3, -2, -1, 0, 1, 2, 3].filter((x) => Number.isFinite(f(x)) && Number.isFinite(f(x + 1))); expect(xs.length, "points to read").toBeGreaterThan(0);
  const x = xs.reduce((a, b) => (Math.min(abs(f(a) - k), abs(f(a + 1) - k)) > Math.min(abs(f(b) - k), abs(f(b + 1) - k)) ? a : b)), q = (f(x + 1) - k) / (f(x) - k), B = [2, 3, 4, 5, 1 / 2, 1 / 3, 1 / 4, 1 / 5].reduce((a, b) => (abs(a - q) < abs(b - q) ? a : b)); expect(abs(B - q) < 0.03 * B, `a factor: ${q}`).toBe(true);
  const a = Math.round(((f(x) - k) / B ** x) * 60) / 60; return (n) => a * B ** n + k;
};
/** log_b(x − h) + k from a graph */
const logOf = (w: Win): F => { const h = w.asy?.x[0] ?? 0, f = at(w.crv[0]), k = f(h + 1), b = Math.round(2 ** (1 / (f(h + 2) - k))); expect(Number.isFinite(k) && b > 1, "a logarithm from its graph").toBe(true); return (x) => Math.log(x - h) / Math.log(b) + Math.round(k); };
const THRU: Row = [/(?:Which graph belongs to (f\(x\) = .+)\?|^(f\(x\) = .+)\. Which graph is right\?)$/, (m, q) => {
  const e = m[1] ?? m[2], f = fL(e), [l, k] = asyOf(e); return (o) => { const c = / close to ([xy]) = (−?[\d./]+)$/.exec(o), p = pairs(o); expect(c && p.length, o).toBeTruthy(); const ok = c![1] === l && near(must(c![2]), k) && p.every(([x, y]) => near(f(x), y)); if (q.optionPics) expect(shows(opic(q, o) as Win, e), `the picture of ${o}`).toBe(ok); return ok; };
}];
const WHOSE: Row = [/has this graph\?|belongs to this graph/, (_, q) => (o) => shows(win(q), o)];
const MOVED: Row = [/^The graph of (f\(x\) = .+?) is ((?:reflected|moved).+)\. (?:What is the new rule|Which function g)/, (m) => { const T = steps(m[2]), f = fL(m[1]); return (o) => takes(T, f, fL(o)); }];
const DOMAIN: Row = [/^(f\(x\) = .+)\. (?:What is the domain of f|Which x can you put)/, (m) => isS(domL(m[1]))];

// ---- stories ----
const WORD: Record<string, number> = { twice: 2, two: 2, three: 3, four: 4, five: 5, third: 3, fourth: 4, fifth: 5, sixth: 6, one: 1, half: 0.5 };
const wn = (w: string) => { const n = WORD[w] ?? must(w); expect(Number.isFinite(n), w).toBe(true); return n; };
const TIMES = "(\\d+|twice|two|three|four|five)(?: times)?";
const per = (t: string) => { const m = /every (day|week|month)|(\d+|twice|once)(?: times)? a year/.exec(t); expect(m, `how often: ${t}`).not.toBeNull(); return m![1] ? { day: 365, week: 52, month: 12 }[m![1]]! : m![2] === "once" ? 1 : wn(m![2]); };
const years = (w: string) => (w === "half a year" ? 0.5 : wn(w.split(" ")[0]));
const close = (x: number, d = 0.0051) => (o: string) => abs(num(o) - x) < d;
/** "After 2 hours, there are 1000 … After 10 hours, there are 360": the amount after another time */
const twoTimes: Row[1] = (_, __, t) => { const l = [...t.matchAll(/After (\d+) \w+, there are \$?(\d+)/g)].map((m) => [+m[1], +m[2]] as P), a = [...t.matchAll(/after (\d+) /g)].pop(); expect(l.length === 2 && a, t).toBeTruthy(); return is(l[0][1] * (l[1][1] / l[0][1]) ** ((+a![1] - l[0][0]) / (l[1][0] - l[0][0]))); };
export const TWO: Row = [/After \d+ \w+, there are .*After \d+ \w+, there are /, twoTimes];

// ---- sequences and series ----
/** the terms of a recursive formula with one or two first terms, or of an explicit one */
export const rec = (o: string, N = 24): number[] => {
  const m = /^(?:a₁ = (−?[\d./]+), )?(?:a₂ = (−?[\d./]+), )?aₙ = (.+)$/.exec(o); expect(m, `a formula: ${o}`).not.toBeNull(); const e = m![3].replace(/aₙ₋₁/g, "p").replace(/aₙ₋₂/g, "q"), l: number[] = m![1] ? [must(m![1])] : []; if (m![2]) l.push(must(m![2]));
  expect(l.length >= (/q/.test(e) ? 2 : /p/.test(e) ? 1 : 0), `enough first terms: ${o}`).toBe(true); for (let n = l.length + 1; n <= N; n++) l.push(L(e, { n, p: l[n - 2], q: l[n - 3] })); return l;
};
const seq = (o: string, g: number[]) => { const l = rec(o); return g.every((x, i) => near(l[i], x)); };
/** the numbers of "6, −12, 24, …" and of "9 + 18 − 36 + … + 288", the gap filled in */
const list = (t: string) => { const m = /((?:−?[\d./]+, ){2,}(?:−?[\d./]+|…))/.exec(t); expect(m, `a list: ${t}`).not.toBeNull(); return nums(m![1]); };
const geo = (l: number[]) => { const r = l[1] / l[0]; expect(l.every((x, i) => near(x, l[0] * r ** i)), `a geometric sequence: ${l}`).toBe(true); return r; };
const series = (t: string) => {
  const s = t.split("\n").pop()!.trim(), x = nums(s.replace(/ ([+−]) /g, (_, c: string) => (c === "−" ? " ; −" : " ; ")).replace(/−−/g, "")); if (!s.includes("…")) { geo(x); return x; }
  const last = x.pop()!, r = geo(x), l = [x[0]]; while (!near(l[l.length - 1], last) && l.length < 40) l.push(l[l.length - 1] * r); expect(near(l[l.length - 1], last), `the last term: ${s}`).toBe(true); return l;
};
/** the terms of a sum with ∑; `n` is the upper limit if the question asks for it */
export const sig = (t: string, n = NaN) => { const m = /∑\[k=(−?\d+);(\d+|n)\]\((.+)\)$/.exec(t); expect(m, `a sum: ${t}`).not.toBeNull(); const hi = m![2] === "n" ? n : +m![2]; return Array.from({ length: Math.max(0, hi - +m![1] + 1) }, (_, i) => mustL(m![3], { k: +m![1] + i })); };
export const add = (l: number[]) => l.reduce((a, b) => a + b, 0);
/** the known terms "a₂ = 168", and the possible ratios */
const two = (t: string) => { const k = [...t.matchAll(/a([₀-₉]+) = (−?[\d/]+)/g)].map((m) => [sub(m[1]), must(m[2])] as P); expect(k.length, t).toBe(2); const d = k[1][0] - k[0][0], q = k[1][1] / k[0][1], r = Math.sign(q) * abs(q) ** (1 / d); expect(d % 2 === 1 || q > 0, t).toBe(true); return { k: k[0], d, rs: d % 2 || /positive/.test(t) ? [r] : [-r, r] }; };
const ask = (t: string) => { const m = /(?:Find|What is|What can|possible for) a([₀-₉]+)(?: be)?[?.]$/.exec(t); expect(m, `the term that is asked: ${t}`).not.toBeNull(); return sub(m![1]); };
const gsum = (a: number, r: number, n: number) => add(Array.from({ length: n }, (_, i) => a * r ** i));
const property = (e: string) => { const r = left(e); expect(r.length, e).toBe(2); const s = r.find((x) => logs(x).length > 1) ?? ""; return s.includes(" + ") ? "product" : s.includes(" − ") ? "quotient" : "power"; };

const T: Record<string, Row[]> = {
  // 6.1 and 6.2 exponential functions and interest
  "6.1.1": [
    WHOSE, THRU, MOVED,
    [/^(f\(x\) = .+)\. (?:What is the range|Which values can)/, (m) => isS(ranL(m[1]))],
    [/^(f\(x\) = .+)\. (?:Which sentence is true|What is right)/, (m) => { const f = fL(m[1]), k = low(f); return (o) => { const c = /^f (rises|falls), .* y = (−?[\d.]+)$/.exec(o); expect(c, o).not.toBeNull(); return (c![1] === "rises") === f(1) > f(0) && near(must(c![2]), k); }; }],
    [/^The graph shows .*f\((−?\d+)\)[?.]$/, (m, q) => is(expOf(win(q))(must(m[1])))],
  ],
  "6.1.2": [
    [rx(`^\\D*(\\d+) .*?\\. Every (\\d+) \\w+, (?:this becomes ${TIMES} as much|only (\\d+/\\d+) of it stays)\\. .*after (\\d+|t) \\w+\\?$`), (m) => { const f: F = (t) => +m[1] * (m[3] ? wn(m[3]) : must(m[4])) ** (t / +m[2]); if (m[5] !== "t") return is(f(+m[5])); return (o) => { const g = fL(o); return [0, 1, 7, 25].every((t) => near(f(t), g(t))); }; }],
    [/ went from (\d+) to (\d+) in (\d+) years\..* (rose|fell) by the same percent/, (m) => { const r = (+m[2] / +m[1]) ** (1 / +m[3]); expect(r > 1).toBe(m[4] === "rose"); return is(abs(r - 1) * 100); }],
    [/only (\d+\/\d+) of the light is left (\d+) \w+ deeper\..*depth of (\d+) /, (m) => is(must(m[1]) ** (+m[3] / +m[2]))],
    [/^\D*(\d+) .*After (\d+) \w+, there are (\d+) .*?(half-life|twice|three times|one third)/, (m) => { const c = { "half-life": 1 / 2, twice: 2, "three times": 3, "one third": 1 / 3 }[m[4]]!, r = +m[3] / +m[1]; expect(r > 1).toBe(c > 1); return is((+m[2] * Math.log(c)) / Math.log(r)); }],
    [/^(f\(t\) = .+) gives the .* (rise|fall) each year\?$/, (m) => { const f = fL(m[1]), r = f(1) / f(0); expect(r > 1).toBe(m[2] === "rise"); return is(abs(r - 1) * 100); }],
  ],
  "6.2.1": [
    [/≈ ([\d.]+)\. .*(?:really grow in one year|is the same)\?$/, (m) => is((+m[1] - 1) * 100)],
    [/^\$(\d+) is saved at (\d+)% a year, .* ≈ ([\d.]+)\..*after (\d+) years\?$/, (m, _, t) => { const n = per(t.split("added")[1]); expect(abs((1 + +m[2] / 100 / n) ** (n * +m[4]) - +m[3])).toBeLessThan(0.00056); return close(+m[1] * +m[3]); }],
    [/^(?:\$(\d+) is saved at (\d+)% a year, .*after (\d+) years|An account with (\d+)% a year adds .*\$(\d+) become in (\d+) years)\?$/, (m, _, t) => { const n = per(t.split(/added|adds/)[1]), a = +(m[1] ?? m[5]), p = +(m[2] ?? m[4]) / 100, y = +(m[3] ?? m[6]); return isL(a * (1 + p / n) ** (n * y)); }],
    [/pays (\d+)% a year, .*After (half a year|\d+ years?), there will be \$([\d.]+)\./, (m, _, t) => { const n = per(t.split("added")[1]); return close(+m[3] / (1 + +m[1] / 100 / n) ** (n * years(m[2])), 0.011); }],
    [/^Bank A pays (\d+)% .* Bank B pays (\d+)% .*save \$(\d+) for one year/, (m, _, t) => { const [x, y] = t.split("Bank B"), a = +m[3] * (1 + +m[1] / 100 / per(x.split("adds")[1])) ** per(x.split("adds")[1]), b = +m[3] * (1 + +m[2] / 100 / per(y.split("adds")[1])) ** per(y.split("adds")[1]); return (o) => o.startsWith(`Bank ${a > b ? "A" : "B"}, by $`) && abs(+o.split("$")[1] - abs(a - b)) < 0.0051; }],
    [/the amount is \d+ × [\d.]+([⁰¹²³⁴-⁹]+) dollars/, (m, _, t) => is(Math.log2(L(`2${m[1]}`)) / per(t.split("added")[1]))],
    [/^A\(t\) = \d+ × ([\d.]+)\^\((\d+)t\) gives/, (m) => is((+m[1] - 1) * 100 * +m[2])],
  ],
  "6.2.2": [
    [/^\$(\d+) is saved for one year at (\d+)%\. .*≈ ([\d.]+)\./, (m) => close(+m[1] * (+m[3] - 1 - +m[2] / 100))],
    [/there must be \$(\d+)\. .*≈ ([\d.]+)\./, (m) => close(+m[1] / +m[2], 0.011)],
    [/^\$(\d+) is saved .*≈ ([\d.]+)\..*after \d+ years\?$/, (m) => close(+m[1] * +m[2])],
    [/^\$(\d+) is saved at (\d+)% a year.*?(?:after|in) (\d+) years\?$/, (m) => isL(+m[1] * Math.exp((+m[2] * +m[3]) / 100))],
    [/At (\d+)% a year, \$(\d+) becomes (\S+) dollars/, (m) => is(Math.log(mustL(m[3]) / +m[2]) / (+m[1] / 100))],
    [/In (\d+) years, \$(\d+) has become (\S+) dollars/, (m) => is((Math.log(mustL(m[3]) / +m[2]) / +m[1]) * 100)],
    [rx(`becomes ${TIMES} as much in (\\d+) years\\. (.+)$`), (m) => { const a = /\$(\d+)/.exec(m[3]), y = /(?:in|after) (\d+) years/.exec(m[3]); expect(a && y, m[3]).toBeTruthy(); return is(+a![1] * wn(m[1]) ** (+y![1] / +m[2])); }],
  ],
  // 6.3 logarithms
  "6.3.1": [...FORM, EQN],
  "6.3.2": [...FORM, VALUE, EQN],
  "6.3.3": [VALUE, [/has no value|does not exist/, () => (o) => !Number.isFinite(L(o))], [/^(?:Between which two whole numbers does (log.+) lie\?|(log.+) is not a whole number)/, (m) => { const n = Math.floor(mustL(m[1] ?? m[2])); return (o) => o === `Between ${n} and ${n + 1}`.replace(/-/g, "−"); }]],
  "6.3.4": [...FORM, EQN],
  "6.3.5": [VALUE],
  // 6.4 graphs of logarithms
  "6.4.1": [
    DOMAIN,
    [/^(f\(x\) = .+)\. (?:Which line is the asymptote|To which line)/, (m) => { const [l, k] = asyOf(m[1]); return (o) => { const c = /^([xy]) = (−?[\d./]+)$/.exec(o); expect(c, o).not.toBeNull(); return c![1] === l && near(must(c![2]), k); }; }],
    [/^(f\(x\) = .+)\. (?:What are|Find) the domain and the range/, (m) => { const d = isLog(m[1]) ? domL(m[1]) : ([[-INF, false, INF, false]] as Set1), r = ranL(m[1]); return (o) => { const c = /^Domain (.+), range (.+)$/.exec(o); expect(c, o).not.toBeNull(); return sets(S(c![1]), d) && sets(S(c![2]), r); }; }],
    [/^(f\(x\) = .+)\. .*(smallest|greatest) whole number/, (m) => { const a = read(body(m[1]))!.args, l = Array.from({ length: 401 }, (_, i) => i - 200).filter((x) => a.every((g) => g({ x }) > 1e-9)); return is(m[2] === "smallest" ? l[0] : l[l.length - 1]); }],
  ],
  "6.4.2": [
    WHOSE, THRU, MOVED,
    [/^(f\(x\) = .+)\. (?:Which point lies|Through which point)/, (m) => { const f = fL(m[1]); return (o) => { const [x, y] = pairs(o)[0]; return isP([x, y])(o) && near(f(x), y); }; }],
    [/^(f\(x\) = .+)\. (?:Find|What is) f⁻¹\(x\)[?.]$/, (m) => { const f = fL(m[1]), d = isLog(m[1]) ? domL(m[1])[0] : undefined, xs = [0.7, 2, 3.4].map((x) => (!d ? x : d[0] === -INF ? d[2] - x : d[0] + x)); return (o) => { const g = fL(o); return xs.every((x) => abs(g(f(x)) - x) < 1e-6); }; }],
    [/^The graph shows .*f\((−?\d+)\)[?.]$/, (m, q) => is(logOf(win(q))(must(m[1])))],
  ],
  // 6.5 properties of logarithms
  "6.5.1": [
    [/^(.+ = .+)\. Which property/, (m) => { expect(trueEq(m[1]), m[1]).toBe(true); const p = property(m[1]); return (o) => o.toLowerCase().startsWith(p); }],
    [/(product|quotient|power) property (?:of logarithms\. Which equation|\?)|shows the (product|quotient|power) property\?$/, (m) => (o) => trueEq(o) && property(o) === (m[1] ?? m[2])],
    [/Which (?:one|equation) is (true|false)\?$/, (m) => (o) => trueEq(o) === (m[1] === "true")],
    [/^(?:Which number is missing\?|Find the missing number\.) (.+)$/, (m, q) => solves(m[1].replace("___", "w"), "w")(q)],
    [/positive numbers\. (.+ = .+?)\. (?:Which two properties|The left side becomes)/, (m) => { expect(trueEq(m[1]), m[1]).toBe(true); const l = left(m[1])[0], outer = /^(?:log[^ (]*|ln)\(\([^()]*\)[²³⁴-⁹]\)$/.test(l), k = /\//.test(l) ? "quotient" : "product"; return (o) => o === (outer ? `First the power property, then the ${k} property` : `First the ${k} property, then the power property`); }],
  ],
  "6.5.2": [...SAME, ...GIVEN],
  "6.5.3": [...WITH, ...ABOUT, ...GIVEN, VALUE],
  "6.5.4": [...SAME, ...ABOUT, VALUE, EQN],
  "6.5.5": [...SAME, ...ABOUT, VALUE, EQN],
  "6.5.6": [...SAME, ...GIVEN, VALUE],
  "6.5.7": [...GIVEN, ...ABOUT, VALUE],
  // 6.6 equations
  "6.6.1": [
    [/^(?:Solve )?(?:(\d+) × )?(\d+)\^\(x\) = (\d+)(?: for x)?\. .*≈.* Round to (\w+) decimal/, (m, _, t) => round(ap(t, +m[3] / +(m[1] ?? 1)) / ap(t, +m[2]), m[4])],
    [/falls by (\d+)% each year\..*less than (half|\d+\/\d+) of the number/, (m, _, t) => { const c = m[2] === "half" ? 0.5 : must(m[2]), r = ap(t, 1 - +m[1] / 100), n = Math.floor(ap(t, c) / r) + 1; expect((1 - +m[1] / 100) ** n < c && (1 - +m[1] / 100) ** (n - 1) >= c, t).toBe(true); return is(n); }],
    EQN,
  ],
  "6.6.2": [
    [/^(?:Solve )?e\^\((−?[\d.]+)x\) = (\S+)(?: for x)?\. .*≈.* Round to (\w+) decimal/, (m, _, t) => round(ap(t, must(m[2])) / must(m[1]), m[3])],
    [rx(`there are \\$?\\d+e\\^\\(([\\d.]+)t\\)\\..*?(?:is|are there) ${TIMES} as (?:large|many).* Round to (\\w+) decimal`), (m, _, t) => round(ap(t, wn(m[2])) / +m[1], m[3])],
    EQN,
  ],
  "6.6.3": [EQS, EQN],
  "6.6.4": [EQS, EQN],
  // 6.7 geometric sequences and series
  "6.7.1": [
    [/^(−?\d+(?:, −?\d+)+), …, (−?\d+) (?:are the terms|is a geometric)/, (m) => { const l = nums(m[1]), r = geo(l); return is(Math.round(Math.log(abs(+must(m[2]) / l[0])) / Math.log(abs(r))) + 1); }],
    [/(?:first terms of a geometric|begins with these terms)/, (_, __, t) => { const l = list(t); return is(l[0] * geo(l) ** (ask(t) - 1)); }],
    [/common ratio\?$|Find the common ratio\.$/, (_, __, t) => { const g = two(t); expect(g.rs.length).toBe(1); return is(g.rs[0]); }],
    [/What can a[₀-₉]+ be\?|possible for a/, (_, __, t) => { const g = two(t), n = ask(t), v = g.rs.map((r) => g.k[1] * r ** (n - g.k[0])).sort((a, b) => a - b); expect(v.length).toBe(2); return (o) => { const l = o.split(" or ").map((e) => must(e)).sort((a, b) => a - b); return l.length === 2 && l.every((x, i) => near(x, v[i])); }; }],
    [/geometric/, (_, __, t) => { const g = two(t), n = ask(t); expect(g.rs.length).toBe(1); return is(g.k[1] * g.rs[0] ** (n - g.k[0])); }],
  ],
  "6.7.2": [
    [/^aₙ = (.+?)\. /, (m) => { const l = rec(`aₙ = ${m[1]}`, 9); return (o) => /aₙ₋₁/.test(o) && seq(o, l); }],
    [/has (\d+) \w+\. Each year, (?:their number falls by (\d+)%|(\d+)% of them are cut|(\d+)% more)(?:.*?)(\d+) (young|new|members leave)/, (m) => { const f = m[4] ? 1 + +m[4] / 100 : 1 - +(m[2] ?? m[3]) / 100, c = (m[6] === "members leave" ? -1 : 1) * +m[5], l = [+m[1]]; for (let i = 0; i < 6; i++) l.push(l[i] * f + c); return (o) => seq(o, l); }],
    [/… (?:Which|Write a) recursive formula/, (_, __, t) => { const l = list(t); return (o) => seq(o, l); }],
  ],
  "6.7.3": [
    [rx("has (\\d+) terms\\. a₁ = #, and the common ratio is #\\."), (m) => is(gsum(must(m[2]), must(m[3]), +m[1]))],
    [/first (\d+) terms of this geometric sequence[?.] (.+)$/, (m) => { const l = list(m[2]); return is(gsum(l[0], geo(l), +m[1])); }],
    [/\n/, (_, __, t) => is(add(series(t)))],
    [rx("with (\\d+) terms is #\\. The common ratio is #\\."), (m) => is(must(m[2]) / gsum(1, must(m[3]), +m[1]))],
    [rx("starts with #, and its common ratio is #\\. The sum is #\\."), (m) => { const n = Array.from({ length: 20 }, (_, i) => i + 1).filter((k) => near(gsum(must(m[1]), must(m[2]), k), must(m[3]))); expect(n.length).toBe(1); return is(n[0]); }],
    [/moves (\d+) \w+ in its first move\. Each move is (\d+\/\d+) as long .*first (\d+) moves/, (m) => is(gsum(+m[1], must(m[2]), +m[3]))],
    [rx(`tells (\\d+) friends .*Each week, ${TIMES} as many .*(?:after|first) (\\d+) weeks\\?$`), (m) => is(gsum(+m[1], wn(m[2]), +m[3]))],
  ],
  "6.7.4": [
    [/^(a₁ = .+?)\. .*greater than (\d+)/, (m) => { const l = rec(m[1]); return is(l.findIndex((x) => x > +m[2]) + 1); }],
    [/^(a₁ = .+)\. (?:What is|Find) a([₀-₉]+)[?.]$/, (m) => { const n = sub(m[2]); return is(rec(m[1], Math.max(n, 3))[n - 1]); }],
    [rx("^a([₂-₉]) = #, (aₙ = .+)\\. (?:What is|Find) a₁[?.]$"), (m) => (o) => near(rec(`a₁ = ${o}, ${m[3]}`)[sub(m[1]) - 1], must(m[2]))],
  ],
  "6.7.5": [
    [/value of (∑.+\))[?.]$/, (m) => is(add(sig(m[1])))],
    [/\n/, (_, __, t) => { const l = series(t); return (o) => { const g = sig(o); return g.length === l.length && g.every((x, i) => near(x, l[i])); }; }],
  ],
};
export { DOMAIN, EQS, gsum, left, mustL, near, same, wn };
export const checkT6 = (q: Question, id: string): boolean | null => run(T[id.slice(5).replace("/us", "")], q);
