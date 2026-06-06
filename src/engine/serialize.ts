import type { HexFlower, HexNode, RollDirection } from "@/types/engine";

const ROLL_DIRECTIONS = new Set<RollDirection>([
  "up",
  "upRight",
  "downRight",
  "down",
  "downLeft",
  "upLeft",
  "stay",
]);

function fail(message: string): never {
  throw new Error(`Invalid flower: ${message}`);
}

function asString(value: unknown, field: string): string {
  if (typeof value !== "string") fail(`${field} must be a string`);
  return value;
}

function parseNode(raw: unknown, index: number): HexNode {
  if (typeof raw !== "object" || raw === null)
    fail(`node ${index} is not an object`);
  const o = raw as Record<string, unknown>;
  if (typeof o.id !== "number") fail(`node ${index} is missing a numeric id`);

  const sounds: Record<string, number> = {};
  if (o.sounds && typeof o.sounds === "object" && !Array.isArray(o.sounds)) {
    for (const [id, vol] of Object.entries(
      o.sounds as Record<string, unknown>,
    )) {
      if (typeof vol !== "number")
        fail(`node ${o.id} sound "${id}" must be a number`);
      sounds[id] = vol;
    }
  }

  const node: HexNode = {
    id: o.id,
    label: asString(o.label ?? `Cell ${o.id}`, `node ${o.id} label`),
    sounds,
  };
  if (typeof o.description === "string") node.description = o.description;
  if (typeof o.color === "string") node.color = o.color;
  if (typeof o.icon === "string") node.icon = o.icon;
  if (o.map && typeof o.map === "object") {
    node.map = o.map as HexNode["map"];
  }
  return node;
}

/** Parse and validate a flower from untrusted JSON text. Throws on bad input. */
export function parseFlower(json: string): HexFlower {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    fail("not valid JSON");
  }
  if (typeof data !== "object" || data === null) fail("not an object");
  const o = data as Record<string, unknown>;

  if (!Array.isArray(o.nodes) || o.nodes.length === 0) fail("missing nodes");
  const nodes = o.nodes.map(parseNode);

  const directions: Record<number, RollDirection> = {};
  if (o.directions && typeof o.directions === "object") {
    for (const [key, value] of Object.entries(o.directions)) {
      const total = Number(key);
      if (!Number.isFinite(total)) continue;
      if (!ROLL_DIRECTIONS.has(value as RollDirection)) {
        fail(`directions[${key}] is not a valid direction`);
      }
      directions[total] = value as RollDirection;
    }
  }

  const start = typeof o.start === "number" ? o.start : nodes[0].id;

  return {
    id:
      typeof o.id === "string" && o.id
        ? o.id
        : typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `flower-${Date.now()}`,
    name: asString(o.name ?? "Imported Flower", "name"),
    description: typeof o.description === "string" ? o.description : undefined,
    roll: asString(o.roll ?? "2d6", "roll"),
    directions,
    start,
    nodes,
    // Imported flowers are always user-owned, never built-in.
    builtIn: false,
  };
}

/** Serialize a flower to pretty-printed JSON, dropping runtime-only fields. */
export function exportFlower(flower: HexFlower): string {
  const { builtIn: _builtIn, ...rest } = flower;
  return JSON.stringify(rest, null, 2);
}
