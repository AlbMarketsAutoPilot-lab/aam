import { ask, fmt, pick, type Skill } from "./stats11";
import { inference } from "./t11c";

const spread =
  (sample: boolean): Skill =>
  (r, l, j) => {
    const q = ask(r, l),
      m = pick(r, 36, 84),
      d = pick(r, 3, 12),
      n = pick(r, 6, 35),
      k = n - Number(sample),
      v = d * d,
      ss = k * v;
    const name = sample ? "sample" : "population",
      data = sample ? [m - d, m, m + d] : [m - d, m + d, m + d, m - d];
    const list = `The ${name} values are ${data.join(", ")}. `;
    const summary = `A ${name} of ${n} has squared deviations from its mean totaling ${fmt(ss)}. `;
    const rule = `Divide ${fmt(ss)} by ${k}${sample ? " because one degree of freedom is lost when estimating the mean" : ""}. The variance is ${v} and its square root is ${d}.`;
    const factor = pick(r, 2, 5),
      shift = pick(r, 13, 30);
    if (sample && j === 1) {
      const tail = pick(r, 2, 31);
      return q(
        `In a sample, the known deviations sum to ${tail}. One deviation is missing. Find its squared contribution.`,
        tail * tail,
        `All deviations sum to zero, so the missing one is ${fmt(-tail)}. Square it to obtain ${tail * tail}.`,
        [-tail, "That is the signed deviation."],
        [tail, "Square the magnitude."],
        [-tail * tail, "A square cannot be negative."],
      );
    }
    if (sample && j === 6) {
      return q(
        `A sample of ${n} has variance ${v}. Add one observation equal to the old mean. Find the new variance to the nearest hundredth.`,
        Math.round((k * v * 100) / n) / 100,
        `The mean stays fixed and the new squared deviation is zero. The old sum of squares is ${fmt(ss)}. The divisor rises to ${n}. Divide before rounding.`,
        [v, "The divisor changed even though the sum did not."],
        [v + 1, "Adding a value does not add one to variance."],
        [Math.round((ss * 100) / (n + 1)) / 100, "Use one less than the new count."],
      );
    }
    switch (j) {
      case 0:
        return q(
          `A ${name} has ${n} observations. What divisor gives its variance?`,
          k,
          `Use ${sample ? "the count minus one" : "the full count"}, giving ${k}.`,
          [sample ? n : n - 1, "That uses the other variance rule."],
          [n + 1, "Adding one invents an observation."],
          [2 * n, "Squaring deviations does not double the count."],
        );
      case 1:
        return q(
          list + "Find the squared deviation of the first value.",
          v,
          `The mean is ${m}. The first value lies ${d} below it. Squaring gives ${v}.`,
          [d, "That is the distance before squaring."],
          [-d, "That is the signed deviation."],
          [2 * d, "That is the range."],
        );
      case 2:
        return q(
          summary + "Find the variance.",
          v,
          rule,
          [ss, "That skips division."],
          [d, "That gives standard deviation."],
          [k, "That is the divisor."],
        );
      case 3:
        return q(
          summary + "Find the standard deviation.",
          d,
          rule,
          [v, "Take the square root of the variance."],
          [ss, "That is the undivided total."],
          [k, "That is the divisor."],
        );
      case 4:
        return q(
          list + "Compute the standard deviation.",
          d,
          `The mean is ${m}. Each nonzero deviation has magnitude ${d}. Divide the sum of squares by ${data.length - Number(sample)} to get ${v}, then take its square root.`,
          [v, "That stops at variance."],
          [2 * d, "That uses the range."],
          [m, "That measures center."],
        );
      case 5:
        return q(
          `A ${name} has standard deviation ${d}. Add ${shift} to each entry. Find the new standard deviation.`,
          d,
          `The mean also rises by ${shift}. Every distance from it stays the same.`,
          [d + shift, "You shifted the spread along with the center."],
          [shift, "That is the shift."],
          [v, "That is the variance."],
        );
      case 6:
        return q(
          `A ${name} has variance ${v}. Multiply every entry by ${factor}, then subtract ${shift}. Find the new standard deviation.`,
          d * factor,
          `The square root of ${v} is ${d}. Scale distances by ${factor}. The subtraction leaves distances unchanged.`,
          [d, "That ignores scaling."],
          [v * factor, "Start with the square root."],
          [d * factor + shift, "Translation cannot increase spread."],
        );
      case 7:
        return q(
          `A ${name} of ${n} has standard deviation ${d}. Recover the sum of squared deviations.`,
          ss,
          `Square ${d} and multiply by the divisor ${k}.`,
          [v, "That gives only variance."],
          [k * d, "Square the spread first."],
          [v * (sample ? n : n - 1), "That switches variance conventions."],
        );
      case 8: {
        const other = k + (sample ? 1 : -1);
        return q(
          summary +
            `Treat the same data as a ${sample ? "population" : "sample"}. Which variance is larger and by how much? Round the difference to hundredths.`,
          "Sample by " + fmt(Math.round((ss * 100) / (n * (n - 1))) / 100),
          `Divide ${fmt(ss)} by ${k} and by ${other}. Subtract the population variance from the sample variance before rounding. The smaller divisor gives the larger result.`,
          ["Population by " + fmt(Math.round((ss * 100) / (n * (n - 1))) / 100), "A larger divisor reduces variance."],
          ["Sample by " + v, "That reports one variance instead of a difference."],
          ["Population by " + v, "That uses one variance and reverses the comparison."],
        );
      }
      default:
        if (sample) {
          const missing = pick(r, 1, d - 1);
          return q(
            `For a sample of ${n}, all but two squared deviations total ${fmt(ss - 2 * missing ** 2)}. The remaining deviations are ${fmt(-missing)} and ${missing}. Find the sample standard deviation.`,
            d,
            `Each missing term contributes ${missing ** 2}. ${rule}`,
            [v, "You stopped at variance."],
            [2 * missing, "That is the gap between the remaining deviations."],
            [ss, "Divide the completed sum and take its square root."],
          );
        }
        // Two known deviations of -d and two unknown ones of d ± gap.
        const gap = pick(r, 1, d - 1),
          variance = v + (gap * gap) / 2;
        return q(
          `Four population values have mean ${m} and variance ${variance}. Two equal ${m - d}. The other two lie above the mean. Find the larger missing value.`,
          m + d + gap,
          `The positive deviations sum to ${2 * d}. Subtract the two known squares from four times the variance to get ${2 * (v + gap * gap)}. Twice this remaining sum of squares minus the squared sum gives ${4 * gap * gap}. The deviations differ by ${2 * gap}. Half the sum plus half the difference gives ${d + gap}. Add this to ${m}.`,
          [m + 2 * d, "That gives one value the entire missing deviation."],
          [m + d - gap, "That selects the smaller missing value."],
          [m + d, "That assumes equal missing deviations."],
        );
    }
  };

