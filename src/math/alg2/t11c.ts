import { ask, fmt, pick, type Skill } from "./stats11";

const intervals =
  (margin: boolean): Skill =>
  (r, l, j) => {
    const q = ask(r, l),
      m = pick(r, 95, 165),
      root = pick(r, 5, 13),
      n = root * root,
      e = !margin && j === 6 ? 3 * pick(r, 1, 3) : pick(r, 3, 9),
      s = root * e,
      c = pick(r, 2, 3),
      h = c * e;
    const info = `A random sample of ${n} from a normal population has mean ${m}. The known population standard deviation is ${s}. Use critical value ${c}. `;
    const rule = `Divide ${s} by the square root of ${n} to get standard error ${e}. Multiply by ${c} for margin ${h}. The endpoints are ${m - h} and ${m + h}.`;
    const bounds = `A confidence interval for a population mean runs from ${m - h} to ${m + h}. `;
    const midpoint = `The midpoint is ${m} and half the width is ${h}.`;
    if (margin) {
      switch (j) {
        case 0:
          return q(
            bounds + "Find the margin of error.",
            h,
            midpoint,
            [2 * h, "That is the full width."],
            [m, "That is the center."],
            [m + h, "That is the upper bound."],
          );
        case 1:
          return q(
            `An estimate of ${m} has margin ${h}. Find the interval width.`,
            2 * h,
            `Each side contributes ${h}. Double it.`,
            [h, "Include both sides."],
            [m + h, "That is an endpoint."],
            [m - h, "That is a lower limit."],
          );
        case 2:
          return q(
            `A symmetric interval has lower endpoint ${m - h} and margin ${h}. Recover the estimate.`,
            m,
            midpoint + " Add the margin to the lower endpoint.",
            [m - 2 * h, "Move toward the center."],
            [m + h, "That reaches the upper bound."],
            [h, "The margin measures distance."],
          );
        case 3:
          return q(
            info + "Compute the margin of error.",
            h,
            rule,
            [e, "That skips the critical multiplier."],
            [c * s, "Account for sample size."],
            [2 * h, "That is full width."],
          );
        case 4:
          return q(
            bounds + `The standard error is ${e}. Recover the critical value.`,
            c,
            midpoint + ` Divide ${h} by ${e}.`,
            [2 * c, "Halve the width first."],
            [h, "Divide by standard error."],
            [h * e, "That multiplies instead of dividing."],
          );
        case 5:
          return q(
            info + "What margin results if the critical value doubles?",
            2 * h,
            rule + " Double the original margin.",
            [h, "That keeps the original multiplier."],
            [h / 2, "Increasing confidence widens the interval."],
            [4 * h, "The critical value enters linearly."],
          );
        case 6:
          return q(
            info + "What margin results with four times as many observations?",
            h / 2,
            rule + " The square root doubles, halving the margin.",
            [h / 4, "Use the square root of four."],
            [2 * h, "The sample size enters the denominator."],
            [h, "The standard error changes."],
          );
        case 7:
          return q(
            info + "Triple the critical value and quadruple the sample size. Find the new margin.",
            1.5 * h,
            rule + " Multiply by three and divide by two.",
            [3 * h, "That ignores sample growth."],
            [h / 2, "That ignores the new critical value."],
            [0.75 * h, "Take the square root of the size factor."],
          );
        case 8: {
          const factor = pick(r, 3, 7);
          return q(
            info + `How many total observations would reduce the margin to 1/${factor} of its current value?`,
            factor ** 2 * n,
            rule + ` Multiply the square root of the count by ${factor}. Multiply the count by ${factor ** 2}.`,
            [factor * n, "That scales the count without squaring the factor."],
            [(factor ** 2 - 1) * n, "That counts only added observations."],
            [2 * factor * n, "Square the factor instead of doubling it."],
          );
        }
        default: {
          const target = c * e + 1,
            size = Math.ceil(((c * s) / target) ** 2);
          if (size * target * target === (c * s) ** 2) return;
          return q(
            `For a random sample from a normal population with known standard deviation ${s}, use critical value ${c}. Find the smallest sample size for margin at most ${target}.`,
            size,
            `Multiply ${c} by ${s}, then divide by ${target}. The square root of the count must reach this ratio. Square the ratio and round upward to ${size}.`,
            [size - 1, "Rounding down leaves too much error."],
            [Math.ceil((c * s) / target), "Square the ratio before rounding."],
            [Math.ceil((s / target) ** 2), "Include the critical value."],
          );
        }
      }
    }
    if (j === 0)
      return q(
        info + "Find the standard error.",
        e,
        rule,
        [s, "That describes individual spread."],
        [h, "That includes a critical multiplier."],
        [root, "That is the divisor."],
      );
    if (j === 1 || j === 2)
      return q(
        info + (j === 1 ? "Find the lower endpoint." : "Find the upper endpoint."),
        m + (j === 1 ? -h : h),
        rule,
        [m + (j === 1 ? h : -h), "That is the opposite bound."],
        [m, "That is the center."],
        [m + (j === 1 ? -e : e), "Use the critical multiplier."],
      );
    if (j === 3)
      return q(
        info + "Find both endpoints in increasing order.",
        `${m - h} to ${m + h}`,
        rule,
        [`${m - e} to ${m + e}`, "That uses one standard error."],
        [`${m - 2 * h} to ${m + 2 * h}`, "That doubles each distance."],
        [`${m} to ${m + 2 * h}`, "Center the interval on the sample mean."],
      );
    if (j === 4)
      return q(
        info + "Compute the distance between endpoints.",
        2 * h,
        rule + " Subtract the lower endpoint from the upper.",
        [h, "That covers one side."],
        [2 * e, "Apply the critical value."],
        [m, "That is the midpoint."],
      );
    if (j === 5)
      return q(
        bounds + "Find the sample mean.",
        m,
        midpoint,
        [h, "That is the margin."],
        [2 * h, "That is the width."],
        [2 * m, "Divide the endpoint sum by two."],
      );
    if (j === 6)
      return q(
        info + "With nine times the sample size and the same mean, find the new upper endpoint.",
        m + h / 3,
        rule + " Divide the margin by three and add to the mean.",
        [m + h, "The sample grew."],
        [m - h / 3, "That gives the lower endpoint."],
        [m + 3 * h, "Larger samples narrow the interval."],
      );
    if (j === 7)
      return q(
        bounds + `The critical value is ${c}. Find the standard error.`,
        e,
        midpoint + ` Divide the margin by ${c}.`,
        [2 * e, "Halve the width first."],
        [h, "Remove the multiplier."],
        [h * c, "That applies the factor twice."],
      );
    if (j === 8)
      return q(
        `The sample mean is ${m}. The upper confidence limit is ${m + h}. Find the lower limit.`,
        m - h,
        midpoint + " Reflect the upper endpoint about the mean.",
        [h, "That is the distance."],
        [m - 2 * h, "Subtract one margin."],
        [m + h, "That is the given upper bound."],
      );
    return q(
      bounds +
        `The sample size is ${n} and the critical value is ${c}. Recover the known population standard deviation.`,
      s,
      midpoint + ` Divide the margin by ${c} and multiply by ${root}, the square root of the sample size.`,
      [e, "That gives standard error."],
      [h * root, "Remove the critical multiplier."],
      [e * n, "Use the square root of sample size."],
    );
  };

