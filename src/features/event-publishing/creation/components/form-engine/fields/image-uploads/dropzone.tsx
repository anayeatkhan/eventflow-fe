"use client";
import { UploadCloud } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

type Props = {
  accept: readonly string[];
  isDragging: boolean;
  aspectRatio?: number;
  recommendedSize?: { width: number; height: number };
  maxSize: number;
  onSelectFiles: (files: FileList) => void;
  dropzoneProps: React.HTMLAttributes<HTMLDivElement>;
  invalid?: boolean;
};

export const Dropzone = React.forwardRef<HTMLDivElement, Props>(
  function Dropzone(
    {
      accept,
      isDragging,
      aspectRatio,
      recommendedSize,
      maxSize,
      onSelectFiles,
      dropzoneProps,
      invalid,
    },
    ref,
  ) {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const sizeLabel = `${Math.round(maxSize / 1024 / 1024)}MB`;
    const formats = accept
      .map((m) => m.split("/")[1]?.toUpperCase())
      .filter(Boolean)
      .join(", ");

    return (
      <div
        ref={ref}
        {...dropzoneProps}
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        style={aspectRatio ? { aspectRatio: String(aspectRatio) } : undefined}
        className={cn(
          "group relative flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed bg-muted/30 px-4 py-8 text-center transition-colors",
          "hover:border-primary/60 hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          isDragging && "border-primary bg-primary/5",
          invalid && "border-destructive",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept.join(",")}
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) onSelectFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background shadow-sm">
          <UploadCloud className="h-5 w-5 text-muted-foreground" />
        </div>
        <p className="text-sm font-medium">Drop an image or click to upload</p>
        <p className="text-xs text-muted-foreground">
          {recommendedSize
            ? `${recommendedSize.width} × ${recommendedSize.height} recommended · `
            : null}
          {formats} · max {sizeLabel}
        </p>
      </div>
    );
  },
);
