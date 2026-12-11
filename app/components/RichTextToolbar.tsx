import { FORMAT_TEXT_COMMAND } from "lexical";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import Button from "./Button";

export default function RichTextToolbar() {
  const [editor] = useLexicalComposerContext();
  return (
    <div className="RichTextToolbar">
      <Button onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold")} nerdFontClass="nf-oct-bold" blendMode="no-bg" className="RichTextToolbarButton" height={0.5} width={0.5} />
      <Button onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic")} nerdFontClass="nf-oct-italic" blendMode="no-bg" className="RichTextToolbarButton" height={0.5} width={0.5} />
      <Button onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline")} nerdFontClass="nf-fa-underline" blendMode="no-bg" className="RichTextToolbarButton" height={0.5} width={0.5} />
      <Button onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "strikethrough")} nerdFontClass="nf-oct-strikethrough" blendMode="no-bg" className="RichTextToolbarButton" height={0.5} width={0.5} />
      <Button onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "uppercase")} nerdFontClass="nf-md-format_letter_case_upper" blendMode="no-bg" className="RichTextToolbarButton" height={0.5} width={0.5} />
      <Button onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "code")} nerdFontClass="nf-oct-code" blendMode="no-bg" className="RichTextToolbarButton" height={0.5} width={0.5} />
    </div>
  );
}
