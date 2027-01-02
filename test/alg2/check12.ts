// Solve from the player-facing text and drawings. No exercise maker dependencies.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { eq, words } from "./kit";

const clean = (s: string) =>
  s
    .replace(/\u00a0/g, " ")
    .replace(/−/g, "-")
    .replace(/(\d),(?=\d{3}\b)/g, "$1");
const nums = (s: string) =>
  Array.from(clean(s).matchAll(/-?\d+(?:\/\d+)?%?/g), ([v]) => {
    const [a, b = "1"] = v.replace("%", "").split("/");
    return Number(a) / Number(b) / (v.endsWith("%") ? 100 : 1);
  });
type Result = number | string | number[] | ((s: string) => boolean);

function table(q: Question, t: string) {
  const p = q.pic;
  if (p?.kind !== "tway") throw Error(t);
  expect(p.rows).toEqual(["East", "West", "Total"]);
  expect(p.cols).toEqual(["Art", "Music", "Total"]);
  const v = p.v.map((row) => row.map(Number));
  // Fill any row or column with a single missing value.
  for (let pass = 0; pass < 4; pass++) {
    for (const line of [
      ...v.map((_, i) => [
        [i, 0],
        [i, 1],
        [i, 2],
      ]),
      ...v.map((_, i) => [
        [0, i],
        [1, i],
        [2, i],
      ]),
    ]) {
      const [a, b, c] = line.map(([i, j]) => v[i][j]);
      line.forEach(([i, j], k) => {
        if (Number.isNaN(v[i][j])) v[i][j] = [c - b, c - a, a + b][k];
      });
    }
  }
  const [[a, b, e], [c, d, w], [u, m, n]] = v;
  expect([a + b, c + d, a + c, b + d, e + w, u + m]).toEqual([e, w, u, m, n, n]);
  if (t.includes("exceeds")) return a / e - c / w;
  const key = /P\((.+?)\)/.exec(t)![1];
  return (
    {
      "art given East": a / e,
      "East given art": a / u,
      "music given West": d / w,
      "West given music": d / m,
      "music given East": b / e,
      "West given art": c / u,
    } as Record<string, number>
  )[key];
}

function events(q: Question, t: string, id: string): Result {
  const [a, b, c, d] = nums(t);
  switch (id) {
    case "12.1.1": {
      const both = t.includes("join neither") ? b + c + d - a : d;
      const cells = [b - both, c - both, both, a - b - c + both];
      const names: Record<string, number[]> = {
        "the art club": [0, 2],
        "the music club": [1, 2],
        "both clubs": [2],
        "art but not music": [0],
        "at least one club": [0, 1, 2],
        "neither club": [3],
        "exactly one club": [0, 1],
        "music but not art": [1],
        "both clubs or neither": [2, 3],
      };
      return names[t.split("student joins ")[1].slice(0, -1)].reduce((s, i) => s + cells[i], 0) / a;
    }
    case "12.1.2": {
      if (t.includes("second draw")) {
        const replace = /Return|put it back| with replacement/.test(t);
        const k = t.includes("chance of gold") ? b : a;
        return (o) =>
          o.startsWith(replace ? "Independent," : "Dependent,") &&
          eq(nums(o)[0], replace ? k / (a + b) : (k - 1) / (a + b - 1));
      }
      if (t.includes("overlap count")) {
        return (
          (eq(d / a, ((b / a) * c) / a) ? "Independent" : "Dependent") +
          (d === 0 ? " and disjoint" : " and overlapping")
        );
      }
      if (t.includes("equally likely")) {
        const x = t.includes("A fails") ? a - b : b,
          y = t.includes("B fails") ? a - c : c;
        return d * a === x * y
          ? "Independent"
          : d * a > x * y
            ? "Dependent, more overlap"
            : "Dependent, less overlap";
      }
      return (t.includes("not A") ? 1 - a : a) * (t.includes("not B") ? 1 - b : b);
    }
    case "12.1.3": {
      const rep = t.includes(" with replacement"),
        size = t.includes("Draw three") ? 3 : 2;
      const target = t.split("probability of ")[1].slice(0, -1);
      let sum = 0;
      function draw(s: string, x: number, y: number, p: number) {
        if (s.length === size) {
          const red = s.split("R").length - 1;
          const ok: Record<string, boolean> = {
            "two red": s === "RR",
            "red then blue": s === "RB",
            "at least one red": red > 0,
            "blue then red": s === "BR",
            "one of each color": red === 1,
            "red, blue, red in order": s === "RBR",
            "all red": red === size,
            "exactly two red": red === 2,
          };
          if (ok[target]) sum += p;
          return;
        }
        draw(s + "R", x - Number(!rep), y, (p * x) / (x + y));
        draw(s + "B", x, y - Number(!rep), (p * y) / (x + y));
      }
      draw("", a, b, 1);
      return sum;
    }
    case "12.2.1": {
      const z = t.includes("only A")
        ? b - d
        : t.includes("at least one")
          ? b + c - d
          : t.includes("Also, P")
            ? b * d
            : d;
      const lookup: Record<string, number> = {
        "B given A": z / b,
        "A given B": z / c,
        "not B given A": 1 - z / b,
        "A and B": z / a,
        "B given not A": (c - z) / (a - b),
        "A given not B": (b - z) / (a - c),
        "not A given B": 1 - z / c,
        "not B given not A": (a - b - c + z) / (a - b),
      };
      return lookup[t.split("Find P(")[1].slice(0, -2)];
    }
    case "12.2.2": {
      if (t.includes("Are A")) {
        let rate = t.includes("P(A and") ? c / a : c;
        if (t.includes("not B")) rate = 1 - rate;
        return eq(rate, b) ? "Independent" : rate > b ? "Dependent, higher" : "Dependent, lower";
      }
      if (t.includes("Find P(not B)")) return 1 - b;
      if (t.includes("Find P(A and B)")) return a * (1 - b);
      if (t.includes("P(A and not B)")) return 1 - b / a;
      return t.includes("P(A and B)") ? b / a : b;
    }
    case "12.2.3":
      return table(q, t);
    default:
      throw Error(id);
  }
}