const interpret: Skill = (r, l, j) => {
  const q = ask(r, l),
    m = pick(r, 80, 190),
    d = pick(r, 6, 15),
    a = m - d,
    b = m + d;
  const s = `A 95% confidence interval for a population mean runs from ${a} to ${b}. `;
  if (j === 0)
    return q(
      s + "What is being estimated?",
      "Population mean",
      "The sample estimates the unknown population average.",
      ["Sample mean", "The sample mean is already known."],
      ["Individual score", "A mean summarizes a group."],
      ["Population size", "These endpoints concern an average."],
    );
  if (j === 1)
    return q(
      s + "What does 95% describe?",
      "Long-run coverage",
      "About 95% of intervals from repeated random samples capture the fixed mean.",
      ["Share of scores inside", "Individual values can fall outside."],
      ["Chance the fixed mean moves", "The population mean stays fixed."],
      ["Share of people sampled", "Confidence does not specify sample fraction."],
    );
  if (j === 2)
    return q(
      s + "Which proposed mean lies strictly inside?",
      m + 1,
      `Compare each proposal with both ${a} and ${b}.`,
      [a - 1, "That falls below the lower bound."],
      [b + 1, "That exceeds the upper bound."],
      [a, "The endpoint is not strictly inside."],
    );
  const runs = 20 * pick(r, 6, 45);
  if (j === 3)
    return q(
      s + `In ${runs} repetitions, about how many intervals miss the mean?`,
      runs / 20,
      `The share that misses is 5%. Take 5% of ${runs}.`,
      [(runs * 19) / 20, "Those cover the mean."],
      [5, "That counts misses per hundred."],
      [95, "That is a percentage."],
    );
  if (j === 4)
    return q(
      s + "Which change alone typically increases precision?",
      "Larger random sample",
      "With the same spread and confidence, more observations reduce standard error.",
      ["Higher confidence", "This widens the interval."],
      ["Larger population spread", "This increases uncertainty."],
      ["Higher sample mean", "Moving the center leaves width unchanged."],
    );
  if (j === 5)
    return q(
      s + "Only volunteers responded. What remains a concern?",
      "Selection bias",
      "Volunteer preferences can shift the center even with a narrow interval.",
      ["Certain coverage", "No sample guarantees coverage."],
      ["Zero sampling error", "Responses can vary."],
      ["A changing population mean by definition", "Changing the sample need not change the population."],
    );
  const half = pick(r, 2, 5),
    shift = pick(r, 1, 3),
    center = m + shift;
  const wideFirst = r() < 0.5;
  const pairs = wideFirst
    ? [
        [a, b],
        [center - half, center + half],
      ]
    : [
        [center - half, center + half],
        [a, b],
      ];
  const [[lo, hi], [low, high]] = pairs;
  const both = `A 95% confidence interval for a population mean runs from ${lo} to ${hi}. Another 95% interval for the same mean runs from ${low} to ${high}. `;
  const narrow = wideFirst ? "Second" : "First",
    wide = wideFirst ? "First" : "Second";
  const why = `Widths are ${hi - lo} and ${high - low}. Narrower bounds indicate greater precision, without guaranteeing accuracy.`;
  if (j === 6)
    return q(
      both + "Which estimate is more precise?",
      narrow,
      why,
      [wide, "That interval is wider."],
      ["Equally precise", "Confidence levels alone do not determine precision."],
      ["Neither can be compared", "Both widths are available."],
    );
  if (j === 7)
    return q(
      both + "Find the absolute difference between the widths.",
      2 * (d - half),
      why,
      [d - half, "That compares half widths."],
      [shift, "That compares centers."],
      [2 * (d + half), "Subtract widths."],
    );
  if (j === 8)
    return q(
      both + "Which proposed mean fits both intervals?",
      center,
      why + ` Both contain ${center}.`,
      [a, "That falls below the narrower interval."],
      [b + 1, "That exceeds both upper limits."],
      [a - 1, "That misses both intervals."],
    );
  const t = r() < 0.5 ? m : center + half + 1;
  const fits = Math.abs(t - center) <= half;
  return q(
    both + `For claim ${t}, which interval is more precise and does it contain the claim?`,
    narrow + (fits ? ", yes" : ", no"),
    why + ` Compare ${t} with ${center - half} and ${center + half}.`,
    [narrow + (fits ? ", no" : ", yes"), "Check the narrower endpoints."],
    [wide + ", yes", "That interval is wider."],
    [wide + ", no", "That estimate is less precise."],
  );
};

