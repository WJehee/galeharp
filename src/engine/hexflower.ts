import { DIRECTIONS, type Direction, type RollDirection } from "@/types/engine";

/**
 * Geometry of the standard 19-cell hex flower.
 *
 * The flower is a radius-2 hexagon of flat-top hexes (3 + 4 + 5 + 4 + 3 = 19),
 * numbered 1 at the bottom up to 19 at the top, with 10 at the center. Positions
 * use a (col, row2) grid where `row2` is in half-row units so all coordinates are
 * integers (adjacent cells in a column differ by 2; diagonal neighbours by 1).
 *
 * Navigation is computed in cube coordinates, which makes the authentic hex
 * flower wraparound (exit one edge, re-enter the opposite edge) exact in every
 * direction, including the corner diagonals.
 */
export interface HexPosition {
  id: number;
  col: number;
  row2: number;
}

export const HEX_POSITIONS: HexPosition[] = [
  { id: 1, col: 0, row2: 4 },
  { id: 2, col: -1, row2: 3 },
  { id: 3, col: 1, row2: 3 },
  { id: 4, col: -2, row2: 2 },
  { id: 5, col: 0, row2: 2 },
  { id: 6, col: 2, row2: 2 },
  { id: 7, col: -1, row2: 1 },
  { id: 8, col: 1, row2: 1 },
  { id: 9, col: -2, row2: 0 },
  { id: 10, col: 0, row2: 0 },
  { id: 11, col: 2, row2: 0 },
  { id: 12, col: -1, row2: -1 },
  { id: 13, col: 1, row2: -1 },
  { id: 14, col: -2, row2: -2 },
  { id: 15, col: 0, row2: -2 },
  { id: 16, col: 2, row2: -2 },
  { id: 17, col: -1, row2: -3 },
  { id: 18, col: 1, row2: -3 },
  { id: 19, col: 0, row2: -4 },
];

/** Radius of the hex flower (rings around the center). */
const RADIUS = 2;

interface Cube {
  x: number;
  y: number;
  z: number;
}

/** Convert a (col, row2) position to cube coordinates. */
function toCube(col: number, row2: number): Cube {
  const x = col;
  const z = (row2 - col) / 2;
  return { x, y: -x - z, z };
}

/** Per-direction step in cube coordinates. */
const DIRECTION_CUBE: Record<Direction, Cube> = {
  up: { x: 0, y: 1, z: -1 },
  upRight: { x: 1, y: 0, z: -1 },
  downRight: { x: 1, y: -1, z: 0 },
  down: { x: 0, y: -1, z: 1 },
  downLeft: { x: -1, y: 0, z: 1 },
  upLeft: { x: -1, y: 1, z: 0 },
};

/** Rotate a cube vector 60 degrees. */
function rotate60(c: Cube): Cube {
  return { x: -c.z, y: -c.x, z: -c.y };
}

/**
 * The six wraparound mirror translations for a radius-r hexagon: rotations of
 * (2r+1, -r, -(r+1)). Subtracting the right one brings an off-grid cell back in.
 */
const WRAP_MIRRORS: Cube[] = (() => {
  const mirrors: Cube[] = [];
  let v: Cube = { x: 2 * RADIUS + 1, y: -RADIUS, z: -(RADIUS + 1) };
  for (let i = 0; i < 6; i++) {
    mirrors.push(v);
    v = rotate60(v);
  }
  return mirrors;
})();

const cubeKey = (c: Cube): string => `${c.x},${c.y},${c.z}`;

const CUBE_TO_ID = new Map<string, number>(
  HEX_POSITIONS.map((p) => [cubeKey(toCube(p.col, p.row2)), p.id]),
);

const ID_TO_CUBE = new Map<number, Cube>(
  HEX_POSITIONS.map((p) => [p.id, toCube(p.col, p.row2)]),
);

function inGrid(c: Cube): boolean {
  return Math.max(Math.abs(c.x), Math.abs(c.y), Math.abs(c.z)) <= RADIUS;
}

/**
 * The standard geometric neighbour of `id` in `direction`.
 *
 * If the direct neighbour is off-grid, the move wraps around to the opposite
 * edge of the flower, keeping the walk ergodic (the authentic hex flower rule).
 */
export function standardNeighbor(id: number, direction: Direction): number {
  const pos = ID_TO_CUBE.get(id);
  if (!pos) return id;
  const offset = DIRECTION_CUBE[direction];
  const stepped: Cube = {
    x: pos.x + offset.x,
    y: pos.y + offset.y,
    z: pos.z + offset.z,
  };

  if (inGrid(stepped)) {
    return CUBE_TO_ID.get(cubeKey(stepped)) ?? id;
  }

  for (const mirror of WRAP_MIRRORS) {
    const wrapped: Cube = {
      x: stepped.x - mirror.x,
      y: stepped.y - mirror.y,
      z: stepped.z - mirror.z,
    };
    if (inGrid(wrapped)) {
      return CUBE_TO_ID.get(cubeKey(wrapped)) ?? id;
    }
  }
  return id;
}

/** The full geometric direction -> neighbour map for a cell. */
export function standardMap(id: number): Record<Direction, number> {
  const map = {} as Record<Direction, number>;
  for (const direction of DIRECTIONS) {
    map[direction] = standardNeighbor(id, direction);
  }
  return map;
}

/**
 * Pixel layout for rendering. Returns the center of each cell plus the overall
 * board size, for a flat-top hex of the given size (center to vertex).
 */
export interface HexLayout {
  cells: Array<{ id: number; cx: number; cy: number }>;
  width: number;
  height: number;
  hexWidth: number;
  hexHeight: number;
}

export function hexLayout(size = 44, gap = 4): HexLayout {
  const hexWidth = 2 * size;
  const hexHeight = Math.sqrt(3) * size;
  // Horizontal step between columns (with a small gap), vertical step per row2.
  const colStep = 1.5 * size + gap;
  const rowStep = (hexHeight + gap) / 2;

  const cols = HEX_POSITIONS.map((p) => p.col);
  const rows = HEX_POSITIONS.map((p) => p.row2);
  const minCol = Math.min(...cols);
  const minRow = Math.min(...rows);

  const originX = hexWidth / 2 - minCol * colStep;
  const originY = hexHeight / 2 - minRow * rowStep;

  const cells = HEX_POSITIONS.map((p) => ({
    id: p.id,
    cx: originX + p.col * colStep,
    cy: originY + p.row2 * rowStep,
  }));

  const maxCol = Math.max(...cols);
  const maxRow = Math.max(...rows);
  const width = originX + maxCol * colStep + hexWidth / 2;
  const height = originY + maxRow * rowStep + hexHeight / 2;

  return { cells, width, height, hexWidth, hexHeight };
}

/**
 * Default 2d6 -> direction mapping for a standard hex flower.
 * 12 jumps up; 2-3 up-right; 4-5 down-right; 6-7 down; 8-9 down-left;
 * 10-11 up-left. (Goblin's Henchman style.)
 */
export const DEFAULT_2D6_DIRECTIONS: Record<number, RollDirection> = {
  2: "upRight",
  3: "upRight",
  4: "downRight",
  5: "downRight",
  6: "down",
  7: "down",
  8: "downLeft",
  9: "downLeft",
  10: "upLeft",
  11: "upLeft",
  12: "up",
};
