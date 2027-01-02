import { six, type GkChapter, type Rnd } from "../gk";
import { builder } from "./build";
import { additional } from "./extra11";
import { intro } from "./intro11";
import { re } from "./shared";
import { first } from "./t11a";
import { second } from "./t11b";
import type { Skill } from "./stats11";

const skills = { ...first, ...second };
type Key = keyof typeof skills;
const map = <T>(f: (s: Skill) => T) =>
  Object.fromEntries(Object.entries(skills).map(([id, s]) => [id, f(s)])) as Record<Key, T>;
const base = (skill: Skill) => (r: Rnd) => {
  const seen: string[] = [];
  return six((i, l) =>
    re(() => {
      const q = skill(r, l, [0, 1, 3, 4, 6, 7][i]);
      if (!q || seen.slice(0, i).includes(q.question + q.answer)) return;
      seen[i] = q.question + q.answer;
      return q;
    }),
  );
};
let stride = 0;
const { CH } = builder<Key>({
  T: map(base),
  intro,
  extra: map((s) => additional(s).extra),
  third: map((s) => additional(s).third),
  stride: () => (stride = (stride % 10) + 1),
});
export const CHAPTERS: GkChapter[] = (Object.keys(skills) as Key[]).map((id) => CH(id, id));
