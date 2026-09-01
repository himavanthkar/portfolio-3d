// Deterministic city layout. Each "landmark" is a building the player walks up to,
// tied to a content section. Positions are hand-placed for a readable city (no
// Math.random for anything persistent — the scatter below is seeded).

const C = {
  blue: "#2e77d0", red: "#e1413b", green: "#57a639", orange: "#f2a31e",
  purple: "#9c5bd0", teal: "#25b0a0", yellow: "#f4c842", pink: "#e46aa7",
};

export function buildCity() {
  // section: which HUD panel to show. sign: the floating label above the building.
  const buildings = [
    { id: "about",     section: "about",      sign: "ABOUT",        x: 0,   z: -20, w: 11, d: 8,  height: 9,  color: C.blue,   roof: C.red,    beacon: "#7cc9ff" },
    { id: "exp-0",     section: "experience", expIndex: 0, sign: "SJSU RESEARCH", x: -22, z: -12, w: 9,  d: 8,  height: 12, color: C.teal,   roof: C.purple, beacon: "#3fe6cf" },
    { id: "exp-1",     section: "experience", expIndex: 1, sign: "WINIT",         x: -25, z: -33, w: 8,  d: 8,  height: 16, color: C.purple, roof: C.orange, beacon: "#c39bff" },
    { id: "proj-0",    section: "project", projIndex: 0, sign: "REWIND",     x: 18,  z: -10, w: 8,  d: 8,  height: 10, color: C.green,  roof: C.red,    beacon: "#8bff62" },
    { id: "proj-1",    section: "project", projIndex: 1, sign: "DISPATCH",   x: 27,  z: -19, w: 8,  d: 8,  height: 13, color: C.orange, roof: C.blue,   beacon: "#ffd24a" },
    { id: "proj-2",    section: "project", projIndex: 2, sign: "NEUROBOOST", x: 16,  z: -27, w: 8,  d: 8,  height: 14, color: C.red,    roof: C.teal,   beacon: "#ff7a63" },
    { id: "proj-3",    section: "project", projIndex: 3, sign: "AWS MIGRATION", x: 29, z: -34, w: 8, d: 8, height: 9,  color: C.blue,   roof: C.yellow, beacon: "#7cc9ff" },
    { id: "skills",    section: "skills",     sign: "SKILLS",       x: 0,   z: -46, w: 15, d: 9,  height: 8,  color: C.orange, roof: C.purple, beacon: "#ffbe57" },
    { id: "awards",    section: "awards",     sign: "TROPHIES",     x: -18, z: 8,   w: 11, d: 9,  height: 7,  color: C.yellow, roof: C.red,    beacon: "#ffe45c" },
    { id: "contact",   section: "contact",    sign: "CONTACT",      x: 0,   z: -60, w: 10, d: 10, height: 13, color: C.pink,   roof: C.teal,   beacon: "#ff8fc4" },
  ];

  // Grey road strips (visual). Main avenue plus cross streets to each district.
  const roads = [
    { x: 0,   z: -28, w: 6,  d: 92 },   // main avenue (north-south)
    { x: -12, z: -12, w: 30, d: 5 },    // to research lab / awards (left)
    { x: -13, z: -33, w: 30, d: 5 },    // to WinIT (left, back)
    { x: 16,  z: -12, w: 40, d: 5 },    // to projects (right)
    { x: 20,  z: -30, w: 30, d: 5 },    // projects (right, back)
  ];

  const spawn = { x: 0, z: 8, yaw: 0 }; // plaza; yaw 0 looks toward -Z (into the city)

  // Seeded scatter for trees (stable across reloads), kept clear of buildings + avenue.
  let s = 0x9e3779b9 >>> 0;
  const rnd = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
  const nearBuilding = (x, z) =>
    buildings.some((b) => Math.abs(x - b.x) < b.w / 2 + 4 && Math.abs(z - b.z) < b.d / 2 + 4);

  const trees = [];
  for (let i = 0; i < 90 && trees.length < 55; i++) {
    const x = (rnd() - 0.5) * 100;
    const z = 14 - rnd() * 88;
    if (Math.abs(x) < 5) continue;           // keep the avenue clear
    if (nearBuilding(x, z)) continue;
    trees.push({ x, z, s: 0.7 + rnd() * 0.9, kind: rnd() > 0.5 ? 1 : 0 });
  }

  // Coins floating down the avenue as a breadcrumb trail into the city.
  // Skip any that would land inside a building (e.g. the on-axis ABOUT house).
  const coins = [];
  for (let i = 0; i < 11; i++) {
    const cx = (rnd() - 0.5) * 2.5, cz = 3 - i * 6, cy = 2 + rnd() * 0.8;
    if (!nearBuilding(cx, cz)) coins.push({ x: cx, y: cy, z: cz });
  }

  // Clouds
  const clouds = [
    { x: -22, y: 24, z: -10, s: 1.3 }, { x: 20, y: 28, z: -30, s: 1.6 },
    { x: -8, y: 30, z: -50, s: 1.1 }, { x: 26, y: 22, z: 4, s: 1.0 },
  ];

  // Each building is a hollow room. Turn it into wall colliders with a door gap
  // on the +Z face so the player can walk in. Walls are also what Buildings.jsx
  // renders, so visuals and physics line up exactly.
  const WALL_T = 0.6, DOOR_W = 2.6, DOOR_H = 4.2;
  for (const b of buildings) {
    const hw = b.w / 2, hd = b.d / 2, H = b.height;
    const cs = [];
    cs.push({ x: b.x, z: b.z - hd + WALL_T / 2, w: b.w, d: WALL_T, height: H, side: "back" });
    cs.push({ x: b.x - hw + WALL_T / 2, z: b.z, w: WALL_T, d: b.d, height: H, side: "left" });
    cs.push({ x: b.x + hw - WALL_T / 2, z: b.z, w: WALL_T, d: b.d, height: H, side: "right" });
    const seg = hw - DOOR_W / 2; // width of each front segment beside the door
    if (seg > 0.15) {
      cs.push({ x: b.x - (DOOR_W / 2 + seg / 2), z: b.z + hd - WALL_T / 2, w: seg, d: WALL_T, height: H, side: "front" });
      cs.push({ x: b.x + (DOOR_W / 2 + seg / 2), z: b.z + hd - WALL_T / 2, w: seg, d: WALL_T, height: H, side: "front" });
    }
    b.walls = cs;
    b.wallT = WALL_T;
    b.doorW = DOOR_W;
    b.doorH = DOOR_H;
  }
  const colliders = buildings.flatMap((b) => b.walls);

  return { buildings, roads, spawn, trees, coins, clouds, colliders };
}
