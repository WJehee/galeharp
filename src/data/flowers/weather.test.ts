import { matchSoundscape } from "@/engine/match";
import { describe, expect, it } from "vitest";
import { WEATHER_FLOWER } from "./weather";

describe("weather flower", () => {
  it("covers cells 1..19", () => {
    const ids = WEATHER_FLOWER.nodes.map((n) => n.id).sort((a, b) => a - b);
    expect(ids).toEqual([...Array(19)].map((_, i) => i + 1));
  });

  it("matches real catalog sounds for every event", () => {
    for (const node of WEATHER_FLOWER.nodes) {
      const mix = matchSoundscape(node.tags, node.intensity);
      expect(
        Object.keys(mix).length,
        `cell ${node.id} (${node.label}) matched no sounds`,
      ).toBeGreaterThan(0);
    }
  });

  it("makes stormier events louder than calm ones", () => {
    const calm = matchSoundscape(
      WEATHER_FLOWER.nodes[0].tags,
      WEATHER_FLOWER.nodes[0].intensity,
    );
    const tempest = matchSoundscape(
      WEATHER_FLOWER.nodes[18].tags,
      WEATHER_FLOWER.nodes[18].intensity,
    );
    const peak = (mix: Record<string, number>) =>
      Math.max(...Object.values(mix));
    expect(peak(tempest)).toBeGreaterThan(peak(calm));
  });
});
