import { describe, expect, it } from "vitest";
import { buildSoundscape, mergeMixes } from "./soundscape";

describe("buildSoundscape", () => {
  it("plays each chosen sound at its own volume", () => {
    const mix = buildSoundscape({ birds: 0.4, wind: 0.8 });
    expect(mix).toEqual({ birds: 0.4, wind: 0.8 });
  });

  it("clamps volumes to 0..1", () => {
    const mix = buildSoundscape({ birds: 5, wind: -1 });
    expect(mix.birds).toBe(1);
    expect(mix.wind).toBe(0);
  });

  it("skips ids that are not in the catalog", () => {
    const mix = buildSoundscape({ birds: 0.5, "not-a-real-sound": 0.5 });
    expect(mix).toEqual({ birds: 0.5 });
  });

  it("returns an empty mix when there are no sounds", () => {
    expect(buildSoundscape({})).toEqual({});
  });
});

describe("mergeMixes", () => {
  it("combines layers with disjoint sounds", () => {
    const merged = mergeMixes({ birds: 0.4 }, { "lost-souls": 0.5 });
    expect(merged).toEqual({ birds: 0.4, "lost-souls": 0.5 });
  });

  it("lets the loudest layer win on overlap", () => {
    const merged = mergeMixes({ droplets: 0.6 }, { droplets: 0.3 });
    expect(merged).toEqual({ droplets: 0.6 });
    expect(mergeMixes({ droplets: 0.2 }, { droplets: 0.7 })).toEqual({
      droplets: 0.7,
    });
  });

  it("is unchanged by an empty layer", () => {
    expect(mergeMixes({ birds: 0.4 }, {})).toEqual({ birds: 0.4 });
    expect(mergeMixes()).toEqual({});
  });
});