// Pascal recurrence counts subsets independently of the factorial formulas.
function ways(n: number, k: number): number {
  if (k === 0) return 1;
  if (n < k || k < 0) return 0;
  return ways(n - 1, k - 1) + ways(n - 1, k);
}
const order = (n: number, k: number): number => (k === 0 ? 1 : n * order(n - 1, k - 1));
function counting(t: string, id: string) {
  const [a, b, c, d] = nums(t);
  if (id === "12.3.1") {
    if (t.includes("some colors")) return b / a;
    if (t.includes("badge")) return a * b;
    if (t.includes("menu")) return a * b * c;
    if (t.includes("either order")) return a * b * 2;
    if (t.includes("covers")) return b * c + (a - b) * d;
    if (t.includes("frames")) return (a * b - 1) * c;
    let count = 0;
    for (let i = 0; i < a; i++)
      for (let j = 0; j < a; j++)
        for (let k = 0; k < a; k++) {
          if (t.includes("starred") && Math.min(i, j, k) >= b) continue;
          if (t.includes("different") && new Set([i, j, k]).size < 3) continue;
          if (t.includes("Adjacent") && (i === j || j === k)) continue;
          count++;
        }
    return count;
  }
  if (id === "12.3.2") {
    if (t.includes("books")) return order(a, a);
    if (t.includes("runners")) return order(a, 2);
    if (t.includes("pairs")) return ways(a, 2);
    if (t.includes("playlist")) return order(b, a);
    if (t.includes("Alex first")) return order(b - 1, a - 1);
    if (t.includes("at least one")) return 2 * ways(b - 2, a - 1) + ways(b - 2, a - 2);
    if (t.includes("exclude")) return ways(b - 2, a);
    if (t.includes("include Alex")) return ways(b - 1, a - 1);
    if (t.includes("captain")) return b * (b - 1) * ways(b - 2, a - 2);
    return ways(b, a);
  }
  if (id !== "12.3.3") throw Error(id);
  // Sequential sampling without replacement, summing ordered paths.
  function path(i: number, r: number): number {
    if (i === a) {
      const match: Record<string, boolean> = {
        "both red": r === 2,
        "both blue": r === 0,
        "one of each": r === 1,
        "all red": r === a,
        "exactly one red": r === 1,
        "exactly two red": r === 2,
        "at most one red": r <= 1,
        "at least two red": r >= 2,
        "both colors present": r > 0 && r < a,
        "more than one red but at least one blue": r > 1 && r < a,
      };
      return Number(match[t.split("probability of ")[1].slice(0, -1)]);
    }
    const p = (b - r) / (b + c - i);
    return p * path(i + 1, r + 1) + (1 - p) * path(i + 1, r);
  }
  return path(0, 0);
}

