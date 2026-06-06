import type { HexFlower } from "@/types/engine";
import styles from "./FlowerPicker.module.css";

interface FlowerPickerProps {
  flowers: HexFlower[];
  currentFlowerId: string;
  onSelect: (flower: HexFlower) => void;
}

export function FlowerPicker({
  flowers,
  currentFlowerId,
  onSelect,
}: FlowerPickerProps) {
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
        {flowers.map((flower) => (
          <option key={flower.id} value={flower.id}>
            {flower.name}
            {flower.builtIn ? "" : " (custom)"}
          </option>
        ))}
      </select>
    </label>
  );
}
