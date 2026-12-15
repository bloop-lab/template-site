import { ScrollSelectorField } from "./ScrollSelectorField";

interface MonthFieldProps {
  disabled?: boolean
  defaultValue?: string | number
  onChange?: (value: number | string) => void
  className?: string
  stretch?: "up-down" | "up" | "down"
  mode?: "name" | "number" | "zero-index"
}

const months = [
  {
    index: 1,
    name: "January",
    zeroIndex: 0
  },
  {
    index: 2,
    name: "Febuary",
    zeroIndex: 1
  },
  {
    index: 3,
    name: "March",
    zeroIndex: 2
  },
  {
    index: 4,
    name: "April",
    zeroIndex: 3
  },
  {
    index: 5,
    name: "May",
    zeroIndex: 4
  },
  {
    index: 6,
    name: "June",
    zeroIndex: 5
  },
  {
    index: 7,
    name: "July",
    zeroIndex: 6
  },
  {
    index: 8,
    name: "August",
    zeroIndex: 7
  },
  {
    index: 9,
    name: "September",
    zeroIndex: 8
  },
  {
    index: 10,
    name: "October",
    zeroIndex: 9
  },
  {
    index: 11,
    name: "November",
    zeroIndex: 10
  },
  {
    index: 12,
    name: "December",
    zeroIndex: 13
  }
]
export default function MonthField(
  {
    disabled = false,
    defaultValue = months.filter(m => m.index === 1)[0].name,
    onChange = () => { },
    className = "",
    stretch = "up-down",
    mode = "name"
  }:MonthFieldProps
) {
  if (typeof defaultValue === "number") defaultValue = months.filter(m => mode === "zero-index" ? (m.zeroIndex === defaultValue) : (m.index === defaultValue))[0].name

  return <ScrollSelectorField
    disabled={disabled}
    defaultValue={defaultValue}
    onChange={(v) => {
      const month = months.filter(m => m.name === v)[0]
      onChange(mode === "name" ? month.name : (mode === "number" ? month.index : month.zeroIndex))
    }}
    className={className}
    stretch={stretch}
    options={months.map(m=>m.name)}
  />
}
