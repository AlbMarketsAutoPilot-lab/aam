// Algebra 2, Topic 8. Chapter numbers include the additional skills at the end of each lesson.
import { six, type GkChapter, type Rnd } from "../gk";
import { builder } from "./build";
import { additional } from "./extra08";
import { INTRO08 } from "./intro08";
import { re } from "./shared";
import { angleMeasure, equations, inverse, rightTriangle, triangles } from "./t08a";
import { combine, identity } from "./t08b";
import { convert, distance, middle, motion, plot } from "./t08c";
import type { Skill } from "./trig08";

const skills = {
  degrees: inverse(false), basic: equations("basic"), extended: equations("extended"),
  radians: inverse(true), angle: angleMeasure, right: rightTriangle,
  sines: triangles("sines"), cosines: triangles("cosines"), solve: triangles("mixed"),
  single: identity(false), multiple: identity(true), combine, expand: equations("identity"),
  plot, middle, distance, plus: motion(false), minus: motion(true),
  parts: convert("parts"), polar: convert("toPolar"), rect: convert("toRect"), mixed: convert("mixed"),
};
type Key = keyof typeof skills;
const map = <T>(f: (s: Skill) => T) => Object.fromEntries(Object.entries(skills).map(([k,s]) => [k,f(s)])) as Record<Key,T>;
const base = (s: Skill) => (rnd: Rnd) => {
  const seen = new Set<string>();
  return six((i,l) => re(() => {
    const q = s(rnd, l, [0,1,3,4,6,7][i]);
    if (!q) return;
    // Different coefficients can conceal the same equation, so compare all its roots.
    const key = q.question.startsWith("Find all solutions") ? q.answer : q.question + q.answer;
    if (seen.has(key)) return;
    seen.add(key);
    return q;
  }));
};
let j = 0;
const {CH, CU} = builder<Key>({ T: map(base), ...INTRO08, extra: map(s => additional(s).extra),
  third: map(s => additional(s).third), stride: () => (j = j % 10 + 1) });

export const CHAPTERS: GkChapter[] = [
  CH("8.1.1","degrees"), CH("8.1.2","basic"), CH("8.1.3","extended"),
  CH("8.1.4","radians"), CH("8.1.5","angle"), CU("8.1.6","right"),
  CU("8.2.1","sines"), CU("8.2.2","cosines"), CU("8.2.3","solve"),
  CH("8.3.1","single"), CH("8.3.2","multiple"), CH("8.3.3","combine"), CH("8.3.4","expand"),
  CH("8.4.1","plot"), CH("8.4.2","middle"), CH("8.4.3","distance"), CH("8.4.4","plus"), CH("8.4.5","minus"),
  CH("8.5.1","parts"), CH("8.5.2","polar"), CH("8.5.3","rect"), CH("8.5.4","mixed"),
];
