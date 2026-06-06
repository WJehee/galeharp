/** A source of randomness in [0, 1). Injectable for deterministic tests. */
export type Rng = () => number;

export interface DiceNotation {
  count: number;
  sides: number;
  modifier: number;
}

export interface DiceRoll {
  total: number;
  dice: number[];
  modifier: number;
}

const DICE_PATTERN = /^\s*(\d+)\s*d\s*(\d+)\s*([+-]\s*\d+)?\s*$/i;

/** Parse dice notation like "2d6", "1d20", or "3d6+2". */
export function parseDice(notation: string): DiceNotation {
  const match = DICE_PATTERN.exec(notation);
  if (!match) {
    throw new Error(`Invalid dice notation: "${notation}"`);
  }
  const count = Number.parseInt(match[1], 10);
  const sides = Number.parseInt(match[2], 10);
  const modifier = match[3]
    ? Number.parseInt(match[3].replace(/\s/g, ""), 10)
    : 0;
  if (count < 1 || sides < 2) {
    throw new Error(`Invalid dice notation: "${notation}"`);
  }
  return { count, sides, modifier };
}

/** Roll dice notation, returning the individual dice and the total. */
export function rollDice(notation: string, rng: Rng = Math.random): DiceRoll {
  const { count, sides, modifier } = parseDice(notation);
  const dice: number[] = [];
  for (let i = 0; i < count; i++) {
    dice.push(Math.floor(rng() * sides) + 1);
  }
  const total = dice.reduce((sum, d) => sum + d, 0) + modifier;
  return { total, dice, modifier };
}

/** Smallest and largest totals possible for a notation (inclusive). */
export function diceRange(notation: string): { min: number; max: number } {
  const { count, sides, modifier } = parseDice(notation);
  return { min: count + modifier, max: count * sides + modifier };
}
