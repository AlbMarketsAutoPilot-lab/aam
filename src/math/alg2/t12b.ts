import { choose, frac, num, pick, task, type Skill } from "./prob12";
import { G, P } from "./shared";
import { shuffled } from "../gk";

const counting: Skill = (r, l, j) => {
  const a = pick(r, 5, 9),
    b = pick(r, 3, 7),
    c = pick(r, 2, 5),
    m = pick(r, 2, a - 2);
  const all = a * b * c;
  if (j < 5) {
    const prompts = [
      `A badge has ${a} shapes and ${b} colors. Choose one of each. How many badges are possible?`,
      `A menu offers ${a} starters, ${b} mains and ${c} sides. How many meals use one of each?`,
      `Each of three positions can show any of ${a} symbols. How many strings are possible if repeats are allowed?`,
      `A code uses three different symbols from a set of ${a}. How many codes are possible?`,
      `A flag uses ${a} colors for three stripes. Adjacent colors must differ. How many flags are possible?`,
    ];
    const x = [a * b, all, a ** 3, a * (a - 1) * (a - 2), a * (a - 1) ** 2][j];
    const factors = [
      `${a} × ${b}`,
      `${a} × ${b} × ${c}`,
      `${a} × ${a} × ${a}`,
      `${a} × ${a - 1} × ${a - 2}`,
      `${a} × ${a - 1} × ${a - 1}`,
    ][j];
    return task(r, l)(
      prompts[j],
      x,
      1,
      `Multiply the available choices in order, ${factors}. ${j === 4 ? "The first color can return in the last stripe." : ""}`,
      j < 2
        ? [
            [a + b + (j ? c : 0), "That adds the choices."],
            [a * (b - 1) * (j ? c : 1), "That removes one choice at the second stage."],
            [(a - 1) * b * (j ? c : 1), "That leaves out one first choice."],
            [a * b, "That stops before choosing a side."],
            [a * a * (j ? c : 1), "That repeats the first count at the second stage."],
          ]
        : [
            [a ** 3, "That allows every repeat."],
            [a * (a - 1) * (a - 2), "That forbids every repeat."],
            [a * (a - 1) ** 2, "That bans only adjacent matches."],
            [a * a, "That fills only two unrestricted positions."],
            [a * (a - 1), "That fills only two different positions."],
            [3 * a, "That adds three unrestricted counts."],
          ],
      "count",
    );
  }
  const prompt = [
    `A badge has ${a} shapes and some colors. All ${a * b} pairs are possible. How many colors are there?`,
    `A code uses one of ${a} letters and one of ${b} digits in either order. How many codes are possible?`,
    `Pick one of ${a} covers. Each of ${m} special covers has ${b} patterns and each other cover has ${c + 7} patterns. How many designs are possible?`,
    `Choose one of ${a} icons, one of ${b} colors and one of ${c} frames. One icon cannot use one particular color. How many designs are possible?`,
    `A string uses three symbols from a set of ${a}, allowing repeats. At least one position must use one of ${m} starred symbols. How many strings qualify?`,
  ][j - 5];
  const x = [b, 2 * a * b, m * b + (a - m) * (c + 7), all - c, a ** 3 - (a - m) ** 3][j - 5];
  const why = [
    `Divide ${a * b} pairs into ${a} equal groups.`,
    `There are ${a * b} pairs for each of two orders.`,
    `Add ${m * b} special designs to ${(a - m) * (c + 7)} ordinary designs.`,
    `Of ${all} designs the forbidden pair rules out all ${c} frames.`,
    `From ${a ** 3} strings remove the ${(a - m) ** 3} using only unstarred symbols.`,
  ][j - 5];
  return task(r, l)(
    prompt,
    x,
    1,
    why,
    [
      [
        [a * b - a, "That subtracts a group size."],
        [a * b, "That counts pairs."],
        [a, "That counts shapes."],
        [a * a * b, "That multiplies instead of dividing."],
      ],
      [
        [a * b, "That uses one order."],
        [a + b, "That adds the two pools."],
        [2 * (a + b), "That adds choices inside each order."],
        [a * b + 2, "That adds the orders to the pair count."],
      ],
      [
        [m * b, "That counts special covers only."],
        [(a - m) * (c + 7), "That counts ordinary covers only."],
        [a * b, "That treats all covers as special."],
        [a * (c + 7), "That treats all covers as ordinary."],
      ],
      [
        [all, "That ignores the restriction."],
        [all - 1, "That discards only one frame."],
        [all - b * c, "That removes an entire icon."],
        [all - a * c, "That removes an entire color."],
      ],
      [
        [a ** 3, "That includes strings with no stars."],
        [(a - m) ** 3, "That counts only forbidden strings."],
        [m ** 3, "That requires every symbol to be starred."],
        [m * a * a, "That requires a starred start."],
        [3 * m * (a - m) ** 2, "That requires exactly one star."],
      ],
    ][j - 5] as [number, string][],
    "count",
  );
};

