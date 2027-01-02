import { frac, pick, task, type Skill } from "./prob12";
import { P } from "./shared";

const events: Skill = (r, l, j) => {
  const a = pick(r, 12, 21),
    b = pick(r, 23, 32),
    c = pick(r, 3, 10),
    n = pick(r, 65, 94),
    u = a + b - c;
  const names = [
    "the art club",
    "the music club",
    "both clubs",
    "art but not music",
    "at least one club",
    "neither club",
    "exactly one club",
    "music but not art",
    "both clubs or neither",
    "both clubs",
  ];
  const values = [a, b, c, a - c, u, n - u, u - c, b - c, n - u + c, c];
  const q = `Of ${n} students, ${a} join the art club and ${b} join the music club. ${j === 9 ? n - u + " join neither" : c + " join both"}. A student is chosen at random. What is the probability that this student joins ${names[j]}?`;
  const method = [
    `Use the full art count of ${a}, including members of both.`,
    `Keep all ${b} music members, even those in art.`,
    `The overlap contains ${c} students.`,
    `Remove the ${c} shared members from ${a}.`,
    `Add ${a} and ${b}, then subtract the repeated ${c} once.`,
    `The union has ${u} members. Remove them from ${n}.`,
    `Remove the shared ${c} from each club before adding.`,
    `Of the ${b} music members, exclude the ${c} in art.`,
    `Add the ${c} shared members to the ${n - u} outside both clubs.`,
    `Subtract ${n - u} from ${n} to find ${u} in the union. The excess of ${a} plus ${b} over ${u} counts the overlap.`,
  ];
  return task(r, l)(q, values[j], n, method[j] + ` Divide by ${n}.`, [
    [a, "That counts everyone in art."],
    [b, "That counts all music members."],
    [c, "That counts just the overlap."],
    [u, "That includes everyone in either club."],
    [n - u, "That counts only nonmembers."],
    [u - c, "That counts students in exactly one club."],
    [a + b, "That adds both lists without removing duplicates."],
    [a - c, "That counts art alone."],
  ]);
};

