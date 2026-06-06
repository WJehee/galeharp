import { DIRECTIONS, type Direction } from "@/types/engine";
import { describe, expect, it } from "vitest";
import { HEX_POSITIONS, standardMap, standardNeighbor } from "./hexflower";

const OPPOSITE: Record<Direction, Direction> = {
  up: "down",
  down: "up",
  upRight: "downLeft",
  downLeft: "upRight",
  downRight: "upLeft",
  upLeft: "downRight",
};

const ALL_IDS = HEX_POSITIONS.map((p) => p.id);

describe("hex flower geometry", () => {
  it("has 19 uniquely-numbered cells", () => {
    expect(ALL_IDS).toHaveLength(19);
    expect(new Set(ALL_IDS)).toEqual(
      new Set([...Array(19)].map((_, i) => i + 1)),
    );
  });

  it("gives the center cell (10) its six in-grid neighbours", () => {
    expect(standardMap(10)).toEqual({
      up: 15,
      down: 5,
      upRight: 13,
      downRight: 8,
      upLeft: 12,
      downLeft: 7,
    });
  });

  it("keeps every neighbour on the board (1..19)", () => {
    for (const id of ALL_IDS) {
      for (const dir of DIRECTIONS) {
        const n = standardNeighbor(id, dir);
        expect(n).toBeGreaterThanOrEqual(1);
        expect(n).toBeLessThanOrEqual(19);
      }
    }
  });

  it("wraps off-grid moves back onto the opposite edge", () => {
    // The flower is topologically a torus, so wraps shear laterally rather than
    // mapping straight top-to-bottom. These values are verified by the cube math
    // and are mutually consistent with the symmetry invariant below.
    expect(standardNeighbor(19, "up")).toBe(4);
    expect(standardNeighbor(1, "down")).toBe(16);
    expect(standardNeighbor(1, "downRight")).toBe(14);
  });

  it("is symmetric: a -> b in dir implies b -> a in the opposite dir", () => {
    for (const id of ALL_IDS) {
      for (const dir of DIRECTIONS) {
        const neighbour = standardNeighbor(id, dir);
        expect(standardNeighbor(neighbour, OPPOSITE[dir])).toBe(id);
      }
    }
  });

  it("never maps a cell to itself geometrically", () => {
    for (const id of ALL_IDS) {
      for (const dir of DIRECTIONS) {
        expect(standardNeighbor(id, dir)).not.toBe(id);
      }
    }
  });
});
