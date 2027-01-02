// Pick each challenge and each level's third question from the same progression as its chapter.
import type { Level } from "../course";
import type { Rnd } from "../gk";
import { re } from "./shared";
import type { Skill } from "./matrix10";

export const additional = (skill: Skill) => {
  const at = (l: Level, j: number) => (r: Rnd) => re(() => skill(r, l, j));
  return { extra: at("extra", 9), third: { easy: at("easy", 2), medium: at("medium", 5), hard: at("hard", 8) } };
};
