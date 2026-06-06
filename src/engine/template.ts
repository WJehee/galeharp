import type { HexFlower, HexNode } from "@/types/engine";
import { DEFAULT_2D6_DIRECTIONS, HEX_POSITIONS } from "./hexflower";

/** A neutral cell color used for freshly-created flowers. */
const BLANK_COLOR = "#3a4450";

/** Create an empty, ready-to-edit 19-cell flower with the standard layout. */
export function createBlankFlower(name = "New Flower"): HexFlower {
  const nodes: HexNode[] = HEX_POSITIONS.map((p) => ({
    id: p.id,
    label: `Cell ${p.id}`,
    description: "",
    color: BLANK_COLOR,
    tags: [],
    intensity: 0.7,
  }));

  return {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `flower-${Date.now()}`,
    name,
    description: "",
    roll: "2d6",
    directions: { ...DEFAULT_2D6_DIRECTIONS },
    start: 10,
    nodes,
  };
}

/** Deep-copy a flower and give it a fresh id (for duplication / editing built-ins). */
export function cloneFlower(flower: HexFlower, name?: string): HexFlower {
  return {
    ...structuredClone(flower),
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `flower-${Date.now()}`,
    name: name ?? `${flower.name} (copy)`,
    builtIn: false,
  };
}
