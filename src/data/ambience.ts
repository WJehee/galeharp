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
    id: "hamlet",
    label: "Hamlet",
    description:
      "A quiet handful of farmsteads: birdsong, hens in the yard, and livestock in the fields.",
    sounds: {
      birds: 0.35,
      chickens: 0.25,
      sheep: 0.2,
      cows: 0.15,
    },
  },
  {
    id: "village",
    label: "Village",
    description:
      "A small village going about its day: voices on the square, the inn, and dogs in the lanes.",
    sounds: {
      "village-square": 0.5,
      tavern: 0.25,
      chickens: 0.2,
      "dog-barking": 0.15,
    },
  },
  {
    id: "town",
    label: "Town",
    description:
      "A living town: market crowds, a blacksmith at the anvil, and bells in the distance.",
    sounds: {
      "medieval-market": 0.55,
      blacksmith: 0.25,
      "church-bells": 0.2,
      "dog-barking": 0.1,
    },
  },
  {
    id: "dungeon",
    label: "Dungeon",
    description:
      "Deep underground: a dark drone, guttering torchlight, and water dripping in the black.",
    sounds: {
      "murky-midnight": 0.45,
      torch: 0.4,
      droplets: 0.3,
    },
  },
  {
    id: "ruin",
    label: "Ruin",
    description:
      "Broken walls open to the sky: ghostly drones, cold wind, and crows among the stones.",
    sounds: {
      "lost-souls": 0.5,
      wind: 0.3,
      crows: 0.2,
    },
  },
  {
    id: "camping",
    label: "Camping",
    description:
      "A night camp on the road: a crackling fire, crickets, and an owl somewhere in the dark.",
    sounds: {
      campfire: 0.6,
      crickets: 0.35,
      "wind-in-trees": 0.25,
      owl: 0.15,
    },
  },
];

/** The preset selected on first load: no ambience layer. */
export const DEFAULT_AMBIENCE_ID = "none";

/** Lookup map from preset id to preset. */
export const ambienceById: Map<string, AmbiencePreset> = new Map(
  ambiencePresets.map((p) => [p.id, p]),
);