const identify: Skill = (r, l, j) => {
  const a = pick(r, 3, 7),
    b = pick(r, 9, 14),
    n = a + b;
  if (j === 2) {
    const shared = pick(r, 0, 1);
    const expected = a * b;
    const total = 2 * expected;
    const labels = [
      "Dependent and disjoint",
      "Independent and overlapping",
      "Independent and disjoint",
      "Dependent and overlapping",
    ];
    // With one shared result, choose a pool where independence predicts exactly one.
    const pool = shared ? expected : total;
    return P(
      r,
      l,
      `Of ${pool} equally likely outcomes, ${a} have a dot and ${b} have a stripe. The overlap count is ${shared}. Are these events independent, and can they happen together?`,
      labels[shared],
      labels.map((o, i) => [
        o,
        [
          "One result belongs to both events.",
          "A zero overlap cannot equal a positive product.",
          "Disjoint events with positive probabilities cannot be independent.",
          shared ? "The observed overlap equals the predicted count." : "The events have no shared result.",
        ][i],
      ]),
      `The product of the event counts divided by ${pool} predicts ${frac(expected, pool)} shared outcomes. The observed count is ${shared}, so the events ${shared ? "can occur together and are independent" : "are disjoint and dependent"}.`,
    );
  }
  if (j < 2) {
    const replace = r() < 0.5;
    const setup = [
      `Draw twice from ${a} blue and ${b} gold tiles. ${replace ? "Return" : "Keep out"} the first tile before mixing again.`,
      `A bag has ${a} blue and ${b} gold beads. Pick a bead, ${replace ? "put it back" : "set it aside"}, mix and pick again.`,
    ][j];
    const target = ["blue", "gold"][j],
      k = j === 1 ? b : a;
    const chances = [frac(k, n), frac(k - 1, n - 1), frac(k, n - 1), frac(k - 1, n)];
    const labels = chances.map((p, i) => (i === 0 ? "Independent" : "Dependent") + ", " + p);
    const index = replace ? 0 : 1;
    return P(
      r,
      l,
      setup +
        ` Are the two color results independent? Give the chance of ${target} on the second draw after ${target} on the first.`,
      labels[index],
      labels.map((v, i) => [
        v,
        [
          "That assumes the original mix remains.",
          "That removes the first item from both counts.",
          "That reduces only the total.",
          "That changes only the favorable count.",
        ][i],
      ]),
      `After the first draw, ${k - index} of ${n - index} are ${target}. The chance ${replace ? "stays the same" : "changes"}.`,
    );
  }
  const m = pick(r, 11, 16),
    h = pick(r, 3, 8),
    t = n * m,
    x = a * m,
    y = h * n,
    z = a * h;
  if (j === 4 || j === 6 || j === 8) {
    const offset = pick(r, -1, 1),
      obs = z + offset;
    const choices = ["Independent", "Dependent, more overlap", "Dependent, less overlap", "Mutually exclusive"];
    const i = offset === 0 ? 0 : offset > 0 ? 1 : 2;
    const aInfo = j === 6 ? "A fails in " + (t - x) : "A occurs in " + x;
    const bInfo = j === 8 ? "B fails in " + (t - y) : "B occurs in " + y;
    return P(
      r,
      l,
      `Among ${t} equally likely results, ${aInfo}, ${bInfo}, and both occur in ${obs}. Compare the observed overlap with what independence predicts.`,
      choices[i],
      choices.map((v, k) => [
        v,
        [
          "Check for exact equality.",
          "That requires a larger observed count.",
          "That requires a smaller observed count.",
          "The events do share outcomes.",
        ][k],
      ]),
      `Independence predicts ${x} times ${y} divided by ${t}, or ${z} shared outcomes. Compare ${obs} with ${z}.`,
    );
  }
  const ca = j === 5 || j === 9,
    cb = j >= 7;
  return task(r, l)(
    `P(${ca ? "not " : ""}A) is ${frac(ca ? b : a, n)} and P(${cb ? "not " : ""}B) is ${frac(cb ? m - h : h, m)}. Which P(A and B) would make the events independent?`,
    z,
    t,
    `Use complements where needed. Multiply ${frac(a, n)} by ${frac(h, m)} for independent events.`,
    [
      [x, "That uses A alone."],
      [y, "That uses B alone."],
      [t - z, "That gives the complement of the overlap."],
      [b * h, "That pairs B with the opposite of A."],
      [a * (m - h), "That pairs A with the opposite of B."],
      [x + y - z, "That gives the union."],
    ],
  );
};

const draws: Skill = (r, l, j) => {
  const a = pick(r, 5, 10),
    b = pick(r, 12, 19),
    n = a + b,
    rep = j < 3,
    three = j >= 6;
  const d = n * (rep ? n : n - 1) * (three ? n - 2 : 1);
  const v = [
    a * a,
    a * b,
    n * n - b * b,
    a * (a - 1),
    a * b,
    2 * a * b,
    a * (a - 1) * b,
    a * (a - 1) * (a - 2),
    d - b * (b - 1) * (b - 2),
    3 * a * (a - 1) * b,
  ];
  const labels = [
    "two red",
    "red then blue",
    "at least one red",
    "two red",
    "blue then red",
    "one of each color",
    "red, blue, red in order",
    "all red",
    "at least one red",
    "exactly two red",
  ];
  const calc = [
    `${a} red choices on both draws`,
    `${a} red choices followed by ${b} blue choices`,
    `all pairs except the ${b * b} blue pairs`,
    `${a} then ${a - 1} red choices`,
    `${b} blue choices followed by ${a} red choices`,
    `both orders with ${a * b} pairs each`,
    `${a} then ${b} then ${a - 1} choices`,
    `${a}, ${a - 1} and ${a - 2} choices in turn`,
    `all triples except the ${(b * (b - 1) * (b - 2)).toLocaleString("en-US")} all-blue triples`,
    `three possible blue positions with ${(a * (a - 1) * b).toLocaleString("en-US")} triples each`,
  ];
  return task(r, l)(
    `Mix ${a} red and ${b} blue tokens. Draw ${three ? "three" : "two"} at random ${rep ? "with" : "without"} replacement. Find the probability of ${labels[j]}.`,
    v[j],
    d,
    `There are ${d.toLocaleString("en-US")} ordered outcomes because the pool ${rep ? "resets" : "shrinks each time"}. Count ${calc[j]}.`,
    [
      [d - v[j], "That gives the opposite event."],
      [(a * d) / n, "That considers just the first draw being red."],
      [(b * d) / n, "That considers only a blue first draw."],
      [three ? v[7] : a * (rep ? a : a - 1), "That counts only all-red outcomes."],
      [three ? v[6] : a * b, "That counts one particular mixed order."],
      [three ? v[9] : 2 * a * b, "That counts every order with one blue."],
    ],
  );
};

