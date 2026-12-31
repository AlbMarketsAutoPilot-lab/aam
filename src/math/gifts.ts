// dgm's 55 gifts: names, points and pictures (src/render/art-gifts.ts). Kept for the pet's shop (step 8 of docs/PLAN.md);
// nothing in the app uses them yet.
export interface Gift {
  /** Also the name of its picture (src/render/art-gifts.ts). */
  id: string;
  name: string;
  /** The math points that unlock it. */
  points: number;
  /** Its collection (a heading on a player's Gifts page). */
  collection: string;
}

const C = { snacks: "Cozy Snacks", pals: "Pocket Pals", gear: "Street Gear", space: "Space Trip", wild: "Wild Aesthetic",
  sport: "Game Day", legends: "Legends", ranks: "Rank Emblems" } as const;

const g = (id: string, name: string, points: number, collection: string): Gift => ({ id, name, points, collection });

/** Every gift, in the order they unlock (owner, 30 Nov 2026: 10 … 1,000, then every 200 to 3,000, then every 250 to
 * 10,000). */
export const GIFTS: Gift[] = [
  g("boba-tea", "Boba Tea", 10, C.snacks), g("ramen-bowl", "Ramen Bowl", 25, C.snacks), g("dumplings", "Dumplings", 50, C.snacks),
  g("mochi", "Mochi", 75, C.snacks), g("pancake-stack", "Pancake Stack", 100, C.snacks), g("taco", "Taco", 150, C.snacks),
  g("donut", "Donut", 200, C.snacks),
  g("capybara", "Capybara", 250, C.pals), g("axolotl", "Axolotl", 300, C.pals), g("red-panda", "Red Panda", 350, C.pals),
  g("shiba", "Shiba", 400, C.pals), g("penguin", "Penguin", 500, C.pals), g("otter", "Otter", 600, C.pals), g("sloth", "Sloth", 700, C.pals),
  g("headphones", "Headphones", 800, C.gear), g("sneakers", "Sneakers", 900, C.gear), g("bronze-badge", "Bronze Badge", 1000, C.ranks),
  g("skateboard", "Skateboard", 1200, C.gear), g("game-controller", "Game Controller", 1400, C.gear),
  g("instant-camera", "Instant Camera", 1600, C.gear), g("smartwatch", "Smartwatch", 1800, C.gear),
  g("silver-badge", "Silver Badge", 2000, C.ranks), g("e-scooter", "E-Scooter", 2200, C.gear),
  g("rocket", "Rocket", 2400, C.space), g("ringed-planet", "Ringed Planet", 2600, C.space), g("ufo", "UFO", 2800, C.space),
  g("gold-badge", "Gold Badge", 3000, C.ranks), g("astronaut-helmet", "Astronaut Helmet", 3250, C.space), g("comet", "Comet", 3500, C.space),
  g("satellite", "Satellite", 3750, C.space), g("galaxy", "Galaxy", 4000, C.space),
  g("mushroom", "Mushroom", 4250, C.wild), g("monstera-leaf", "Monstera Leaf", 4500, C.wild), g("cactus", "Cactus", 4750, C.wild),
  g("platinum-badge", "Platinum Badge", 5000, C.ranks), g("diamonds", "Diamonds", 5250, C.wild), g("rainbow-cloud", "Rainbow Cloud", 5500, C.wild),
  g("butterfly", "Butterfly", 5750, C.wild), g("sunflower", "Sunflower", 6000, C.wild),
  g("basketball", "Basketball", 6250, C.sport), g("soccer-ball", "Soccer Ball", 6500, C.sport), g("surfboard", "Surfboard", 6750, C.sport),
  g("bmx", "BMX", 7000, C.sport), g("snowboard", "Snowboard", 7250, C.sport), g("diamond-badge", "Diamond Badge", 7500, C.ranks),
  g("boxing-gloves", "Boxing Gloves", 7750, C.sport), g("racing-helmet", "Racing Helmet", 8000, C.sport),
  g("kitsune", "Kitsune", 8250, C.legends), g("phoenix", "Phoenix", 8500, C.legends), g("dragon", "Dragon", 8750, C.legends),
  g("griffin", "Griffin", 9000, C.legends), g("fenrir", "Fenrir", 9250, C.legends), g("kraken", "Kraken", 9500, C.legends),
  g("unicorn", "Unicorn", 9750, C.legends), g("legend-crown", "Legend Crown", 10000, C.ranks),
];

/** The collections, in the order a player's Gifts page shows them. */
export const COLLECTIONS: string[] = [C.snacks, C.pals, C.gear, C.space, C.wild, C.sport, C.legends, C.ranks];

const BY_ID = new Map(GIFTS.map((x) => [x.id, x]));
export const giftById = (id: string): Gift | null => BY_ID.get(id) ?? null;
