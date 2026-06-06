import { describe, expect, it } from "vitest";
import { buildSoundscape } from "./soundscape";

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
