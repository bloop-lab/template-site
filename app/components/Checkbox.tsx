import { CSSProperties, useEffect, useRef } from "react";

interface CheckboxProps{
  disabled?: boolean
  size?: number
  style?: CSSProperties
  className?: string
  checked?: boolean
  type?: "check" | "cross" | "dot"
  onClick?: (state:boolean)=>void
}

export default function Checkbox(props: CheckboxProps) {
  const {
    disabled,
    size,
    style,
    className,
    checked,
    type,
    onClick
  } = props

  let icon = "nf-oct-check"
  switch (type) {
    case "check": {
      icon = "nf-oct-check"
      break
    }
    case "cross": {
      icon = "nf-oct-x"
      break
    }
    case "dot": {
      icon = "nf-oct-dot_fill"
    }
  }

  const eRef = useRef<HTMLDivElement>(null)
  const lastEmittedRef = useRef<boolean>(checked);

  useEffect(() => {
    const el = eRef.current
    if (!el) return

    const current = eRef.current?.style.visibility === "visible"
    if (current !== checked) {
      el.style.visibility = checked ? "visible" : "hidden"
    }
  }, [checked])

  return <div
    style={{
      ...style,
      width: (size ?? 1) + "rem",
      height: (size ?? 1) + "rem"
    }}
    className={`CheckboxWrapper ${className ?? ""} ${disabled ? "disabled" : ""}`}
    onClick={(e) => {
      const state = (e.currentTarget.querySelector(".CheckboxCheck") as HTMLElement).style.visibility === "visible" ? true : false
      const flippedState = !state
      lastEmittedRef.current = flippedState
      if (onClick) onClick(flippedState)
    }}
  >
    <div className={`Checkbox`}>
      <i
        ref={eRef}
        className={`CheckboxCheck nf ${icon}`}
        style={{
          visibility: checked ? "visible" : "hidden"
        }}
      />
    </div>
  </div>
}
