/**
 * @author Nola Bellerose
 */

import { CSSProperties, useEffect, useRef } from "react"

interface TextFieldProps{
  disabled?:boolean
  value?: string
  onInput?: (content: string) => void
  returnHTML?: boolean
  multiline?: boolean
  label?: string
  className?: string
  style?: CSSProperties
  width?: number
  rows?: number
  type?: "text" | "password" | "email"
  spellcheck?: boolean
}

/**
 * Create a div that serves as a rich text field.
 * @param props.disables whether to disable the textfield or not
 * @param props.value default value
 * @param props.onInput function to retrieve the value of the field
 * @param props.returnHTML whether or not the whole HTML should be returned in the onInput. Defaults to stripping the html.
 * @param props.multiline by default, newlines are blocked. This unblocks them.
 * @param props.label the label of the field.
 * @param props.className className to pass to the wrapper
 * @param props.style styles to pass to the wrapper. Properties width and height are overriden. Use the respective properties to edit them.
 * @param props.width change the width of the input in rem. defaults to "fit-content"
 * @param props.row how many rows to put in the textfield if multiline is active. default: 5
 * @param props.type type of textfield to be recognized by the browser. Not compatible with multiline. default: text
 * @param props.spellcheck whether or not to enable spellcheck. default false.
 * @author Nola Bellerose
 */
export default function RichTextField(props: TextFieldProps) {
  const {
    disabled,
    value,
    onInput,
    returnHTML,
    multiline,
    label,
    className,
    style,
    width,
    rows,
    type,
    spellcheck
  } = props

  const eRef = useRef<HTMLTextAreaElement>(null);
  const eRef2 = useRef<HTMLInputElement>(null);
  const lastEmittedRef = useRef<string | null>(null);

  useEffect(() => { //anonymous function made by AI, heavily reviewed by Nola
    const el = eRef.current ?? eRef2.current
    if (!el) return

    // Skip sync if this update came from the user's own typing
    if (value === lastEmittedRef.current) {
      lastEmittedRef.current = null
      return;
    }

    const current = returnHTML ? el.innerHTML : el.innerText
    if (current !== value && value != null) {
      if (!returnHTML) {
        el.innerText = value;
      } else {
        el.innerHTML = value;
      }
    }
  }, [value, returnHTML]);

  return <div
    className={`TextFieldWrapper ${className ?? ""} ${disabled ? "disabled" : ""}`}
    style={{
      ...style,
      width: width ? width +"rem" : "fit-content",
      height: "auto",
    }}
  >
    {label ? <p className="TextFieldLabel">{label}</p> : ""}
    {
      multiline ? <textarea
        disabled={(disabled ?? false)}
        ref={eRef}
        rows={multiline ? (rows ?? 5) : 1}
        spellCheck={spellcheck ?? false}
        onInput={(e) => {
          const content = returnHTML
            ? e.currentTarget.innerHTML
            : e.currentTarget.innerText
          lastEmittedRef.current = content
          onInput?.(content)
        }}
        onBeforeInput={(e) => {
          //block the \n if input is not multiline.
          if (multiline) return
          const nativeEvent = e.nativeEvent as InputEvent
          if (nativeEvent.data === "\n") {
            e.preventDefault();
          }
        }}
        className={`TextField ${multiline ? "multiline" : ""}`}
      /> : <input
        disabled={(disabled ?? false)}
          ref={eRef2}
          type={type ?? "text"}
        spellCheck={spellcheck ?? false}
        onInput={(e) => {
          const content = returnHTML
            ? e.currentTarget.innerHTML
            : e.currentTarget.innerText
          lastEmittedRef.current = content
          onInput?.(content)
        }}
        onBeforeInput={(e) => {
          //block the \n if input is not multiline.
          if (multiline) return
          const nativeEvent = e.nativeEvent as InputEvent
          if (nativeEvent.data === "\n") {
            e.preventDefault();
          }
        }}
        className={`TextField ${multiline ? "multiline" : ""}`}
      />
    }

  </div>
}
