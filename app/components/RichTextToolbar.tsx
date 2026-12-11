import { FORMAT_TEXT_COMMAND } from "lexical";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import Button from "./Button";

export default function RichTextToolbar() {
  const [editor] = useLexicalComposerContext();
  return (
    <div className="RichTextToolbar">
      <Button onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold")} nerdFontClass="nf-oct-bold" blended className="RichTextToolbarButton"></Button>
      <Button onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic")} nerdFontClass="nf-oct-italic" blended className="RichTextToolbarButton"></Button>
      <Button onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline")} nerdFontClass="nf-fa-underline" blended className="RichTextToolbarButton"></Button>
    </div>
  );
}
