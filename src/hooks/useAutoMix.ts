import { getNode } from "@/engine/navigate";
import { buildSoundscape } from "@/engine/soundscape";
import { useEngineStore } from "@/stores/engine";
import { useSoundStore } from "@/stores/sound";
import { useEffect } from "react";

/**
 * Keeps the live soundscape in sync with the active hex event.
 *
 * Whenever the engine moves to a new cell (or the flower changes), the cell's
 * chosen sounds are layered into a mix and crossfaded in. This is the bridge
 * between the hex flower and the audio mixer.
 */
export function useAutoMix(): void {
  const flower = useEngineStore((s) => s.flower);
  const currentId = useEngineStore((s) => s.currentId);
  const applyWeather = useSoundStore((s) => s.applyWeather);

  useEffect(() => {
    const node = getNode(flower, currentId);
    if (!node) return;
    const target = buildSoundscape(node.sounds);
    applyWeather(target);
  }, [flower, currentId, applyWeather]);
}
