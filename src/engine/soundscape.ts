import type { Mix } from "@/audio/mixer";
import { soundById } from "@/data/sounds";

function clamp01(value: number): number {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

/**
 * Build a target mix for a hex event from its sound selection.
 *
 * Each chosen sound plays at its own volume. Unknown ids (e.g. a sound removed
 * from the catalog) are skipped. Returns an empty mix when the event has no
 * sounds.
 */
export function buildSoundscape(sounds: Record<string, number>): Mix {
  const mix: Mix = {};
  for (const [id, volume] of Object.entries(sounds)) {
    if (soundById.has(id)) mix[id] = clamp01(volume);
  }
  return mix;
}

/**
 * Merge several layers into one playable mix.
 *
 * When the same sound appears in more than one layer (e.g. droplets in both
 * the weather and an ambience preset), the loudest layer wins.
 */
export function mergeMixes(...layers: Mix[]): Mix {
  const merged: Mix = {};
  for (const layer of layers) {
    for (const [id, volume] of Object.entries(layer)) {
      merged[id] = Math.max(merged[id] ?? 0, volume);
    }
  }
  return merged;
}
