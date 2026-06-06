import { SPRING_FLOWER } from "@/data/flowers";
import { describe, expect, it } from "vitest";
import { exportFlower, parseFlower } from "./serialize";

describe("flower serialization", () => {
  it("round-trips a flower through export/parse", () => {
    const json = exportFlower(SPRING_FLOWER);
    const parsed = parseFlower(json);
    expect(parsed.name).toBe(SPRING_FLOWER.name);
    expect(parsed.roll).toBe(SPRING_FLOWER.roll);
    expect(parsed.start).toBe(SPRING_FLOWER.start);
    expect(parsed.nodes).toHaveLength(SPRING_FLOWER.nodes.length);
    expect(parsed.nodes[0].sounds).toEqual(SPRING_FLOWER.nodes[0].sounds);
  });

  it("strips the builtIn flag on import", () => {
    const parsed = parseFlower(exportFlower(SPRING_FLOWER));
    expect(parsed.builtIn).toBe(false);
  });

  it("rejects malformed input", () => {
    expect(() => parseFlower("not json")).toThrow();
    expect(() => parseFlower("{}")).toThrow();
    expect(() => parseFlower('{"nodes":[]}')).toThrow();
  });

  it("rejects an invalid direction", () => {
    const bad = JSON.stringify({
      name: "Bad",
      nodes: [{ id: 1, label: "x", sounds: {} }],
      directions: { "2": "sideways" },
    });
    expect(() => parseFlower(bad)).toThrow();
  });

  it("fills sensible defaults for a minimal flower", () => {
    const minimal = JSON.stringify({
      nodes: [{ id: 1, label: "Only", sounds: { "light-rain": 0.6 } }],
    });
    const parsed = parseFlower(minimal);
    expect(parsed.roll).toBe("2d6");
    expect(parsed.start).toBe(1);
    expect(parsed.name).toBe("Imported Flower");
  });
});
