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
