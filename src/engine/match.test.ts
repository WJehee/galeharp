import type { Sound } from "@/types/sound";
import { describe, expect, it } from "vitest";
import { matchSoundscape, rankSounds, scoreSound } from "./match";

const catalog: Sound[] = [
  {
    id: "thunder",
    label: "Thunder",
    src: "",
    category: "rain",
    tags: ["thunder", "storm", "rumble"],
  },
  {
    id: "heavy-rain",
    label: "Heavy Rain",
    src: "",
    category: "rain",
    tags: ["rain", "storm", "wet"],
  },
  {
    id: "birds",
    label: "Birds",
    src: "",
    category: "animals",
    tags: ["birds", "calm", "day"],
  },
  {
    id: "wind",
    label: "Wind",
    src: "",
    category: "nature",
    tags: ["wind", "calm"],
  },
];

describe("scoreSound", () => {
  it("counts shared tags", () => {
    expect(scoreSound(["storm", "rain"], catalog[1])).toBe(2);
    expect(scoreSound(["calm"], catalog[2])).toBe(1);
    expect(scoreSound(["urban"], catalog[2])).toBe(0);
  });
});

describe("rankSounds", () => {
  it("orders by score and excludes non-matches", () => {
    const ranked = rankSounds(["storm", "rain", "wet"], { catalog });
    expect(ranked.map((r) => r.sound.id)).toEqual(["heavy-rain", "thunder"]);
    expect(ranked[0].score).toBe(3);
  });

  it("returns nothing when no tags match", () => {
    expect(rankSounds(["jungle"], { catalog })).toEqual([]);
  });
});

describe("matchSoundscape", () => {
  it("includes the strongest matches for a storm", () => {
    const mix = matchSoundscape(["thunder", "storm", "rain"], 1, { catalog });
    expect(Object.keys(mix).sort()).toEqual(["heavy-rain", "thunder"]);
  });

  it("makes the best match the loudest", () => {
    const mix = matchSoundscape(["storm", "rain", "wet"], 1, { catalog });
    // heavy-rain matches 3 tags, thunder matches 1 -> heavy-rain louder.
    expect(mix["heavy-rain"]).toBeGreaterThan(mix.thunder);
  });

  it("scales volume by intensity", () => {
    const loud = matchSoundscape(["calm"], 1, { catalog });
    const quiet = matchSoundscape(["calm"], 0.4, { catalog });
    expect(quiet.wind).toBeLessThan(loud.wind);
    expect(quiet.wind).toBeCloseTo(loud.wind * 0.4, 5);
  });

  it("caps the number of layers", () => {
    const mix = matchSoundscape(["calm", "storm", "rain", "wind", "birds"], 1, {
      catalog,
      maxSounds: 2,
    });
    expect(Object.keys(mix)).toHaveLength(2);
  });

  it("returns an empty mix when nothing matches", () => {
    expect(matchSoundscape(["nonexistent"], 1, { catalog })).toEqual({});
  });
});
