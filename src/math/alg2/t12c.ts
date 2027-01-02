import { frac, num, pick, task, type Skill } from "./prob12";
import { P } from "./shared";

const mean: Skill = (r, l, j) => {
  const a = pick(r, 3, 8),
    b = pick(r, 12, 19),
    c = pick(r, 23, 37),
    p = pick(r, 2, 5),
    q = pick(r, 6, 9),
    s = 20 - p - q;
  const low = j === 3 || j === 7 ? -a : a,
    sum = low * p + b * q + c * s;
  if (j < 2) {
    const x = a * p + b * (20 - p);
    return task(r, l)(
      j === 0
        ? `X is ${a} with probability ${p}/20 and ${b} otherwise. Find E(X).`
        : `A variable takes ${a} on ${p} of 20 equal outcomes and ${b} on the others. Find its expected total over five plays.`,
      x,
      j ? 4 : 20,
      `Weight ${a} by ${p} and ${b} by ${20 - p}. Divide the sum ${x} by 20${j ? " and multiply by five" : ""}.`,
      [
        [b * p + a * (20 - p), "That swaps the weights."],
        [10 * (a + b), "That assumes equal chances."],
        [a * p, "That drops the larger value."],
        [b * (20 - p), "That omits the smaller contribution."],
        [20 * b, "That always takes the high outcome."],
      ],
      "score",
    );
  }
  const factors = [1, 1, 1, 1, 1, 1, 3, 2, 1, 1],
    bonus = pick(r, 2, 8),
    f = factors[j],
    add = j === 5 || j === 7 ? bonus : 0;
  const prompt = `X takes ${num(low)}, ${b} and ${j === 9 ? "an unknown high value" : c} with probabilities ${frac(p, 20)}, ${j === 4 ? "an unknown share" : frac(q, 20)} and ${frac(s, 20)}, respectively. `;
  if (j === 9)
    return task(r, l)(
      prompt + `The mean is ${frac(sum, 20)}. Find the high value.`,
      c * s,
      s,
      `Scale the mean to ${sum} over 20 outcomes. Remove contributions ${a * p} and ${b * q}. Divide the remaining ${c * s} by ${s}.`,
      [
        [sum, "That leaves in both known values."],
        [sum - a * p, "That omits the middle subtraction."],
        [sum - b * q, "That omits the low subtraction."],
        [c * s * s, "That stops before dividing."],
        [c * s, "That divides by all outcomes.", 20],
      ],
      "score",
    );
  const end = [
    "",
    "",
    "Find E(X).",
    "Find the mean with the loss included.",
    "Find E(X) after filling the gap.",
    `Find E(X + ${bonus}).`,
    "Find E(3X).",
    `Find E(2X + ${bonus}).`,
    "Find the mean given that X is above its lowest value.",
  ][j];
  const t = j === 8 ? sum - a * p : sum,
    d = j === 8 ? 20 - p : 20;
  const result = t * f + add * d;
  return task(r, l)(
    prompt + end,
    result,
    d,
    `${j === 8 ? "Drop the lowest group and keep " + d + " outcomes. " : ""}The retained weights out of ${d} are ${j === 8 ? "" : p + ", "}${q} and ${s}. Multiply by the matching values and divide the sum ${t} by ${d}.${f > 1 ? " Multiply by " + f + "." : ""}${add ? " Add " + bonus + " once." : ""}`,
    [
      [sum, "That uses the original mean.", 20],
      [t * f, "That leaves out the added constant."],
      [t + add * d, "That omits the multiplier."],
      [t * f + add, "That adds the bonus to just one outcome."],
      [c * s * f + add * d, "That retains only the highest contribution."],
      [(t - b * q) * f + add * d, "That omits the middle value."],
      [(t - c * s) * f + add * d, "That omits the highest term."],
      [t, "That divides by all 20 outcomes.", 20],
      [(t + 2 * a * p) * f + add * d, "That changes the loss to a gain."],
    ].filter((_, i) => i !== 8 || low < 0) as [number, string, number?][],
    "score",
  );
};

