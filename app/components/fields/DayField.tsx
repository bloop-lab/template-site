import { useSyncExternalStore } from "react";
import NumberScrollSelectorField from "./NumberScrollSelectorField";

interface DayFieldProps {
  disabled?: boolean
  defaultValue?: number
  onChange?: (value: number) => void
  className?: string
  stretch?: "up-down" | "up" | "down"
  mode?: "normal" | "zero-index"
  max?: 24 | 30 | 31
}
const subscribe = () => () => { };
const getClientDay = () => new Date().getDate();
const getServerDay = () => null;
export default function DayField({
  disabled = false,
  defaultValue,
  onChange = () => { },
  className = "",
  stretch = "up-down",
  mode = "normal",
  max = 31
}: DayFieldProps) {
  const date = useSyncExternalStore(subscribe, getClientDay, getServerDay)

  const fallbackDay = Math.min(date ?? 1, max)
  const computedDefault =
    defaultValue ?? (mode === "normal" ? fallbackDay : fallbackDay - 1)

  return <NumberScrollSelectorField
    key={date}
    disabled={disabled}
    defaultValue={computedDefault}
    onChange={v => {
      onChange((mode === "normal") ? v : v-1)
    }}
    className={className}
    stretch={stretch}
    min={1}
    max={max}
    step={1}
  />
}
