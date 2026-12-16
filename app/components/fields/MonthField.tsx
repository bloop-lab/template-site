import { useSyncExternalStore } from "react";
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
    name: "February",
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
    zeroIndex: 11
  }
]
const subscribe = () => () => { };
const getClientMonth = () => new Date().getMonth();
const getServerMonth = () => null;
export default function MonthField(
  {
    disabled = false,
    defaultValue,
    onChange = () => { },
    className = "",
    stretch = "up-down",
    mode = "name"
  }:MonthFieldProps
) {
  const monthZero = useSyncExternalStore(subscribe, getClientMonth, getServerMonth)
  const computedDefault =
    defaultValue !== undefined ? (mode === "name" ? defaultValue : (mode === "number" ? months.find(m=>m.index === defaultValue)?.name : months.find(m=>m.zeroIndex === defaultValue)?.name)) : months.find(m => m.zeroIndex === (monthZero??0))?.name


  return <ScrollSelectorField
    disabled={disabled}
    defaultValue={computedDefault as string}
    key={monthZero}
    onChange={(v) => {
      const month = months.find(m => m.name === v) ?? {name:"Error", index: -1, zeroIndex:-1}
      onChange(mode === "name" ? month.name : (mode === "number" ? month.index : month.zeroIndex))
    }}
    className={className}
    stretch={stretch}
    options={months.map(m=>m.name)}
  />
}
