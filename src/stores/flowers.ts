import { builtInFlowers } from "@/data/flowers";
import type { HexFlower } from "@/types/engine";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface FlowersState {
  /** User-created flowers (persisted). */
  userFlowers: HexFlower[];

  /** Built-in + user flowers, built-ins first. */
  all: () => HexFlower[];
  get: (id: string) => HexFlower | undefined;
  /** Add a new user flower or replace an existing one by id. */
  upsert: (flower: HexFlower) => void;
  /** Delete a user flower (built-ins are immutable). */
  remove: (id: string) => void;
}

export const useFlowersStore = create<FlowersState>()(
  persist(
    (set, get) => ({
      userFlowers: [],

      all() {
        return [...builtInFlowers, ...get().userFlowers];
      },

      get(id) {
        return get()
          .all()
          .find((f) => f.id === id);
      },

      upsert(flower) {
        const next = { ...flower, builtIn: false };
        const userFlowers = get().userFlowers;
        const index = userFlowers.findIndex((f) => f.id === flower.id);
        if (index === -1) {
          set({ userFlowers: [...userFlowers, next] });
        } else {
          const copy = userFlowers.slice();
          copy[index] = next;
          set({ userFlowers: copy });
        }
      },

      remove(id) {
        set({ userFlowers: get().userFlowers.filter((f) => f.id !== id) });
      },
    }),
    {
      name: "galeharp-flowers",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ userFlowers: state.userFlowers }),
    },
  ),
);