const selection: Skill = (r, l, j) => {
  const n = pick(r, 9, 16),
    k = pick(r, 3, 5),
    p = choose(n, k),
    f = choose(k, 2) * 2;
  const fact = [1, 1, 2, 6, 24, 120][k];
  const prompts = [
    `How many orders are there for all ${k} different books?`,
    `From ${n} runners, how many lists of the first two finishers are possible without ties?`,
    `How many unordered pairs can be chosen from ${n} students?`,
    `Choose ${k} different songs from ${n} for an ordered playlist. How many playlists are possible?`,
    `Choose ${k} members from ${n} for a team. How many teams are possible?`,
    `A team of ${k} from ${n} must include Alex. How many teams qualify?`,
    `A team of ${k} from ${n} must exclude Alex and Jo. How many teams qualify?`,
    `Line up ${k} different finalists from ${n} with Alex first. How many lineups qualify?`,
    `Choose a team of ${k} from ${n} including at least one of Alex and Jo. How many teams qualify?`,
    `Choose a team of ${k} from ${n}, then name a captain and a different deputy from the team. How many outcomes are possible?`,
  ];
  const x = [
    fact,
    n * (n - 1),
    choose(n, 2),
    p * fact,
    p,
    choose(n - 1, k - 1),
    choose(n - 2, k),
    (choose(n - 1, k - 1) * fact) / k,
    p - choose(n - 2, k),
    p * f,
  ][j];
  const why = [
    `Multiply descending factors from ${k} to one.`,
    `There are ${n} winners and ${n - 1} remaining choices for second.`,
    `Divide ${n * (n - 1)} ordered pairs by two.`,
    `Order each of ${num(p)} groups in ${fact} ways.`,
    `Divide the ${num(p * fact)} ordered lists by ${fact} orders per team.`,
    `Choose the remaining ${k - 1} members from ${n - 1}.`,
    `Choose ${k} members from just ${n - 2} eligible people.`,
    `Fill ${k - 1} ordered places from ${n - 1} others.`,
    `Remove ${num(choose(n - 2, k))} teams containing neither from ${num(p)} total teams.`,
    `For each of ${num(p)} teams there are ${k} captains and ${k - 1} deputies.`,
  ][j];
  return task(r, l)(
    prompts[j],
    x,
    1,
    why,
    j === 0
      ? [
          [k * k, "That uses two unrestricted places."],
          [k ** k, "That allows repeated books."],
          [fact / k, "That fixes the first book."],
          [fact * 2, "That counts each order twice."],
          [k, "That chooses just the first book."],
        ]
      : j <= 2
        ? [
            [n * n, "That allows a repeated person."],
            [n, "That selects just one person."],
            [n * (n - 1), "That distinguishes the two orders."],
            [choose(n, 2), "That ignores order."],
            [(n * (n + 1)) / 2, "That includes unordered pairs with repeats."],
          ]
        : ([
            [p, "That counts unrestricted groups."],
            [p * fact, "That orders every unrestricted group."],
            [choose(n - 1, k - 1), "That fixes one selection and leaves the rest unordered."],
            [choose(n - 2, k), "That excludes both named people."],
            [p * k, "That chooses just one leader per team."],
            [p * choose(k, 2), "That treats the two roles as interchangeable."],
            [choose(n - 1, k), "That removes one candidate and ignores order."],
            [n ** k, "That orders the selections and allows repeats."],
          ].filter((_, i) => (i === 3 ? j === 6 || j === 8 : i === 4 || i === 5 ? j === 9 : true)) as [
            number,
            string,
          ][]),
    "count",
  );
};