function binomial(t: string) {
  const [n, p, k] = nums(t);
  // Build successive distributions by appending success or failure.
  let v = [1];
  for (let i = 0; i < n; i++) {
    const prev = v;
    v = Array.from({ length: i + 2 }, (_, h) => (prev[h] ?? 0) * (1 - p) + (prev[h - 1] ?? 0) * p);
  }
  const target = t.split("probability of ")[1].slice(0, -1);
  return v.reduce((s, w, i) => {
    const keep: Record<string, boolean> = {
      "no successes": i === 0,
      "all successes": i === n,
      "exactly one success": i === 1,
      ["exactly " + k + " successes"]: i === k,
      "exactly one failure": i === n - 1,
      "at least one success": i > 0,
      "at most one success": i < 2,
      ["more than " + k + " successes"]: i > k,
      "at least two successes": i >= 2,
      "at least two successes and at least two failures": i >= 2 && n - i >= 2,
    };
    return s + (keep[target] ? w : 0);
  }, 0);
}
function distribution(q: Question, t: string, id: string): Result {
  if (id === "12.4.3") return binomial(t);
  if (t.startsWith("The graph")) {
    const p = q.pic;
    if (p?.kind !== "bars") throw Error(t);
    expect(p.labels).toEqual(["0", "1", "2"]);
    expect(p.vals.reduce((s, x) => s + x, 0)).toBe(20);
    const [a, b, c] = p.vals;
    return (t.includes("even") ? a + c : t.includes("≥") ? b + c : c) / 20;
  }
  const facts = t.slice(t.indexOf(". ") + 2).split(/\. (?:Write|Which|What) /)[0];
  const [a, b, c, d, e, f] = nums(facts);
  let v: number[];
  if (id === "12.4.2") {
    let x: number, y: number;
    if (facts.includes("fraction")) {
      x = a + b;
      y = (20 - x) * c;
    } else if (facts.includes("star")) {
      x = a + b;
      y = c;
    } else if (facts.includes("crowns")) {
      x = 20 - a - b;
      y = b;
    } else if (facts.includes("doubles")) {
      x = a;
      y = 20 - a - b;
    } else if (facts.includes("below two")) {
      x = b;
      y = a - b;
    } else if (facts.includes("at least one")) {
      x = 20 - a;
      y = a - b;
    } else if (facts.includes("Even")) {
      x = b;
      y = 20 - a;
    } else if (facts.includes("score two,")) {
      x = b;
      y = c;
    } else {
      x = a;
      y = b;
    }
    v = [x / 20, y / 20, 1 - (x + y) / 20];
  } else if (facts.includes("respective")) v = [a, b, c];
  else if (facts.includes("pool")) v = [e, f, d].map((x) => x / (d + e + f));
  else if (facts.includes("Among")) v = [b / a, 1 - (b + c) / a, c / a];
  else if (facts.includes("times as likely")) {
    const middle = (1 - b) / (1 + c);
    v = [b, middle, middle * c];
  } else if (facts.includes("ratio")) v = [((1 - b) * c) / (c + d), b, ((1 - b) * d) / (c + d)];
  else if (facts.includes("≥")) v = [1 - b, b + d - 1, 1 - d];
  else if (facts.includes("≤")) v = [d, b - d, 1 - b];
  else if (facts.includes(">")) v = [1 - b, b - d, d];
  else if (facts.startsWith("P(X = 2)")) v = [1 - b - d, d, b];
  else v = [b, d, 1 - b - d];
  if (t.includes("goes under")) return v[nums(t).at(-1)!];
  return v;
}