const simulation: Skill = (r, l, j) => {
  const q = ask(r, l),
    cut = pick(r, 3, 12),
    left = pick(r, 2, 17),
    right = pick(r, 2, 17),
    mid = 400 - left - right;
  const stem = `In a randomized experiment, 400 shuffles of the treatment labels give ${left} differences at or below −${cut}, ${mid} strictly between the cutoffs and ${right} at or above ${cut}. `;
  const both = left + right,
    p = both / 400;
  const why = `Count both tails including ties. That gives ${both} out of 400, or ${fmt(p)}.`;
  if (j === 0)
    return q(
      stem + "What hypothesis does reassignment model?",
      "No treatment effect",
      "Shuffling labels breaks any systematic treatment link.",
      ["A positive effect", "The shuffle assumes no advantage."],
      ["A negative effect", "Neither direction is favored."],
      ["Identical individual scores", "Outcomes may still vary."],
    );
  if (j === 1)
    return q(
      stem + "Which feature must stay fixed in each shuffle?",
      "Original group sizes",
      "Reproduce the assignment design while shuffling labels.",
      ["Individual treatment labels", "Shuffling can change individual labels."],
      ["Observed mean difference", "The statistic must vary."],
      ["Tail counts", "Tail totals emerge after repetition."],
    );
  if (j === 2)
    return q(
      stem + `Count results at least as large as ${cut}.`,
      right,
      "Use only the upper tail, including ties.",
      [left, "That is the lower tail."],
      [both, "This comparison is one-sided."],
      [mid, "Those are central results."],
    );
  if (j === 3 || j === 4) {
    const upper = j === 3,
      tail = upper ? right : left;
    return q(
      stem +
        (upper ? `Estimate the upper-tail probability at ${cut}.` : `Estimate the lower-tail probability at −${cut}.`),
      tail / 400,
      `Divide the requested tail count ${tail} by all 400 shuffles.`,
      [both / 400, "That includes both tails."],
      [mid / 400, "Those are central outcomes."],
      [tail / 100, "Use all 400 shuffles."],
    );
  }
  if (j === 5)
    return q(
      stem + `How many differences have absolute value at least ${cut}?`,
      both,
      why,
      [left, "Include the upper tail."],
      [right, "Include the lower tail."],
      [mid, "Those lie inside the cutoffs."],
    );
  if (j === 6)
    return q(
      stem + `Estimate the two-sided p-value for observed difference ${cut}.`,
      p,
      why,
      [left / 400, "Include positive extremes."],
      [right / 400, "Include negative extremes."],
      [mid / 400, "Exclude central outcomes."],
    );
  if (j === 7)
    return q(
      stem + "How many more extreme results would bring the two-tail count to 40, keeping 400 total?",
      40 - both,
      why + " Subtract that count from 40.",
      [40 - left, "That ignores the upper tail."],
      [40 - right, "That ignores the lower tail."],
      [40, "Some already qualify."],
    );
  if (j === 8) {
    const limit = pick(r, 8, 40);
    return q(
      stem + `What is the largest combined tail count that still qualifies under the rule p ≤ ${fmt(limit / 400)}?`,
      limit,
      `Multiply 400 by ${fmt(limit / 400)}. Equality qualifies.`,
      [limit - 1, "Include equality."],
      [Math.floor(limit / 2), "The threshold applies to both tails combined."],
      [limit + 1, "That crosses the threshold."],
    );
  }
  const decision = (x: number) => fmt(x) + (x <= 0.05 ? " — reject" : " — do not reject");
  return q(
    stem +
      `For observed difference ${cut}, use a two-sided test. Reject no effect when p ≤ 0.05. Choose the estimate and decision.`,
    decision(p),
    why + " Compare with 0.05.",
    [decision(left / 400), "That counts only negative extremes."],
    [decision(mid / 400), "That counts the middle."],
    [
      fmt(right / 400) + " — do not reject",
      "That omits the lower tail and reverses the rule for the resulting estimate.",
    ],
  );
};
export const inference = {
  "11.4.3": intervals(false),
  "11.4.4": interpret,
  "11.5": intervals(true),
  "11.6.1": simulation,
};
