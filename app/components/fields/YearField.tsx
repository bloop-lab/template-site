import { useSyncExternalStore } from "react";
import NumberScrollSelectorField from "./NumberScrollSelectorField";

interface YearFieldProps {
  disabled?: boolean
  defaultValue?: number
  onChange?: (value: number | string) => void
  className?: string
  min?: number
  max?:number
}
const subscribe = () => () => { };
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => null;
export default function YearField(
  {
    disabled = false,
    defaultValue,
    onChange = () => { },
    className = "",
    min,
    max
  }:YearFieldProps
) {
  const year = useSyncExternalStore(subscribe, getClientYear, getServerYear)
  return <NumberScrollSelectorField
    key={year}
    disabled={disabled}
    defaultValue={defaultValue ?? year ?? undefined}
    onChange={onChange}
    className={className}
    min={min ?? (year??2000) - 1000}
    max={max ?? (year??2000) + 1000}
    step={1}
  />
}
