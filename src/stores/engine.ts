import { WEATHER_FLOWER } from "@/data/flowers";
import { type RollOutcome, rollFlower } from "@/engine/navigate";
import type { HexFlower } from "@/types/engine";
import { create } from "zustand";

interface EngineState {
  flower: HexFlower;
  currentId: number;
  /** Visited cell ids, most recent last. */
  history: number[];
  lastOutcome: RollOutcome | null;

  /** Roll the dice and move; returns the outcome. */
  roll: () => RollOutcome;
  /** Jump directly to a cell (manual override / editor preview). */
  jumpTo: (id: number) => void;
  /** Switch to a different flower, starting at its `start` cell. */
  loadFlower: (flower: HexFlower) => void;
  /** Return to the flower's starting cell and clear history. */
  reset: () => void;
}

export const useEngineStore = create<EngineState>()((set, get) => ({
  flower: WEATHER_FLOWER,
  currentId: WEATHER_FLOWER.start,
  history: [WEATHER_FLOWER.start],
  lastOutcome: null,

  roll() {
    const { flower, currentId, history } = get();
    const outcome = rollFlower(flower, currentId);
    set({
      currentId: outcome.to,
      history: [...history, outcome.to],
      lastOutcome: outcome,
    });
    return outcome;
  },

  jumpTo(id) {
    const { history } = get();
    set({
      currentId: id,
      history: [...history, id],
      lastOutcome: null,
    });
  },

  loadFlower(flower) {
    set({
      flower,
      currentId: flower.start,
      history: [flower.start],
      lastOutcome: null,
    });
  },

  reset() {
    const { flower } = get();
    set({
      currentId: flower.start,
      history: [flower.start],
      lastOutcome: null,
    });
  },
}));
