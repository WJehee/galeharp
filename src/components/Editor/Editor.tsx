import { HexFlowerBoard } from "@/components/HexFlowerBoard";
import { categories, soundById } from "@/data/sounds";
import { getNode } from "@/engine/navigate";
import { exportFlower } from "@/engine/serialize";
import { buildSoundscape } from "@/engine/soundscape";
import { useSoundStore } from "@/stores/sound";
import type { HexFlower, HexNode } from "@/types/engine";
import { useState } from "react";
import styles from "./Editor.module.css";

interface EditorProps {
  initial: HexFlower;
  /** Whether this flower already exists in the user's saved list. */
  existing: boolean;
  onSave: (flower: HexFlower) => void;
  onCancel: () => void;
  onDelete?: () => void;
}

export function Editor({
  initial,
  existing,
  onSave,
  onCancel,
  onDelete,
}: EditorProps) {
  const [draft, setDraft] = useState<HexFlower>(() => structuredClone(initial));
  const [selectedId, setSelectedId] = useState<number>(initial.start);
  const applyWeather = useSoundStore((s) => s.applyWeather);

  const node = getNode(draft, selectedId);

  const updateMeta = (patch: Partial<HexFlower>) =>
    setDraft((d) => ({ ...d, ...patch }));

  const updateNode = (patch: Partial<HexNode>) =>
    setDraft((d) => ({
      ...d,
      nodes: d.nodes.map((n) => (n.id === selectedId ? { ...n, ...patch } : n)),
    }));

  const DEFAULT_VOLUME = 0.7;

  const toggleSound = (id: string) => {
    if (!node) return;
    const sounds = { ...node.sounds };
    if (id in sounds) {
      delete sounds[id];
    } else {
      sounds[id] = DEFAULT_VOLUME;
    }
    updateNode({ sounds });
  };

  const setSoundVolume = (id: string, volume: number) => {
    if (!node) return;
    updateNode({ sounds: { ...node.sounds, [id]: volume } });
  };

  const previewNode = () => {
    if (!node) return;
    applyWeather(buildSoundscape(node.sounds));
  };

  const selectedSounds = node ? Object.entries(node.sounds) : [];
  const selectedCount = selectedSounds.length;

  const download = () => {
    const blob = new Blob([exportFlower(draft)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${draft.name.toLowerCase().replace(/\s+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.editor}>
      <div className={styles.boardArea}>
        <HexFlowerBoard
          flower={draft}
          currentId={selectedId}
          onSelect={setSelectedId}
        />
        <p className={styles.hint}>Click a cell to edit it.</p>
      </div>

      <div className={styles.panels}>
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Flower</h3>
          <label className={styles.field}>
            <span>Name</span>
            <input
              value={draft.name}
              onChange={(e) => updateMeta({ name: e.target.value })}
            />
          </label>
          <label className={styles.field}>
            <span>Description</span>
            <textarea
              rows={2}
              value={draft.description ?? ""}
              onChange={(e) => updateMeta({ description: e.target.value })}
            />
          </label>
          <div className={styles.row}>
            <label className={styles.field}>
              <span>Dice</span>
              <input
                value={draft.roll}
                onChange={(e) => updateMeta({ roll: e.target.value })}
              />
            </label>
            <label className={styles.field}>
              <span>Start cell</span>
              <input
                type="number"
                min={1}
                max={19}
                value={draft.start}
                onChange={(e) =>
                  updateMeta({ start: Number(e.target.value) || 1 })
                }
              />
            </label>
          </div>
        </section>

        {node ? (
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Cell {node.id}</h3>
            <label className={styles.field}>
              <span>Label</span>
              <input
                value={node.label}
                onChange={(e) => updateNode({ label: e.target.value })}
              />
            </label>
            <label className={styles.field}>
              <span>Description</span>
              <textarea
                rows={2}
                value={node.description ?? ""}
                onChange={(e) => updateNode({ description: e.target.value })}
              />
            </label>
            <div className={styles.row}>
              <label className={styles.field}>
                <span>Color</span>
                <input
                  type="color"
                  value={node.color ?? "#3a4450"}
                  onChange={(e) => updateNode({ color: e.target.value })}
                />
              </label>
              <label className={styles.field}>
                <span>Icon</span>
                <input
                  value={node.icon ?? ""}
                  placeholder="emoji"
                  onChange={(e) => updateNode({ icon: e.target.value })}
                />
              </label>
            </div>
            <div className={styles.field}>
              <span>Sounds</span>
              {selectedSounds.length > 0 ? (
                <ul className={styles.soundLevels}>
                  {selectedSounds.map(([id, volume]) => (
                    <li key={id} className={styles.soundLevel}>
                      <span className={styles.soundLevelName}>
                        {soundById.get(id)?.label ?? id}
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={volume}
                        aria-label={`${soundById.get(id)?.label ?? id} volume`}
                        onChange={(e) =>
                          setSoundVolume(id, Number(e.target.value))
                        }
                      />
                      <span className={styles.soundLevelValue}>
                        {Math.round(volume * 100)}%
                      </span>
                      <button
                        type="button"
                        className={styles.soundLevelRemove}
                        aria-label={`Remove ${soundById.get(id)?.label ?? id}`}
                        onClick={() => toggleSound(id)}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.empty}>No sounds selected yet.</p>
              )}
              <div className={styles.soundPicker}>
                {categories.map((category) => (
                  <fieldset key={category.id} className={styles.soundGroup}>
                    <legend className={styles.soundGroupTitle}>
                      {category.title}
                    </legend>
                    {category.sounds.map((sound) => (
                      <label key={sound.id} className={styles.soundOption}>
                        <input
                          type="checkbox"
                          checked={sound.id in node.sounds}
                          onChange={() => toggleSound(sound.id)}
                        />
                        {sound.label}
                      </label>
                    ))}
                  </fieldset>
                ))}
              </div>
            </div>

            <div className={styles.previewRow}>
              <button
                type="button"
                className={styles.previewButton}
                onClick={previewNode}
              >
                ▶ Preview soundscape
              </button>
              <span className={styles.previewCount}>
                {selectedCount} sound{selectedCount === 1 ? "" : "s"}
              </span>
            </div>
          </section>
        ) : null}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.save}
            onClick={() => onSave(draft)}
          >
            Save
          </button>
          <button type="button" className={styles.ghost} onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className={styles.ghost} onClick={download}>
            Export JSON
          </button>
          {existing && onDelete ? (
            <button type="button" className={styles.danger} onClick={onDelete}>
              Delete
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