const conditional: Skill = (r, l, j) => {
  const a = pick(r, 23, 36),
    b = pick(r, 40, 50),
    c = pick(r, 7, 19),
    n = 100;
  const den = [a, b, a, n, n - a, n - b, a, b, n - a, b][j],
    x = [c, c, a - c, c, b - c, a - c, c, b - c, n - a - b + c, c][j];
  const target = [
    "B given A",
    "A given B",
    "not B given A",
    "A and B",
    "B given not A",
    "A given not B",
    "B given A",
    "not A given B",
    "not B given not A",
    "A given B",
  ][j];
  const info = j <= 5 ? 0 : j === 6 ? 1 : j === 7 ? 2 : 3;
  const source = [
    `${c} satisfy both`,
    `${a - c} satisfy only A`,
    `${a + b - c} satisfy at least one`,
    `P(B given A) is ${frac(c, a)}`,
  ][info];
  const why = [
    `Use the ${c} shared cases.`,
    `Subtract ${a - c} from ${a} to get ${c} shared cases.`,
    `Subtract the union from the sum of the counts to get ${c} shared cases.`,
    `Multiply ${a} by ${frac(c, a)} to get ${c} shared cases.`,
  ][info];
  return task(r, l)(
    `Of 100 equally likely outcomes, ${a} satisfy A and ${b} satisfy B. Also, ${source}. Find P(${target}).`,
    x,
    den,
    why +
      ` ${["Keep both", "Keep both", "Remove the overlap from A", "Keep both", "Remove the overlap from B", "Remove the overlap from A", "Keep both", "Remove the overlap from B", "Subtract the union from 100", "Keep both"][j]}. There are ${x} matches among ${den} eligible outcomes.`,
    [
      [x, "That keeps the full sample space.", 100],
      [c, "That conditions on B.", b],
      [c, "That conditions on A.", a],
      [den - x, "That reverses the requested outcome within the group."],
      [c, "That uses only the shared cases."],
      [a - c, "That uses A alone outside B."],
      [b - c, "That uses B alone outside A."],
      [a, "That uses every A outcome."],
      [b, "That uses every B outcome."],
      [n - a - b + c, "That counts outcomes outside both events."],
    ],
  );
};

const test: Skill = (r, l, j) => {
  const a = pick(r, 13, 36),
    b = pick(r, 40, 64),
    c = pick(r, 7, 12);
  if (j % 2 === 0) {
    const delta = pick(r, -1, 1) * (j === 4 ? 4 : c),
      k = b + delta;
    const text = [
      `P(B given A) is ${k}%`,
      `P(not B given A) is ${100 - k}%`,
      `P(B given not A) is ${k}%`,
      `P(A and B) is ${frac(a * k, 10000)}`,
      `P(A and not B) is ${frac(a * (100 - k), 10000)}`,
    ][j / 2];
    const opts = ["Independent", "Dependent, higher", "Dependent, lower", "Impossible together"],
      i = delta === 0 ? 0 : delta > 0 ? 1 : 2;
    return P(
      r,
      l,
      `P(A) is ${a}% and P(B) is ${b}%. ${text}. Are A and B independent? Compare the chance of B given ${j === 4 ? "not A" : "A"} with its overall chance.`,
      opts[i],
      opts.map((o, h) => [
        o,
        [
          "Independence needs equal rates.",
          "Higher requires a positive change.",
          "Lower requires a negative change.",
          "There is a positive overlap.",
        ][h],
      ]),
      `${j >= 6 ? "Divide the joint chance by " + a + "%. " : ""}${j === 2 || j === 8 ? "Take the complement. " : ""}The restricted rate is ${k}%. Compare it with ${b}%.`,
    );
  }
  const given = [
    `P(B) is ${b}%. Find P(B given A)`,
    `P(B given A) is ${b}%. Find P(not B)`,
    `P(not B given A) is ${100 - b}%. Find P(A and B)`,
    `P(A and B) is ${frac(a * b, 10000)}. Find P(B)`,
    `P(A and not B) is ${frac(a * (100 - b), 10000)}. Find P(B given not A)`,
  ][(j - 1) / 2];
  const x = j === 3 ? (100 - b) * 100 : j === 5 ? a * b : b * 100;
  return task(r, l)(
    `A and B are independent. P(A) is ${a}%. ${given}.`,
    x,
    10000,
    `${j >= 7 ? "Divide the joint probability by " + a + "% to get the conditional rate. " : ""}${j === 9 || j === 5 ? "Complement the rate for not B. " : ""}Independence keeps B at ${b}% in either group. ${j === 3 ? "Subtract from 100%." : j === 5 ? "Multiply by " + a + "%." : "Use that same rate."}`,
    [
      [10000 - x, "That gives the opposite event."],
      [a * 100, "That uses the rate of A."],
      [a * b, "That finds the joint chance of A and B."],
      [(100 - a) * 100, "That uses the complement of A."],
      [a * (100 - b), "That counts A without B."],
      [(100 - a) * b, "That counts B outside A."],
    ],
  );
};

