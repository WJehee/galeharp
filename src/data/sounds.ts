import type { Sound, SoundCategory } from "@/types/sound";

/**
 * The bundled ambient sound catalog.
 *
 * Audio files originate from the Moodist project (https://github.com/remvze/moodist,
 * MIT licensed) and are sourced from Pixabay / CC0. The "drones" category is
 * sourced from John Bartmann's Straylight Drones collection (CC0), and the
 * "town" category from CC0 recordings on Freesound. See NOTICE.md for
 * attribution.
 *
 * The `tags` on each sound are descriptive keywords kept for reference and
 * future search; hex flowers reference sounds directly by id.
 */

interface RawSound {
  id: string;
  label: string;
  file: string;
  tags: string[];
}

function buildCategory(
  id: string,
  title: string,
  raw: RawSound[],
): SoundCategory {
  return {
    id,
    title,
    sounds: raw.map((s) => ({
      id: s.id,
      label: s.label,
      src: `/sounds/${id}/${s.file}`,
      category: id,
      tags: s.tags,
    })),
  };
}

export const categories: SoundCategory[] = [
  buildCategory("nature", "Nature", [
    {
      id: "river",
      label: "River",
      file: "river.mp3",
      tags: ["water", "river", "stream", "flowing", "calm", "nature", "forest"],
    },
    {
      id: "waves",
      label: "Waves",
      file: "waves.mp3",
      tags: ["water", "waves", "sea", "ocean", "coast", "beach", "calm"],
    },
    {
      id: "campfire",
      label: "Campfire",
      file: "campfire.mp3",
      tags: ["fire", "campfire", "warmth", "crackle", "cozy", "night", "camp"],
    },
    {
      id: "wind",
      label: "Wind",
      file: "wind.mp3",
      tags: ["wind", "breeze", "air", "calm", "clear"],
    },
    {
      id: "howling-wind",
      label: "Howling Wind",
      file: "howling-wind.mp3",
      tags: ["wind", "gale", "howling", "storm", "cold", "eerie", "bleak"],
    },
    {
      id: "wind-in-trees",
      label: "Wind in Trees",
      file: "wind-in-trees.mp3",
      tags: ["wind", "trees", "forest", "woods", "leaves", "calm", "nature"],
    },
    {
      id: "waterfall",
      label: "Waterfall",
      file: "waterfall.mp3",
      tags: ["water", "waterfall", "river", "roaring", "nature", "forest"],
    },
    {
      id: "walk-in-snow",
      label: "Walk in Snow",
      file: "walk-in-snow.mp3",
      tags: ["snow", "footsteps", "cold", "winter", "walking"],
    },
    {
      id: "walk-on-leaves",
      label: "Walk on Leaves",
      file: "walk-on-leaves.mp3",
      tags: ["leaves", "footsteps", "forest", "autumn", "walking", "woods"],
    },
    {
      id: "walk-on-gravel",
      label: "Walk on Gravel",
      file: "walk-on-gravel.mp3",
      tags: ["gravel", "footsteps", "walking", "road", "path"],
    },
    {
      id: "droplets",
      label: "Droplets",
      file: "droplets.mp3",
      tags: ["water", "droplets", "drips", "cave", "calm", "wet", "fog"],
    },
    {
      id: "jungle",
      label: "Jungle",
      file: "jungle.mp3",
      tags: [
        "jungle",
        "tropical",
        "forest",
        "birds",
        "insects",
        "humid",
        "wildlife",
        "nature",
      ],
    },
  ]),

  buildCategory("rain", "Rain", [
    {
      id: "light-rain",
      label: "Light Rain",
      file: "light-rain.mp3",
      tags: [
        "rain",
        "drizzle",
        "light-rain",
        "water",
        "calm",
        "wet",
        "overcast",
      ],
    },
    {
      id: "heavy-rain",
      label: "Heavy Rain",
      file: "heavy-rain.mp3",
      tags: ["rain", "downpour", "heavy-rain", "storm", "water", "wet"],
    },
    {
      id: "thunder",
      label: "Thunder",
      file: "thunder.mp3",
      tags: [
        "thunder",
        "storm",
        "thunderstorm",
        "lightning",
        "rumble",
        "ominous",
      ],
    },
    {
      id: "rain-on-window",
      label: "Rain on Window",
      file: "rain-on-window.mp3",
      tags: ["rain", "window", "indoor", "cozy", "calm", "wet"],
    },
    {
      id: "rain-on-car-roof",
      label: "Rain on Car Roof",
      file: "rain-on-car-roof.mp3",
      tags: ["rain", "car", "indoor", "metal", "wet"],
    },
    {
      id: "rain-on-umbrella",
      label: "Rain on Umbrella",
      file: "rain-on-umbrella.mp3",
      tags: ["rain", "umbrella", "walking", "wet"],
    },
    {
      id: "rain-on-tent",
      label: "Rain on Tent",
      file: "rain-on-tent.mp3",
      tags: ["rain", "tent", "camp", "indoor", "cozy", "wet"],
    },
    {
      id: "rain-on-leaves",
      label: "Rain on Leaves",
      file: "rain-on-leaves.mp3",
      tags: ["rain", "leaves", "forest", "woods", "wet", "nature"],
    },
  ]),

  buildCategory("animals", "Animals", [
    {
      id: "birds",
      label: "Birds",
      file: "birds.mp3",
      tags: [
        "birds",
        "chirping",
        "day",
        "forest",
        "spring",
        "calm",
        "wildlife",
      ],
    },
    {
      id: "seagulls",
      label: "Seagulls",
      file: "seagulls.mp3",
      tags: ["seagulls", "birds", "coast", "beach", "sea", "harbor", "day"],
    },
    {
      id: "crickets",
      label: "Crickets",
      file: "crickets.mp3",
      tags: ["crickets", "insects", "night", "summer", "countryside", "calm"],
    },
    {
      id: "wolf",
      label: "Wolf",
      file: "wolf.mp3",
      tags: ["wolf", "howling", "night", "wild", "eerie", "forest", "ominous"],
    },
    {
      id: "owl",
      label: "Owl",
      file: "owl.mp3",
      tags: ["owl", "night", "forest", "woods", "eerie", "wildlife"],
    },
    {
      id: "frog",
      label: "Frog",
      file: "frog.mp3",
      tags: ["frog", "frogs", "swamp", "marsh", "night", "pond", "wildlife"],
    },
    {
      id: "dog-barking",
      label: "Dog Barking",
      file: "dog-barking.mp3",
      tags: ["dog", "barking", "village", "urban", "domestic"],
    },
    {
      id: "horse-gallop",
      label: "Horse Gallop",
      file: "horse-gallop.mp3",
      tags: ["horse", "gallop", "hooves", "travel", "countryside"],
    },
    {
      id: "cat-purring",
      label: "Cat Purring",
      file: "cat-purring.mp3",
      tags: ["cat", "purring", "cozy", "indoor", "domestic", "calm"],
    },
    {
      id: "crows",
      label: "Crows",
      file: "crows.mp3",
      tags: ["crows", "birds", "eerie", "bleak", "ominous", "autumn"],
    },
    {
      id: "whale",
      label: "Whale",
      file: "whale.mp3",
      tags: ["whale", "ocean", "underwater", "deep", "calm", "sea"],
    },
    {
      id: "beehive",
      label: "Beehive",
      file: "beehive.mp3",
      tags: ["bees", "beehive", "buzzing", "insects", "summer", "meadow"],
    },
    {
      id: "woodpecker",
      label: "Woodpecker",
      file: "woodpecker.mp3",
      tags: ["woodpecker", "birds", "forest", "woods", "wildlife"],
    },
    {
      id: "chickens",
      label: "Chickens",
      file: "chickens.mp3",
      tags: ["chickens", "farm", "countryside", "village", "domestic"],
    },
    {
      id: "cows",
      label: "Cows",
      file: "cows.mp3",
      tags: ["cows", "farm", "countryside", "livestock", "pasture"],
    },
    {
      id: "sheep",
      label: "Sheep",
      file: "sheep.mp3",
      tags: ["sheep", "farm", "countryside", "livestock", "pasture", "meadow"],
    },
  ]),

  buildCategory("places", "Places", [
    {
      id: "cafe",
      label: "Cafe",
      file: "cafe.mp3",
      tags: ["cafe", "indoor", "crowd", "urban", "chatter", "cozy"],
    },
    {
      id: "airport",
      label: "Airport",
      file: "airport.mp3",
      tags: ["airport", "crowd", "travel", "urban", "indoor"],
    },
    {
      id: "church",
      label: "Church",
      file: "church.mp3",
      tags: ["church", "indoor", "echo", "bells", "solemn", "quiet"],
    },
    {
      id: "temple",
      label: "Temple",
      file: "temple.mp3",
      tags: ["temple", "indoor", "solemn", "meditation", "quiet", "calm"],
    },
    {
      id: "construction-site",
      label: "Construction Site",
      file: "construction-site.mp3",
      tags: ["construction", "machinery", "urban", "work", "noisy"],
    },
    {
      id: "underwater",
      label: "Underwater",
      file: "underwater.mp3",
      tags: ["underwater", "water", "deep", "muffled", "submerged", "calm"],
    },
    {
      id: "crowded-bar",
      label: "Crowded Bar",
      file: "crowded-bar.mp3",
      tags: ["bar", "crowd", "chatter", "urban", "indoor", "night", "social"],
    },
    {
      id: "night-village",
      label: "Night Village",
      file: "night-village.mp3",
      tags: ["village", "night", "calm", "countryside", "quiet"],
    },
    {
      id: "subway-station",
      label: "Subway Station",
      file: "subway-station.mp3",
      tags: ["subway", "urban", "train", "crowd", "underground", "transit"],
    },
    {
      id: "office",
      label: "Office",
      file: "office.mp3",
      tags: ["office", "indoor", "work", "urban", "quiet"],
    },
    {
      id: "supermarket",
      label: "Supermarket",
      file: "supermarket.mp3",
      tags: ["supermarket", "indoor", "crowd", "urban"],
    },
    {
      id: "carousel",
      label: "Carousel",
      file: "carousel.mp3",
      tags: ["carousel", "fair", "music", "festive", "crowd"],
    },
    {
      id: "laboratory",
      label: "Laboratory",
      file: "laboratory.mp3",
      tags: ["laboratory", "indoor", "machinery", "hum", "sci-fi"],
    },
    {
      id: "laundry-room",
      label: "Laundry Room",
      file: "laundry-room.mp3",
      tags: ["laundry", "machinery", "indoor", "hum", "domestic"],
    },
    {
      id: "restaurant",
      label: "Restaurant",
      file: "restaurant.mp3",
      tags: ["restaurant", "crowd", "chatter", "indoor", "urban", "social"],
    },
    {
      id: "library",
      label: "Library",
      file: "library.mp3",
      tags: ["library", "quiet", "indoor", "calm", "study"],
    },
  ]),

  buildCategory("things", "Things", [
    {
      id: "keyboard",
      label: "Keyboard",
      file: "keyboard.mp3",
      tags: ["keyboard", "typing", "indoor", "work", "office"],
    },
    {
      id: "typewriter",
      label: "Typewriter",
      file: "typewriter.mp3",
      tags: ["typewriter", "typing", "indoor", "vintage", "work"],
    },
    {
      id: "paper",
      label: "Paper",
      file: "paper.mp3",
      tags: ["paper", "rustle", "indoor", "work"],
    },
    {
      id: "clock",
      label: "Clock",
      file: "clock.mp3",
      tags: ["clock", "ticking", "indoor", "calm", "time"],
    },
    {
      id: "wind-chimes",
      label: "Wind Chimes",
      file: "wind-chimes.mp3",
      tags: ["wind-chimes", "chimes", "wind", "calm", "garden", "soothing"],
    },
    {
      id: "singing-bowl",
      label: "Singing Bowl",
      file: "singing-bowl.mp3",
      tags: ["singing-bowl", "meditation", "calm", "soothing", "temple"],
    },
    {
      id: "ceiling-fan",
      label: "Ceiling Fan",
      file: "ceiling-fan.mp3",
      tags: ["fan", "hum", "indoor", "warm", "summer"],
    },
    {
      id: "dryer",
      label: "Dryer",
      file: "dryer.mp3",
      tags: ["dryer", "machinery", "indoor", "hum", "domestic"],
    },
    {
      id: "slide-projector",
      label: "Slide Projector",
      file: "slide-projector.mp3",
      tags: ["projector", "vintage", "indoor", "mechanical"],
    },
    {
      id: "boiling-water",
      label: "Boiling Water",
      file: "boiling-water.mp3",
      tags: ["boiling", "water", "kitchen", "indoor", "bubbling"],
    },
    {
      id: "bubbles",
      label: "Bubbles",
      file: "bubbles.mp3",
      tags: ["bubbles", "water", "underwater", "playful"],
    },
    {
      id: "tuning-radio",
      label: "Tuning Radio",
      file: "tuning-radio.mp3",
      tags: ["radio", "static", "vintage", "indoor"],
    },
    {
      id: "morse-code",
      label: "Morse Code",
      file: "morse-code.mp3",
      tags: ["morse", "radio", "signal", "vintage"],
    },
    {
      id: "washing-machine",
      label: "Washing Machine",
      file: "washing-machine.mp3",
      tags: ["washing-machine", "machinery", "indoor", "hum", "domestic"],
    },
    {
      id: "vinyl-effect",
      label: "Vinyl Effect",
      file: "vinyl-effect.mp3",
      tags: ["vinyl", "crackle", "vintage", "music", "cozy"],
    },
    {
      id: "windshield-wipers",
      label: "Windshield Wipers",
      file: "windshield-wipers.mp3",
      tags: ["wipers", "rain", "car", "rhythmic", "wet"],
    },
  ]),

  buildCategory("transport", "Transport", [
    {
      id: "train",
      label: "Train",
      file: "train.mp3",
      tags: ["train", "travel", "railway", "rhythmic", "journey"],
    },
    {
      id: "inside-a-train",
      label: "Inside a Train",
      file: "inside-a-train.mp3",
      tags: ["train", "indoor", "travel", "rhythmic", "journey"],
    },
    {
      id: "airplane",
      label: "Airplane",
      file: "airplane.mp3",
      tags: ["airplane", "flight", "travel", "hum", "journey"],
    },
    {
      id: "submarine",
      label: "Submarine",
      file: "submarine.mp3",
      tags: ["submarine", "underwater", "deep", "hum", "sonar"],
    },
    {
      id: "sailboat",
      label: "Sailboat",
      file: "sailboat.mp3",
      tags: ["sailboat", "sea", "water", "waves", "travel", "wind"],
    },
    {
      id: "rowing-boat",
      label: "Rowing Boat",
      file: "rowing-boat.mp3",
      tags: ["rowing", "boat", "water", "lake", "river", "calm"],
    },
  ]),

  buildCategory("urban", "Urban", [
    {
      id: "highway",
      label: "Highway",
      file: "highway.mp3",
      tags: ["highway", "traffic", "urban", "cars", "road"],
    },
    {
      id: "road",
      label: "Road",
      file: "road.mp3",
      tags: ["road", "traffic", "urban", "cars"],
    },
    {
      id: "ambulance-siren",
      label: "Ambulance Siren",
      file: "ambulance-siren.mp3",
      tags: ["siren", "ambulance", "urban", "emergency", "alarm"],
    },
    {
      id: "busy-street",
      label: "Busy Street",
      file: "busy-street.mp3",
      tags: ["busy-street", "crowd", "urban", "traffic", "city"],
    },
    {
      id: "crowd",
      label: "Crowd",
      file: "crowd.mp3",
      tags: ["crowd", "chatter", "urban", "people", "social"],
    },
    {
      id: "traffic",
      label: "Traffic",
      file: "traffic.mp3",
      tags: ["traffic", "urban", "cars", "city", "road"],
    },
    {
      id: "fireworks",
      label: "Fireworks",
      file: "fireworks.mp3",
      tags: ["fireworks", "festive", "explosions", "celebration", "night"],
    },
  ]),

  buildCategory("town", "Town", [
    {
      id: "medieval-market",
      label: "Medieval Market",
      file: "medieval-market.mp3",
      tags: [
        "market",
        "medieval",
        "town",
        "crowd",
        "chatter",
        "festival",
        "village",
      ],
    },
    {
      id: "blacksmith",
      label: "Blacksmith",
      file: "blacksmith.mp3",
      tags: ["blacksmith", "anvil", "hammer", "forge", "metal", "town", "work"],
    },
    {
      id: "tavern",
      label: "Tavern",
      file: "tavern.mp3",
      tags: ["tavern", "inn", "chatter", "crowd", "indoor", "cozy", "social"],
    },
    {
      id: "village-square",
      label: "Village Square",
      file: "village-square.mp3",
      tags: ["village", "square", "chatter", "people", "countryside", "day"],
    },
    {
      id: "church-bells",
      label: "Church Bells",
      file: "church-bells.mp3",
      tags: ["bells", "church", "town", "distant", "solemn", "day"],
    },
  ]),

  buildCategory("dungeon", "Dungeon", [
    {
      id: "torch",
      label: "Torch",
      file: "torch.mp3",
      tags: ["torch", "fire", "flame", "crackle", "dungeon", "dark", "indoor"],
    },
  ]),

  buildCategory("drones", "Drones", [
    {
      id: "above-the-clouds",
      label: "Above the Clouds",
      file: "above-the-clouds.mp3",
      tags: ["drone", "ambient", "airy", "bright", "sky", "calm", "dreamy"],
    },
    {
      id: "memory-shores",
      label: "Memory Shores",
      file: "memory-shores.mp3",
      tags: ["drone", "ambient", "nostalgic", "calm", "soft", "melancholy"],
    },
    {
      id: "ethereal-moments",
      label: "Ethereal Moments",
      file: "ethereal-moments.mp3",
      tags: ["drone", "ambient", "ethereal", "calm", "dreamy", "soothing"],
    },
    {
      id: "healing-ground",
      label: "Healing Ground",
      file: "healing-ground.mp3",
      tags: ["drone", "ambient", "meditation", "calm", "warm", "soothing"],
    },
    {
      id: "foggy-trees",
      label: "Foggy Trees",
      file: "foggy-trees.mp3",
      tags: ["drone", "ambient", "fog", "forest", "misty", "mysterious"],
    },
    {
      id: "murky-midnight",
      label: "Murky Midnight",
      file: "murky-midnight.mp3",
      tags: ["drone", "ambient", "dark", "night", "eerie", "tense"],
    },
    {
      id: "ominous-night",
      label: "Ominous Night",
      file: "ominous-night.mp3",
      tags: ["drone", "ambient", "ominous", "dark", "night", "dread"],
    },
    {
      id: "lost-souls",
      label: "Lost Souls",
      file: "lost-souls.mp3",
      tags: ["drone", "ambient", "eerie", "haunting", "ghostly", "bleak"],
    },
    {
      id: "nebulae",
      label: "Nebulae",
      file: "nebulae.mp3",
      tags: ["drone", "ambient", "space", "sci-fi", "vast", "deep", "calm"],
    },
    {
      id: "starbeams",
      label: "Starbeams",
      file: "starbeams.mp3",
      tags: ["drone", "ambient", "space", "shimmering", "night", "dreamy"],
    },
  ]),

  buildCategory("noise", "Noise", [
    {
      id: "white-noise",
      label: "White Noise",
      file: "white-noise.wav",
      tags: ["white-noise", "noise", "static", "hiss", "masking", "neutral"],
    },
    {
      id: "pink-noise",
      label: "Pink Noise",
      file: "pink-noise.wav",
      tags: ["pink-noise", "noise", "masking", "neutral", "calm"],
    },
    {
      id: "brown-noise",
      label: "Brown Noise",
      file: "brown-noise.wav",
      tags: ["brown-noise", "noise", "rumble", "deep", "masking", "calm"],
    },
  ]),
];

/** Flat list of every sound in the catalog. */
export const sounds: Sound[] = categories.flatMap((c) => c.sounds);

/** Lookup map from sound id to sound. */
export const soundById: Map<string, Sound> = new Map(
  sounds.map((s) => [s.id, s]),
);
