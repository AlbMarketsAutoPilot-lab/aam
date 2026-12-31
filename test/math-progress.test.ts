// What the device keeps per nickname: unique nicknames, broken or tampered data left out, the blocks in turn.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { addPerson, blockFor, currentPerson, deletePerson, findPerson, gradeForAge, loadPeople, nextBlock, nickProblem, parsePeople, parsePerson, renamePerson, setCurrent, tidyNick, updatePerson, type MathPerson } from "../src/math/progress";

const person = (nick: string, age = 10): MathPerson => ({ nick, age, done: {}, block: {}, open: {}, pet: null, last: null });

describe("nicknames", () => {
  it("two people on one device never share a nickname, capitals aside", () => {
    const people = [person("Tiger")];
    expect(nickProblem("tiger", people)).toBe("taken");
    expect(nickProblem("  TIGER ", people)).toBe("taken");
    expect(nickProblem("Tiger 2", people)).toBeNull();
  });
  it("letters and numbers of any language, single spaces, up to 12", () => {
    expect(nickProblem("", [])).toBe("empty");
    expect(nickProblem("   ", [])).toBe("empty");
    expect(nickProblem("Zoë Ëndi 7", [])).toBeNull();
    expect(nickProblem("abcdefghijkl", [])).toBeNull();
    expect(nickProblem("abcdefghijklm", [])).toBe("bad");
    expect(nickProblem("<b>", [])).toBe("bad");
    expect(nickProblem("a.b", [])).toBe("bad");
    expect(tidyNick("  Red   Fox ")).toBe("Red Fox");
  });
});

describe("stored people", () => {
  it("keeps good data and leaves out what is broken or repeated", () => {
    const raw = JSON.stringify({ v: 1, people: [
      { ...person("Tiger"), done: { "g5-1.1.3": "101101110", "g5-1.1.1": "1011011101", "g5-1.1.2": "101101", "g5-1.1.4": "12", "bad id": "111111111" }, block: { "g6-2.1.1": 3, "g6-2.1.2": 9 }, pet: "fox", last: { chapter: "no", done: true } },
      person("tiger"), { nick: "Owl", age: 3 }, { nick: "<x>", age: 10 }, null, "text", person("Owl", 14),
    ] });
    const ps = parsePeople(raw);
    expect(ps.map((p) => p.nick)).toEqual(["Tiger", "Owl"]);
    expect(ps[0].done).toEqual({ "g5-1.1.3": "101101110", "g5-1.1.1": "1011011101" });
    expect(ps[0].block).toEqual({ "g6-2.1.1": 3 });
    expect([ps[0].pet, ps[0].last]).toEqual([null, null]);
  });
  it("keeps the pet and the latest lesson", () => {
    const p: MathPerson = { ...person("Tiger"), pet: "dog", last: { chapter: "g5-1.1.3", done: true } };
    expect(parsePerson(JSON.parse(JSON.stringify(p)))).toEqual(p);
    expect(parsePerson({ ...p, last: { chapter: "g5-1.1.3" } })?.last).toEqual({ chapter: "g5-1.1.3", done: false });
    expect(parsePerson({ nick: "Owl", age: 9 })).toEqual(person("Owl", 9));
  });
  it("keeps the unfinished quizzes and leaves out the broken ones", () => {
    const o = { seed: 12345, units: "us" as const, picks: "03-------", marks: "10-------", key: "1a2b3c" };
    const bad = [{ ...o, seed: -1 }, { ...o, seed: "5" }, { ...o, units: "x" }, { ...o, picks: "04-------" }, { ...o, picks: "0--------" }, { ...o, marks: "1" }, { ...o, key: "<b>" },
      { ...o, picks: "000000000", marks: "111111111" }, { ...o, picks: "0-", marks: "1-" }, null, 5, {}];
    const p = parsePerson({ ...person("Tiger"), open: { "g5-1.1.3": o, "bad id": o, ...Object.fromEntries(bad.map((b, i) => [`g5-2.1.${i}`, b])) } });
    expect(p?.open).toEqual({ "g5-1.1.3": o });
    expect(parsePerson({ ...person("Tiger"), open: "x" })?.open).toEqual({});
  });
  it("nothing or nonsense stored gives nobody, never an error", () => {
    for (const raw of [null, "", "{", "[]", '{"v":2,"people":[]}', '{"v":1,"people":5}']) expect(parsePeople(raw)).toEqual([]);
  });
});