const samples: Skill = (r, l, j) => {
  const a = pick(r, 6, 10),
    b = pick(r, 11, 17),
    n = a + b,
    k = j < 3 ? 2 : j < 6 ? 3 : 4;
  const d = choose(n, k),
    ways = (h: number) => choose(a, h) * choose(b, k - h);
  const sets = [[2], [0], [1], [3], [1], [2], [0, 1], [2, 3, 4], [1, 2, 3], [2, 3]][j];
  const labels = [
    "both red",
    "both blue",
    "one of each",
    "all red",
    "exactly one red",
    "exactly two red",
    "at most one red",
    "at least two red",
    "both colors present",
    "more than one red but at least one blue",
  ];
  const x = sets.reduce((s, h) => s + ways(h), 0);
  const ordered = j === 0 || j === 3;
  return task(r, l)(
    `Randomly select ${k} different cards from ${a} red and ${b} blue cards. What is the probability of ${labels[j]}?`,
    x,
    d,
    ordered
      ? `Count ordered draws. Multiply ${k} descending factors starting at ${a} and divide by the matching product starting at ${n}. Cancel the common order factor to get ${num(x)} of ${num(d)} groups.`
      : `There are ${num(d)} groups. Choose red and blue cards separately and multiply for each red count. For ${sets.join(" or ")} red, the counts are ${sets.map((h) => num(ways(h))).join(" and ")}. Use ${num(x)} favorable groups.`,
    [
      [d - x, "That counts the complement."],
      [ways(0), "That requires all blue."],
      [ways(1), "That requires just one red."],
      [ways(2), "That requires exactly two red."],
      [ways(k), "That requires all red."],
      [d - ways(0), "That allows any positive red count."],
      [a, "That uses a single draw.", n],
    ],
  );
};

