/**
 * Deterministic "astral" sky generator. The same seed always produces the
 * same sky, so each card has its own constellations that never change
 * between visits or renders.
 *
 * Coordinates are in a 100×160 box (card ratio 200×320).
 */

export const SKY_W = 100;
export const SKY_H = 160;

export interface Star { x: number; y: number; r: number; o: number }
export interface Glint { x: number; y: number; s: number; delay: number }
export interface Constellation { points: { x: number; y: number }[] }
export interface Bolt { d: string; side: 'left' | 'right' }

export interface AstralSky {
  stars: Star[];
  glints: Glint[];
  constellations: Constellation[];
  bolts: Bolt[];
}

/** Areas kept clean for legibility: the logo circle and the text panels. */
export interface ClearZone { x: number; y: number; r: number }

function hash(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** mulberry32: tiny, fast, good enough for visuals. */
function rng(seed: string) {
  let a = hash(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const inZone = (x: number, y: number, zones: ClearZone[]) =>
  zones.some((z) => (x - z.x) ** 2 + (y - z.y) ** 2 < z.r ** 2);

export function generateSky(seed: string, clear: ClearZone[] = []): AstralSky {
  const rand = rng(seed);
  const between = (min: number, max: number) => min + rand() * (max - min);

  // Pick a point outside the clear zones (falls back after a few tries).
  const freePoint = (xMin = 4, xMax = SKY_W - 4, yMin = 4, yMax = SKY_H - 4) => {
    for (let i = 0; i < 12; i++) {
      const x = between(xMin, xMax);
      const y = between(yMin, yMax);
      if (!inZone(x, y, clear)) return { x, y };
    }
    return { x: between(xMin, xMax), y: between(yMin, yMax) };
  };

  const stars: Star[] = Array.from({ length: 46 }, () => {
    const p = freePoint();
    return { ...p, r: between(0.15, 0.55), o: between(0.25, 0.9) };
  });

  const glints: Glint[] = Array.from({ length: 5 }, () => {
    const p = freePoint();
    return { ...p, s: between(1.6, 3), delay: between(0, 4) };
  });

  // Constellations live near the edges: top band and side bands.
  const regions = [
    { xMin: 6, xMax: 46, yMin: 8, yMax: 40 },
    { xMin: 54, xMax: 94, yMin: 8, yMax: 40 },
    { xMin: 5, xMax: 30, yMin: 50, yMax: 100 },
    { xMin: 70, xMax: 95, yMin: 50, yMax: 100 },
  ];
  // Two or three of the four regions, chosen by the seed.
  const chosen = regions.filter(() => rand() > 0.35).slice(0, 3);
  if (chosen.length < 2) chosen.push(regions[0], regions[3]);

  const constellations: Constellation[] = chosen.slice(0, 3).map((reg) => {
    const count = 4 + Math.floor(rand() * 3);
    const points = Array.from({ length: count }, () =>
      freePoint(reg.xMin, reg.xMax, reg.yMin, reg.yMax),
    );
    // Order by angle around their centre so lines do not cross too much.
    const cx = points.reduce((s, p) => s + p.x, 0) / count;
    const cy = points.reduce((s, p) => s + p.y, 0) / count;
    points.sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx));
    return { points };
  });

  // Jagged energy bolts climbing the lower side edges.
  const bolt = (side: 'left' | 'right'): Bolt => {
    const baseX = side === 'left' ? 3 : SKY_W - 3;
    const dir = side === 'left' ? 1 : -1;
    let y = SKY_H - 22;
    let d = `M${baseX} ${y.toFixed(1)}`;
    while (y > SKY_H - 70) {
      y -= between(3, 7);
      const x = baseX + dir * between(0.5, 6);
      d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return { d, side };
  };

  return { stars, glints, constellations, bolts: [bolt('left'), bolt('right')] };
}
