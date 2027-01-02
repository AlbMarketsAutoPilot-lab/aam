// Reconstruct each operation from its printed operands. No generator imports.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { words, eq, opic } from "./kit";
type M = number[][];
type V = number[];
const clean = (s: string) =>
  s
    .replace(/\u00a0/g, " ")
    .replace(/−/g, "-")
    .replace(/(\d),(?=\d{3})/g, "$1");
function number(s: string) {
  const [f, b = "1"] = s.trim().split("/"),
    [a, n] = f.split("√");
  return (n ? +(a || 1) * Math.sqrt(+n) : +a) / +b;
}
const nums = (s: string) => (s.match(/-?(?:\d*√\d+|\d+(?:\/\d+)?)/g) ?? []).map(number);
const same = (a: V, b: V) => a.length === b.length && a.every((x, i) => eq(x, b[i]));
const equal = (a: M, b: M) => a.length === b.length && a.every((row, i) => same(row, b[i]));
const literals = (s: string) => [...s.matchAll(/⟦([^⟧]+)⟧/g)].map((m) => m[1]);
const parse = (s: string, vars: Record<string, number> = {}): M =>
  s.split(";").map((row) => row.split(",").map((x) => vars[x.trim()] ?? number(x)));
const product = (a: M, b: M) => {
  expect(a[0].length).toBe(b.length);
  const cols = b[0].map((_, j) => b.map((row) => row[j]));
  return a.map((row) => cols.map((col) => col.reduce((t, x, k) => t + row[k] * x, 0)));
};
const scale = (a: M, k: number) => a.map((row) => row.map((x) => x * k));
const plus = (a: M, b: M, k = 1) => a.map((row, i) => row.map((x, j) => x + k * b[i][j]));
const eye = [
  [1, 0],
  [0, 1],
];
// Expand down the last column, independently of the displayed row expansion.
function det(a: M): number {
  const j = a.length - 1;
  if (!j) return a[0][0];
  return a.reduce(
    (t, row, i) => t + (-1) ** (i + j) * row[j] * det(a.filter((_, k) => k !== i).map((v) => v.slice(0, j))),
    0,
  );
}
function linear(f: (x: number) => number, y: number) {
  const c = f(0);
  return (y - c) / (f(1) - c);
}
const entry = (s: string, a: M) => {
  const m = /entry \((\d), (\d)\)/.exec(s)!;
  return a[+m[1] - 1][+m[2] - 1];
};
function dimensions(t: string, o: string) {
  const [[h, w], b, c] = [...t.matchAll(/(\d+) by (\d+)/g)].map((m) => [+m[1], +m[2]]);
  const [x, y] = nums(o);
  if (t.includes("Which product")) return o.startsWith("AB,") && w === b[0] && b[1] !== h && x === h && y === b[1];
  if (t.includes("size is AB") || t.includes("subtract X")) return w === b[0] && x === h && y === b[1];
  if (!b) return x === h && y === w;
  if (c) return w === x && y === b[0] && h === c[0] && b[1] === c[1];
  if (t.includes("(AB)X")) return w === b[0] && b[1] === x && y === w;
  if (t.includes("AX")) return w === x && h === b[0] && y === b[1];
  if (t.includes("XB")) return y === h && x === b[0] && w === b[1];
  if (t.includes("XA")) return y === h && x === b[0] && w === b[1];
  throw Error(t);
}
// Parse juxtaposed factors, signs, parentheses and squares.
function evaluate(expr: string, env: Record<string, M>) {
  const tokens = expr.match(/⟦[^⟧]+⟧|\d+(?:\/\d+)?|[A-Z()+²-]/g)!;
  let i = 0;
  function group(): M {
    let out: M | undefined;
    while (i < tokens.length && tokens[i] !== ")") {
      let k = 1;
      if (tokens[i] === "-" || tokens[i] === "+") k = tokens[i++] === "-" ? -1 : 1;
      if (/^\d/.test(tokens[i])) k *= number(tokens[i++]);
      let term: M | undefined;
      while (i < tokens.length && !/^[)+-]$/.test(tokens[i])) {
        const token = tokens[i++];
        let value: M;
        if (token === "(") {
          value = group();
          expect(tokens[i++]).toBe(")");
        } else value = token.startsWith("⟦") ? parse(token.slice(1, -1), { x: env.x[0][0] }) : env[token];
        if (tokens[i] === "²") {
          value = product(value, value);
          i++;
        }
        term = term ? product(term, value) : value;
      }
      out = out ? plus(out, term!, k) : scale(term!, k);
    }
    return out!;
  }
  const result = group();
  expect(i).toBe(tokens.length);
  return result;
}
function matrix(t: string, id: string, o: string) {
  const raw = literals(t),
    [a, b, c] = raw.map((s) => parse(s)),
    opt = parse(literals(o)[0] ?? ""),
    v = nums(o),
    [x, y] = v;
  const env = { A: a, B: b, C: c, I: eye, O: scale(eye, 0), X: opt, x: [[x]] };
  if (t.includes(" by ")) return dimensions(t, o);
  if (t.startsWith("Which dimensions")) return same(v, [a.length, a[0].length]);
  if (t.startsWith("Find (p, q) if")) return equal(plus(scale(b, x), scale(c, y)), a);
  if (t.startsWith("Find (k, x)")) return equal(scale(parse(raw[0], { x: y }), x), b);
  if (t.startsWith("Find k if")) return equal(scale(a, x), b);
  if (t.startsWith("Find x if") || t.startsWith("Find X if")) {
    const [lhs, rhs] = t.split(" if ")[1].split(" = ");
    return equal(evaluate(lhs, env), evaluate(rhs, env));
  }
  if (id.startsWith("10.1.")) {
    if (t.includes("signed second")) {
      const k = number(t.split("⟧")[1].split("⟦")[0].replaceAll(" ", ""));
      return equal(opt, scale(b, k));
    }
    const value = evaluate(t.split(/Calculate | of /)[1], env);
    return t.includes("entry") ? eq(x, entry(t, value)) : equal(opt, value);
  }
  if (id === "10.2.1") {
    if (raw[0].includes("x")) {
      const target = number(t.split(" of AB is ")[1].split(".")[0]);
      const p = (value: number) => product(parse(raw[0], { x: value }), b);
      const z = linear((k) => p(k)[0][0], target);
      return t.endsWith("Find x.") ? eq(x, z) : equal(opt, p(z));
    }
    const p = product(a, b);
    return t.includes("entry") ? eq(x, entry(t, p)) : equal(opt, p);
  }
  if (id.startsWith("10.2.")) {
    if (t.includes("disprove")) return same(v, [product(a, b)[0][0], product(b, a)[0][0]]) && !eq(x, y);
    return equal(opt, evaluate(t.split(/Simplify |evaluate /)[1], env));
  }
  if (id === "10.4.1") {
    if (t.includes("Find x")) return eq(det(parse(raw[0], { x })), number(t.split(" is ")[1].split(".")[0]));
    if (t.includes("signed contribution")) {
      const rest = a.map((row) => row.slice());
      rest[0][1] = 0;
      return eq(x, det(a) - det(rest));
    }
    return eq(x, det(a));
  }
  if (id === "10.4.2") {
    if (t.includes("two values")) {
      const [p, s, k] = nums(raw[0]);
      const singular = (z: number) =>
        eq(
          det([
            [z, p],
            [s, z - k],
          ]),
          0,
        );
      return x < y && singular(x) && singular(y);
    }
    if (t.includes("excluded")) {
      const offset = raw[0].match(/x \+ (\d+)/);
      return eq(det(parse(raw[0].replace(/x \+ \d+/, "x"), { x: x + Number(offset?.[1] ?? 0) })), 0);
    }
    return eq(x, det(a)) && o.startsWith(eq(x, 0) ? "Singular" : "Invertible");
  }
  if (id === "10.4.3" || id === "10.4.4") {
    if (t.includes("fails")) return equal(opt, product(a, b)) && !equal(opt, eye);
    if (b) return equal(product(a, parse(raw[1], { x, p: x, q: y })), eye);
    if (t.includes("sum of the diagonal")) return eq(x * det(a), a[0][0] + a[1][1]);
    if (t.includes("entry")) {
      // Solve the requested column against the corresponding identity column.
      const j = +t.match(/entry \(\d, (\d)\)/)![1] - 1;
      const z = a.map((row, i) => row.map((v, k) => (k === +t.match(/entry \((\d)/)![1] - 1 ? eye[i][j] : v)));
      return eq(x, det(z) / det(a));
    }
    const z = raw[0].includes("x")
      ? linear((k) => det(parse(raw[0], { x: k })), number(t.split(" is ")[1].split(".")[0]))
      : 0;
    return equal(product(parse(raw[0], { x: z }), opt), eye);
  }
  if (t.startsWith("X + Y")) return equal(plus(scale(opt, 2), plus(a, opt, -1), -1), b);
  if (t.includes(" for X.") || t.includes(" using an inverse."))
    return equal(evaluate(t.split("Solve ")[1].split(" = ")[0], env), b);
  if (t.includes("find (x, y)")) {
    if (c) return !eq(det(a), 0) && equal(product(a, [[x], [y]]), c);
    const [p, q, f, u, w, g] = nums(t.replace(/([+-]) /g, "$1"));
    if (t.startsWith("Two signed")) return eq(p * x + q * y, f) && eq(u * y + w * x, g);
    return eq(p * x + q * y, f) && (t.includes(")x") ? eq(u * y, w - g * x) : eq(u * x + w * y, g));
  }
  throw Error(t);
}

const add = (p: V, q: V, k = 1) => [p[0] + k * q[0], p[1] + k * q[1]];
const times = (p: V, k: number) => p.map((x) => x * k);
const pairs = (t: string) => [...t.matchAll(/\(([^)]+)\)/g)].map((m) => nums(m[1]));
const vectors = (t: string) => [...t.matchAll(/⟨([^⟩]+)⟩/g)].map((m) => nums(m[1]));
function vector(q: Question, t: string, id: string, o: string, key: string) {
  const [a, b] = vectors(t),
    [p, h, c] = pairs(t),
    v = nums(o),
    [x] = v;
  const move = q.pic?.kind === "vector" ? add(q.pic.end, q.pic.start, -1) : undefined;
  const zero = [0, 0];
  function arrow(start: V, end: V, sides?: M) {
    const pic = opic(q, key);
    if (pic.kind !== "vector") throw Error("Missing arrow");
    const [from, to] = pairs(o);
    expect(same(from, pic.start) && same(to, pic.end)).toBe(true);
    if (sides) {
      if (!pic.sides) throw Error("Missing parallelogram");
      if (!equal(pic.sides, sides) && !equal(pic.sides, [sides[1], sides[0]])) return false;
    }
    return same(pic.start, start) && same(pic.end, end);
  }
  if (id === "10.3.1") {
    if (move) return same(v, move);
    if (a) return same(v, add(p, a, t.includes("starts") ? 1 : -1));
    const delta = add(h, p, -1);
    if (c) return same(v, add(c, delta, t.endsWith("head.") ? 1 : -1));
    if (t.includes("horizontal")) return eq(x, delta[0]);
    if (t.includes("vertical")) return eq(x, delta[1]);
    return same(v, delta);
  }
  if (id === "10.3.2" || id === "10.3.8") {
    const sign = id === "10.3.2" ? 1 : -1;
    if (t.startsWith("A path")) return same(add(add(add(p, a), v), b), h);
    if (t.includes("3(v")) return same(add(a, add(v, a, -1), 3), b);
    if (t.endsWith("Find v.")) return same(t.includes("and v - u") ? add(v, a, -1) : add(a, v, sign), b);
    const s = add(a, b, sign);
    if (q.optionPics) return arrow(p, add(p, s));
    if (t.includes("horizontal")) return eq(x, s[0]);
    if (t.includes("vertical")) return eq(x, s[1] + p[1]);
    if (p) return same(v, add(p, t.includes("follow v") ? times(s, -1) : t.includes("u + v + u") ? add(s, a) : s));
    return same(v, s);
  }
  if (id === "10.3.3") {
    if (h) return same(times(add(h, p, -1), x), a);
    if (b) return same(times(a, x), b);
    if (t.endsWith("Find u.")) return same(times(v, number(t.split("u")[0])), a);
    if (q.optionPics) return arrow(zero, times(a, number(t.split("shows ")[1].split("u")[0])));
    if (p) {
      const k = t.includes("horizontal") ? nums(t.split("component ")[1])[0] / a[0] : nums(t.split("k = ")[1])[0];
      return same(v, add(p, a, k));
    }
    return same(v, times(a, nums(t)[0]));
  }
  if (id === "10.3.4") {
    if (t.includes("sum of ⟨")) {
      const z = add([x, a[0]], b);
      return (t.includes("right") ? z[0] > 0 : z[0] < 0) && eq(Math.hypot(...z), nums(t.split("magnitude ")[1])[0]);
    }
    if (t.includes("arrow points")) {
      const magnitude = nums(t.split(" is ")[1])[0],
        factor = t.includes("3v") ? 3 : 1;
      return (t.includes("left") || t.includes("down") ? x < 0 : x > 0) && eq(factor * Math.hypot(x, a[0]), magnitude);
    }
    const u = move ?? (p ? add(h, p, -1) : b ? add(a, b) : t.includes("twice") ? times(a, 2) : a);
    return eq(x, Math.hypot(...u));
  }
  if (id === "10.3.7") {
    let first = a,
      second = b;
    if (t.includes("parallel copy")) second = add(h, p, -1);
    else if (t.includes("diagonal ends")) second = add(p, a, -1);
    else if (t.includes("opposite side")) {
      first = p;
      second = add(h, p, -1);
      expect(same(second, a)).toBe(true);
    } else if (t.includes("endpoints")) {
      first = p;
      second = h;
    } else if (t.includes("opposite of")) second = times(b, -1);
    else if (t.includes("half of")) second = times(b, 0.5);
    return arrow(zero, add(first, second), [first, second]);
  }
  const combined = id === "10.3.6",
    u = p ? add(h, p, -1) : a;
  const factor = t.includes("scaled by")
    ? nums(t.split("scaled by")[1])[0]
    : t.includes("angle of -u")
      ? -1
      : Number(t.match(/angle of (-?\d+)u/)?.[1] ?? 1);
  const final = combined ? add(times(u, factor), p ? a : b) : times(u, factor);
  const length = Math.hypot(...final),
    upper = (Math.acos(final[0] / length) * 180) / Math.PI;
  const angle = Math.round(final[1] < 0 ? 360 - upper : upper) % 360;
  return (
    o.endsWith("°") &&
    eq(v[v.length - 1], angle) &&
    (!combined || (eq(x, length) && o.includes(t.includes(" ft") ? " ft," : " m,")))
  );
}
export function checkT10(q: Question, id: string) {
  const t = clean(q.question);
  return words(q, t, (key) => (id.startsWith("10.3.") ? vector(q, t, id, clean(key), key) : matrix(t, id, clean(key))));
}
