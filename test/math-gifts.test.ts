// dgm's 55 gifts (owner, 30 Nov 2026), kept for the pet's shop.
import { describe, expect, it } from "vitest";
import { COLLECTIONS, GIFTS, giftById } from "../src/math/gifts";

describe("the gifts", () => {
  it("55 gifts, unique ids, thresholds as approved: 10 … 1,000, every 200 to 3,000, every 250 to 10,000", () => {
    expect(GIFTS).toHaveLength(55);
    expect(new Set(GIFTS.map((x) => x.id)).size).toBe(55);
    const want = [10, 25, 50, 75, 100, 150, 200, 250, 300, 350, 400, 500, 600, 700, 800, 900, 1000];
    for (let v = 1200; v <= 3000; v += 200) want.push(v);
    for (let v = 3250; v <= 10000; v += 250) want.push(v);
    expect(GIFTS.map((x) => x.points)).toEqual(want);
  });
  it("never a long wait: at most 250 points between two gifts", () => {
    for (let i = 1; i < GIFTS.length; i++) expect(GIFTS[i].points - GIFTS[i - 1].points).toBeLessThanOrEqual(250);
  });
  it("the owner's names and collections: the first and last, the owner's changes, the rank emblems", () => {
    expect(GIFTS[0]).toMatchObject({ name: "Boba Tea", points: 10, collection: "Cozy Snacks" });
    expect(GIFTS.at(-1)).toMatchObject({ name: "Legend Crown", points: 10000, collection: "Rank Emblems" });
    expect(giftById("diamonds")?.points).toBe(5250);
    expect(giftById("fenrir")?.points).toBe(9250);
    for (const gone of ["crystal", "pegasus", "teapot"]) expect(giftById(gone)).toBeNull();
    expect(GIFTS.filter((x) => x.collection === "Rank Emblems").map((x) => x.points)).toEqual([1000, 2000, 3000, 5000, 7500, 10000]);
    for (const c of COLLECTIONS.slice(0, 7)) expect(GIFTS.filter((x) => x.collection === c)).toHaveLength(7);
    expect(GIFTS.every((x) => COLLECTIONS.includes(x.collection))).toBe(true);
    for (const x of GIFTS) expect(x.id).toMatch(/^[a-z0-9-]{1,30}$/);
  });
});
