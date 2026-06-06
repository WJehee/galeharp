import { DEFAULT_2D6_DIRECTIONS } from "@/engine/hexflower";
import type { HexFlower } from "@/types/engine";

/**
 * Winter hex flower.
 *
 * Still, crystalline cold sits at the bottom (cell 1) and builds toward a
 * full whiteout blizzard at the top (cell 19), with "steady snowfall" near
 * the center (cell 10). Each cell plays its chosen sounds, each at its own
 * volume.
 */
export const WINTER_FLOWER: HexFlower = {
  id: "winter",
  name: "Winter",
  description:
    "Deep cold and snow. Crisp, silent frost gives way to drifting snow, biting wind, and a roaring blizzard.",
  roll: "2d6",
  directions: DEFAULT_2D6_DIRECTIONS,
  start: 10,
  builtIn: true,
  nodes: [
    {
      id: 1,
      label: "Crisp Sunshine",
      description: "A clear, brilliant cold under a low winter sun.",
      color: "#DCEBF5",
      icon: "🌞",
      sounds: { birds: 0.4, "walk-in-snow": 0.4, "wind-chimes": 0.4 },
    },
    {
      id: 2,
      label: "Still Frost",
      description: "A silent, frozen morning rimed in white.",
      color: "#D2E4F0",
      icon: "❄️",
      sounds: { "walk-in-snow": 0.4, birds: 0.4, "wind-chimes": 0.4 },
    },
    {
      id: 3,
      label: "Cold & Clear",
      description: "Sharp, dry air under a pale cloudless sky.",
      color: "#C8DEEC",
      icon: "🌤️",
      sounds: { wind: 0.45, "walk-in-snow": 0.45, birds: 0.45 },
    },
    {
      id: 4,
      label: "Light Breeze",
      description: "A thin cold wind whispers over the frozen ground.",
      color: "#BFD6E6",
      icon: "🍃",
      sounds: { wind: 0.45, "wind-in-trees": 0.45, "wind-chimes": 0.45 },
    },
    {
      id: 5,
      label: "Grey Cold",
      description: "Flat overcast and a damp, penetrating chill.",
      color: "#B2C6D6",
      icon: "☁️",
      sounds: { wind: 0.5, "howling-wind": 0.5, crows: 0.5 },
    },
    {
      id: 6,
      label: "Frozen Fog",
      description: "Freezing fog hangs in the air and crusts the branches.",
      color: "#C2CFD8",
      icon: "🌫️",
      sounds: { droplets: 0.5, "walk-in-snow": 0.5, crows: 0.5 },
    },
    {
      id: 7,
      label: "First Flakes",
      description: "Scattered snowflakes drift down through the still air.",
      color: "#CBD8E2",
      icon: "🌨️",
      sounds: { "walk-in-snow": 0.5, wind: 0.5, "wind-chimes": 0.5 },
    },
    {
      id: 8,
      label: "Hard Freeze",
      description: "A bitter, motionless cold that bites at exposed skin.",
      color: "#AEC2D2",
      icon: "🥶",
      sounds: { wind: 0.55, "walk-in-snow": 0.55, crows: 0.55 },
    },
    {
      id: 9,
      label: "Light Snow",
      description: "Soft snow falls quietly, dusting the ground white.",
      color: "#D8E2EC",
      icon: "🌨️",
      sounds: { "walk-in-snow": 0.55, wind: 0.55, "wind-in-trees": 0.55 },
    },
    {
      id: 10,
      label: "Steady Snowfall",
      description: "Thick snow falls steadily through the cold, hushed air.",
      color: "#9FB4C6",
      icon: "❄️",
      sounds: { "walk-in-snow": 0.6, "howling-wind": 0.6, wind: 0.6 },
    },
    {
      id: 11,
      label: "Biting Wind",
      description: "A cutting wind drives the cold straight through cloaks.",
      color: "#90A6BA",
      icon: "💨",
      sounds: { "howling-wind": 0.6, wind: 0.6, "wind-chimes": 0.6 },
    },
    {
      id: 12,
      label: "Sleet",
      description: "Half-frozen rain rattles down and slicks the ground.",
      color: "#82A0AE",
      icon: "🌨️",
      sounds: { "heavy-rain": 0.65, "howling-wind": 0.65, droplets: 0.65 },
    },
    {
      id: 13,
      label: "Deep Freeze",
      description: "A killing cold settles in and everything turns to ice.",
      color: "#BBD2DE",
      icon: "🧊",
      sounds: { wind: 0.65, "walk-in-snow": 0.65, crows: 0.65 },
    },
    {
      id: 14,
      label: "Drifting Wind",
      description: "Wind lifts loose snow and sculpts it into drifts.",
      color: "#7A93A6",
      icon: "🌬️",
      sounds: { "howling-wind": 0.7, "walk-in-snow": 0.7, wind: 0.7 },
    },
    {
      id: 15,
      label: "Heavy Snow",
      description: "Dense snow falls fast, burying the land in white.",
      color: "#88A0AE",
      icon: "🌨️",
      sounds: {
        "walk-in-snow": 0.75,
        "howling-wind": 0.75,
        "wind-in-trees": 0.75,
      },
    },
    {
      id: 16,
      label: "Ice Storm",
      description: "Freezing rain glazes every surface in cracking ice.",
      color: "#9FB8C2",
      icon: "🧊",
      sounds: { "heavy-rain": 0.8, "howling-wind": 0.8, "walk-in-snow": 0.8 },
    },
    {
      id: 17,
      label: "Thundersnow",
      description:
        "Rare lightning flares through the falling snow as thunder rolls.",
      color: "#56697A",
      icon: "⛈️",
      sounds: { thunder: 0.85, "howling-wind": 0.85, "walk-in-snow": 0.85 },
    },
    {
      id: 18,
      label: "Snow Gale",
      description: "A roaring wind hurls snow sideways in blinding sheets.",
      color: "#3E4E5C",
      icon: "🌪️",
      sounds: {
        "howling-wind": 0.9,
        "walk-in-snow": 0.9,
        "wind-in-trees": 0.9,
      },
    },
    {
      id: 19,
      label: "Blizzard",
      description:
        "A total whiteout: shrieking wind, driving snow, and a cold that kills.",
      color: "#2A3640",
      icon: "🌨️",
      sounds: { "howling-wind": 1, "walk-in-snow": 1, wolf: 1 },
    },
  ],
};
