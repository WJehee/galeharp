import type { Mix } from "@/audio/mixer";
import { sounds as defaultCatalog } from "@/data/sounds";
import type { Sound } from "@/types/sound";

export interface MatchOptions {
  /** Sound catalog to match against. Defaults to the bundled catalog. */
  catalog?: Sound[];
  /** Maximum number of sounds layered into the mix. Default 4. */
  maxSounds?: number;
  /** Minimum tag-overlap score to be considered. Default 1. */
  minScore?: number;
}

/** Number of tags shared between an event's tags and a sound's tags. */
export function scoreSound(nodeTags: string[], sound: Sound): number {
  const wanted = new Set(nodeTags);
  let score = 0;
  for (const tag of sound.tags) {
    if (wanted.has(tag)) score += 1;
  }
  return score;
}

function clamp01(value: number): number {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

export interface ScoredSound {
  sound: Sound;
  score: number;
}

/** All catalog sounds that share at least `minScore` tags, best match first. */
export function rankSounds(
  nodeTags: string[],
  options: MatchOptions = {},
): ScoredSound[] {
  const catalog = options.catalog ?? defaultCatalog;
  const minScore = options.minScore ?? 1;

  return catalog
    .map((sound) => ({ sound, score: scoreSound(nodeTags, sound) }))
    .filter((entry) => entry.score >= minScore)
    .sort((a, b) =>
      b.score !== a.score
        ? b.score - a.score
        : a.sound.id.localeCompare(b.sound.id),
    );
}

/**
 * Build a target mix for a hex event from its tags.
 *
 * Picks the best-matching sounds (capped at `maxSounds`) and assigns each a
 * volume that scales with how strongly it matches and with the event's
 * `intensity`. The single best match plays loudest; weaker matches sit under it.
 *
 * Returns an empty mix when nothing matches (e.g. an untagged event).
 */
export function matchSoundscape(
  nodeTags: string[],
  intensity = 0.7,
  options: MatchOptions = {},
): Mix {
  const maxSounds = options.maxSounds ?? 4;
  const ranked = rankSounds(nodeTags, options).slice(0, maxSounds);
  if (ranked.length === 0) return {};

  const bestScore = ranked[0].score;
  const mix: Mix = {};
  for (const { sound, score } of ranked) {
    // Weight in [0.5, 1]: best match full, weaker matches sit underneath.
    const weight = 0.5 + 0.5 * (score / bestScore);
    mix[sound.id] = clamp01(intensity * weight);
  }
  return mix;
}