const game: Skill = (r, l, j) => {
  const a = pick(r, 3, 8),
    b = pick(r, 11, 19),
    p = pick(r, 2, 5),
    q = pick(r, 6, 10),
    fee = pick(r, 2, 7);
  const total = p * a + q * b;
  if (j === 9) {
    const m = pick(r, 3, 7),
      k = pick(r, 2, 4);
    const cost = k + m;
    return task(r, l)(
      `A game costs ${cost} points. Everyone earns ${k} back. Half the players reach a final round where one in ${a} wins a bonus. What bonus makes the game fair?`,
      2 * a * m,
      1,
      `The bonus must average ${m} after the guaranteed return. Only one in ${2 * a} earns it, so multiply ${m} by ${2 * a}.`,
      [
        [m * a, "That ignores the qualifying round."],
        [cost * 2 * a, "That ignores the guaranteed return."],
        [m * 2, "That assumes every finalist wins."],
        [m, "That assumes everyone wins."],
      ],
      "score",
    );
  }
  const two = j >= 2,
    base = two ? total : p * a;
  const charge = [0, fee, 0, fee, 0, fee, fee, fee, fee][j],
    plays = j === 5 ? 4 : 1;
  const prompt = `A wheel has 20 equal sectors. ${p} award ${a} points${two ? " and " + q + " award " + b + " points" : ""}. The rest award zero. ${charge ? "Entry costs " + fee + " points per play. " : ""}`;
  const end = [
    "Find the mean prize.",
    "Find the mean net score.",
    "Find the expected reward.",
    "Find the expected net change.",
    "What entry cost makes the game fair?",
    "Find the expected net total for four plays.",
    "How much must the mean prize increase to break even?",
    "What is the mean net score given a nonzero prize?",
    "Double every prize but keep the entry cost. Find the mean net score.",
  ][j];
  const d = j === 7 ? p + q : 20,
    f = j === 8 ? 2 : 1;
  const net = f * base - charge * d;
  if (j === 6) {
    if (net >= 0) return;
    return task(r, l)(
      prompt + end,
      -net,
      d,
      `The mean reward is ${frac(base, 20)}. Subtract that from the entry cost of ${fee} to find the shortfall.`,
      [
        [charge * d, "That assumes the current reward is zero."],
        [base, "That gives the current reward."],
        [charge * d - a * p, "That ignores the larger award."],
        [charge * d - b * q, "That ignores the smaller award."],
        [charge * d + base, "That adds the expected reward to the cost."],
      ],
      "count",
    );
  }
  const times = plays;
  return task(r, l)(
    prompt + end,
    net * times,
    d,
    `${j === 7 ? "Restrict the wheel to the " + d + " winning sectors. " : ""}The prizes sum to ${base} across ${d} eligible sectors. ${f === 2 ? "Double the prizes. " : ""}Divide by ${d}. ${charge ? "Subtract " + charge + " per play. " : ""}${j === 4 ? "A fair cost equals the mean prize." : j === 5 ? "Multiply by four." : ""}`,
    [
      [base * times, "That uses the original gross reward without adjusting for costs or bonuses."],
      [net, "That gives the signed single-play net."],
      [(f * base - charge) * times, "That subtracts entry just once across the sectors."],
      [(f * base + charge * d) * times, "That adds the fee."],
      [(f * a * p - charge * d) * times, "That omits the larger prize."],
      [(f * a * d - charge * d) * times, "That assumes every sector gives the first prize."],
      [(f * a - charge * d) * times, "That counts just one sector with the first prize."],
      [(f * base - 20 * charge) * times, "That keeps all sectors.", 20],
      [f * base * times, "That divides gross prizes only among winners.", p + (two ? q : 0)],
      [p * a * times, "That treats the first prize as equally likely with zero.", 2 * p],
    ].filter((_, i) => i !== 9 || !two) as [number, string, number?][],
    "score",
  );
};

