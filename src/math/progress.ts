// What the device keeps: per nickname, the age, the pet, the results and the latest lesson, and nothing else. Only on this
// device. Blocked or tampered storage never gives an error: the app goes on.
import type { Units } from "./units";

const PEOPLE = "aam.people.v1", CURRENT = "aam.current.v1";
/** The pets to choose from. */
export const PETS = ["dog", "cat", "panda"] as const;
export type Pet = (typeof PETS)[number];
/** The longest nickname (owner-approved, 29 Nov 2026: "up to 12"). */
export const NICK_MAX = 12;

/** An unfinished quiz: enough to make it again as it was, with the answers given. */
export interface OpenQuiz {
  /** The same seed gives the same questions, their options in the same order. */
  seed: number;
  units: Units;
  /** Per question, the option picked ("0"-"3") or "-". */
  picks: string;
  /** Per question, right ("1"), wrong ("0") or not answered ("-"): the chapter's card shows it without making the quiz. */
  marks: string;
  /** A short hash of the questions: when it no longer fits (the app was updated), the quiz starts again. */
  key: string;
}

export interface MathPerson {
  /** As the person wrote it (spaces tidied). */
  nick: string;
  /** 5–13, or 14 for "14 or older". */
  age: number;
  /** Each chapter done, its best result: its 9 or 10 questions in the chapter's order, "1" right, "0" wrong ("101101110"). */
  done: Record<string, string>;
  /** Word and idea chapters: the next block to give (1–5; after 5 back to 1; Content safety). Missing = block 1. */
  block: Record<string, number>;
  /** The unfinished quizzes, by chapter. */
  open: Record<string, OpenQuiz>;
  pet: Pet | null;
  /** The latest lesson: the chapter last started, and whether it was finished. */
  last: { chapter: string; done: boolean } | null;
}

/** Letters and numbers of any language, and single spaces between words. */
const NICK_RE = /^[\p{L}\p{N}]+( [\p{L}\p{N}]+)*$/u;
/** The nickname as written, tidied: the same letters, spaces trimmed and single. */
export const tidyNick = (s: string): string => s.normalize("NFC").trim().replace(/\s+/g, " ");
/** Two nicknames are the same when they differ only in capitals ("Tiger" and "tiger"). */
const sameNick = (a: string, b: string): boolean => tidyNick(a).toLocaleLowerCase() === tidyNick(b).toLocaleLowerCase();

/** What is wrong with a new nickname, or null when it can be used. */
export function nickProblem(raw: string, people: MathPerson[]): "empty" | "bad" | "taken" | null {
  const n = tidyNick(raw);
  if (!n) return "empty";
  if ([...n].length > NICK_MAX || !NICK_RE.test(n)) return "bad";
  return people.some((p) => sameNick(p.nick, n)) ? "taken" : null;
}

const isInt = (x: unknown, lo: number, hi: number): x is number => Number.isInteger(x) && (x as number) >= lo && (x as number) <= hi;
const CHAPTER = /^[a-z0-9]{1,8}-\d{1,3}(\.\d{1,3}){2}$/;

/** Checks one unfinished quiz: 9 or 10 questions, one of them still to answer, picks and marks on the same ones. */
function parseOpen(x: unknown): OpenQuiz | null {
  const o = x as OpenQuiz;
  if (!o || typeof o !== "object" || !isInt(o.seed, 0, 2 ** 31) || (o.units !== "metric" && o.units !== "us") || typeof o.key !== "string" || !/^[a-z0-9]{1,8}$/.test(o.key)) return null;
  if (typeof o.picks !== "string" || !/^[0-3-]{9,10}$/.test(o.picks) || !o.picks.includes("-") || typeof o.marks !== "string" || !/^[01-]+$/.test(o.marks)) return null;
  if (o.picks.replace(/\d/g, "0") !== o.marks.replace(/\d/g, "0")) return null;
  return { seed: o.seed, units: o.units, picks: o.picks, marks: o.marks, key: o.key };
}

/** Checks one stored person; anything unexpected is left out (null), never an error. */
export function parsePerson(x: unknown): MathPerson | null {
  const p = x as MathPerson;
  if (!p || typeof p !== "object" || typeof p.nick !== "string" || nickProblem(p.nick, []) || !isInt(p.age, 5, 14)) return null;
  const done: Record<string, string> = {}, block: Record<string, number> = {}, open: Record<string, OpenQuiz> = {};
  if (p.done && typeof p.done === "object")
    for (const [k, v] of Object.entries(p.done)) if (CHAPTER.test(k) && typeof v === "string" && /^[01]{9,10}$/.test(v)) done[k] = v;
  if (p.block && typeof p.block === "object")
    for (const [k, v] of Object.entries(p.block)) if (CHAPTER.test(k) && isInt(v, 1, 5)) block[k] = v;
  if (p.open && typeof p.open === "object")
    for (const [k, v] of Object.entries(p.open)) { const o = CHAPTER.test(k) && parseOpen(v); if (o) open[k] = o; }
  const pet = PETS.includes(p.pet as Pet) ? p.pet : null, l = p.last;
  const last = l && typeof l === "object" && typeof l.chapter === "string" && CHAPTER.test(l.chapter) ? { chapter: l.chapter, done: l.done === true } : null;
  return { nick: tidyNick(p.nick), age: p.age, done, block, open, pet, last };
}

