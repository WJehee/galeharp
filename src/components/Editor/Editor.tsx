import { HexFlowerBoard } from "@/components/HexFlowerBoard";
import { allTags } from "@/data/sounds";
import { matchSoundscape } from "@/engine/match";
import { getNode } from "@/engine/navigate";
import { exportFlower } from "@/engine/serialize";
import { useSoundStore } from "@/stores/sound";
import type { HexFlower, HexNode } from "@/types/engine";
import { useMemo, useState } from "react";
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
  const [tagDraft, setTagDraft] = useState("");
  const applyMix = useSoundStore((s) => s.applyMix);

  const node = getNode(draft, selectedId);

  const updateMeta = (patch: Partial<HexFlower>) =>
    setDraft((d) => ({ ...d, ...patch }));

  const updateNode = (patch: Partial<HexNode>) =>
    setDraft((d) => ({
      ...d,
      nodes: d.nodes.map((n) => (n.id === selectedId ? { ...n, ...patch } : n)),
    }));

  const addTag = (raw: string) => {
    const tag = raw.trim().toLowerCase();
    if (!tag || !node || node.tags.includes(tag)) return;
    updateNode({ tags: [...node.tags, tag] });
    setTagDraft("");
  };

  const removeTag = (tag: string) => {
    if (!node) return;
    updateNode({ tags: node.tags.filter((t) => t !== tag) });
  };

  const previewNode = () => {
    if (!node) return;
    applyMix(matchSoundscape(node.tags, node.intensity ?? 0.7));
  };

  const matched = useMemo(
    () =>
      node
        ? Object.keys(matchSoundscape(node.tags, node.intensity ?? 0.7))
        : [],
    [node],
  );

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
            <label className={styles.field}>
              <span>
                Intensity {Math.round((node.intensity ?? 0.7) * 100)}%
              </span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={node.intensity ?? 0.7}
                onChange={(e) =>
                  updateNode({ intensity: Number(e.target.value) })
                }
              />
            </label>

            <div className={styles.field}>
              <span>Tags</span>
              <ul className={styles.tags}>
                {node.tags.map((tag) => (
                  <li key={tag} className={styles.tag}>
                    {tag}
                    <button
                      type="button"
                      aria-label={`Remove ${tag}`}
                      onClick={() => removeTag(tag)}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
              <input
                list="galeharp-tags"
                value={tagDraft}
                placeholder="add a tag and press Enter"
                onChange={(e) => setTagDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag(tagDraft);
                  }
                }}
              />
              <datalist id="galeharp-tags">
                {allTags.map((t) => (
                  <option key={t} value={t} />
                ))}
              </datalist>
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
                {matched.length} sound{matched.length === 1 ? "" : "s"}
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
