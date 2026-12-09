/**
 * @author Nola Bellerose
 */

import { useEffect, useRef } from "react"

interface TextFieldProps{
  value?: string
  onInput?: (content: string) => void
  returnHTML?: boolean
  multiline?: boolean
}

/**
 * Créer une div qui sert d'input text
 * @param props
 * @returns
 */
export default function TextField(props: TextFieldProps) {
  const {
    value,
    onInput,
    returnHTML,
    multiline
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

  return <div contentEditable onInput={(e) => {if (onInput) onInput(returnHTML ? e.currentTarget.innerHTML : e.currentTarget.innerText) }} className={`TextField ${multiline ? "multiline" : ""}`}/>
}