/** The stored list, checked; a second person with the same nickname is left out. */
export function parsePeople(raw: string | null): MathPerson[] {
  let x: unknown;
  try {
    x = raw ? JSON.parse(raw) : null;
  } catch {
    return [];
  }
  const list = (x as { v?: number; people?: unknown })?.v === 1 ? (x as { people: unknown }).people : null;
  const out: MathPerson[] = [];
  if (Array.isArray(list)) for (const y of list) { const p = parsePerson(y); if (p && !out.some((q) => sameNick(q.nick, p.nick))) out.push(p); }
  return out;
}

/** What could not be kept (storage blocked or full) lasts as long as the page is open. */
let unkept: MathPerson[] | null = null, unkeptNick: string | null = null;

export function loadPeople(): MathPerson[] {
  if (unkept) return [...unkept];
  try {
    return parsePeople(localStorage.getItem(PEOPLE));
  } catch {
    return [];
  }
}

function savePeople(people: MathPerson[]): boolean {
  try {
    localStorage.setItem(PEOPLE, JSON.stringify({ v: 1, people }));
    unkept = null;
    return true;
  } catch {
    unkept = people;
    return false;
  }
}

/** The person in the header: the one chosen last, else the first one; null when the device has no nickname. */
export function currentPerson(): MathPerson | null {
  let nick = unkeptNick;
  try {
    nick ??= localStorage.getItem(CURRENT);
  } catch { /* the first one */ }
  return (nick && findPerson(nick)) || (loadPeople()[0] ?? null);
}

export function setCurrent(nick: string): void {
  try {
    localStorage.setItem(CURRENT, nick);
    unkeptNick = null;
  } catch {
    unkeptNick = nick;
  }
}

/** A new person; their nickname is checked again against what is stored now. The person, or the problem. */
export function addPerson(raw: string, age: number, pet: Pet | null = null): MathPerson | "empty" | "bad" | "taken" {
  const people = loadPeople(), why = nickProblem(raw, people);
  if (why) return why;
  const p: MathPerson = { nick: tidyNick(raw), age, done: {}, block: {}, open: {}, pet, last: null };
  people.push(p);
  savePeople(people);
  return p;
}

/** Keeps a person's new progress (the person with the same nickname is replaced). False: not kept (storage blocked). */
export function updatePerson(p: MathPerson): boolean {
  const people = loadPeople(), i = people.findIndex((q) => sameNick(q.nick, p.nick));
  if (i < 0) return false;
  people[i] = p;
  return savePeople(people);
}

/** A new nickname for a person; everything else stays. The person, or the problem (its own name in other capitals is fine). */
export function renamePerson(old: string, raw: string): MathPerson | "empty" | "bad" | "taken" {
  const people = loadPeople(), i = people.findIndex((q) => sameNick(q.nick, old)), why = nickProblem(raw, people.filter((_, k) => k !== i));
  if (why || i < 0) return why ?? "bad";
  people[i] = { ...people[i], nick: tidyNick(raw) };
  savePeople(people);
  return people[i];
}

/** Takes a nickname and everything kept with it off this device. False: no such nickname, or not kept (storage blocked). */
export function deletePerson(nick: string): boolean {
  const people = loadPeople(), rest = people.filter((q) => !sameNick(q.nick, nick));
  return rest.length < people.length && savePeople(rest);
}

/** The saved person with this nickname, or null. */
export function findPerson(nick: string): MathPerson | null {
  return loadPeople().find((q) => sameNick(q.nick, nick)) ?? null;
}

/** The grades in course order (data/math/course.json uses these ids). */
export const GRADES = ["gk", "g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8", "alg1", "alg2"];

/** The grade an age suggests (5 = Kindergarten … 13 = Grade 8, and 14 or older too). Every grade is open to everyone. */
export const gradeForAge = (age: number): string => GRADES[Math.min(8, Math.max(0, age - 5))];

/** The block of a word or idea chapter to give now (1–5). */
export const blockFor = (p: MathPerson, chapter: string): number => p.block[chapter] ?? 1;

/** After a quiz on a word or idea chapter: the next time, the next block (after block 5, block 1 again). */
export const nextBlock = (p: MathPerson, chapter: string): number => (blockFor(p, chapter) % 5) + 1;
