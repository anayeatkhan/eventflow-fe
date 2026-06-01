import { type Editor, Extension, type Range } from "@tiptap/core";
import { ReactRenderer } from "@tiptap/react";
import Suggestion, { type SuggestionProps } from "@tiptap/suggestion";
import {
  CheckSquare,
  Code2,
  Heading1,
  Heading2,
  Heading3,
  Image as ImageIcon,
  List,
  ListOrdered,
  Minus,
  Quote,
  Text,
  VideoIcon as YoutubeIcon,
} from "lucide-react";
import {
  type ComponentType,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import tippy, { type Instance, type Props as TippyProps } from "tippy.js";

import { cn } from "@/lib/utils";

type CommandRunArgs = { editor: Editor; range: Range };

export type SlashItem = {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  keywords?: string[];
  command: (args: CommandRunArgs) => void;
};

const ITEMS: SlashItem[] = [
  {
    title: "Text",
    description: "Plain paragraph",
    icon: Text,
    keywords: ["paragraph", "p"],
    command: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).setParagraph().run(),
  },
  {
    title: "Heading 1",
    description: "Large section heading",
    icon: Heading1,
    keywords: ["h1", "title"],
    command: ({ editor, range }) =>
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setNode("heading", { level: 1 })
        .run(),
  },
  {
    title: "Heading 2",
    description: "Medium section heading",
    icon: Heading2,
    keywords: ["h2"],
    command: ({ editor, range }) =>
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setNode("heading", { level: 2 })
        .run(),
  },
  {
    title: "Heading 3",
    description: "Small section heading",
    icon: Heading3,
    keywords: ["h3"],
    command: ({ editor, range }) =>
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setNode("heading", { level: 3 })
        .run(),
  },
  {
    title: "Bullet list",
    description: "Unordered list",
    icon: List,
    keywords: ["ul", "bullets"],
    command: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleBulletList().run(),
  },
  {
    title: "Numbered list",
    description: "Ordered list",
    icon: ListOrdered,
    keywords: ["ol", "ordered"],
    command: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleOrderedList().run(),
  },
  {
    title: "To-do list",
    description: "Track tasks with checkboxes",
    icon: CheckSquare,
    keywords: ["task", "todo", "checklist"],
    command: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleTaskList().run(),
  },
  {
    title: "Quote",
    description: "Highlighted block quote",
    icon: Quote,
    keywords: ["blockquote"],
    command: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleBlockquote().run(),
  },
  {
    title: "Code block",
    description: "Monospaced code with syntax",
    icon: Code2,
    keywords: ["code", "pre"],
    command: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).toggleCodeBlock().run(),
  },
  {
    title: "Divider",
    description: "Horizontal rule",
    icon: Minus,
    keywords: ["hr", "separator", "line"],
    command: ({ editor, range }) =>
      editor.chain().focus().deleteRange(range).setHorizontalRule().run(),
  },
  {
    title: "Image",
    description: "Embed image from URL",
    icon: ImageIcon,
    keywords: ["picture", "img"],
    command: ({ editor, range }) => {
      const url = window.prompt("Image URL");
      if (!url) return;
      editor.chain().focus().deleteRange(range).setImage({ src: url }).run();
    },
  },
  {
    title: "YouTube",
    description: "Embed a YouTube video",
    icon: YoutubeIcon,
    keywords: ["video", "yt"],
    command: ({ editor, range }) => {
      const url = window.prompt("YouTube URL");
      if (!url) return;
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setYoutubeVideo({ src: url })
        .run();
    },
  },
];

type SlashListHandle = { onKeyDown: (e: KeyboardEvent) => boolean };

const SlashList = forwardRef<SlashListHandle, SuggestionProps<SlashItem>>(
  function SlashList(props, ref) {
    const [selected, setSelected] = useState(0);

    useEffect(() => setSelected(0), [props.items]);

    const select = (index: number) => {
      const item = props.items[index];
      if (item) props.command(item);
    };

    useImperativeHandle(ref, () => ({
      onKeyDown: (event) => {
        if (event.key === "ArrowUp") {
          setSelected((s) => (s + props.items.length - 1) % props.items.length);
          return true;
        }
        if (event.key === "ArrowDown") {
          setSelected((s) => (s + 1) % props.items.length);
          return true;
        }
        if (event.key === "Enter") {
          select(selected);
          return true;
        }
        return false;
      },
    }));

    if (!props.items.length) {
      return (
        <div className="rte-slash-menu">
          <div className="px-3 py-2 text-xs text-muted-foreground">
            No results
          </div>
        </div>
      );
    }

    return (
      <div className="rte-slash-menu">
        {props.items.map((item, i) => {
          const Icon = item.icon;
          return (
            <button
              type="button"
              key={item.title}
              onMouseEnter={() => setSelected(i)}
              onClick={() => select(i)}
              className={cn(
                "flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-left text-sm transition-colors",
                i === selected
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground hover:bg-accent/60",
              )}
            >
              <span className="flex size-8 items-center justify-center rounded-md border border-border bg-background">
                <Icon className="size-4" />
              </span>
              <span className="flex flex-col">
                <span className="font-medium leading-tight">{item.title}</span>
                <span className="text-xs text-muted-foreground">
                  {item.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    );
  },
);

export const SlashCommand = Extension.create({
  name: "slashCommand",
  addOptions() {
    return {
      suggestion: {
        char: "/",
        startOfLine: false,
        allowSpaces: false,
        command: ({
          editor,
          range,
          props,
        }: {
          editor: Editor;
          range: Range;
          props: SlashItem;
        }) => {
          props.command({ editor, range });
        },
      },
    };
  },
  addProseMirrorPlugins() {
    return [
      Suggestion<SlashItem>({
        editor: this.editor,
        ...this.options.suggestion,
        items: ({ query }) => {
          const q = query.toLowerCase().trim();
          if (!q) return ITEMS;
          return ITEMS.filter((item) => {
            const hay = [item.title, ...(item.keywords ?? [])]
              .join(" ")
              .toLowerCase();
            return hay.includes(q);
          });
        },
        render: () => {
          let component: ReactRenderer<
            SlashListHandle,
            SuggestionProps<SlashItem>
          > | null = null;
          let popup: Instance<TippyProps> | null = null;

          return {
            onStart: (props) => {
              component = new ReactRenderer(SlashList, {
                props,
                editor: props.editor,
              });
              if (!props.clientRect) return;
              popup = tippy(document.body, {
                getReferenceClientRect: () => {
                  const r = props.clientRect?.();
                  return r ?? new DOMRect(0, 0, 0, 0);
                },
                appendTo: () => document.body,
                content: component.element,
                showOnCreate: true,
                interactive: true,
                trigger: "manual",
                placement: "bottom-start",
              });
            },
            onUpdate: (props) => {
              component?.updateProps(props);
              if (popup && props.clientRect) {
                popup.setProps({
                  getReferenceClientRect: () => {
                    const r = props.clientRect?.();
                    return r ?? new DOMRect(0, 0, 0, 0);
                  },
                });
              }
            },
            onKeyDown: (props) => {
              if (props.event.key === "Escape") {
                popup?.hide();
                return true;
              }
              return component?.ref?.onKeyDown(props.event) ?? false;
            },
            onExit: () => {
              popup?.destroy();
              component?.destroy();
              popup = null;
              component = null;
            },
          };
        },
      }),
    ];
  },
});
