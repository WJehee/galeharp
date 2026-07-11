import type { HexFlower } from "@/types/engine";
import { AUTUMN_FLOWER } from "./autumn";
import { GREEN_FLOWER } from "./green";
import { GREY_FLOWER } from "./grey";
import { HARVEST_FLOWER } from "./harvest";
import { SPRING_FLOWER } from "./spring";
import { SUMMER_FLOWER } from "./summer";
import { WINTER_FLOWER } from "./winter";

/** A named group of flowers, shown as its own section in the picker. */
export interface FlowerGroup {
  id: string;
  label: string;
  flowers: HexFlower[];
}

/** Built-in flowers grouped by preset family, in picker order. */
export const builtInGroups: FlowerGroup[] = [
  {
    id: "mythic-bastionland",
    label: "Mythic Bastionland",
    flowers: [GREY_FLOWER, GREEN_FLOWER, HARVEST_FLOWER],
  },
  {
    id: "four-seasons",
    label: "4 Seasons",
    flowers: [SPRING_FLOWER, SUMMER_FLOWER, AUTUMN_FLOWER, WINTER_FLOWER],
  },
];

/** Flowers shipped with the app, flattened in picker order. */
export const builtInFlowers: HexFlower[] = builtInGroups.flatMap(
  (g) => g.flowers,
);

export {
  SPRING_FLOWER,
  SUMMER_FLOWER,
  AUTUMN_FLOWER,
  WINTER_FLOWER,
  GREY_FLOWER,
  GREEN_FLOWER,
  HARVEST_FLOWER,
};
