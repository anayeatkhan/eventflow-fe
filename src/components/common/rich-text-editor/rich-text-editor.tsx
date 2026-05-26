import { type Editor, EditorContent, useEditor } from "@tiptap/react";
import { useEffect } from "react";

import { cn } from "@/lib/utils";

import { RichTextBubbleMenu } from "./bubble-menu";
import { createEditorExtensions } from "./extensions";
import { RichTextToolbar } from "./toolbar";

export type RichTextEditorProps = {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  className?: string;
  editorClassName?: string;
  /**
   * Optional async uploader. Receives the dropped/pasted/selected file and
   * must return the final URL to embed. Defaults to inline base64 (dev only).
   */
  onUploadImage?: (file: File) => Promise<string> | string;
  /** Disable the editor (read-only). */
  disabled?: boolean;
  /** Render bubble menu on selection. Defaults to true. */
  enableBubbleMenu?: boolean;
  /** ARIA attributes for the editable surface. */
  ariaLabel?: string;
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function RichTextEditor({
  value,
  onChange,
  placeholder,
  className,
  editorClassName,
  onUploadImage,
  disabled,
  enableBubbleMenu = true,
  ariaLabel = "Rich text editor",
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: createEditorExtensions({ placeholder }),
    content: value,
    editable: !disabled,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: cn("tiptap rte-content prose rich-content", editorClassName),
        "aria-label": ariaLabel,
        role: "textbox",
        "aria-multiline": "true",
      },
      handleDrop: (_view, event, _slice, moved) => {
        const file = event.dataTransfer?.files?.[0];
        if (moved || !file || !file.type.startsWith("image/")) return false;
        event.preventDefault();
        void insertImage(editor, file, onUploadImage);
        return true;
      },
      handlePaste: (_view, event) => {
        const items = Array.from(event.clipboardData?.items ?? []);
        const imageItem = items.find((i) => i.type.startsWith("image/"));
        if (!imageItem) return false;
        const file = imageItem.getAsFile();
        if (!file) return false;
        event.preventDefault();
        void insertImage(editor, file, onUploadImage);
        return true;
      },
    },
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange(editor.isEmpty ? "" : html);
    },
  });

  // Keep editor content in sync if the controlled value changes externally.
  useEffect(() => {
    if (!editor) return;
    const current = editor.getHTML();
    if (value && value !== current) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [editor, value]);

  useEffect(() => {
    if (!editor) return;
    editor.setEditable(!disabled);
  }, [editor, disabled]);

  if (!editor) return null;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-sm focus-within:ring-2 focus-within:ring-ring/40",
        disabled && "opacity-60",
        className,
      )}
    >
      <RichTextToolbar editor={editor} onUploadImage={onUploadImage} />
      {enableBubbleMenu && <RichTextBubbleMenu editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  );
}

async function insertImage(
  editor: Editor | null,
  file: File,
  upload?: (file: File) => Promise<string> | string,
) {
  if (!editor) return;
  if (file.size > MAX_IMAGE_BYTES) {
    window.alert("Image must be under 5MB");
    return;
  }
  const src = upload ? await upload(file) : await fileToDataUrl(file);
  editor.chain().focus().setImage({ src }).run();
}

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => {
      const errorMsg = reader.error?.message || "Failed to read file";
      reject(new Error(errorMsg));
    };
    reader.readAsDataURL(file);
  });
}
