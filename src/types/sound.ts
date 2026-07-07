/**
 * A single ambient sound that can be layered into a mix.
 */
export interface Sound {
  /** Stable unique id (matches the audio file name). */
  id: string;
  /** Human-readable name shown in the UI. */
  label: string;
  /** Path to the looping audio file, served from /public. */
  src: string;
  /** Catalog category id this sound belongs to. */
  category: string;
  /**
   * Descriptive tags used to auto-match this sound to hex events.
   * Free-form lowercase keywords (e.g. "rain", "storm", "forest", "night").
   */
  tags: string[];
}

/**
 * A named group of sounds, used for browsing in the editor.
 */
export interface SoundCategory {
  id: string;
  title: string;
  sounds: Sound[];
}

/**
 * A named ambience preset: a fixed set of catalog sounds that plays as its
 * own layer alongside the weather soundscape (e.g. a dungeon drone bed).
 */
export interface AmbiencePreset {
  /** Stable unique id. */
  id: string;
  /** Human-readable name shown in the picker. */
  label: string;
  /** Short description shown under the picker. */
  description?: string;
  /** Catalog sounds in this preset, mapped to their volume (0..1). */
  sounds: Record<string, number>;
}
