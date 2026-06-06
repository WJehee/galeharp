import { WEATHER_FLOWER } from "@/data/flowers";
import { describe, expect, it } from "vitest";
import { matchSoundscape } from "./match";
import { getNode, rollFlower } from "./navigate";

/** A simple seeded PRNG (mulberry32) for a deterministic play session. */
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe("playing the weather flower", () => {
  it("stays on valid cells and always has a soundscape over a long walk", () => {
    const rng = mulberry32(12345);
    let current = WEATHER_FLOWER.start;
    const visited = new Set<number>([current]);

    for (let step = 0; step < 500; step++) {
      const outcome = rollFlower(WEATHER_FLOWER, current, rng);
      expect(outcome.to).toBeGreaterThanOrEqual(1);
      expect(outcome.to).toBeLessThanOrEqual(19);

      current = outcome.to;
      visited.add(current);

      const node = getNode(WEATHER_FLOWER, current);
      expect(node).toBeDefined();
      const mix = matchSoundscape(node?.tags ?? [], node?.intensity);
      expect(Object.keys(mix).length).toBeGreaterThan(0);
    }

    // The walk should be ergodic: a long session reaches most of the flower.
    expect(visited.size).toBeGreaterThanOrEqual(15);
  });
});
