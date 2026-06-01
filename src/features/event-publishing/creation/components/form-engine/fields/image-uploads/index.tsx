"use client";
import { useState } from "react";
import { useController, useFormContext } from "react-hook-form";

import type { ImageUploadField } from "@/features/event-publishing/creation/components/form-engine/types/form.types";
import type { EventFormValues } from "@/features/event-publishing/creation/schemas/event.schema";

import { Dropzone } from "./dropzone";
import { ImagePreview } from "./preview";
import { useImageUpload } from "./use-image-upload";

type Props = { field: ImageUploadField };

export function ImageUpload({ field }: Props) {
  // 1. Senior Move: Bind EventFormValues to the context to prevent 'any' leaks
  const { control } = useFormContext<EventFormValues>();
  const [replaceKey, setReplaceKey] = useState(0); // forces dropzone re-mount

  // 2. Senior Move: Replace <Controller> component with the useController hook.
  // This immediately resolves the "Hook called inside callback" error!
  const { field: rhf, fieldState } = useController({
    name: field.name,
    control,
  });

  // 3. This value is now automatically strongly typed as 'UploadedImage | null'
  // instead of 'any', satisfying ESLint completely.
  const value = rhf.value;

  const { handleFiles, clear, dropzoneProps, isDragging, accept, maxSize } =
    useImageUpload({
      value,
      onChange: rhf.onChange,
      accept: field.accept,
      maxSize: field.maxSize,
    });

  const showPreview = !!value && replaceKey % 2 === 0;

  return (
    <div className="space-y-2" data-invalid={fieldState.invalid}>
      {field.label ? (
        <label
          htmlFor={rhf.name}
          className="text-sm font-medium leading-none block peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          {field.label}
          {field.required ? <span className="text-destructive"> *</span> : null}
        </label>
      ) : null}

      {showPreview ? (
        <ImagePreview
          image={value}
          aspectRatio={field.aspectRatio}
          onReplace={() => {
            clear();
            setReplaceKey((k) => k + 1);
          }}
          onRemove={clear}
        />
      ) : (
        <Dropzone
          accept={accept}
          isDragging={isDragging}
          aspectRatio={field.aspectRatio}
          recommendedSize={field.recommendedSize}
          maxSize={maxSize}
          onSelectFiles={(files) => void handleFiles(files)}
          dropzoneProps={dropzoneProps}
          invalid={!!fieldState.error}
        />
      )}

      {fieldState.invalid && fieldState.error?.message ? (
        <p className="text-sm font-medium text-destructive">
          {fieldState.error.message}
        </p>
      ) : null}
    </div>
  );
}
