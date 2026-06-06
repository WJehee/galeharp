import { describe, expect, it } from "vitest";
import { diceRange, parseDice, rollDice } from "./dice";

/** Deterministic RNG returning each value in sequence, then repeating. */
function seededRng(values: number[]): () => number {
  let i = 0;
  return () => {
    const v = values[i % values.length];
    i += 1;
    return v;
  };
}

describe("parseDice", () => {
  it("parses simple notation", () => {
    expect(parseDice("2d6")).toEqual({ count: 2, sides: 6, modifier: 0 });
  });

  it("parses a modifier and whitespace", () => {
    expect(parseDice(" 3d6 + 2 ")).toEqual({ count: 3, sides: 6, modifier: 2 });
    expect(parseDice("1d20-1")).toEqual({ count: 1, sides: 20, modifier: -1 });
  });

  it("rejects invalid notation", () => {
    expect(() => parseDice("d6")).toThrow();
    expect(() => parseDice("0d6")).toThrow();
    expect(() => parseDice("2d1")).toThrow();
    expect(() => parseDice("hello")).toThrow();
  });
});

describe("rollDice", () => {
  it("is deterministic with a seeded rng", () => {
    // rng 0 -> die face 1; rng just under 1 -> max face.
    const lo = rollDice("2d6", seededRng([0]));
    expect(lo).toEqual({ total: 2, dice: [1, 1], modifier: 0 });

    const hi = rollDice("2d6", seededRng([0.999]));
    expect(hi.dice).toEqual([6, 6]);
    expect(hi.total).toBe(12);
  });

  it("applies the modifier to the total", () => {
    const roll = rollDice("1d6+3", seededRng([0]));
    expect(roll.total).toBe(4);
    expect(roll.modifier).toBe(3);
  });
});

describe("diceRange", () => {
  it("returns inclusive min and max", () => {
    expect(diceRange("2d6")).toEqual({ min: 2, max: 12 });
    expect(diceRange("1d20+1")).toEqual({ min: 2, max: 21 });
  });
});
