import { DEFAULT_MASTER_VOLUME, VOLUME_FADE_MS } from "@/audio/constants";
import { type Mix, Mixer } from "@/audio/mixer";
import { soundById } from "@/data/sounds";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

let mixer: Mixer | null = null;

function getMixer(master: number): Mixer | null {
  if (typeof window === "undefined") return null;
  if (!mixer) {
    mixer = new Mixer({ resolveSrc: (id) => soundById.get(id)?.src }, master);
  }
  return mixer;
}

interface SoundState {
  /** Current target mix: sound id -> volume (0..1). Source of truth for the UI. */
  mix: Mix;
  master: number;
  muted: boolean;
  isPlaying: boolean;

  /** Crossfade the live mix to a new target soundscape. */
  applyMix: (target: Mix, fadeMs?: number) => void;
  /** Adjust a single sound's volume in the current mix. */
  setSoundVolume: (id: string, volume: number) => void;
  setMaster: (value: number) => void;
  toggleMute: () => void;
  stopAll: () => void;
  play: () => void;
  pause: () => void;
}

export const useSoundStore = create<SoundState>()(
  persist(
    (set, get) => ({
      mix: {},
      master: DEFAULT_MASTER_VOLUME,
      muted: false,
      isPlaying: true,

      applyMix(target, fadeMs) {
        const cleaned: Mix = {};
        for (const [id, volume] of Object.entries(target)) {
          if (volume > 0) cleaned[id] = volume;
        }
        getMixer(get().master)?.applyMix(cleaned, fadeMs);
        set({ mix: cleaned });
      },

      setSoundVolume(id, volume) {
        const next = { ...get().mix };
        if (volume <= 0) {
          delete next[id];
        } else {
          next[id] = volume;
        }
        getMixer(get().master)?.applyMix(next, VOLUME_FADE_MS);
        set({ mix: next });
      },

      setMaster(value) {
        const master = Math.min(1, Math.max(0, value));
        getMixer(master)?.setMaster(master);
        set({ master });
      },

      toggleMute() {
        const muted = !get().muted;
        getMixer(get().master)?.setMuted(muted);
        set({ muted });
      },

      stopAll() {
        getMixer(get().master)?.stopAll();
        set({ mix: {} });
      },

      play() {
        getMixer(get().master)?.resume();
        set({ isPlaying: true });
      },

      pause() {
        getMixer(get().master)?.pause();
        set({ isPlaying: false });
      },
    }),
    {
      name: "galeharp-sound",
      storage: createJSONStorage(() => localStorage),
      // Only persist user preferences, not the transient live mix.
      partialize: (state) => ({ master: state.master, muted: state.muted }),
    },
  ),
);
