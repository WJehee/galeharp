import type { HexFlower, HexNode, RollDirection } from "@/types/engine";
import { type Rng, rollDice } from "./dice";
import { standardNeighbor } from "./hexflower";

export interface RollOutcome {
  /** Total of the dice roll. */
  total: number;
  /** Individual dice values. */
  dice: number[];
  /** Direction the roll maps to. */
  direction: RollDirection;
  /** Cell moved from. */
  from: number;
  /** Cell moved to (equals `from` when staying or blocked). */
  to: number;
}

export function getNode(flower: HexFlower, id: number): HexNode | undefined {
  return flower.nodes.find((n) => n.id === id);
}

/**
 * Resolve the next cell when moving `direction` from `id`.
 *
 * Uses the node's explicit `map` override when present, otherwise the standard
 * geometric neighbour. "stay" never moves.
 */
export function nextNode(
  flower: HexFlower,
  id: number,
  direction: RollDirection,
): number {
  if (direction === "stay") return id;
  const override = getNode(flower, id)?.map?.[direction];
  if (override !== undefined) return override;
  return standardNeighbor(id, direction);
}

/**
 * Roll the flower's dice from `currentId` and resolve the resulting move.
 */
export function rollFlower(
  flower: HexFlower,
  currentId: number,
  rng: Rng = Math.random,
): RollOutcome {
  const { total, dice } = rollDice(flower.roll, rng);
  const direction: RollDirection = flower.directions[total] ?? "stay";
  const to = nextNode(flower, currentId, direction);
  return { total, dice, direction, from: currentId, to };
}