const distribution =
  (kind: "game" | "graph" | "variable"): Skill =>
  (r, l, j) => {
    const a = pick(r, 2, 4),
      b = pick(r, 5, 7);
    const vals = shuffled(r, [a, b, 20 - a - b]);
    const [x, y, z] = vals,
      game = kind === "game",
      graph = kind === "graph";
    if (y === 6 && (x === 4 || x === 2)) return;
    const labels = ["0", "1", "2"];
    const scale = pick(r, 2, 6),
      split = pick(r, 1, x - 1);
    const intro = game ? "A spinner has 20 equal sectors. " : "X takes only the values 0, 1 and 2. ";
    const facts = game
      ? [
          `${x} sectors score zero, ${y} score one and ${z} score two.`,
          `${z} score two, ${x} score zero and ${y} score one.`,
          `${x} score zero, ${y} score one and the rest score two.`,
          `${split} ${split === 1 ? "star" : "stars"} and ${x - split} ${x - split === 1 ? "moon" : "moons"} score zero, ${y} suns score one and the rest score two.`,
          `${z} crowns score two, ${y} rings score one and the rest score zero.`,
          `${x} blanks score zero. The remaining sectors score one except for ${z} doubles scoring two.`,
          `${x + y} sectors score below two, including ${x} blanks scoring zero. Others below two score one. The rest score two.`,
          `${y + z} sectors score at least one, including ${z} scoring two. The rest score zero.`,
          `Even scores occur on ${x + z} sectors, including ${x} zeros. All other even scores are twos. Odd scores are ones.`,
          `${split} ${split === 1 ? "star" : "stars"} and ${x - split} ${x - split === 1 ? "moon" : "moons"} score zero. Of the rest, a fraction ${frac(y, y + z)} score one and the others score two.`,
        ][j]
      : [
          `The respective chances are ${x * 5}%, ${y * 5}% and ${z * 5}%.`,
          `In an equally likely pool the counts for 2, 0 and 1 are ${z * scale}, ${x * scale} and ${y * scale}.`,
          `P(X = 0) is ${x * 5}% and P(X = 1) is ${y * 5}%.`,
          `Among 20 equal chances, ${x} give zero and ${z} give two.`,
          `P(X = 2) is ${frac(z, 20)} and P(X = 1) is ${frac(y, 20)}.`,
          `P(X > 0) is ${(y + z) * 5}% and P(X = 2) is ${z * 5}%.`,
          `P(X ≤ 1) is ${frac(x + y, 20)} and P(X = 0) is ${frac(x, 20)}.`,
          `P(X ≥ 1) is ${frac(y + z, 20)} and P(X ≤ 1) is ${frac(x + y, 20)}.`,
          `P(X = 1) is ${y * 5}%. The probabilities of zero and two are in the ratio ${x} to ${z}.`,
          `P(X = 0) is ${frac(x, 20)}. Two is ${frac(z, y)} times as likely as one.`,
        ][j];
    const method = game
      ? [
          "Keep each sector count with its score.",
          "Sort by score, starting at zero.",
          "Subtract the first two counts from 20.",
          "Combine stars and moons before finding the remainder.",
          "Remove crowns and rings to count zero scores.",
          "Subtract blanks and doubles to count ones.",
          `Subtract ${x} from ${x + y} to count ones. The rest are twos.`,
          `Remove ${z} from ${y + z} to count ones. The remaining sectors score zero.`,
          `Subtract ${x} from ${x + z} for twos. Odd scores fill the rest.`,
          `Combine the zero groups. Multiply ${y + z} remaining sectors by ${frac(y, y + z)} for ones. The rest score two.`,
        ][j]
      : [
          "Express the three chances in twentieths.",
          "Divide each count by the total of " + 20 * scale + " and reorder by value.",
          "Subtract the two percentages from 100% to find the last share.",
          "Subtract the outer counts from 20.",
          "Subtract the given probabilities from one.",
          "Subtract the chance of two from the positive share and take the complement of the positive share for zero.",
          "Remove zero from the lower group. The complement of the lower group gives two.",
          "The complement of each range gives the opposite endpoint. The middle fills the gap.",
          `Split the remaining ${100 - y * 5}% into ${x + z} equal parts and assign ${x} to zero and ${z} to two.`,
          `After zero, split ${frac(y + z, 20)} in the ratio ${y} to ${z} for one and two.`,
        ][j];
    const why = method + ` In outcome order the shares are ${x}, ${y} and ${z} out of 20.`;
    const swaps = [
      [y, x, z],
      [x, z, y],
      [z, y, x],
      [z, x, y],
    ];
    const mistakes = [
      "That swaps zero and one.",
      "That swaps one and two.",
      "That exchanges the endpoints.",
      "That puts the last share first and shifts the others.",
    ];
    const prompt = intro + facts;
    if (graph) {
      const bar = (v: number[]) => ({
        t: "Bars " + v.join(", "),
        pic: { kind: "bars" as const, labels, vals: v, max: 20, by: 4 },
      });
      if (j === 2 || j === 5 || j === 8) {
        const target = ["X = 2", "X ≥ 1", "X is even"][(j - 2) / 3];
        return task(r, l, { pic: bar(vals).pic })(
          `The graph gives probabilities in twentieths. Find P(${target}).`,
          j === 2 ? z : j === 5 ? y + z : x + z,
          20,
          ["Read the last bar.", "Add the bars for one and two.", "Combine zero and two."][(j - 2) / 3] +
            ` The heights are ${x}, ${y} and ${z}.`,
          vals.flatMap((v, i): [number, string][] => [
            [v, `That uses only bar ${i}.`],
            [20 - v, `That excludes only bar ${i}.`],
          ]),
        );
      }
      return G(
        r,
        l,
        prompt + " Which graph shows probability in twentieths for each value?",
        bar(vals),
        swaps.map((v, i) => [bar(v), mistakes[i]]),
        why,
      );
    }
    const write = (v: number[]) => v.map((k) => frac(k, 20)).join(", ");
    if (j === 2 || j === 5 || j === 8) {
      const idx = j === 2 ? 2 : j === 5 ? 1 : game ? 2 : 0;
      return task(r, l)(
        prompt + ` What probability goes under ${idx} in the distribution?`,
        vals[idx],
        20,
        why,
        vals.flatMap((v, i): [number, string][] => [
          [v, `That copies the share for ${i}.`],
          [20 - v, `That excludes only ${i}.`],
        ]),
      );
    }
    return P(
      r,
      l,
      prompt + " Write the probabilities in order for 0, 1 and 2.",
      write(vals),
      swaps.map((v, i) => [write(v), mistakes[i]]),
      why,
    );
  };

