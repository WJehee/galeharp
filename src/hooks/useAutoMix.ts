import { matchSoundscape } from "@/engine/match";
import { getNode } from "@/engine/navigate";
import { useEngineStore } from "@/stores/engine";
import { useSoundStore } from "@/stores/sound";
import { useEffect } from "react";

/**
 * Keeps the live soundscape in sync with the active hex event.
 *
 * Whenever the engine moves to a new cell (or the flower changes), the cell's
 * tags are matched against the sound catalog and the resulting mix is
 * crossfaded in. This is the bridge between the hex flower and the audio mixer.
 */
export function useAutoMix(): void {
  const flower = useEngineStore((s) => s.flower);
  const currentId = useEngineStore((s) => s.currentId);
  const applyMix = useSoundStore((s) => s.applyMix);

  useEffect(() => {
    const node = getNode(flower, currentId);
    if (!node) return;
    const target = matchSoundscape(node.tags, node.intensity ?? 0.7);
    applyMix(target);
  }, [flower, currentId, applyMix]);
}
