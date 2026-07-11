import { DEFAULT_2D6_DIRECTIONS } from "@/engine/hexflower";
import type { HexFlower } from "@/types/engine";

/**
 * Harvest Season hex flower (Mythic Bastionland's autumn).
 *
 * The reaping third of the year: gilded fields sit at the bottom (cell 1)
 * and the weather turns toward a great equinoctial storm at the top
 * (cell 19), with the season's ordinary "grey rain" near the center
 * (cell 10). Each cell plays its chosen sounds, each at its own volume.
 */
export const HARVEST_FLOWER: HexFlower = {
  id: "mythic-harvest",
  name: "Harvest Season",
  description:
    "The reaping turn of the year. Gilded fields, bonfires, and full granaries darken into cold mists, flooding rain, and the great storm.",
  roll: "2d6",
  directions: DEFAULT_2D6_DIRECTIONS,
  start: 10,
  builtIn: true,
  nodes: [
    {
      id: 1,
      label: "Gilded Morning",
      description: "Low golden light over heavy, ripened fields.",
      color: "#EDC57A",
      icon: "🌾",
      sounds: { birds: 0.4, wind: 0.4, crickets: 0.4 },
    },
    {
      id: 2,
      label: "Threshing Calm",
      description: "Still, mellow air around the busy granary yards.",
      color: "#E5BA6E",
      icon: "🛖",
      sounds: { chickens: 0.4, wind: 0.4, birds: 0.4 },
    },
    {
      id: 3,
      label: "Rustling Stubble",
      description: "Dry wind hisses through the shorn fields.",
      color: "#DBAF62",
      icon: "🍂",
      sounds: { "walk-on-leaves": 0.45, wind: 0.45, "wind-in-trees": 0.45 },
    },
    {
      id: 4,
      label: "Orchard Hum",
      description: "Wasps and bees crowd the last windfall fruit.",
      color: "#D2A55C",
      icon: "🍎",
      sounds: { beehive: 0.45, birds: 0.45, crickets: 0.45 },
    },
    {
      id: 5,
      label: "Keen Breeze",
      description: "A brisk wind with a first taste of the Grey Season.",
      color: "#C39A5E",
      icon: "🍃",
      sounds: { wind: 0.5, "wind-in-trees": 0.5, "walk-on-leaves": 0.5 },
    },
    {
      id: 6,
      label: "Heavy Dew",
      description: "A cold night leaves the fields dripping into midday.",
      color: "#B0925E",
      icon: "💧",
      sounds: { droplets: 0.5, wind: 0.5, crows: 0.5 },
    },
    {
      id: 7,
      label: "Low Cloud",
      description: "Grey cloud rolls in and the warmth drains from the day.",
      color: "#A29566",
      icon: "☁️",
      sounds: { wind: 0.5, crows: 0.5, "howling-wind": 0.5 },
    },
    {
      id: 8,
      label: "Cold Mist",
      description: "Thick mist smothers the valley and hides the beacons.",
      color: "#B0B09C",
      icon: "🌫️",
      sounds: { "foggy-trees": 0.5, droplets: 0.5, owl: 0.5 },
    },
    {
      id: 9,
      label: "Spitting Rain",
      description: "Fitful cold rain spits on the reapers' backs.",
      color: "#8E9574",
      icon: "🌦️",
      sounds: { "light-rain": 0.55, "rain-on-leaves": 0.55, droplets: 0.55 },
    },
    {
      id: 10,
      label: "Grey Rain",
      description: "Steady cold rain falls on the stubble under a flat sky.",
      color: "#6F7B66",
      icon: "🌧️",
      sounds: { "light-rain": 0.6, "rain-on-window": 0.6, droplets: 0.6 },
    },
    {
      id: 11,
      label: "Cutting Wind",
      description: "A cold wind scythes across the open, harvested land.",
      color: "#7B826E",
      icon: "💨",
      sounds: { wind: 0.6, "howling-wind": 0.6, "wind-in-trees": 0.6 },
    },
    {
      id: 12,
      label: "Mire Rain",
      description: "Unrelenting rain churns every road into deep mud.",
      color: "#5D695A",
      icon: "🌧️",
      sounds: { "light-rain": 0.65, "heavy-rain": 0.65, droplets: 0.65 },
    },
    {
      id: 13,
      label: "First Frost",
      description: "A biting night leaves white rime on the last sheaves.",
      color: "#C5D1C2",
      icon: "❄️",
      sounds: { wind: 0.55, "walk-on-leaves": 0.55, crows: 0.55 },
    },
    {
      id: 14,
      label: "Tearing Wind",
      description: "A howling wind strips the woods bare in a single night.",
      color: "#576150",
      icon: "🌬️",
      sounds: {
        "howling-wind": 0.7,
        "wind-in-trees": 0.7,
        "walk-on-leaves": 0.7,
      },
    },
    {
      id: 15,
      label: "Flooding Rain",
      description: "The rivers climb their banks and claim the low fields.",
      color: "#455149",
      icon: "🌊",
      sounds: { "heavy-rain": 0.75, river: 0.75, droplets: 0.75 },
    },
    {
      id: 16,
      label: "Sleet Showers",
      description: "Squalls of half-frozen rain rattle over the moors.",
      color: "#9BA7A8",
      icon: "🌨️",
      sounds: { "heavy-rain": 0.7, "howling-wind": 0.7, droplets: 0.7 },
    },
    {
      id: 17,
      label: "Harvest Thunder",
      description: "A cold front breaks over the Realm in thunder and rain.",
      color: "#354138",
      icon: "⛈️",
      sounds: { thunder: 0.85, "heavy-rain": 0.85, "rain-on-leaves": 0.85 },
    },
    {
      id: 18,
      label: "Night Gale",
      description:
        "A roaring storm-wind hurls rain and branches through the dark.",
      color: "#2B352D",
      icon: "🌪️",
      sounds: { "howling-wind": 0.9, "heavy-rain": 0.9, crows: 0.9 },
    },
    {
      id: 19,
      label: "The Great Storm",
      description:
        "The season's great equinoctial storm: thunder, freezing deluge, and a wind that unroofs the halls.",
      color: "#1D251F",
      icon: "🌩️",
      sounds: { thunder: 1, "heavy-rain": 1, "howling-wind": 1 },
    },
  ],
};
