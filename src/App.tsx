import { AmbiencePicker } from "@/components/AmbiencePicker";
import { Editor } from "@/components/Editor";
import { FlowerPicker } from "@/components/FlowerPicker";
import { HexFlowerBoard } from "@/components/HexFlowerBoard";
import { NowPlaying } from "@/components/NowPlaying";
import { RollControls } from "@/components/RollControls";
import { builtInGroups } from "@/data/flowers";
import { parseFlower } from "@/engine/serialize";
import { cloneFlower, createBlankFlower } from "@/engine/template";
import { useAutoMix } from "@/hooks/useAutoMix";
import { useEngineStore } from "@/stores/engine";
import { useFlowersStore } from "@/stores/flowers";
import type { HexFlower } from "@/types/engine";
import { useRef, useState } from "react";
import styles from "./App.module.css";

interface EditingState {
  flower: HexFlower;
  existing: boolean;
}

export function App() {
  const flower = useEngineStore((s) => s.flower);
  const currentId = useEngineStore((s) => s.currentId);
  const jumpTo = useEngineStore((s) => s.jumpTo);
  const loadFlower = useEngineStore((s) => s.loadFlower);

  const flowers = useFlowersStore((s) => s.userFlowers);
  const allFlowers = useFlowersStore((s) => s.all);
  const upsert = useFlowersStore((s) => s.upsert);
  const remove = useFlowersStore((s) => s.remove);

  const [editing, setEditing] = useState<EditingState | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  // Keep the soundscape synced to the active event while running.
  useAutoMix();

  const startNew = () =>
    setEditing({ flower: createBlankFlower(), existing: false });

  const editCurrent = () => {
    if (flower.builtIn) {
      // Built-ins are immutable; edit a fresh copy instead.
      setEditing({ flower: cloneFlower(flower), existing: false });
    } else {
      setEditing({ flower, existing: true });
    }
  };

  const duplicateCurrent = () =>
    setEditing({ flower: cloneFlower(flower), existing: false });

  const importFile = async (file: File) => {
    try {
      const parsed = parseFlower(await file.text());
      setEditing({ flower: parsed, existing: false });
    } catch (err) {
      alert(err instanceof Error ? err.message : "Could not import flower");
    }
  };

  const handleSave = (saved: HexFlower) => {
    upsert(saved);
    loadFlower(saved);
    setEditing(null);
  };

  const handleDelete = () => {
    if (!editing) return;
    remove(editing.flower.id);
    if (flower.id === editing.flower.id) {
      const fallback = allFlowers()[0];
      if (fallback) loadFlower(fallback);
    }
    setEditing(null);
  };

  return (
    <div className={styles.app}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <h1 className={styles.wordmark}>Galeharp</h1>
          <p className={styles.tagline}>Roll the weather. Hear it change.</p>
        </div>

        {editing ? null : (
          <div className={styles.toolbar}>
            <FlowerPicker
              groups={[
                ...builtInGroups,
                { id: "custom", label: "Custom", flowers },
              ]}
              currentFlowerId={flower.id}
              onSelect={loadFlower}
            />
            <button
              type="button"
              className={styles.toolButton}
              onClick={editCurrent}
            >
              Edit
            </button>
            <button
              type="button"
              className={styles.toolButton}
              onClick={duplicateCurrent}
            >
              Duplicate
            </button>
            <button
              type="button"
              className={styles.toolButton}
              onClick={startNew}
            >
              New
            </button>
            <button
              type="button"
              className={styles.toolButton}
              onClick={() => fileInput.current?.click()}
            >
              Import
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) importFile(file);
                e.target.value = "";
              }}
            />
          </div>
        )}
      </header>

      {editing ? (
        <Editor
          key={editing.flower.id}
          initial={editing.flower}
          existing={editing.existing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
          onDelete={editing.existing ? handleDelete : undefined}
        />
      ) : (
        <main className={styles.layout}>
          <div className={styles.boardArea}>
            <HexFlowerBoard
              flower={flower}
              currentId={currentId}
              onSelect={jumpTo}
            />
          </div>
          <aside className={styles.sidebar}>
            <RollControls />
            <AmbiencePicker />
            <NowPlaying />
          </aside>
        </main>
      )}

      <footer className={styles.footer}>
        {flowers.length > 0
          ? `${flowers.length} custom table${flowers.length === 1 ? "" : "s"} saved`
          : "Sounds from Moodist (MIT, CC0). See NOTICE.md."}
      </footer>
    </div>
  );
}
