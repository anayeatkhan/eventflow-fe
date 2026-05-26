import { type Editor } from "@tiptap/react";
import {
  Bold,
  CheckSquare,
  Code,
  Code2,
  Heading1,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  Link2Off,
  List,
  ListOrdered,
  type LucideIcon,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Underline as UnderlineIcon,
  Undo2,
  VideoIcon as YoutubeIcon,
} from "lucide-react";
import { type ChangeEvent, useRef } from "react";

import { Separator } from "@/components/ui/separator";
import { Toggle } from "@/components/ui/toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type ToolbarProps = {
  editor: Editor;
  onUploadImage?: (file: File) => Promise<string> | string;
};

type ToolItem = {
  icon: LucideIcon;
  label: string;
  isActive?: boolean;
  isDisabled?: boolean;
  onClick: () => void;
};

export function RichTextToolbar({ editor, onUploadImage }: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const promptLink = () => {
    const previous = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("URL", previous ?? "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const promptYouTube = () => {
    const url = window.prompt("YouTube URL");
    if (!url) return;
    editor.chain().focus().setYoutubeVideo({ src: url }).run();
  };

  const handleImageInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    if (file.size > 5 * 1024 * 1024) {
      window.alert("Image must be under 5MB");
      return;
    }
    void (async () => {
      const src = onUploadImage
        ? await onUploadImage(file)
        : await fileToDataUrl(file);
      editor.chain().focus().setImage({ src }).run();
    })();
  };

  const marks: ToolItem[] = [
    {
      icon: Bold,
      label: "Bold",
      isActive: editor.isActive("bold"),
      onClick: () => editor.chain().focus().toggleBold().run(),
    },
    {
      icon: Italic,
      label: "Italic",
      isActive: editor.isActive("italic"),
      onClick: () => editor.chain().focus().toggleItalic().run(),
    },
    {
      icon: UnderlineIcon,
      label: "Underline",
      isActive: editor.isActive("underline"),
      onClick: () => editor.chain().focus().toggleUnderline().run(),
    },
    {
      icon: Strikethrough,
      label: "Strikethrough",
      isActive: editor.isActive("strike"),
      onClick: () => editor.chain().focus().toggleStrike().run(),
    },
    {
      icon: Code,
      label: "Inline code",
      isActive: editor.isActive("code"),
      onClick: () => editor.chain().focus().toggleCode().run(),
    },
  ];

  const blocks: ToolItem[] = [
    {
      icon: Heading1,
      label: "Heading 1",
      isActive: editor.isActive("heading", { level: 1 }),
      onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
    },
    {
      icon: Heading2,
      label: "Heading 2",
      isActive: editor.isActive("heading", { level: 2 }),
      onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      icon: Heading3,
      label: "Heading 3",
      isActive: editor.isActive("heading", { level: 3 }),
      onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
      icon: Quote,
      label: "Blockquote",
      isActive: editor.isActive("blockquote"),
      onClick: () => editor.chain().focus().toggleBlockquote().run(),
    },
    {
      icon: Code2,
      label: "Code block",
      isActive: editor.isActive("codeBlock"),
      onClick: () => editor.chain().focus().toggleCodeBlock().run(),
    },
    {
      icon: Minus,
      label: "Divider",
      onClick: () => editor.chain().focus().setHorizontalRule().run(),
    },
  ];

  const lists: ToolItem[] = [
    {
      icon: List,
      label: "Bullet list",
      isActive: editor.isActive("bulletList"),
      onClick: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      icon: ListOrdered,
      label: "Numbered list",
      isActive: editor.isActive("orderedList"),
      onClick: () => editor.chain().focus().toggleOrderedList().run(),
    },
    {
      icon: CheckSquare,
      label: "Task list",
      isActive: editor.isActive("taskList"),
      onClick: () => editor.chain().focus().toggleTaskList().run(),
    },
  ];

  const media: ToolItem[] = [
    {
      icon: Link2,
      label: "Insert link",
      isActive: editor.isActive("link"),
      onClick: promptLink,
    },
    {
      icon: Link2Off,
      label: "Remove link",
      isDisabled: !editor.isActive("link"),
      onClick: () => editor.chain().focus().unsetLink().run(),
    },
    {
      icon: ImagePlus,
      label: "Upload image",
      onClick: () => fileInputRef.current?.click(),
    },
    {
      icon: YoutubeIcon,
      label: "YouTube embed",
      onClick: promptYouTube,
    },
  ];

  const history: ToolItem[] = [
    {
      icon: Undo2,
      label: "Undo",
      isDisabled: !editor.can().undo(),
      onClick: () => editor.chain().focus().undo().run(),
    },
    {
      icon: Redo2,
      label: "Redo",
      isDisabled: !editor.can().redo(),
      onClick: () => editor.chain().focus().redo().run(),
    },
  ];

  return (
    <TooltipProvider delayDuration={250}>
      <div className="sticky top-0 z-10 flex flex-wrap items-center gap-1 border-b border-border bg-background/95 px-2 py-1.5 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleImageInput}
        />
        <Group items={marks} />
        <Divider />
        <Group items={blocks} />
        <Divider />
        <Group items={lists} />
        <Divider />
        <Group items={media} />
        <Divider />
        <Group items={history} />
      </div>
    </TooltipProvider>
  );
}

function Divider() {
  return <Separator orientation="vertical" className="mx-0.5 !h-6" />;
}

function Group({ items }: { items: ToolItem[] }) {
  return (
    <div className="flex items-center gap-0.5">
      {items.map((item) => (
        <Tooltip key={item.label}>
          <TooltipTrigger asChild>
            <Toggle
              type="button"
              size="sm"
              pressed={item.isActive ?? false}
              disabled={item.isDisabled}
              onPressedChange={() => item.onClick()}
              aria-label={item.label}
            >
              <item.icon />
            </Toggle>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="text-xs">
            {item.label}
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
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
