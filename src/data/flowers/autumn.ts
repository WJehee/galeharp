import { DEFAULT_2D6_DIRECTIONS } from "@/engine/hexflower";
import type { HexFlower } from "@/types/engine";

/**
 * Autumn hex flower.
 *
 * Crisp, golden weather sits at the bottom (cell 1) and builds toward a wild
 * autumn gale at the top (cell 19), with "grey drizzle" near the center
 * (cell 10). Each cell plays its chosen sounds, each at its own volume.
 */
export const AUTUMN_FLOWER: HexFlower = {
  id: "autumn",
  name: "Autumn",
  description:
    "Harvest and decay. Crisp golden days and rustling leaves slide toward cold fog, driving rain, and tearing gales.",
  roll: "2d6",
  directions: DEFAULT_2D6_DIRECTIONS,
  start: 10,
  builtIn: true,
  nodes: [
    {
      id: 1,
      label: "Golden Light",
      description: "Low warm sun glows through turning leaves.",
      color: "#E8B86A",
      icon: "🍂",
      sounds: { birds: 0.4, "walk-on-leaves": 0.4, "wind-in-trees": 0.4 },
    },
    {
      id: 2,
      label: "Crisp & Clear",
      description: "A cool, bright day with a sharp clean edge to the air.",
      color: "#E0AE5E",
      icon: "🌤️",
      sounds: { birds: 0.4, wind: 0.4, "walk-on-leaves": 0.4 },
    },
    {
      id: 3,
      label: "Rustling Leaves",
      description: "Dry leaves skitter and whisper across the path.",
      color: "#D6A258",
      icon: "🍁",
      sounds: { "walk-on-leaves": 0.45, "wind-in-trees": 0.45, wind: 0.45 },
    },
    {
      id: 4,
      label: "Harvest Calm",
      description: "Still, mellow air over stubbled fields and ripe orchards.",
      color: "#CC9852",
      icon: "🌾",
      sounds: { birds: 0.45, wind: 0.45, crickets: 0.45 },
    },
    {
      id: 5,
      label: "Cool Breeze",
      description: "A brisk breeze sends leaves spinning down.",
      color: "#BE9056",
      icon: "🍃",
      sounds: { wind: 0.5, "wind-in-trees": 0.5, "walk-on-leaves": 0.5 },
    },
    {
      id: 6,
      label: "Overcast Chill",
      description: "Grey cloud settles in and the warmth drains away.",
      color: "#A89564",
      icon: "☁️",
      sounds: { wind: 0.5, "howling-wind": 0.5, crows: 0.5 },
    },
    {
      id: 7,
      label: "Damp Air",
      description: "A raw dampness clings to everything beneath low cloud.",
      color: "#9C9468",
      icon: "🌥️",
      sounds: { droplets: 0.5, wind: 0.5, crows: 0.5 },
    },
    {
      id: 8,
      label: "Autumn Fog",
      description: "Thick cold fog smothers the fields and muffles all sound.",
      color: "#AFB09E",
      icon: "🌫️",
      sounds: { droplets: 0.5, crows: 0.5, owl: 0.5 },
    },
    {
      id: 9,
      label: "Light Drizzle",
      description: "A fine cold drizzle beads on fallen leaves.",
      color: "#8C9476",
      icon: "🌦️",
      sounds: { "light-rain": 0.55, "rain-on-leaves": 0.55, droplets: 0.55 },
    },
    {
      id: 10,
      label: "Grey Drizzle",
      description: "Steady cold drizzle under a flat, sunless sky.",
      color: "#6E7A68",
      icon: "🌧️",
      sounds: { "light-rain": 0.6, "rain-on-window": 0.6, droplets: 0.6 },
    },
    {
      id: 11,
      label: "Sharp Wind",
      description: "A cold wind cuts across the open ground.",
      color: "#7A8270",
      icon: "💨",
      sounds: { wind: 0.6, "howling-wind": 0.6, "wind-in-trees": 0.6 },
    },
    {
      id: 12,
      label: "Steady Rain",
      description: "Cold rain falls without pause, soaking the leaf-litter.",
      color: "#5E6A5C",
      icon: "🌧️",
      sounds: {
        "light-rain": 0.65,
        "heavy-rain": 0.65,
        "rain-on-car-roof": 0.65,
      },
    },
    {
      id: 13,
      label: "First Frost",
      description: "A still, biting cold leaves a white rime by morning.",
      color: "#C4D0C2",
      icon: "❄️",
      sounds: { wind: 0.55, "walk-on-leaves": 0.55, crows: 0.55 },
    },
    {
      id: 14,
      label: "Leaf Storm",
      description: "Howling wind tears the last leaves from the trees.",
      color: "#586252",
      icon: "🌬️",
      sounds: {
        "howling-wind": 0.7,
        "wind-in-trees": 0.7,
        "walk-on-leaves": 0.7,
      },
    },
    {
      id: 15,
      label: "Driving Rain",
      description: "A cold, drenching downpour slants across the land.",
      color: "#46524A",
      icon: "🌧️",
      sounds: { "heavy-rain": 0.75, "rain-on-car-roof": 0.75, droplets: 0.75 },
    },
    {
      id: 16,
      label: "Sleet",
      description: "Half-frozen rain rattles down on a freezing wind.",
      color: "#9CA8AA",
      icon: "🌨️",
      sounds: { "heavy-rain": 0.7, "howling-wind": 0.7, droplets: 0.7 },
    },
    {
      id: 17,
      label: "Autumn Thunder",
      description: "A cold front breaks in thunder and lashing rain.",
      color: "#36423A",
      icon: "⛈️",
      sounds: { thunder: 0.85, "heavy-rain": 0.85, "rain-on-leaves": 0.85 },
    },
    {
      id: 18,
      label: "Howling Gale",
      description: "A roaring storm-wind drives rain and debris before it.",
      color: "#2C362E",
      icon: "🌪️",
      sounds: { "howling-wind": 0.9, "heavy-rain": 0.9, crows: 0.9 },
    },
    {
      id: 19,
      label: "Autumn Tempest",
      description:
        "A wild equinoctial storm: thunder, freezing deluge, and a wind that flattens the reeds.",
      color: "#1E2620",
      icon: "🌩️",
      sounds: { thunder: 1, "heavy-rain": 1, "howling-wind": 1 },
    },
  ],
};
