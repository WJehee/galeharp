import { soundById } from "@/data/sounds";
import { getNode } from "@/engine/navigate";
import { useEngineStore } from "@/stores/engine";
import styles from "./RollControls.module.css";

const DIRECTION_LABEL: Record<string, string> = {
  up: "North",
  upRight: "North-East",
  downRight: "South-East",
  down: "South",
  downLeft: "South-West",
  upLeft: "North-West",
  stay: "No change",
};

export function RollControls() {
  const flower = useEngineStore((s) => s.flower);
  const currentId = useEngineStore((s) => s.currentId);
  const lastOutcome = useEngineStore((s) => s.lastOutcome);
  const roll = useEngineStore((s) => s.roll);
  const reset = useEngineStore((s) => s.reset);

  const node = getNode(flower, currentId);

  return (
    <section className={styles.panel}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>Current event</span>
        <h2 className={styles.title}>
          {node?.icon ? <span aria-hidden>{node.icon}</span> : null}
          {node?.label ?? `Cell ${currentId}`}
        </h2>
        {node?.description ? (
          <p className={styles.description}>{node.description}</p>
        ) : null}
        {node && Object.keys(node.sounds).length ? (
          <ul className={styles.tags}>
            {Object.keys(node.sounds).map((id) => (
              <li key={id} className={styles.tag}>
                {soundById.get(id)?.label ?? id}
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <div className={styles.actions}>
        <button type="button" className={styles.roll} onClick={() => roll()}>
          Roll {flower.roll}
        </button>
        <button type="button" className={styles.reset} onClick={() => reset()}>
          Reset
        </button>
      </div>

      {lastOutcome ? (
        <p className={styles.outcome}>
          Rolled <strong>{lastOutcome.total}</strong>
          {lastOutcome.dice.length > 1
            ? ` (${lastOutcome.dice.join(" + ")})`
            : ""}{" "}
          &rarr; <strong>{DIRECTION_LABEL[lastOutcome.direction]}</strong>
          {lastOutcome.from === lastOutcome.to
            ? " (stayed)"
            : `: cell ${lastOutcome.from} → ${lastOutcome.to}`}
        </p>
      ) : (
        <p className={styles.outcomeMuted}>
          Roll the dice to move across the flower, or click a cell to jump.
        </p>
      )}
    </section>
  );
}
