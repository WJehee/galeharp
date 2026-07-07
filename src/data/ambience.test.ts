import { buildSoundscape } from "@/engine/soundscape";
import { describe, expect, it } from "vitest";
import { DEFAULT_AMBIENCE_ID, ambienceById, ambiencePresets } from "./ambience";

describe("ambience presets", () => {
  it("ships each preset with a unique id", () => {
    const ids = ambiencePresets.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("includes the default silent preset", () => {
    const none = ambienceById.get(DEFAULT_AMBIENCE_ID);
    expect(none).toBeDefined();
    expect(none?.sounds).toEqual({});
  });

  it("uses only real catalog sounds at sensible volumes", () => {
    for (const preset of ambiencePresets) {
      const mix = buildSoundscape(preset.sounds);
      expect(
        Object.keys(mix).length,
        `preset ${preset.id} references unknown sounds`,
      ).toBe(Object.keys(preset.sounds).length);
      for (const volume of Object.values(preset.sounds)) {
        expect(volume).toBeGreaterThan(0);
        expect(volume).toBeLessThanOrEqual(1);
      }
    }
  });

  it("has audible presets besides the silent one", () => {
    const audible = ambiencePresets.filter(
      (p) => Object.keys(p.sounds).length > 0,
    );
    expect(audible.length).toBeGreaterThanOrEqual(2);
  });
});