const normal =
  (inverse: boolean): Skill =>
  (r, l, j) => {
    const q = ask(r, l),
      m = pick(r, 60, 100),
      s = 2 * pick(r, 3, 8),
      z = (pick(r, j === 4 ? 3 : 2, 6) / 2) * (j % 2 ? -1 : 1),
      x = m + s * z;
    const start = `A normal distribution has mean ${m} and standard deviation ${s}. `;
    const why = `The signed distance is ${fmt(x - m)}. Dividing by ${s} gives z = ${fmt(z)}. Reverse this by adding ${fmt(s * z)} to ${m}.`;
    if (!inverse) {
      if (j < 2)
        return q(
          start + `Find z for ${x}.`,
          z,
          why,
          [-z, "That reverses the subtraction."],
          [x - m, "Divide the distance by the spread."],
          [z * s * s, "That multiplies by the spread."],
        );
      if (j === 2)
        return q(
          start + `Which score is as far from the mean as ${x} on the opposite side?`,
          2 * m - x,
          why + " Reverse the signed distance and add it to the mean.",
          [x - m, "That is the raw distance."],
          [x, "Move to the opposite side."],
          [m, "The center has zero distance."],
        );
      if (j === 3)
        return q(
          `A score of ${x} comes from a normal distribution with mean ${m} and variance ${s * s}. Find z.`,
          z,
          `Take the square root of the variance. ${why}`,
          [-z, "Keep the sign of the deviation."],
          [x - m, "That skips standardization."],
          [s, "That is the standard deviation."],
        );
      if (j === 4)
        return q(
          start + `Scores are ${x} and ${m - s}. Find the difference between their z-values, first minus second.`,
          z + 1,
          why + " The second score has z = −1. Subtracting it adds one.",
          [z, "That uses the first score alone."],
          [z - 1, "Subtract the negative score."],
          [x - m + s, "That is the raw gap."],
        );
      if (j === 5)
        return q(
          start + `Add ${s + 3} to every score including ${x}. Find its new z-value.`,
          z,
          why + " A common shift cancels.",
          [z + s + 3, "You shifted a standardized score."],
          [-z, "The score remains below the mean."],
          [x - m, "Divide by the spread."],
        );
      if (j === 6)
        return q(
          start + `Multiply every score by −2. Find the new z-value of the transformed ${x}.`,
          -z,
          why + " Reflection flips the sign and the scale factor cancels.",
          [z, "That ignores reflection."],
          [-2 * z, "Spread doubles too."],
          [2 * z, "That scales z and misses reflection."],
        );
      if (j === 7)
        return q(
          start +
            `A second group has mean ${m - s} and standard deviation ${s / 2}. For score ${x}, find the first z minus the second z.`,
          z - (x - m + s) / (s / 2),
          why + ` The second signed distance is ${fmt(x - m + s)}. Divide by ${s / 2}, then subtract that result.`,
          [z, "That uses the first group alone."],
          [-z, "Changing signs ignores the new center."],
          [s, "That compares means only."],
        );
      const ranks = ["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"],
        order = ranks[pick(r, 0, 5)];
      const offset = pick(r, -3, 0);
      const rows = ["A", "B", "C"].map((label, i) => {
        const center = m + 7 * i,
          scale = s + 2 * i,
          score = center + (offset + 2 - order.indexOf(label)) * scale;
        return `${label} scores ${score} with mean ${center} and standard deviation ${scale}`;
      });
      const task = j === 8 ? "Which score has the highest z?" : "Rank the three scores by z from highest to lowest.";
      const reason = `Subtract each mean and divide by its own spread. ${order[0]} has z = ${fmt(offset + 2)}, ${order[1]} has z = ${fmt(offset + 1)} and ${order[2]} has z = ${fmt(offset)}.`;
      return j === 8
        ? q(
            rows.join(". ") + ". " + task,
            order[0],
            reason,
            [order[1], "That is the middle standardized score."],
            [order[2], "That is the lowest standardized score."],
            ["Tie", "The standardized distances differ."],
          )
        : q(
            rows.join(". ") + ". " + task,
            order,
            reason,
            [order.split("").reverse().join(""), "That ranks upward."],
            [order[1] + order[0] + order[2], "That swaps the top two."],
            [order[0] + order[2] + order[1], "That swaps the bottom two."],
          );
    }
    const given = `A normal score of ${x} has z = ${fmt(z)}. `;
    if (j < 2)
      return q(
        start + `Find the score for z = ${fmt(z)}.`,
        x,
        why,
        [m - s * z, "That reflects the score."],
        [s * z, "Add back the mean."],
        [m + z, "Scale z before adding."],
      );
    if (j === 2)
      return q(
        start + `For z = ${z}, find the signed distance from the mean.`,
        s * z,
        why,
        [x, "That is the full score."],
        [z, "That is standardized."],
        [-s * z, "That reverses direction."],
      );
    if (j === 3)
      return q(
        given + `The standard deviation is ${s}. Find the mean.`,
        m,
        why,
        [x + s * z, "Subtract the signed distance."],
        [x - z, "Scale z first."],
        [s * z, "That is a deviation."],
      );
    if (j === 4)
      return q(
        given + `The mean is ${m}. Find the standard deviation.`,
        s,
        why,
        [x - m, "Divide by z."],
        [(x - m) * z, "Divide instead of multiplying."],
        [s * s, "That is variance."],
      );
    if (j === 5)
      return q(
        `A normal distribution has mean ${m} and variance ${s * s}. Find the score with z = ${fmt(z)}.`,
        x,
        `The spread is ${s}. ${why}`,
        [m + s * s * z, "Use standard deviation instead of variance."],
        [m - s * z, "That flips direction."],
        [m + z, "Scale the distance."],
      );
    if (j === 6)
      return q(
        start + `Find the width between z = ${fmt(-z)} and z = ${z}.`,
        2 * s * z,
        why + " Double the distance for both sides.",
        [s * z, "That covers one side."],
        [2 * z, "Scale the standardized width."],
        [x, "That is the upper endpoint."],
      );
    const y = m + 4 * s;
    const pair = `In one normal distribution, scores ${x} and ${y} have z-values ${fmt(z)} and 4 respectively. `;
    const rule = `Divide the score gap ${y - x} by the z gap ${4 - z} to get spread ${s}. Subtract four spreads from ${y} to get mean ${m}.`;
    if (j === 7)
      return q(
        pair + "Find the standard deviation.",
        s,
        rule,
        [y - x, "That is the raw gap."],
        [4 - z, "That is the standardized gap."],
        [m, "That is the center."],
      );
    if (j === 8)
      return q(
        pair + "Find the score with z = −1.",
        m - s,
        rule + " Subtract one spread.",
        [m + s, "That uses positive one."],
        [m, "That uses zero."],
        [y - s, "Start at the mean."],
      );
    return q(
      pair + "Find the mean and standard deviation, in order.",
      m + " and " + s,
      rule,
      [s + " and " + m, "The order is reversed."],
      [y + " and " + s, "The upper observation is above the mean."],
      [m + " and " + (y - x), "Divide the raw gap by the standardized gap."],
    );
  };
export const second = {
  "11.3.1": spread(false),
  "11.3.2": spread(true),
  "11.4.1": normal(false),
  "11.4.2": normal(true),
  ...inference,
};
