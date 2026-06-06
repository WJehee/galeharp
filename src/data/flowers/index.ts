import type { HexFlower } from "@/types/engine";
import { AUTUMN_FLOWER } from "./autumn";
import { SPRING_FLOWER } from "./spring";
import { SUMMER_FLOWER } from "./summer";
import { WINTER_FLOWER } from "./winter";

/** Flowers shipped with the app: one per season, in calendar order. */
export const builtInFlowers: HexFlower[] = [
  SPRING_FLOWER,
  SUMMER_FLOWER,
  AUTUMN_FLOWER,
  WINTER_FLOWER,
];

export { SPRING_FLOWER, SUMMER_FLOWER, AUTUMN_FLOWER, WINTER_FLOWER };
