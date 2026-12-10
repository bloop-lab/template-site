/**
 * @author Nola Bellerose
 */

import { CSSProperties, useEffect, useRef } from "react"

interface TextFieldProps{
  value?: string
  onInput?: (content: string) => void
  returnHTML?: boolean
  multiline?: boolean
  label?: string
  className?: string
  style?: CSSProperties
  width?: number
  height?: number
}

/**
 * Create a div that serves as an input text.
 * @param props.value default value
 * @param props.onInput function to retrieve the value of the field
 * @param props.returnHTML whether or not the whole HTML should be returned in the onInput. Defaults to stripping the html.
 * @param props.multiline by default, newlines are blocked. This unblocks them.
 * @param props.label the label of the field.
 * @param props.className className to pass to the wrapper
 * @param props.style styles to pass to the wrapper. Properties width and height are overriden. Use the respective properties to edit them.
 * @param props.width change the width of the input in rem. defaults to "fit-content"
 * @param props.height change the height of the input in rem. defaults to "fit-content"
 * @author Nola Bellerose
 * @returns
 */
export default function TextField(props: TextFieldProps) {
  const {
    value,
    onInput,
    returnHTML,
    multiline,
    label,
    className,
    style,
    width,
    height,
  } = props

  const divRef = useRef<HTMLDivElement>(null);
  const lastEmittedRef = useRef<string | null>(null);

  useEffect(() => {
    const el = divRef.current;
    if (!el) return;

    // Skip sync if this update came from the user's own typing
    if (value === lastEmittedRef.current) {
      lastEmittedRef.current = null;
      return;
    }

    const current = returnHTML ? el.innerHTML : el.innerText;
    if (current !== value && value != null) {
      if (!returnHTML) {
        el.innerText = value;
      } else {
        el.innerHTML = value;
      }
    }
  }, [value, returnHTML]);
  const moddedStyle = {...style}
  if (moddedStyle) {
    moddedStyle.width = width ? width +"rem" : "fit-content"
    moddedStyle.height = height ? height+"rem" : "fit-content"
  }
  console.log(moddedStyle)

  return <div className={`TextFieldWrapper ${className ?? ""}`} style={moddedStyle ?? {}} >
    {label ? <p className="TextFieldLabel">{ label }</p> : ""}
    <div contentEditable
      onInput={(e) => {
        if (onInput) onInput(returnHTML ? e.currentTarget.innerHTML : e.currentTarget.innerText)
      }}
      onBeforeInput={(e) => {
        //block the \n if input is not multiline.
        if (multiline) return
        const nativeEvent = e.nativeEvent as InputEvent;
        if (nativeEvent.data === "\n") {
          e.preventDefault();
        }
      }}
      className={`TextField ${multiline ? "multiline" : ""}`}
    />
  </div>
}
