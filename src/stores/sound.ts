import { DEFAULT_MASTER_VOLUME, VOLUME_FADE_MS } from "@/audio/constants";
import { type Mix, Mixer } from "@/audio/mixer";
import { DEFAULT_AMBIENCE_ID, ambienceById } from "@/data/ambience";
import { soundById } from "@/data/sounds";
import { buildSoundscape, mergeMixes } from "@/engine/soundscape";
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

function cleanMix(target: Mix): Mix {
  const cleaned: Mix = {};
  for (const [id, volume] of Object.entries(target)) {
    if (volume > 0) cleaned[id] = volume;
  }
  return cleaned;
}

/** The mix for a preset id, falling back to silence for unknown ids. */
function presetMix(presetId: string): Mix {
  return buildSoundscape(ambienceById.get(presetId)?.sounds ?? {});
}

interface SoundState {
  /**
   * The two soundscape layers. `weather` follows the active hex event;
   * `ambience` follows the selected ambience preset. They are merged
   * (loudest wins per sound) into `mix`, the audible target.
   */
  weather: Mix;
  ambience: Mix;
  /** Id of the selected ambience preset (see src/data/ambience.ts). */
  ambienceId: string;
  /** The merged live mix: sound id -> volume (0..1). Source of truth for the UI. */
  mix: Mix;
  master: number;
  muted: boolean;
  isPlaying: boolean;

  /** Crossfade the weather layer to a new target soundscape. */
  applyWeather: (target: Mix, fadeMs?: number) => void;
  /** Switch the ambience layer to a preset. */
  setAmbience: (presetId: string) => void;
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
    (set, get) => {
      const applyLayers = (weather: Mix, ambience: Mix, fadeMs?: number) => {
        const mix = mergeMixes(weather, ambience);
        getMixer(get().master)?.applyMix(mix, fadeMs);
        set({ weather, ambience, mix });
      };

      return {
        weather: {},
        ambience: {},
        ambienceId: DEFAULT_AMBIENCE_ID,
        mix: {},
        master: DEFAULT_MASTER_VOLUME,
        muted: false,
        isPlaying: true,

        applyWeather(target, fadeMs) {
          applyLayers(cleanMix(target), get().ambience, fadeMs);
        },

        setAmbience(presetId) {
          set({ ambienceId: presetId });
          applyLayers(get().weather, presetMix(presetId));
        },

        setSoundVolume(id, volume) {
          // Adjust the sound in every layer that carries it, so the tweak
          // survives the merge and the other layer doesn't shout over it.
          const adjust = (layer: Mix): Mix => {
            if (!(id in layer)) return layer;
            const next = { ...layer };
            if (volume <= 0) {
              delete next[id];
            } else {
              next[id] = volume;
            }
            return next;
          };
          let weather = adjust(get().weather);
          const ambience = adjust(get().ambience);
          if (!(id in weather) && !(id in ambience) && volume > 0) {
            weather = { ...weather, [id]: volume };
          }
          applyLayers(weather, ambience, VOLUME_FADE_MS);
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
          set({
            weather: {},
            ambience: {},
            ambienceId: DEFAULT_AMBIENCE_ID,
            mix: {},
          });
        },

        play() {
          getMixer(get().master)?.resume();
          set({ isPlaying: true });
        },

        pause() {
          getMixer(get().master)?.pause();
          set({ isPlaying: false });
        },
      };
    },
    {
      name: "galeharp-sound",
      storage: createJSONStorage(() => localStorage),
      // Only persist user preferences, not the transient live mix.
      partialize: (state) => ({
        master: state.master,
        muted: state.muted,
        ambienceId: state.ambienceId,
      }),
      // Rebuild the ambience layer from the persisted preset id; the merged
      // mix starts playing on the first applyWeather after mount.
      merge: (persisted, current) => {
        const merged = { ...current, ...(persisted as Partial<SoundState>) };
        merged.ambience = presetMix(merged.ambienceId);
        return merged;
      },
    },
  ),
);
