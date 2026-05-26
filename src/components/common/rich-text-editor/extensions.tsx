import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import Youtube from "@tiptap/extension-youtube";
import StarterKit from "@tiptap/starter-kit";

import { SlashCommand } from "./slash-command";

export type EditorExtensionsOptions = {
  placeholder?: string;
};

export function createEditorExtensions({
  placeholder = "Write something, or press '/' for commands…",
}: EditorExtensionsOptions = {}) {
  return [
    StarterKit.configure({
      heading: { levels: [1, 2, 3] },
      link: false, // we configure our own
      codeBlock: { HTMLAttributes: { class: "rte-code-block" } },
      code: { HTMLAttributes: { class: "rte-inline-code" } },
      horizontalRule: { HTMLAttributes: { class: "rte-hr" } },
      blockquote: { HTMLAttributes: { class: "rte-quote" } },
    }),
    Link.configure({
      openOnClick: false,
      autolink: true,
      linkOnPaste: true,
      HTMLAttributes: { class: "rte-link", rel: "noopener noreferrer" },
    }),
    TaskList.configure({ HTMLAttributes: { class: "rte-task-list" } }),
    TaskItem.configure({
      nested: true,
      HTMLAttributes: { class: "rte-task-item" },
    }),
    Image.configure({
      inline: false,
      allowBase64: true,
      HTMLAttributes: { class: "rte-image" },
    }),
    Youtube.configure({
      inline: false,
      controls: true,
      HTMLAttributes: { class: "rte-youtube" },
    }),
    Placeholder.configure({
      placeholder,
      emptyEditorClass: "is-editor-empty",
    }),
    SlashCommand,
  ];
}
