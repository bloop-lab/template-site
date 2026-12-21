"use client"
import { CSSProperties } from "react";

export interface ButtonProps{
  disabled?:boolean
  label?: string
  className?: string
  style?: CSSProperties
  width?: number
  height?: number
  onClick?: () => void
  fat?: boolean
  mode?: "Default" | "Green" | "Red" | "Blue" | "Yellow" | "Purple" | "Aqua" | "Orange"
  nerdFontClass?: string
  blendMode?: "default" | "no-shadow" | "no-border" | "theme-bg" | "no-bg"
}

/**
 * Create a prestyled button
 * @param props.label the button's inside text
 * @param props.className the classlist
 * @param props.style the style (properties width and height are overriden.)
 * @param props.width width of the button in rem (default: fit-content)
 * @param props.height height of the button in rem (default: auto)
 * @param props.onClick function to run when the button is clicked
 * @param props.fat make the button bigger
 * @param props.mode give the button a certain color
 * @param props.nerdFontClass this overrides the label and shows a nerdfont icon instead
 * @param props.blendMode How should the button be blended (incremental) default > no-shadow > no-border > theme-bg > no-bg
 * @author Nola Bellerose
 */
export default function Button(props: ButtonProps) {
  const {
    disabled,
    label,
    className,
    style,
    width,
    height,
    onClick,
    fat,
    mode,
    nerdFontClass,
    blendMode
  } = props

  const moddedStyle = { ...style}
  moddedStyle.width = width ? width+"rem" : "fit-content"
  moddedStyle.height = height ? height+"rem" : "auto"

  return <div
    className={`Button ${fat ? "fat" : ""} ${className ?? ""} ${mode ?? ""} ${disabled ? "disabled" : ""} ${blendMode ?? ""}`}
    style={moddedStyle ?? {}}
    onClick={() => { if (onClick && !disabled) onClick() }}
  >
    {
      nerdFontClass
        ? <i className={`ButtonLabel nf ${nerdFontClass}`}/>
        : <p className="ButtonLabel">{label}</p>
    }
  </div>
}
