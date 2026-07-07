import type { AmbiencePreset } from "@/types/sound";

/**
 * Built-in ambience presets.
 *
 * An ambience is a second soundscape layer, independent of the weather: the
 * hex flower keeps driving the weather mix while the chosen preset plays
 * underneath it (see src/stores/sound.ts). Presets reference catalog sounds
 * by id, just like hex events do.
 */
export const ambiencePresets: AmbiencePreset[] = [
  {
    id: "none",
    label: "None",
    description: "No extra layer; only the weather plays.",
    sounds: {},
  },
  {
    id: "ruins-dungeons",
    label: "Ruins & Dungeons",
    description:
      "A haunted underground bed: ghostly drones and dripping water in dark, ruined halls.",
    sounds: {
      "lost-souls": 0.5,
      "murky-midnight": 0.45,
      droplets: 0.3,
    },
  },
  {
    id: "medieval-town",
    label: "Medieval Town",
    description:
      "A living town: market crowds, a blacksmith at the anvil, and animals in the streets.",
    sounds: {
      "medieval-market": 0.6,
      blacksmith: 0.25,
      chickens: 0.15,
      "dog-barking": 0.1,
    },
  },
];

/** The preset selected on first load: no ambience layer. */
export const DEFAULT_AMBIENCE_ID = "none";

/** Lookup map from preset id to preset. */
export const ambienceById: Map<string, AmbiencePreset> = new Map(
  ambiencePresets.map((p) => [p.id, p]),
);
