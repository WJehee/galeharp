import { ambienceById, ambiencePresets } from "@/data/ambience";
import { useSoundStore } from "@/stores/sound";
import styles from "./AmbiencePicker.module.css";

/**
 * Picker for the ambience layer: a preset soundscape (drones, town life, ...)
 * that plays alongside the weather, independent of the hex flower.
 */
export function AmbiencePicker() {
  const ambienceId = useSoundStore((s) => s.ambienceId);
  const setAmbience = useSoundStore((s) => s.setAmbience);

  const preset = ambienceById.get(ambienceId);

  return (
    <section className={styles.panel}>
      <header className={styles.header}>
        <h2 className={styles.title}>Ambience</h2>
      </header>
      <label className={styles.field}>
        <span className={styles.label}>Preset</span>
        <select
          className={styles.select}
          value={ambienceId}
          onChange={(e) => setAmbience(e.target.value)}
        >
          {ambiencePresets.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </label>
      {preset?.description ? (
        <p className={styles.description}>{preset.description}</p>
      ) : null}
    </section>
  );
}
