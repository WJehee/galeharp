import { DEFAULT_2D6_DIRECTIONS } from "@/engine/hexflower";
import type { HexFlower } from "@/types/engine";

/**
 * Spring hex flower.
 *
 * Soft, renewing weather sits at the bottom (cell 1) and builds toward a
 * thundery spring squall at the top (cell 19), with the season's ordinary
 * "spring shower" near the center (cell 10). Each cell plays its chosen sounds,
 * each at its own volume.
 */
export const SPRING_FLOWER: HexFlower = {
  id: "spring",
  name: "Spring",
  description:
    "Renewal and growth. Gentle blossoms and birdsong give way to fresh showers and the occasional spring squall.",
  roll: "2d6",
  directions: DEFAULT_2D6_DIRECTIONS,
  start: 10,
  builtIn: true,
  nodes: [
    {
      id: 1,
      label: "First Blossom",
      description: "Buds open under a warm sun as bees drift between flowers.",
      color: "#C7E9B0",
      icon: "🌸",
      sounds: { birds: 0.4, beehive: 0.4, "wind-chimes": 0.4 },
    },
    {
      id: 2,
      label: "Birdsong Morning",
      description: "A bright dawn chorus fills the new-leafed trees.",
      color: "#BFE5A6",
      icon: "🐦",
      sounds: { birds: 0.4, woodpecker: 0.4, "wind-in-trees": 0.4 },
    },
    {
      id: 3,
      label: "Mild & Green",
      description: "Soft warmth and the smell of fresh growth on the breeze.",
      color: "#B6E09C",
      icon: "🌱",
      sounds: { birds: 0.45, wind: 0.45, "wind-in-trees": 0.45 },
    },
    {
      id: 4,
      label: "Gentle Breeze",
      description: "A light wind carries pollen and petals across the field.",
      color: "#AEDBA0",
      icon: "🍃",
      sounds: { wind: 0.45, "wind-in-trees": 0.45, "wind-chimes": 0.45 },
    },
    {
      id: 5,
      label: "Drifting Clouds",
      description: "Fair-weather clouds wander a pale blue sky.",
      color: "#A8D3AE",
      icon: "⛅",
      sounds: { birds: 0.5, wind: 0.5, "wind-in-trees": 0.5 },
    },
    {
      id: 6,
      label: "Meadow Hum",
      description: "Insects drone over damp grass warmed by the sun.",
      color: "#A0CDA6",
      icon: "🐝",
      sounds: { crickets: 0.5, beehive: 0.5, birds: 0.5 },
    },
    {
      id: 7,
      label: "Soft Overcast",
      description: "A mild grey sky promises rain but holds it back.",
      color: "#9CC4AC",
      icon: "🌥️",
      sounds: { wind: 0.5, "wind-in-trees": 0.5, birds: 0.5 },
    },
    {
      id: 8,
      label: "Morning Mist",
      description:
        "Cool mist hangs in the hollows before the sun burns it off.",
      color: "#B4CFC2",
      icon: "🌫️",
      sounds: { droplets: 0.5, "wind-in-trees": 0.5, birds: 0.5 },
    },
    {
      id: 9,
      label: "Drizzle",
      description: "A fine warm drizzle freshens the new leaves.",
      color: "#8FBBA8",
      icon: "🌦️",
      sounds: { "light-rain": 0.55, "rain-on-leaves": 0.55, droplets: 0.55 },
    },
    {
      id: 10,
      label: "Spring Shower",
      description: "Steady, gentle rain drums softly on fresh foliage.",
      color: "#74A893",
      icon: "🌧️",
      sounds: {
        "light-rain": 0.6,
        "rain-on-leaves": 0.6,
        "rain-on-window": 0.6,
      },
    },
    {
      id: 11,
      label: "Fresh Wind",
      description: "A brisk, cool wind sweeps over the greening hills.",
      color: "#82A89B",
      icon: "💨",
      sounds: { wind: 0.6, "wind-in-trees": 0.6, "howling-wind": 0.6 },
    },
    {
      id: 12,
      label: "Steady Rain",
      description: "Rain settles in, swelling the streams with snowmelt.",
      color: "#6E9387",
      icon: "🌧️",
      sounds: { "light-rain": 0.65, "rain-on-window": 0.65, droplets: 0.65 },
    },
    {
      id: 13,
      label: "Late Frost",
      description: "A sudden cold night threatens the early blossoms.",
      color: "#CFE0DA",
      icon: "❄️",
      sounds: { wind: 0.55, "howling-wind": 0.55, "wind-chimes": 0.55 },
    },
    {
      id: 14,
      label: "Gusty",
      description: "Strong gusts strip petals and bend the saplings.",
      color: "#6A867C",
      icon: "🌬️",
      sounds: { "howling-wind": 0.65, "wind-in-trees": 0.65, wind: 0.65 },
    },
    {
      id: 15,
      label: "Heavy Downpour",
      description: "A drenching spring rain hammers the soaked earth.",
      color: "#4F7468",
      icon: "🌧️",
      sounds: { "heavy-rain": 0.75, "rain-on-car-roof": 0.75, droplets: 0.75 },
    },
    {
      id: 16,
      label: "Hailstones",
      description: "Sudden hail rattles down through the warm air.",
      color: "#C2D6D0",
      icon: "🌨️",
      sounds: { "heavy-rain": 0.7, "rain-on-tent": 0.7, droplets: 0.7 },
    },
    {
      id: 17,
      label: "Spring Thunder",
      description: "Warm-weather lightning flickers as thunder rolls in.",
      color: "#3E5C53",
      icon: "⛈️",
      sounds: { thunder: 0.85, "heavy-rain": 0.85, "rain-on-leaves": 0.85 },
    },
    {
      id: 18,
      label: "Squall",
      description: "A sudden violent burst of wind and lashing rain.",
      color: "#314A43",
      icon: "🌪️",
      sounds: {
        "howling-wind": 0.9,
        "heavy-rain": 0.9,
        "rain-on-car-roof": 0.9,
      },
    },
    {
      id: 19,
      label: "Tempest of Renewal",
      description:
        "A churning spring storm: thunder, deluge, and shrieking wind over the green land.",
      color: "#243832",
      icon: "🌩️",
      sounds: { thunder: 1, "heavy-rain": 1, "howling-wind": 1 },
    },
  ],
};
