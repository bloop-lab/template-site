import { ScrollSelectorField } from "./ScrollSelectorField";

interface NumberScrollSelectorFieldProps {
  disabled?: boolean
  min?: number
  max?: number
  step?: number
  defaultValue?: number
  onChange?: (value: number) => void
  className?: string
  stretch?: "up-down" | "up" | "down"
}

function getNumbers(min: number, max: number, step: number): number[] {
  if (step <= 0 || min > max) return []
  const count = Math.floor((max - min) / step + 1e-9) + 1
  // Multiplying avoids accumulating float errors toFixed cleans up 0.30000000000000004
  return Array.from({ length: count }, (_, i) => Number((min + i * step).toFixed(10)))
}

export default function NumberScrollSelectorField({
  disabled = false,
  min = 0,
  max = 10,
  step = 1,
  defaultValue = min,
  onChange = ()=>{},
  className = "",
  stretch = "up-down"
}: NumberScrollSelectorFieldProps) {
  const numbers = getNumbers(min, max, step)

  if (!numbers.length) return <p role="alert">Invalid min, max or step.</p>

  return <ScrollSelectorField
    disabled={disabled}
    onChange={(val: string) => {
      onChange(Number(val))
    }}
    className={className}
    stretch={stretch}
    options={getNumbers(min, max, step).map(n => n.toString())}
    defaultValue={defaultValue.toString()}
  />
}