it("the age suggests a grade: 5 Kindergarten, 10 Grade 5, 13 and older Grade 8", () => {
  expect([5, 10, 13, 14].map(gradeForAge)).toEqual(["gk", "g5", "g8", "g8"]);
});

describe("the people on the device", () => {
  let store: Map<string, string>;
  beforeEach(() => {
    store = new Map();
    vi.stubGlobal("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) });
  });
  afterEach(() => vi.unstubAllGlobals());
  it("two profiles are kept apart, under the app's own names", () => {
    addPerson("Tiger", 10, "dog"); addPerson("Dad", 14);
    updatePerson({ ...findPerson("Tiger")!, done: { "g5-1.1.3": "111111111" } });
    expect(findPerson("dad")).toEqual(person("Dad", 14));
    expect(findPerson("Tiger")).toMatchObject({ pet: "dog", done: { "g5-1.1.3": "111111111" } });
    expect([...store.keys()]).toEqual(["aam.people.v1"]);
  });
  it("the current one: the one chosen, else the first", () => {
    expect(currentPerson()).toBeNull();
    addPerson("Tiger", 10); addPerson("Dad", 14);
    expect(currentPerson()?.nick).toBe("Tiger");
    setCurrent("Dad");
    expect(currentPerson()?.nick).toBe("Dad");
    deletePerson("Dad");
    expect(currentPerson()?.nick).toBe("Tiger");
  });
  it("a new nickname for a person keeps everything else; never one already used", () => {
    addPerson("Tiger", 10, "dog"); addPerson("Dad", 14);
    expect(renamePerson("Tiger", "dad")).toBe("taken");
    expect(renamePerson("Tiger", "TIGER")).toMatchObject({ nick: "TIGER", pet: "dog" });
    expect(renamePerson("tiger", "Red Fox")).toMatchObject({ nick: "Red Fox", age: 10, pet: "dog" });
    expect(loadPeople().map((p) => p.nick)).toEqual(["Red Fox", "Dad"]);
  });
  it("deletes a nickname (any capitals) and keeps the others", () => {
    addPerson("Tiger", 10); addPerson("Dad", 14);
    expect(deletePerson("tiger")).toBe(true);
    expect(loadPeople().map((p) => p.nick)).toEqual(["Dad"]);
    expect(deletePerson("Nobody")).toBe(false);
  });
  it("storage full: the page goes on with what could not be kept", () => {
    addPerson("Tiger", 10);
    const set = localStorage.setItem;
    localStorage.setItem = () => { throw new Error("full"); };
    addPerson("Dad", 14); setCurrent("Dad");
    expect(loadPeople().map((p) => p.nick)).toEqual(["Tiger", "Dad"]);
    expect(currentPerson()?.nick).toBe("Dad");
    localStorage.setItem = set;
    expect(updatePerson(findPerson("Dad")!)).toBe(true); // kept again
    setCurrent("Tiger");
    expect(parsePeople(store.get("aam.people.v1")!)).toHaveLength(2);
  });
});

describe("blocks in turn", () => {
  it("block 1 first, then 2 … 5, then block 1 again", () => {
    const p = person("Tiger"), seen: number[] = [];
    for (let i = 0; i < 7; i++) { seen.push(blockFor(p, "g6-2.1.1")); p.block["g6-2.1.1"] = nextBlock(p, "g6-2.1.1"); }
    expect(seen).toEqual([1, 2, 3, 4, 5, 1, 2]);
  });
});
