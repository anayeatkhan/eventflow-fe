"use client";
import { RefreshCw, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { UploadedImage } from "@/features/event-publishing/creation/schemas/shared/image.schema";

type Props = {
  image: UploadedImage;
  aspectRatio?: number;
  onReplace: () => void;
  onRemove: () => void;
};

export function ImagePreview({
  image,
  aspectRatio,
  onReplace,
  onRemove,
}: Props) {
  return (
    <div className="space-y-2">
      <div
        className="relative overflow-hidden rounded-lg border bg-muted"
        style={aspectRatio ? { aspectRatio: String(aspectRatio) } : undefined}
      >
        <img
          src={image.url}
          alt={image.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute right-2 top-2 flex gap-1">
          <Button
            type="button"
            size="icon"
            variant="secondary"
            onClick={onReplace}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="destructive"
            onClick={onRemove}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="truncate">{image.name}</span>
        <span>
          {image.width && image.height
            ? `${image.width}×${image.height} · `
            : null}
          {(image.size / 1024 / 1024).toFixed(2)} MB
        </span>
      </div>
    </div>
  );
}
