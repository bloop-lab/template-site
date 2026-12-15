import { useLayoutEffect, useRef } from "react"

interface NumberScrollSelectorFieldProps {
  disabled?: boolean
  options?: string[]
  defaultValue?: string
  onChange?: (value: string) => void
  className?: string
  stretch?: "up-down" | "up" | "down"
}

export function ScrollSelectorField({
  disabled = false,
  options = ["None"],
  defaultValue = "",
  onChange,
  className = "",
  stretch = "up-down"
}: NumberScrollSelectorFieldProps) {
  const ref = useRef<HTMLDivElement>(null)
  const lastIndex = useRef(Math.max(0, options.indexOf(defaultValue)))

  const itemHeight = () =>
    ref.current?.querySelector<HTMLElement>(".ScrollSelectorOption")?.offsetHeight ?? 0

  useLayoutEffect(() => {
    if (ref.current) ref.current.scrollTop = lastIndex.current * itemHeight()
  }, [])

  function handleScroll(e: React.UIEvent<HTMLDivElement>) {
    const height = itemHeight()
    if (!height) return
    const raw = Math.round(e.currentTarget.scrollTop / height)
    const index = Math.min(options.length - 1, Math.max(0, raw))
    if (index !== lastIndex.current) {
      lastIndex.current = index
      onChange?.(options[index])
    }
  }

  if (!options.length) return <p role="alert">Invalid min, max or step.</p>

  return (
    <div className={`ScrollSelectorShell ${stretch}`}>
      <div className={`ScrollSelectorContainer ${className} ${disabled ? "disabled" : ""}`} aria-disabled={disabled}>
        <div
          ref={ref}
          className="ScrollSelectorSelector"
          tabIndex={disabled ? -1 : 0}
          onScroll={handleScroll}
        >
          {options.map((n) => (
            <p key={n} className="ScrollSelectorOption">{n}</p>
          ))}
        </div>
        <div className="ScrollSelectorIndicator" />
      </div>
    </div>
  )
}