function expectation(t: string, id: string): number | string {
  const [a, b, c, d, e, f, g, h] = nums(t);
  if (id === "12.5.1") {
    if (t.startsWith("X is")) return c + (a - c) * b;
    if (t.startsWith("A variable")) return (5 * (a * b + d * (c - b))) / c;
    if (t.includes("unknown high")) return (f - a * c - b * d) / e;
    if (t.includes("unknown share")) return a * d + b * (1 - d - e) + c * e;
    if (t.includes("above")) return (b * e + c * f) / (e + f);
    const mean = a * d + b * e + c * f;
    if (t.includes("E(3X)")) return 3 * mean;
    if (t.includes("E(2X")) return 2 * mean + h;
    if (t.includes("E(X +")) return mean + g;
    return mean;
  }
  if (id === "12.5.2") {
    if (t.includes("bonus")) return (a - b) * 2 * c;
    const two = t.includes(" and "),
      fee = t.includes("Entry costs") ? (two ? f : d) : 0;
    const gross = (b * c + (two ? d * e : 0)) / (t.includes("given") ? b + d : a);
    const net = gross * (t.includes("Double") ? 2 : 1) - fee;
    return t.includes("four plays") ? 4 * net : t.includes("increase") ? -net : net;
  }
  if (id === "12.5.3") {
    if (t.includes("unknown prize")) {
      let prize = 0;
      while (prize * a - d <= b * c - e + 1e-10) prize++;
      return prize;
    }
    const x = a * b - (e ?? 0),
      y = c * d - (f ?? 0);
    if (t.includes("higher probability")) return b > d ? "Game A" : b < d ? "Game B" : "Equal chances";
    if (t.includes("Which has")) return eq(x, y) ? "Equal means" : x > y ? "Game A" : "Game B";
    if (t.includes("higher expected payout")) return Math.max(x, y);
    if (t.includes("mean of A minus")) return x - y;
    if (t.includes("B’s net mean")) return y - x;
    if (t.includes("far apart")) return Math.abs(x - y);
    if (t.includes("two plays")) return 2 * x - y;
    return x + y;
  }
  if (id !== "12.6") throw Error(id);
  const best = (x: number, y: number) =>
    x < 0 && y < 0 ? "Neither qualifies" : eq(x, y) ? "Both tie" : x > y ? "Plan A" : "Plan B";
  if (t.startsWith("Plan")) {
    const p = b / c,
      r = e / f;
    if (t.includes("likely to reach")) return best(a >= g ? p : 0, d >= g ? r : 0);
    if (t.includes("less risk")) return best(p, r);
    const ok = (score: number, chance: number) =>
      t.includes("half") ? chance >= 0.5 : t.includes("must be possible") ? score >= g : true;
    return best(ok(a, p) ? a * p : -1, ok(d, r) ? d * r : -1);
  }
  const x = a * b,
    y = c * d;
  if (t.includes("How much higher")) return y - x;
  if (t.includes("for A.")) return x * e;
  if (t.includes("higher expected")) return Math.max(x * e, y * f);
  return best(x + 1e-10 >= g ? x * e : -1, y + 1e-10 >= g ? y * f : -1);
}

export function checkT12(q: Question, id: string) {
  const t = clean(q.question);
  const result = /^12\.[12]\./.test(id)
    ? events(q, t, id)
    : id.startsWith("12.3.")
      ? counting(t, id)
      : id.startsWith("12.4.")
        ? distribution(q, t, id)
        : expectation(t, id);
  const options = [q.answer, ...q.wrong.map((w) => w.option)];
  expect(new Set(options).size, t).toBe(4);
  const images = q.optionPics;
  if (id === "12.4.4" && Array.isArray(result))
    expect(Object.keys(images ?? {}).sort()).toEqual([...options].sort());
  else expect(images).toBeUndefined();
  const seen = new Set<string>();
  return words(q, t, (raw) => {
    const o = clean(raw);
    if (typeof result === "function") return result(o);
    if (typeof result === "string") return o === result;
    let values = nums(o);
    if (images) {
      const p = images[raw];
      if (p.kind !== "bars") throw Error(o);
      expect(p.labels).toEqual(["0", "1", "2"]);
      expect([p.max, p.by, !!p.across, p.ask]).toEqual([20, 4, false, undefined]);
      expect(p.vals).toEqual(values);
      expect(p.vals.reduce((s, x) => s + x, 0)).toBe(20);
      values = p.vals.map((v) => v / 20);
    }
    const expected = Array.isArray(result) ? result : [result];
    expect(values.length, t).toBe(expected.length);
    const key = values.map((x) => x.toFixed(10)).join("|");
    expect(seen.has(key), o).toBe(false);
    seen.add(key);
    return values.every((v, i) => eq(v, expected[i]));
  });
}
