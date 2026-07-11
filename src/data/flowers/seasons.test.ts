import { buildSoundscape } from "@/engine/soundscape";
import { describe, expect, it } from "vitest";
import { AUTUMN_FLOWER } from "./autumn";
import { GREEN_FLOWER } from "./green";
import { GREY_FLOWER } from "./grey";
import { HARVEST_FLOWER } from "./harvest";
import { builtInFlowers, builtInGroups } from "./index";
import { SPRING_FLOWER } from "./spring";
import { SUMMER_FLOWER } from "./summer";
import { WINTER_FLOWER } from "./winter";

const SEASONS = [
  SPRING_FLOWER,
  SUMMER_FLOWER,
  AUTUMN_FLOWER,
  WINTER_FLOWER,
  GREY_FLOWER,
  GREEN_FLOWER,
  HARVEST_FLOWER,
];

describe.each(SEASONS.map((f) => [f.name, f] as const))(
  "%s flower",
  (_name, flower) => {
    it("covers cells 1..19", () => {
      const ids = flower.nodes.map((n) => n.id).sort((a, b) => a - b);
      expect(ids).toEqual([...Array(19)].map((_, i) => i + 1));
    });

    it("uses only real catalog sounds for every event", () => {
      for (const node of flower.nodes) {
        const mix = buildSoundscape(node.sounds);
        expect(
          Object.keys(mix).length,
          `cell ${node.id} (${node.label}) has no playable sounds`,
        ).toBe(Object.keys(node.sounds).length);
        expect(Object.keys(mix).length).toBeGreaterThan(0);
      }
    });

    it("makes the peak event louder than the calm start", () => {
      const calm = buildSoundscape(flower.nodes[0].sounds);
      const peak = buildSoundscape(flower.nodes[18].sounds);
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

  it("groups the built-ins into Mythic Bastionland and 4 Seasons", () => {
    const labels = builtInGroups.map((g) => g.label);
    expect(labels).toEqual(["Mythic Bastionland", "4 Seasons"]);
    const mythic = builtInGroups[0].flowers.map((f) => f.id);
    expect(mythic).toEqual(["mythic-grey", "mythic-green", "mythic-harvest"]);
    const fourSeasons = builtInGroups[1].flowers.map((f) => f.id);
    expect(fourSeasons).toEqual(["spring", "summer", "autumn", "winter"]);
    expect(builtInGroups.flatMap((g) => g.flowers)).toEqual(builtInFlowers);
  });
});