const table: Skill = (r, l, j) => {
  const a = pick(r, 13, 25),
    b = pick(r, 28, 39),
    c = pick(r, 7, 12),
    d = pick(r, 42, 56),
    n = a + b + c + d;
  const rows = [
    [a, b, a + b],
    [c, d, c + d],
    [a + c, b + d, n],
  ];
  const v = rows.map((row, y) =>
    row.map((x, i) =>
      j >= 3 &&
      ((j === 3 && i === 1 && y === 2) ||
        (j === 4 && i === 2 && y === 0) ||
        (j === 5 && i === 0 && y === 2) ||
        (j >= 6 && i === 0 && y === 0) ||
        (j >= 7 && i === 1 && y === 1) ||
        (j >= 8 && y === 0 && i === 2) ||
        (j === 9 && y === 2 && i === 0))
        ? "?"
        : String(x),
    ),
  );
  const labels = [
    "art given East",
    "East given art",
    "music given West",
    "West given music",
    "music given East",
    "West given art",
    "art given East",
    "West given music",
    "East given art",
    "art given East exceeds art given West by what amount",
  ];
  const den = [a + b, a + c, c + d, b + d, a + b, a + c, a + b, b + d, a + c, (a + b) * (c + d)][j],
    x = [a, a, d, d, b, c, a, d, a, a * (c + d) - c * (a + b)][j];
  if (x <= 0) return;
  const why =
    j === 9
      ? `East has ${n} less ${c + d}, or ${a + b}. Subtract ${b} to get ${a}. Subtract ${frac(c, c + d)} from ${frac(a, a + b)}.`
      : `${j >= 6 ? "Recover missing cells by subtracting the known entry from the row or column total. " : j >= 3 ? "Add the two visible cells to recover the missing total. " : ""}The group after “given” contains ${den} students. Its matching cell has ${x}.`;
  return task(r, l, {
    pic: { kind: "tway", cols: ["Art", "Music", "Total"], rows: ["East", "West", "Total"], v },
  })(
    `Select a student at random. ${j >= 6 ? "Use the totals to fill the missing counts. " : j >= 3 ? "Complete the missing total. " : ""}${j === 9 ? "The probability of " + labels[j] + "?" : "Find P(" + labels[j] + ")."}`,
    x,
    den,
    why,
    j === 9
      ? [
          [a * (c + d), "That uses East alone."],
          [c * (a + b), "That uses West alone."],
          [a * (c + d) + c * (a + b), "That adds the rates."],
          [den - x, "That complements the difference."],
        ]
      : [
          [x, "That divides by the entire school.", n],
          [x, "That uses the West total.", c + d],
          [x, "That uses the music total.", b + d],
          [a, "That selects East art."],
          [b, "That selects East music."],
          [c, "That selects West art."],
          [d, "That selects West music."],
          [den - x, "That takes the other outcome."],
          [a + c, "That uses the whole art column."],
          [a + b, "That uses the entire East row."],
        ],
  );
};
export const first = {
  "12.1.1": events,
  "12.1.2": identify,
  "12.1.3": draws,
  "12.2.1": conditional,
  "12.2.2": test,
  "12.2.3": table,
};
