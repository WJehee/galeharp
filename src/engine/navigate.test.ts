import { WEATHER_FLOWER } from "@/data/flowers";
import type { HexFlower } from "@/types/engine";
import { describe, expect, it } from "vitest";
import { nextNode, rollFlower } from "./navigate";

describe("nextNode", () => {
  it("stays put on 'stay'", () => {
    expect(nextNode(WEATHER_FLOWER, 10, "stay")).toBe(10);
  });

  it("uses geometric navigation by default", () => {
    expect(nextNode(WEATHER_FLOWER, 10, "up")).toBe(15);
    expect(nextNode(WEATHER_FLOWER, 10, "down")).toBe(5);
  });

  it("respects a per-node map override", () => {
    const flower: HexFlower = {
      ...WEATHER_FLOWER,
      nodes: WEATHER_FLOWER.nodes.map((n) =>
        n.id === 10 ? { ...n, map: { up: 1 } } : n,
      ),
    };
    expect(nextNode(flower, 10, "up")).toBe(1);
    // Non-overridden directions still use geometry.
    expect(nextNode(flower, 10, "down")).toBe(5);
  });
});

describe("rollFlower", () => {
  it("maps a roll total to a direction and resolves the move", () => {
    // 2d6 with both dice maxed -> total 12 -> 'up' from center 10 -> 15.
    const outcome = rollFlower(WEATHER_FLOWER, 10, () => 0.999);
    expect(outcome.total).toBe(12);
    expect(outcome.direction).toBe("up");
    expect(outcome.from).toBe(10);
    expect(outcome.to).toBe(15);
  });

  it("treats totals with no direction mapping as staying", () => {
    // A flower whose directions map is empty -> every roll stays put.
    const flower: HexFlower = { ...WEATHER_FLOWER, directions: {} };
    const outcome = rollFlower(flower, 7, () => 0);
    expect(outcome.direction).toBe("stay");
    expect(outcome.to).toBe(7);
  });
});
