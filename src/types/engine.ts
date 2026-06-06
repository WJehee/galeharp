/** The six movement directions on a flat-top hex (compass-style). */
export type Direction =
  | "up"
  | "upRight"
  | "downRight"
  | "down"
  | "downLeft"
  | "upLeft";

/** A roll outcome direction, including "stay" (no movement). */
export type RollDirection = Direction | "stay";

export const DIRECTIONS: Direction[] = [
  "up",
  "upRight",
  "downRight",
  "down",
  "downLeft",
  "upLeft",
];

/**
 * A single cell ("event") in a hex flower.
 *
 * Navigation is geometric by default (see src/engine/hexflower.ts); `map`
 * only needs to be set to override where a particular direction leads.
 */
export interface HexNode {
  /** Cell id, 1..19 for a standard hex flower. */
  id: number;
  /** Short event name shown on the board. */
  label: string;
  /** Longer description shown in the detail view. */
  description?: string;
  /** Background color (CSS hex string). */
  color?: string;
  /** Optional emoji shown on the cell. */
  icon?: string;
  /**
   * Catalog sounds that play on this event, mapped to their volume (0..1).
   * Each sound's volume is independent (see src/engine/soundscape.ts).
   */
  sounds: Record<string, number>;
  /** Optional per-direction navigation override (direction -> target id). */
  map?: Partial<Record<RollDirection, number>>;
}

/**
 * A complete hex flower table the engine can run.
 */
export interface HexFlower {
  /** Stable unique id. */
  id: string;
  name: string;
  description?: string;
  /** Dice notation rolled each step, e.g. "2d6". */
  roll: string;
  /** Maps a roll total to a movement direction. */
  directions: Record<number, RollDirection>;
  /** Starting cell id. */
  start: number;
  /** The cells, expected to cover ids 1..19. */
  nodes: HexNode[];
  /** True for the built-in flowers shipped with the app. */
  builtIn?: boolean;
}
