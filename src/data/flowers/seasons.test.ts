import { matchSoundscape } from "@/engine/match";
import { describe, expect, it } from "vitest";
import { AUTUMN_FLOWER } from "./autumn";
import { builtInFlowers } from "./index";
import { SPRING_FLOWER } from "./spring";
import { SUMMER_FLOWER } from "./summer";
import { WINTER_FLOWER } from "./winter";

const SEASONS = [SPRING_FLOWER, SUMMER_FLOWER, AUTUMN_FLOWER, WINTER_FLOWER];

describe.each(SEASONS.map((f) => [f.name, f] as const))(
  "%s flower",
  (_name, flower) => {
    it("covers cells 1..19", () => {
      const ids = flower.nodes.map((n) => n.id).sort((a, b) => a - b);
      expect(ids).toEqual([...Array(19)].map((_, i) => i + 1));
    });

    it("matches real catalog sounds for every event", () => {
      for (const node of flower.nodes) {
        const mix = matchSoundscape(node.tags, node.intensity);
        expect(
          Object.keys(mix).length,
          `cell ${node.id} (${node.label}) matched no sounds`,
        ).toBeGreaterThan(0);
      }
    });

    it("makes the peak event louder than the calm start", () => {
      const calm = matchSoundscape(
        flower.nodes[0].tags,
        flower.nodes[0].intensity,
      );
      const peak = matchSoundscape(
        flower.nodes[18].tags,
        flower.nodes[18].intensity,
      );
      const loudest = (mix: Record<string, number>) =>
        Math.max(...Object.values(mix));
      expect(loudest(peak)).toBeGreaterThan(loudest(calm));
    });
  },
);

describe("seasons registry", () => {
  it("ships each season as a built-in with a unique id", () => {
    const ids = builtInFlowers.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const flower of SEASONS) {
      expect(ids).toContain(flower.id);
      expect(flower.builtIn).toBe(true);
    }
  });
});
