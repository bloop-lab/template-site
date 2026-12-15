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

export default function DayField({
  disabled = false,
  defaultValue,
  onChange = () => { },
  className = "",
  stretch = "up-down",
  mode = "normal",
  max = 31
}: DayFieldProps) {
  return <NumberScrollSelectorField
    disabled={disabled}
    defaultValue={defaultValue ?? mode === "normal" ? 1 : 0}
    onChange={v => {
      onChange(mode === "normal" ? v : v-1)
    }}
    className={className}
    stretch={stretch}
    min={1}
    max={max}
    step={1}
  />
}
