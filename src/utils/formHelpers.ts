import type { ChangeEvent } from "react";

/** Preserve empty input while typing; store 0 when cleared. */
export function bindNumberField(
  value: number,
  onChange: (value: number) => void,
): {
  value: string | number;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
} {
  return {
    value: value === 0 ? "" : value,
    onChange: (e) => {
      const raw = e.target.value;
      if (raw === "") {
        onChange(0);
        return;
      }
      const parsed = Number.parseFloat(raw);
      if (!Number.isNaN(parsed)) onChange(parsed);
    },
  };
}
