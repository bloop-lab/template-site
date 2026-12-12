/**
 * @author Nola Bellerose
 */

import { CSSProperties, useEffect, useRef } from "react"
import {ClipboardDOMImportExtension} from '@lexical/clipboard';
import {
  AutoFocusExtension,
  EditorStateExtension,
  HMRExtension,
} from '@lexical/extension';
import {HistoryExtension} from '@lexical/history';
import {ExtensionComponent} from '@lexical/react/ExtensionComponent';
import {ContentEditable} from '@lexical/react/LexicalContentEditable';
import {LexicalExtensionComposer} from '@lexical/react/LexicalExtensionComposer';
import {TreeViewExtension} from '@lexical/react/TreeViewExtension';
import {RichTextExtension} from '@lexical/rich-text';
import {configExtension, defineExtension} from 'lexical';
import RichTextToolbar from "../RichTextToolbar";

interface TextFieldProps{
  disabled?:boolean
  value?: string
  placeholder?: string
  onInput?: (content: string) => void
  returnHTML?: boolean
  multiline?: boolean
  label?: string
  className?: string
  style?: CSSProperties
  width?: number
  height?: number
  mode?: "Default" | "Password"
  spellcheck?: boolean
}

/**
 * Create a div that serves as a rich text field.
 * @param props.value default value
 * @param props.placeholder text to show when the value is empty
 * @param props.onInput function to retrieve the value of the field
 * @param props.returnHTML whether or not the whole HTML should be returned in the onInput. Defaults to stripping the html.
 * @param props.multiline by default, newlines are blocked. This unblocks them.
 * @param props.label the label of the field.
 * @param props.className className to pass to the wrapper
 * @param props.style styles to pass to the wrapper. Properties width and height are overriden. Use the respective properties to edit them.
 * @param props.width change the width of the input in rem. defaults to "fit-content"
 * @param props.height change the height of the input in rem. defaults to "fit-content"
 * @param props.mode set to "Password" to hide characters
 * @param props.spellcheck whether or not to enable spellcheck. default false.
 * @author Nola Bellerose
 */
export default function RichTextField(props: TextFieldProps) {
  const {
    disabled,
    value,
    placeholder,
    onInput,
    returnHTML,
    multiline,
    label,
    className,
    style,
    width,
    height,
    mode,
    spellcheck
  } = props

  const appExtension = defineExtension({
    dependencies: [
      configExtension(HMRExtension, {hot: null}),
      RichTextExtension,
      ClipboardDOMImportExtension,
      EditorStateExtension,
      HistoryExtension,
      // Let the documentation page keep focus when this example is embedded.
      configExtension(AutoFocusExtension, {
        disabled: false,
      }),
      TreeViewExtension,
    ],
    name: '@lexical/examples/react-rich',
    namespace: 'react-rich',
  });

  const divRef = useRef<HTMLDivElement>(null);
  const lastEmittedRef = useRef<string | null>(null);

  useEffect(() => { //anonymous function made by AI, reviewed by Nola
    const el = divRef.current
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

  return <LexicalExtensionComposer extension={appExtension} contentEditable={null}>
    <div
      className={`TextFieldWrapper RichTextFieldWrapper ${className ?? ""} ${disabled ? "disabled" : ""}`}
      style={{
        ...style,
        width: width ? width +"rem" : "fit-content",
        height: height ? height + "rem" : "fit-content",
        fontFamily: mode === "Password"? "Password" : "inherit"
      }}
    >
      <div className="RichTextFieldBar">
        <p className="RichTextLabel">{ label}</p>
        <RichTextToolbar />
      </div>
      <ContentEditable
        className="RichTextField TextField"
        spellCheck={spellcheck ?? false}
        aria-label="Rich text editor"
        aria-placeholder={placeholder ?? ""}
        placeholder={
          <div className="editor-placeholder">{placeholder}</div>
        }
      />
      {/*<ExtensionComponent lexical:extension={TreeViewExtension} />*/}
    </div>
  </LexicalExtensionComposer>
    /*
  <div
    className={`TextFieldWrapper ${className ?? ""} ${disabled ? "disabled" : ""}`}
    style={{
      ...style,
      width: width ? width +"rem" : "fit-content",
      height: height ? height + "rem" : "fit-content",
      fontFamily: mode === "Password"? "Password" : "inherit"
    }}
  >
    {label ? <p className="TextFieldLabel">{ label }</p> : ""}
    <div contentEditable={!(disabled ?? false)}
      ref={divRef}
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
      style={{
        fontFamily: mode === "Password" ? "Password" : ""
      }}
    />
  </div>
  */
}
