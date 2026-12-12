import { CSSProperties, useEffect, useRef, useState } from "react";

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

  const [internalChecked, setInternalChecked] = useState(checked ?? false);

  return <div
    style={{
      ...style,
      width: (size ?? 1) + "rem",
      height: (size ?? 1) + "rem"
    }}
    className={`CheckboxWrapper ${className ?? ""} ${disabled ? "disabled" : ""}`}
    onClick={(e) => {
      if (disabled) return;
      const state = (e.currentTarget.querySelector(".CheckboxCheck") as HTMLElement).style.visibility === "visible" ? true : false
      const flippedState = !state
      lastEmittedRef.current = flippedState
      if (onClick) onClick(flippedState)

      const nextState = !internalChecked;
      setInternalChecked(nextState);
      onClick?.(nextState);
    }}
  >
    <div className={`Checkbox`}>
      <i
        ref={eRef}
        className={`CheckboxCheck nf ${icon}`}
        style={{
          visibility: internalChecked ? "visible" : "hidden"
        }}
      />
    </div>
  </div>
}