const binomial: Skill = (r, l, j) => {
  const n = pick(r, 4, 6) + (j >= 6 ? 1 : 0),
    d = pick(r, 3, 4),
    a = r() < 0.5 ? 1 : d - 1,
    b = d - a,
    k = pick(r, 2, n - 2);
  const mass = (h: number) => choose(n, h) * a ** h * b ** (n - h),
    total = d ** n;
  const labels = [
    "no successes",
    "all successes",
    "exactly one success",
    `exactly ${k} successes`,
    "exactly one failure",
    "at least one success",
    "at most one success",
    `more than ${k} successes`,
    "at least two successes",
    "at least two successes and at least two failures",
  ];
  const lo = [0, n, 1, k, n - 1, 1, 0, k + 1, 2, 2][j];
  const upper = [0, n, 1, k, n - 1, n, 1, n, n, n - 2][j];
  const range = (s: number, t: number) =>
    Array.from({ length: t - s + 1 }, (_, i) => mass(s + i)).reduce((p, q) => p + q, 0);
  const x = range(lo, upper);
  const why =
    j === 9
      ? `Exclude zero, one, ${n - 1} and ${n} successes. Their combined numerator is ${num(total - x)} out of ${num(total)}.`
      : `Use success weight ${a} and failure weight ${b}. ${lo === upper ? "Choose " + lo + " success positions in " + choose(n, lo) + " ways and multiply by the corresponding weights." : "Add the binomial terms for " + lo + " through " + upper + " successes."} This gives ${num(x)} out of ${num(total)}.`;
  return task(r, l)(
    `In ${n} independent trials, each success has probability ${a}/${d}. Find the probability of ${labels[j]}.`,
    x,
    total,
    why,
    [
      [total - x, "That finds the complement."],
      [mass(lo), "That counts only the lower endpoint."],
      [mass(upper), "That counts only the upper endpoint."],
      [mass(n - lo), "That interchanges successes and failures at the lower endpoint."],
      [a ** lo * b ** (n - lo), "That counts one fixed sequence."],
      [total - mass(0), "That includes every positive count."],
      [mass(0), "That counts only failures."],
      [mass(1), "That counts only one success."],
      [mass(n), "That requires all successes."],
    ],
  );
};

export const second = {
  "12.3.1": counting,
  "12.3.2": selection,
  "12.3.3": samples,
  "12.4.1": distribution("variable"),
  "12.4.2": distribution("game"),
  "12.4.3": binomial,
  "12.4.4": distribution("graph"),
};
