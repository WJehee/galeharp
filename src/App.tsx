import { FlowerPicker } from "@/components/FlowerPicker";
import { HexFlowerBoard } from "@/components/HexFlowerBoard";
import { NowPlaying } from "@/components/NowPlaying";
import { RollControls } from "@/components/RollControls";
import { builtInFlowers } from "@/data/flowers";
import { useAutoMix } from "@/hooks/useAutoMix";
import { useEngineStore } from "@/stores/engine";
import styles from "./App.module.css";

export function App() {
  const flower = useEngineStore((s) => s.flower);
  const currentId = useEngineStore((s) => s.currentId);
  const jumpTo = useEngineStore((s) => s.jumpTo);
  const loadFlower = useEngineStore((s) => s.loadFlower);

  // Keep the soundscape synced to the active event.
  useAutoMix();

  return (
    <div className={styles.app}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <h1 className={styles.wordmark}>Galeharp</h1>
          <p className={styles.tagline}>Roll the weather. Hear it change.</p>
        </div>
        <FlowerPicker
          flowers={builtInFlowers}
          currentFlowerId={flower.id}
          onSelect={loadFlower}
        />
      </header>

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
          <NowPlaying />
        </aside>
      </main>
    </div>
  );
}
