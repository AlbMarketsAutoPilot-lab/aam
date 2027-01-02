import { ask, pick, type Skill } from "./stats11";

const clubs = [
  "chess",
  "drama",
  "art",
  "robotics",
  "coding",
  "music",
  "science",
  "debate",
  "book",
  "math",
  "film",
  "dance",
];
export const first = {
  "11.1": (r, l, j) => {
    const q = ask(r, l),
      club = clubs[pick(r, 0, 11)],
      n = pick(r, 24, 85),
      total = n + pick(r, 30, 90);
    const group = `The ${club} club surveys ${n} of its ${total} members. `;
    const count = ["practice sessions", "entries", "completed projects", "awards"][pick(r, 0, 3)];
    const tag = ["team color", "preferred activity", "group name", "favorite game"][pick(r, 0, 3)];
    const sample = `The ${n} respondents`,
      population = `All ${total} members`;
    switch (j) {
      case 0:
        return q(
          group + "Which question anticipates variation across members?",
          `How many ${count} does each member report?`,
          "Individual counts can differ across the club.",
          ["How many members responded?", "That is one known sample size."],
          ["What is the club name?", "One name describes the entire club."],
          ["How many members belong?", "That asks for a single total."],
        );
      case 1:
      case 2: {
        const numeric = j === 1,
          v = numeric ? count : tag;
        return q(
          group + `How should the ${numeric ? "number of " : ""}${v} for each person be recorded?`,
          numeric ? "Discrete count" : "Category",
          numeric ? `The number of ${v} takes whole values.` : `A ${v} labels a group.`,
          [
            numeric ? "Category" : "Discrete count",
            numeric ? "A count has numerical meaning." : "Labels do not count objects.",
          ],
          [
            "Continuous measurement",
            numeric ? "Counts cannot vary continuously." : "There is no numerical scale here.",
          ],
          ["Sample size", `The sample size is ${n}, shared by the study.`],
        );
      }
      case 3:
      case 4:
        return q(
          group +
            (j === 3 ? "Who forms the sample?" : "Who is the target population for a claim about the entire club?"),
          j === 3 ? sample : population,
          `The ${n} respondents represent all ${total} members.`,
          [j === 3 ? population : sample, "That swaps the observed group and the target group."],
          [`The ${total - n} members outside the sample`, "Those members supplied no data."],
          ["Everyone at school", "The study covers only the club."],
        );
      case 5:
        return q(
          group + `Each ${tag} gets a numerical code. What does the code represent?`,
          "A category",
          `The code names a ${tag}. Relabeling preserves group membership.`,
          ["A count", "The code does not tally items."],
          ["A rank", "No ordering was assigned."],
          ["A measurement", "Differences between codes have no scale."],
        );
      default: {
        const x = "the number of " + count,
          y = "the test score",
          flip = r() < 0.5,
          a = flip ? y : x,
          b = flip ? x : y;
        const stem = group + `Researchers use ${a} to predict ${b}. `;
        if (j < 8)
          return q(
            stem + (j === 6 ? "Which variable is explanatory?" : "Which variable is the response?"),
            j === 6 ? a : b,
            `The predictor is ${a}. The outcome is ${b}.`,
            [j === 6 ? b : a, "That reverses the direction of prediction."],
            [tag, "This label is outside the prediction."],
            ["Club size", "Membership is fixed across records."],
          );
        if (j === 8)
          return q(
            stem + "Which conclusion follows from a strong association alone?",
            "The variables are related",
            "Prediction describes an association. Other factors may affect both variables.",
            [`${a} causes ${b}`, "Prediction alone cannot establish cause."],
            [`${b} causes ${a}`, "Reversing the relationship cannot prove cause."],
            ["Every prediction is exact", "Strong relationships can have exceptions."],
          );
        return q(
          stem + `A third field records ${tag}. Which pair gives the predictor and the categorical field, in order?`,
          a + " and " + tag,
          `Use ${a} as input. The ${tag} is a label, while ${b} is the numerical response.`,
          [b + " and " + tag, "That starts with the outcome."],
          [a + " and " + b, "The outcome is numerical."],
          [tag + " and " + a, "Those roles are reversed."],
        );
      }
    }
  },
  "11.2.1": (r, l, j) => {
    const q = ask(r, l),
      club = clubs[pick(r, 0, 11)],
      n = pick(r, 21, 89);
    const start = `A school wants to estimate support for the proposed ${club} club. `;
    const random = "Draw names at random from the school roster";
    if (j === 0)
      return q(
        start + `Which plan gives every student the same chance of joining a sample of ${n}?`,
        random,
        "A uniform draw includes every student on the complete roster.",
        ["Ask only club applicants", "Applicants already show interest."],
        ["Ask the first arrivals", "Arrival order may favor some groups."],
        ["Post an open poll", "Volunteers choose themselves."],
      );
    if (j <= 3) {
      const methods = [
        "",
        `Only the ${n} applicants can take part.`,
        `Students opt into a public poll with ${n} responses.`,
        `Of a random sample, ${n} ignore the survey.`,
      ];
      const labels = ["Undercoverage", "Voluntary response", "Nonresponse"];
      const reasons = [
        `Only ${n} applicants have a chance to enter.`,
        `The ${n} respondents select themselves.`,
        `The ${n} missing replies come from selected students.`,
      ];
      return q(
        start + methods[j] + " What sampling problem is illustrated?",
        labels[j - 1],
        reasons[j - 1],
        ...labels.flatMap((v, i): [string, string][] =>
          i === j - 1
            ? []
            : [
                [
                  v,
                  [
                    "Undercoverage excludes people before selection.",
                    "Voluntary response allows people to select themselves.",
                    "Nonresponse requires selected people to omit a reply.",
                  ][i],
                ],
              ],
        ),
        ["Leading wording", "No survey wording is given."],
      );
    }
    const high = pick(r, 65, 94),
      low = pick(r, 10, 38),
      share = pick(r, 3, 7) * 10,
      over = r() < 0.5;
    const mix = `The school has two groups. Group A has ${high}% support and group B has ${low}%. Group A makes up ${share}% of students. Sample randomly within each group. `;
    const pct = (p: number) => low + ((high - low) * p) / 100;
    const m = share + (over ? 10 : -10);
    if (j === 4)
      return q(
        start + mix + `A sample has ${m}% from A. Predict the direction of bias.`,
        over ? "Upward" : "Downward",
        `A has higher support. Its share changes from ${share}% to ${m}%.`,
        [over ? "Downward" : "Upward", "That reverses the effect of group A."],
        ["No bias", "The shares differ and support differs."],
        ["Unknown direction", "Both rates and shares are given."],
      );
    const seats = 10 * pick(r, 10, 19);
    if (j === 5)
      return q(
        start + mix + `How many of ${seats} places should A receive in a proportional sample?`,
        (share * seats) / 100,
        `Take ${share}% of ${seats} to preserve group A’s share.`,
        [(seats * (100 - share)) / 100, "That allocates places to B."],
        [high, "That uses support within A."],
        [seats / 2, "Equal groups may differ from proportional groups."],
      );
    const p = j === 6 ? share : m,
      mean = pct(p);
    const why = `Weight A by ${p}% and B by ${100 - p}%. Their contributions sum to ${mean.toFixed(2)} percent.`;
    if (j <= 7)
      return q(
        start +
          mix +
          (j === 6
            ? "Find school support as a percent."
            : `A sample has ${m}% from A. Find expected sample support as a percent.`),
        mean,
        why,
        [pct(50), "That gives both groups equal weight."],
        [pct(100 - p), "That swaps the weights."],
        [high, "That ignores B."],
        [low, "That ignores A."],
      );
    if (j === 8)
      return q(
        start + mix + `A sample has ${m}% from A. Find the absolute bias in percentage points.`,
        Math.abs(mean - pct(share)),
        why + ` School support is ${pct(share).toFixed(2)} percent. Take the absolute difference.`,
        [high - low, "That compares the two groups directly."],
        [10, "That is the change in representation."],
        [mean, "That is the sample estimate."],
      );
    const close = share + (over ? 10 : -10),
      far = share + (over ? -20 : 20);
    const useP = r() < 0.5,
      a = useP ? close : far,
      b = useP ? far : close;
    const best = useP ? "P" : "Q",
      other = useP ? "Q" : "P",
      direction = over ? " upward" : " downward",
      reverse = over ? " downward" : " upward";
    return q(
      start +
        mix +
        `Plan P draws ${a}% of its sample from A and plan Q draws ${b}% of its sample from A. Which plan has less absolute bias and in which direction?`,
      best + direction,
      `School support is ${pct(share).toFixed(2)}%. P predicts ${pct(a).toFixed(2)}% and Q predicts ${pct(b).toFixed(2)}%. Compare distances from school support.`,
      [best + reverse, "That reverses the effect of high support in A."],
      [other + reverse, "The other plan misses the target share by twice as much."],
      [other + direction, "That plan is farther away and its direction is reversed."],
    );
  },
  "11.2.2": (r, l, j) => {
    const q = ask(r, l),
      n = 2 * pick(r, 18, 96),
      club = clubs[pick(r, 0, 11)];
    const s = `The ${club} club compares two practice plans with ${n} members. `;
    const labels = ["Practice plan", "Final score", "Prior skill", "Club size"];
    if (j <= 2) {
      const roles = ["the treatment factor", "the response", "a possible preexisting confounder"];
      return q(
        s + `The club measures final scores. Experienced members favor one plan. Identify ${roles[j]}.`,
        labels[j],
        [
          "The plan is the condition under comparison.",
          "Final scores measure the result.",
          "Experience may influence both plan choice and score.",
        ][j],
        ...labels.flatMap((v, i): [string, string][] =>
          i === j
            ? []
            : [
                [
                  v,
                  [
                    "The plan is the treatment.",
                    "Scores are outcomes.",
                    "Prior skill predates treatment.",
                    "Size is fixed for this club.",
                  ][i],
                ],
              ],
        ),
      );
    }
    if (j === 3)
      return q(
        s + "Members choose their own plan. What kind of study is this?",
        "Observational study",
        "Researchers record choices without assigning a plan.",
        ["Randomized experiment", "Nobody assigns plans by chance."],
        ["Matched experiment", "There is no pairing or assignment."],
        ["Simulation", "The study tracks real members."],
      );
    if (j === 4)
      return q(
        s + "Which comparison isolates the plan effect?",
        "Random assignment and the same test",
        "Chance assignment reduces systematic differences. A common test keeps scoring comparable.",
        ["Random assignment and different tests", "Test difficulty could change results."],
        ["Self-selection and the same test", "Plan preferences may reflect ability."],
        ["Sorting by skill into separate plans", "Skill would vary with treatment."],
      );
    if (j === 5)
      return q(
        s + "Which step reduces scorer bias?",
        "Hide plan labels from scorers",
        "Scorers cannot favor a known plan if labels are concealed.",
        ["Hide scores from members", "Scorers still know the plan."],
        ["Recruit more volunteers", "Size cannot remove scoring preferences."],
        ["Use a different scorer for each plan", "Scorer differences may mimic treatment effects."],
      );
    if (j <= 7) {
      const random = j === 6;
      return q(
        s +
          (random ? "Members volunteer and are randomly assigned." : "A random sample of members chooses plans.") +
          " Which inference does the design support with strong evidence?",
        random ? "Causal effect for participants" : "Association for the club",
        random
          ? "Assignment supports causation. Volunteers may differ from others."
          : "Random sampling supports generalization. Choice allows confounding.",
        [
          random ? "Association for all students" : "Causal effect for participants",
          random ? "Volunteers cannot represent the whole school." : "There was no random assignment.",
        ],
        ["Causal effect for the whole school", "The school was never sampled."],
        ["No association can be studied", "Both plan and outcome are observed."],
      );
    }
    if (j === 8)
      return q(
        s + "Pair members by starting score. How many independent coin flips assign opposite plans within each pair?",
        n / 2,
        `Each pair needs one flip. Divide ${n} by two.`,
        [n, "That assigns individuals independently."],
        [2, "That counts plans."],
        [n - 1, "Removing one member does not form pairs."],
      );
    return q(
      s +
        "Experience and starting score both predict success. Which design balances both and preserves random assignment?",
      "Match on both and randomize within pairs",
      "Pair comparable members on both predictors. Flip a coin in each pair to allocate opposite plans.",
      ["Match on experience and let pairs choose", "Choice can introduce bias and scores were ignored."],
      ["Match on both and favor the stronger member", "Predictable assignment favors one plan."],
      ["Separate by experience and randomize only test order", "Test order cannot correct unequal treatment groups."],
    );
  },
} satisfies Record<string, Skill>;
