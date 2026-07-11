import { DEFAULT_2D6_DIRECTIONS } from "@/engine/hexflower";
import type { HexFlower } from "@/types/engine";

/**
 * Green Season hex flower (Mythic Bastionland's spring).
 *
 * The growing third of the year: kind sun and humming meadows sit at the
 * bottom (cell 1) and build toward a wild storm over the green land at the
 * top (cell 19), with the season's ordinary "green shower" near the center
 * (cell 10). Each cell plays its chosen sounds, each at its own volume.
 */
export const GREEN_FLOWER: HexFlower = {
  id: "mythic-green",
  name: "Green Season",
  description:
    "The growing turn of the year. Kind sun, birdsong, and grazing flocks give way to fresh showers and sudden green storms.",
  roll: "2d6",
  directions: DEFAULT_2D6_DIRECTIONS,
  start: 10,
  builtIn: true,
  nodes: [
    {
      id: 1,
      label: "Kind Sun",
      description: "Warm light over new grass; the Realm feels young again.",
      color: "#CDEBB4",
      icon: "🌞",
      sounds: { birds: 0.4, beehive: 0.4, sheep: 0.4 },
    },
    {
      id: 2,
      label: "Dawn Chorus",
      description: "Birdsong pours from every hedge and greening bough.",
      color: "#C4E6AA",
      icon: "🐦",
      sounds: { birds: 0.4, woodpecker: 0.4, "wind-in-trees": 0.4 },
    },
    {
      id: 3,
      label: "Grazing Calm",
      description: "Flocks spread across the commons under a soft sky.",
      color: "#BBE1A2",
      icon: "🐑",
      sounds: { sheep: 0.45, birds: 0.45, wind: 0.45 },
    },
    {
      id: 4,
      label: "Warm Breeze",
      description: "A mild wind carries blossom over the tourney fields.",
      color: "#B1DBA4",
      icon: "🍃",
      sounds: { wind: 0.45, "wind-in-trees": 0.45, "wind-chimes": 0.45 },
    },
    {
      id: 5,
      label: "Drifting Cloud",
      description: "Fair-weather clouds wander above the winding roads.",
      color: "#A9D4A8",
      icon: "⛅",
      sounds: { birds: 0.5, wind: 0.5, "wind-in-trees": 0.5 },
    },
    {
      id: 6,
      label: "Humming Hedgerows",
      description: "Bees and crickets drone in the sun-warmed lanes.",
      color: "#A1CE9E",
      icon: "🐝",
      sounds: { beehive: 0.5, crickets: 0.5, birds: 0.5 },
    },
    {
      id: 7,
      label: "Low Grey Sky",
      description: "A mild overcast holds its rain above the Realm.",
      color: "#9DC5A8",
      icon: "🌥️",
      sounds: { wind: 0.5, "wind-in-trees": 0.5, crows: 0.5 },
    },
    {
      id: 8,
      label: "Seer's Mist",
      description: "A strange morning mist hangs where omens are read.",
      color: "#B2CFC0",
      icon: "🌫️",
      sounds: { "foggy-trees": 0.5, droplets: 0.5, birds: 0.5 },
    },
    {
      id: 9,
      label: "Passing Drizzle",
      description: "A fine warm drizzle sweeps by and is gone.",
      color: "#8FBC9F",
      icon: "🌦️",
      sounds: { "light-rain": 0.55, "rain-on-leaves": 0.55, droplets: 0.55 },
    },
    {
      id: 10,
      label: "Green Shower",
      description: "Soft steady rain feeds the fields and swells the streams.",
      color: "#73A987",
      icon: "🌧️",
      sounds: {
        "light-rain": 0.6,
        "rain-on-leaves": 0.6,
        "rain-on-window": 0.6,
      },
    },
    {
      id: 11,
      label: "Fresh Gusts",
      description: "A brisk wind chases cloud-shadows over the hills.",
      color: "#81A992",
      icon: "💨",
      sounds: { wind: 0.6, "howling-wind": 0.6, "wind-in-trees": 0.6 },
    },
    {
      id: 12,
      label: "Long Rain",
      description: "Rain settles in for the day, drumming on hall roofs.",
      color: "#6D947E",
      icon: "🌧️",
      sounds: { "light-rain": 0.65, "rain-on-window": 0.65, droplets: 0.65 },
    },
    {
      id: 13,
      label: "Cold Snap",
      description: "A last breath of the Grey Season nips the new buds.",
      color: "#CEE0D4",
      icon: "❄️",
      sounds: { wind: 0.55, "howling-wind": 0.55, "wind-chimes": 0.55 },
    },
    {
      id: 14,
      label: "Bending Boughs",
      description: "Strong gusts strip blossom and bend the young trees.",
      color: "#5F8570",
      icon: "🌬️",
      sounds: { "howling-wind": 0.7, "wind-in-trees": 0.7, wind: 0.7 },
    },
    {
      id: 15,
      label: "Drenching Rain",
      description: "A soaking downpour turns the roads to mire.",
      color: "#4E7361",
      icon: "🌧️",
      sounds: { "heavy-rain": 0.75, "rain-on-leaves": 0.75, droplets: 0.75 },
    },
    {
      id: 16,
      label: "Sudden Hail",
      description: "Hail hammers down out of a warm sky, then relents.",
      color: "#C1D5CA",
      icon: "🌨️",
      sounds: { "heavy-rain": 0.7, "rain-on-tent": 0.7, droplets: 0.7 },
    },
    {
      id: 17,
      label: "First Thunder",
      description: "The year's first thunder rolls across the Realm.",
      color: "#3D5C4C",
      icon: "⛈️",
      sounds: { thunder: 0.85, "heavy-rain": 0.85, "rain-on-leaves": 0.85 },
    },
    {
      id: 18,
      label: "Wild Squall",
      description: "A violent burst of wind and rain scatters the flocks.",
      color: "#30493D",
      icon: "🌪️",
      sounds: {
        "howling-wind": 0.9,
        "heavy-rain": 0.9,
        "wind-in-trees": 0.9,
      },
    },
    {
      id: 19,
      label: "Storm of the Green",
      description:
        "A churning storm over the growing land: thunder, deluge, and wind that flattens the young corn.",
      color: "#1F3A2C",
      icon: "🌩️",
      sounds: { thunder: 1, "heavy-rain": 1, "howling-wind": 1 },
    },
  ],
};
