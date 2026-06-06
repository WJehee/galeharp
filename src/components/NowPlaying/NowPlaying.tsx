import { soundById } from "@/data/sounds";
import { useSoundStore } from "@/stores/sound";
import styles from "./NowPlaying.module.css";

export function NowPlaying() {
  const mix = useSoundStore((s) => s.mix);
  const master = useSoundStore((s) => s.master);
  const muted = useSoundStore((s) => s.muted);
  const isPlaying = useSoundStore((s) => s.isPlaying);
  const setMaster = useSoundStore((s) => s.setMaster);
  const setSoundVolume = useSoundStore((s) => s.setSoundVolume);
  const toggleMute = useSoundStore((s) => s.toggleMute);
  const play = useSoundStore((s) => s.play);
  const pause = useSoundStore((s) => s.pause);

  // Sort alphabetically by display name so a row keeps its place when its
  // volume changes (falls back to the id, as the row label does).
  const entries = Object.entries(mix).sort(([idA], [idB]) => {
    const nameA = soundById.get(idA)?.label ?? idA;
    const nameB = soundById.get(idB)?.label ?? idB;
    return nameA.localeCompare(nameB);
  });

  return (
    <section className={styles.panel}>
      <header className={styles.header}>
        <h2 className={styles.title}>Now playing</h2>
        <div className={styles.transport}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => (isPlaying ? pause() : play())}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => toggleMute()}
            aria-pressed={muted}
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? "🔇" : "🔊"}
          </button>
        </div>
      </header>

      <label className={styles.master}>
        <span>Master</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={master}
          onChange={(e) => setMaster(Number(e.target.value))}
        />
        <span className={styles.masterValue}>{Math.round(master * 100)}%</span>
      </label>

      {entries.length === 0 ? (
        <p className={styles.empty}>No sounds matched this event.</p>
      ) : (
        <ul className={styles.list}>
          {entries.map(([id, volume]) => {
            const sound = soundById.get(id);
            return (
              <li key={id} className={styles.row}>
                <span className={styles.label}>{sound?.label ?? id}</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={(e) => setSoundVolume(id, Number(e.target.value))}
                  aria-label={`${sound?.label ?? id} volume`}
                />
                <span className={styles.value}>
                  {Math.round(volume * 100)}%
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
