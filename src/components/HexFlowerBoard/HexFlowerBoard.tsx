import { hexLayout } from "@/engine/hexflower";
import { getNode } from "@/engine/navigate";
import type { HexFlower } from "@/types/engine";
import { useMemo } from "react";
import styles from "./HexFlowerBoard.module.css";

const HEX_SIZE = 46;

/** Vertices of a flat-top hexagon centered at (cx, cy). */
function hexPoints(cx: number, cy: number, size: number): string {
  const points: string[] = [];
  for (let k = 0; k < 6; k++) {
    const angle = (Math.PI / 180) * (60 * k);
    points.push(
      `${cx + size * Math.cos(angle)},${cy + size * Math.sin(angle)}`,
    );
  }
  return points.join(" ");
}

/** Choose readable text color for a given hex background. */
function textColorFor(hex?: string): string {
  if (!hex) return "#e6edf3";
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return "#e6edf3";
  const n = Number.parseInt(m[1], 16);
  const r = (n >> 16) & 0xff;
  const g = (n >> 8) & 0xff;
  const b = n & 0xff;
  // Perceived luminance.
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#10161d" : "#f4f8fb";
}

interface HexFlowerBoardProps {
  flower: HexFlower;
  currentId: number;
  onSelect?: (id: number) => void;
}

export function HexFlowerBoard({
  flower,
  currentId,
  onSelect,
}: HexFlowerBoardProps) {
  const layout = useMemo(() => hexLayout(HEX_SIZE, 6), []);

  return (
    <svg
      className={styles.board}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="group"
      aria-label={`${flower.name} hex flower`}
    >
      <title>{flower.name} hex flower</title>
      {layout.cells.map((cell) => {
        const node = getNode(flower, cell.id);
        const active = cell.id === currentId;
        const fill = node?.color ?? "#2a313c";
        const fg = textColorFor(node?.color);
        return (
          <g
            key={cell.id}
            className={`${styles.cell} ${active ? styles.active : ""}`}
            onClick={() => onSelect?.(cell.id)}
            role="button"
            tabIndex={0}
            aria-label={`${cell.id}: ${node?.label ?? "empty"}`}
            aria-pressed={active}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect?.(cell.id);
              }
            }}
          >
            <polygon
              className={styles.hex}
              points={hexPoints(cell.cx, cell.cy, HEX_SIZE)}
              fill={fill}
            />
            {node?.icon ? (
              <text
                x={cell.cx}
                y={cell.cy + 2}
                className={styles.icon}
                textAnchor="middle"
                dominantBaseline="middle"
              >
                {node.icon}
              </text>
            ) : null}
            <text
              x={cell.cx}
              y={cell.cy + HEX_SIZE * 0.52}
              className={styles.number}
              textAnchor="middle"
              fill={fg}
            >
              {cell.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