const compare: Skill = (r, l, j) => {
  const a = pick(r, 3, 7),
    b = pick(r, 11, 16),
    u = pick(r, 13, 24),
    v = pick(r, 6, 12),
    f = pick(r, 2, 5),
    g = pick(r, 1, 4);
  const fee = j >= 3 ? f : 0,
    cost = j >= 3 ? g : 0;
  const A = a * u - 20 * fee,
    B = b * v - 20 * cost;
  const prompt = `Game A pays ${j === 9 ? "an unknown prize" : u} with probability ${frac(a, 20)}. Game B pays ${v} with probability ${frac(b, 20)}. Other payouts are zero. ${fee ? "Entry costs are " + fee + " for A and " + cost + " for B. " : ""}`;
  if (j === 9) {
    const target = B + 20 * fee,
      cut = Math.floor(target / a) + 1;
    if (cut < 3 || target % a) return;
    return task(r, l)(
      prompt + "What is the smallest whole prize for A that gives a strictly higher expected net score than B?",
      cut,
      1,
      `B averages ${frac(B, 20)} net. A must earn more than ${frac(target, 20)} before its cost. Dividing by ${frac(a, 20)} gives a tie at ${cut - 1}. Go one higher.`,
      [
        [cut - 1, "That only ties B."],
        [Math.floor((b * v) / a) + 1, "That ignores both fees."],
        [Math.floor(B / a) + 1, "That forgets the cost of A."],
        [Math.floor((target + 20 * cost) / a) + 1, "That ignores the cost of B."],
        [Math.floor(target / 20) + 1, "That assumes a certain win."],
      ],
      "count",
    );
  }
  const why = `Weight each prize by its chance${fee ? " and subtract its fee" : ""}. A averages ${frac(A, 20)} and B averages ${frac(B, 20)}.`;
  if (j === 0 || j === 3 || j === 6) {
    const labels = ["Game A", "Game B", "Equal chances", "Neither can win"];
    const index = j === 0 ? 1 : A > B ? 0 : A < B ? 1 : 2;
    if (j !== 0) labels.splice(2, 2, "Equal means", "Neither can earn a positive net score");
    if (j !== 0 && A < 0 && B < 0) return;
    return P(
      r,
      l,
      prompt +
        [
          "Which has the higher probability of a positive payout?",
          "Which has the higher expected net score?",
          "Which has the higher expected total net score over six plays each?",
        ][j / 3],
      labels[index],
      labels.map((o, i) => [
        o,
        [
          "A offers the larger prize, but check its frequency.",
          "B pays more often, but check its average.",
          "Equality requires matching values.",
          j === 0 ? "Both have winning outcomes." : "Both prizes exceed their fees.",
        ][i],
      ]),
      j === 0
        ? `Compare ${a} with ${b} winning chances out of 20.`
        : why + (j === 6 ? " Multiplying both by six preserves the comparison." : ""),
    );
  }
  const x = [0, Math.max(A, B), A - B, 0, B - A, Math.abs(A - B), 0, 2 * A - B, A + B][j];
  const end = [
    "",
    "What is the higher expected payout?",
    "Find the mean of A minus the mean of B.",
    "",
    "Find B’s net mean minus A’s.",
    "How far apart are the net means?",
    "",
    "Find the expected net difference for two plays of A minus one of B.",
    "Find the expected net total for one play of each.",
  ][j];
  return task(r, l)(
    prompt + end,
    x,
    20,
    why +
      " " +
      [
        "",
        "Keep the greater mean.",
        "Subtract B from A.",
        "",
        "Subtract A from B.",
        "Take the absolute difference.",
        "",
        "Double A before subtracting B.",
        "Add both net means.",
      ][j],
    [
      [A, "That gives A alone."],
      [B, "That gives B alone."],
      [A + B, "That combines the means."],
      [A - B, "That subtracts B from one A."],
      [B - A, "That subtracts A from B."],
      [2 * A, "That uses two plays of A only."],
      [20 * (u - v), "That compares prizes without weighting."],
    ],
    j === 5 ? "count" : "score",
  );
};

