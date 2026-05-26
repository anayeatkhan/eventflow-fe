import * as React from "react";
import { toast } from "sonner";

import {
  ACCEPTED_IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  type UploadedImage,
} from "@/features/event-publishing/creation/schemas/shared/image.schema";

type Params = {
  value: UploadedImage | null;
  onChange: (next: UploadedImage | null) => void;
  accept?: readonly string[];
  maxSize?: number;
  /** Inject your real uploader (S3, UploadThing, Cloud, etc.) */
  upload?: (file: File) => Promise<Pick<UploadedImage, "url">>;
};

export type UploadStatus = "idle" | "validating" | "uploading" | "error";

export function useImageUpload({
  value,
  onChange,
  accept = ACCEPTED_IMAGE_TYPES,
  maxSize = MAX_IMAGE_BYTES,
  upload,
}: Params) {
  const [status, setStatus] = React.useState<UploadStatus>("idle");
  const [progress, setProgress] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);

  const validate = React.useCallback(
    (file: File): string | null => {
      if (!accept.includes(file.type)) return "Unsupported file type.";
      if (file.size > maxSize)
        return `File is too large. Max ${Math.round(maxSize / 1024 / 1024)}MB.`;
      return null;
    },
    [accept, maxSize],
  );

  const readDimensions = (url: string) =>
    new Promise<{ width: number; height: number }>((resolve) => {
      const img = new Image();
      img.onload = () =>
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
      img.onerror = () => resolve({ width: 0, height: 0 });
      img.src = url;
    });

  const handleFiles = React.useCallback(
    async (files: FileList | File[]) => {
      const file = Array.from(files)[0];
      if (!file) return;

      setStatus("validating");
      const error = validate(file);
      if (error) {
        setStatus("error");
        toast.error(error);
        return;
      }

      const localUrl = URL.createObjectURL(file);
      const { width, height } = await readDimensions(localUrl);

      try {
        setStatus("uploading");
        setProgress(0);
        // Default uploader: keep local blob URL (swap with real upload in prod)
        const { url } = upload ? await upload(file) : { url: localUrl };

        onChange({
          url,
          name: file.name,
          size: file.size,
          type: file.type as UploadedImage["type"],
          width: width || undefined,
          height: height || undefined,
        });
        setStatus("idle");
        setProgress(100);
      } catch (e) {
        setStatus("error");
        toast.error(e instanceof Error ? e.message : "Upload failed.");
      }
    },
    [onChange, upload, validate],
  );

  const clear = React.useCallback(() => {
    if (value?.url.startsWith("blob:")) URL.revokeObjectURL(value.url);
    onChange(null);
    setStatus("idle");
    setProgress(0);
  }, [onChange, value]);

  // Cleanup blob URLs on unmount
  React.useEffect(() => {
    return () => {
      if (value?.url.startsWith("blob:")) URL.revokeObjectURL(value.url);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dropzoneProps = {
    onDragOver: (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(true);
    },
    onDragLeave: () => setIsDragging(false),
    onDrop: (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files?.length) void handleFiles(e.dataTransfer.files);
    },
  };

  return {
    status,
    progress,
    isDragging,
    handleFiles,
    clear,
    dropzoneProps,
    accept,
    maxSize,
  };
}
