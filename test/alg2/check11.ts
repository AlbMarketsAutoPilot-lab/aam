// Read only the displayed study, scores or interval. No generator dependencies.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { words, eq } from "./kit";

const clean = (s: string) =>
  s
    .replace(/\u00a0/g, " ")
    .replace(/−/g, "-")
    .replace(/(\d),(?=\d{3}\b)/g, "$1");
const numbers = (s: string) => (s.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
type Answer = number | string | ((option: string) => boolean);

function study(t: string, id: string): Answer {
  const [n, total] = numbers(t);
  if (id === "11.1") {
    if (t.includes("anticipates variation"))
      return (o) =>
        /^How many (practice sessions|entries|completed projects|awards) does each member report\?$/.test(o);
    if (t.includes("be recorded")) return t.includes("number of") ? "Discrete count" : "Category";
    if (t.includes("forms the sample")) return `The ${n} respondents`;
    if (t.includes("target population")) return `All ${total} members`;
    if (t.includes("numerical code")) return "A category";
    const [, input, output] = /Researchers use (.+?) to predict (.+?)\./.exec(t)!;
    if (t.includes("explanatory")) return input;
    if (t.includes("the response?")) return output;
    if (t.includes("strong association")) return "The variables are related";
    const field = /third field records (.+?)\./.exec(t)![1];
    return input + " and " + field;
  }
  if (id === "11.2.1") {
    if (t.includes("same chance")) return "Draw names at random from the school roster";
    if (t.includes("applicants")) return "Undercoverage";
    if (t.includes("opt into")) return "Voluntary response";
    if (t.includes("ignore the survey")) return "Nonresponse";
    const [a, b, p, u, v] = numbers(t);
    const average = (share: number) => (share * a + (100 - share) * b) / 100;
    const bias = (share: number) => average(share) - average(p);
    if (t.includes("proportional sample")) return (u * p) / 100;
    if (t.includes("direction of bias")) return bias(u) > 0 ? "Upward" : "Downward";
    if (t.includes("school support")) return average(p);
    if (t.includes("expected sample")) return average(u);
    if (t.includes("Plan P")) {
      const first = Math.abs(bias(u)) < Math.abs(bias(v));
      return (first ? "P" : "Q") + (bias(first ? u : v) > 0 ? " upward" : " downward");
    }
    if (t.includes("absolute bias")) return Math.abs(bias(u));
  }
  if (id === "11.2.2") {
    if (t.includes("treatment factor")) return "Practice plan";
    if (t.includes("the response")) return "Final score";
    if (t.includes("confounder")) return "Prior skill";
    if (t.includes("choose their own")) return "Observational study";
    if (t.includes("isolates")) return "Random assignment and the same test";
    if (t.includes("scorer bias")) return "Hide plan labels from scorers";
    if (t.includes("randomly assigned")) return "Causal effect for participants";
    if (t.includes("random sample")) return "Association for the club";
    if (t.includes("coin flips")) return n / 2;
    if (t.includes("balances both")) return "Match on both and randomize within pairs";
  }
  throw Error(t);
}

function spread(t: string, sample: boolean): Answer {
  const values = numbers(t);
  const [a, b, c, d] = values,
    divisor = a - (sample ? 1 : 0);
  if (t.includes("known deviations sum")) return (-a) ** 2;
  if (t.includes("old mean")) return Math.round((100 * (a - 1) * b) / a) / 100;
  if (t.includes("values are")) {
    const mean = values.reduce((x, y) => x + y, 0) / values.length;
    const squares = values.map((x) => (x - mean) ** 2);
    if (t.includes("first value")) return squares[0];
    return Math.sqrt(squares.reduce((x, y) => x + y, 0) / (values.length - Number(sample)));
  }
  if (t.includes("divisor")) return divisor;
  if (t.includes("larger and by how much")) {
    const gap = b / (a - 1) - b / a;
    return (o) => o.startsWith("Sample by ") && eq(numbers(o)[0], Math.round(gap * 100 + 1e-8) / 100);
  }
  if (t.includes("totaling")) return t.includes("Find the variance") ? b / divisor : Math.sqrt(b / divisor);
  if (t.includes("Add ")) return a;
  if (t.includes("Multiply")) return Math.sqrt(a * b * b);
  if (t.includes("Recover the sum")) return divisor * b * b;
  if (t.includes("remaining deviations")) return Math.sqrt((b + c * c + d * d) / (a - 1));
  if (t.includes("missing value")) {
    const sum = 4 * a - 2 * c,
      squares = 4 * (b + a * a) - 2 * c * c;
    return (sum + Math.sqrt(2 * squares - sum * sum)) / 2;
  }
  throw Error(t);
}

function normal(t: string): Answer {
  const [a, b, c, d, e] = numbers(t);
  if (t.startsWith("A scores")) {
    const order = [...t.matchAll(/([ABC]) scores (\d+) with mean (\d+) and standard deviation (\d+)/g)]
      .map(([, label, x, m, s]) => ({ label, z: (+x - +m) / +s }))
      .sort((x, y) => y.z - x.z);
    return t.includes("highest z?") ? order[0].label : order.map((x) => x.label).join("");
  }
  if (t.startsWith("In one normal")) {
    const sd = (b - a) / (d - c),
      mean = b - d * sd;
    if (t.includes("in order")) return mean + " and " + sd;
    return t.includes("score with") ? mean + e * sd : sd;
  }
  if (t.startsWith("A normal score")) return t.endsWith("the mean.") ? a - b * c : (a - c) / b;
  if (t.startsWith("A score")) return (a - b) / Math.sqrt(c);
  const sd = t.includes("variance") ? Math.sqrt(b) : b;
  if (t.includes("opposite side")) return 2 * a - c;
  if (t.includes("Scores are")) return (c - d) / sd;
  if (t.includes("Add ")) return (d + c - (a + c)) / sd;
  if (t.includes("Multiply")) return (c * d - c * a) / Math.abs(c * sd);
  if (t.includes("second group")) return (e - a) / b - (e - c) / d;
  if (t.includes("Find z for")) return (c - a) / sd;
  if (t.includes("signed distance")) return sd * c;
  if (t.includes("width between")) return sd * (d - c);
  if (t.includes("Find the score")) return a + c * sd;
  throw Error(t);
}

function limits(t: string): Answer {
  const [a, b, c, d] = numbers(t);
  if (t.startsWith("For a random sample")) {
    let size = 1;
    while (a * a * b * b > c * c * size) size++;
    return size;
  }
  if (t.startsWith("A symmetric")) return a + b;
  if (t.startsWith("An estimate")) return 2 * b;
  if (t.startsWith("The sample mean")) return 2 * a - b;
  if (t.startsWith("A confidence")) {
    const half = (b - a) / 2;
    if (t.includes("sample mean")) return (a + b) / 2;
    if (t.includes("sample size")) return (half * Math.sqrt(c)) / d;
    if (t.includes("critical value")) return half / c;
    if (t.includes("margin of error")) return half;
    throw Error(t);
  }
  const error = Math.sqrt((c * c) / a),
    h = d * error;
  if (t.includes("standard error")) return error;
  if (t.includes("lower endpoint")) return b - h;
  if (t.includes("nine times")) return b + (d * c) / Math.sqrt(9 * a);
  if (t.includes("upper endpoint")) return b + h;
  if (t.includes("both endpoints")) return b - h + " to " + (b + h);
  if (t.includes("distance between") || t.includes("value doubles")) return 2 * h;
  if (t.includes("Compute the margin")) return h;
  if (t.includes("four times")) return (c * d) / Math.sqrt(4 * a);
  if (t.includes("Triple")) return (3 * c * d) / Math.sqrt(4 * a);
  if (t.includes("of its current value")) return Math.round(((d * c) / (h / numbers(t)[5])) ** 2);
  throw Error(t);
}

function interpretation(t: string): Answer {
  const [confidence, a, b, fourth, c, d, claim] = numbers(t);
  if (t.includes("being estimated")) return "Population mean";
  if (t.includes("describe?")) return "Long-run coverage";
  if (t.includes("strictly inside")) return (o) => Number(o) > a && Number(o) < b;
  if (t.includes("repetitions")) return (fourth * (100 - confidence)) / 100;
  if (t.includes("change alone")) return "Larger random sample";
  if (t.includes("volunteers")) return "Selection bias";
  const width = b - a,
    second = d - c,
    first = width < second;
  const label = first ? "First" : "Second";
  if (t.includes("estimate is more")) return label;
  if (t.includes("difference between")) return Math.abs(width - second);
  if (t.includes("fits both")) return (o) => Number(o) >= Math.max(a, c) && Number(o) <= Math.min(b, d);
  if (t.includes("For claim")) return label + (claim >= (first ? a : c) && claim <= (first ? b : d) ? ", yes" : ", no");
  throw Error(t);
}

function simulations(t: string): Answer {
  const [total, left, lower, middle, right, upper, threshold] = numbers(t);
  expect(lower).toBe(-upper);
  expect(left + middle + right).toBe(total);
  const extreme = total - middle;
  if (t.includes("hypothesis")) return "No treatment effect";
  if (t.includes("feature")) return "Original group sizes";
  if (t.includes("Count results")) return right;
  if (t.includes("upper-tail")) return right / total;
  if (t.includes("lower-tail")) return left / total;
  if (t.includes("absolute value")) return extreme;
  if (t.includes("two-sided p-value")) return extreme / total;
  if (t.includes("more extreme")) return threshold - extreme;
  if (t.includes("largest combined")) return Math.floor(total * threshold + 1e-9);
  if (t.includes("estimate and decision")) {
    const cutoff = numbers(t).at(-1)!;
    return (o) =>
      eq(numbers(o)[0], extreme / total) && o.endsWith(extreme <= cutoff * total ? " — reject" : " — do not reject");
  }
  throw Error(t);
}

function solve(t: string, id: string): Answer {
  switch (id) {
    case "11.1":
    case "11.2.1":
    case "11.2.2":
      return study(t, id);
    case "11.3.1":
    case "11.3.2":
      return spread(t, id === "11.3.2");
    case "11.4.1":
    case "11.4.2":
      return normal(t);
    case "11.4.3":
    case "11.5":
      return limits(t);
    case "11.4.4":
      return interpretation(t);
    case "11.6.1":
      return simulations(t);
    default:
      throw Error(id);
  }
}

export function checkT11(q: Question, id: string) {
  const t = clean(q.question),
    expected = solve(t, id);
  expect(q.optionPics).toBeUndefined();
  const opts = [q.answer, ...q.wrong.map((w) => w.option)].map(clean);
  expect(new Set(opts).size, t).toBe(4);
  return words(q, t, (option) => {
    const o = clean(option);
    if (typeof expected === "function") return expected(o);
    if (typeof expected === "string") return expected === o;
    return Number.isFinite(Number(o)) && eq(Number(o), expected);
  });
}