const decision: Skill = (r, l, j) => {
  const a = pick(r, 3, 8),
    b = pick(r, 11, 16),
    x = pick(r, 21, 35),
    y = pick(r, 9, 18);
  const A = a * x,
    B = b * y;
  const prompt = `Plan A scores ${x} on ${a} of 20 equally likely paths. Plan B scores ${y} on ${b} of 20. All other paths score zero. `;
  if (j < 6) {
    const goal = [
      `Which plan is more likely to reach ${y}?`,
      `Which plan is more likely to reach ${y + 1}?`,
      "Which plan has less risk of a zero?",
      "Which plan has the higher mean?",
      `Which plan maximizes the mean if a score of at least ${x} must be possible?`,
      `Which plan maximizes the mean if the chance of zero cannot exceed half?`,
    ][j];
    const opts = ["Plan A", "Plan B", "Both tie", "Neither qualifies"];
    const idx = [1, 0, 1, A > B ? 0 : A < B ? 1 : 2, 0, 1][j];
    const why = [
      `Both prizes reach ${y}. Compare ${a} and ${b} winning paths.`,
      `Only ${x} clears ${y}.`,
      `Compare ${20 - a} zero paths for A with ${20 - b} for B.`,
      `The weighted means are ${frac(A, 20)} and ${frac(B, 20)}.`,
      `B stops at ${y}, below ${x}. Only A qualifies.`,
      `A has ${20 - a} zero paths and B has ${20 - b}. At most ten are allowed.`,
    ][j];
    return P(
      r,
      l,
      prompt + goal,
      opts[idx],
      opts.map((o, i) => [
        o,
        [
          "A has the bigger prize. Check the stated goal.",
          "B wins more often. Check the stated goal.",
          "A tie requires equal performance under the rule.",
          "At least one plan meets the goal.",
        ][i],
      ]),
      why,
    );
  }
  const h = pick(r, 3, 8),
    k = pick(r, 3, 7),
    m = a * h,
    n = b * k;
  if (m >= n) return;
  const story = `A reaches a final with chance ${a}/20 and then succeeds with chance ${h}/10. B reaches it with chance ${b}/20 and then succeeds with chance ${k}/10. Success scores ${x} for A or ${y} for B. All other paths score zero. `;
  if (j === 9) {
    const limit = r() < 0.5 ? pick(r, 5, m) : pick(r, m + 1, n + 8);
    const opts = ["Plan A", "Plan B", "Both tie", "Neither qualifies"];
    const idx = n < limit ? 3 : m < limit ? 1 : m * x === n * y ? 2 : m * x > n * y ? 0 : 1;
    return P(
      r,
      l,
      story + `Success must have probability at least ${limit}/200. Which eligible plan maximizes expected score?`,
      opts[idx],
      opts.map((o, i) => [
        o,
        [
          m < limit ? "A misses the cutoff." : "The larger reward alone cannot decide the mean.",
          n < limit ? "B misses the cutoff." : "A higher success rate alone cannot decide the mean.",
          "A tie needs two eligible plans with equal means.",
          "Check whether either success rate meets the minimum.",
        ][i],
      ]),
      `Multiply along each path. Compare ${m} and ${n} with ${limit} out of 200. Keep only qualifying plans, then compare their means. A averages ${frac(m * x, 200)} and B averages ${frac(n * y, 200)}.`,
    );
  }
  const end = [
    "How much higher is B’s success probability than A’s?",
    "Find the expected score for A.",
    "Find the higher expected score.",
  ][j - 6];
  const v = [n - m, m * x, Math.max(m * x, n * y)][j - 6];
  return task(r, l)(
    story + end,
    v,
    200,
    `Multiply the two stage probabilities for each plan. A succeeds on ${m} and B on ${n} out of 200 paths. ${j === 6 ? "Subtract the smaller count from the larger." : "Weight the scores to get " + frac(m * x, 200) + " and " + frac(n * y, 200) + ". " + (j === 7 ? "Use A." : "Take the larger mean.")}`,
    j === 6
      ? [
          [n, "That gives B alone."],
          [m, "That gives A alone."],
          [m + n, "That adds both success rates."],
          [(b - a) * 10, "That compares qualification alone."],
          [(k - h) * 20, "That compares only the finals."],
        ]
      : [
          [m * x, "That selects A."],
          [n * y, "That selects B."],
          [10 * a * x, "That awards A for reaching the final."],
          [10 * b * y, "That awards B for reaching the final."],
          [20 * h * x, "That assumes A reaches every final."],
          [m * x + n * y, "That adds both expected scores."],
        ],
    j === 6 ? "chance" : "score",
  );
};
export const third = { "12.5.1": mean, "12.5.2": game, "12.5.3": compare, "12.6": decision };
