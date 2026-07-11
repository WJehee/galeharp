import type { FlowerGroup } from "@/data/flowers";
import type { HexFlower } from "@/types/engine";
import styles from "./FlowerPicker.module.css";

interface FlowerPickerProps {
  /** Groups shown as separate sections; empty groups are hidden. */
  groups: FlowerGroup[];
  currentFlowerId: string;
  onSelect: (flower: HexFlower) => void;
}

export function FlowerPicker({
  groups,
  currentFlowerId,
  onSelect,
}: FlowerPickerProps) {
  const flowers = groups.flatMap((g) => g.flowers);
  return (
    <label className={styles.wrapper}>
      <span className={styles.label}>Table</span>
      <select
        className={styles.select}
        value={currentFlowerId}
        onChange={(e) => {
          const flower = flowers.find((f) => f.id === e.target.value);
          if (flower) onSelect(flower);
        }}
      >
        {groups
          .filter((g) => g.flowers.length > 0)
          .map((group) => (
            <optgroup key={group.id} label={group.label}>
              {group.flowers.map((flower) => (
                <option key={flower.id} value={flower.id}>
                  {flower.name}
                </option>
              ))}
            </optgroup>
          ))}
      </select>
    </label>
  );
}
