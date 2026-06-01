import { useController, useFormContext } from "react-hook-form";

import { RichTextEditor } from "@/components/common/rich-text-editor/rich-text-editor";
import type { EventFormValues } from "@/features/event-publishing/creation/schemas/event.schema";
import { cn } from "@/lib/utils";

import type { FieldMap } from "../types/form.types";

// Extract rich-text field config from FieldMap
type RichTextConfig = Extract<FieldMap[keyof FieldMap], { type: "rich-text" }>;

type RichTextFieldProps = {
  field: RichTextConfig;
};

/**
 * Type-safe react-hook-form wrapper around <RichTextEditor />.
 * The HTML string is stored in the form value.
 */
export function RichTextField({ field }: RichTextFieldProps) {
  const { control } = useFormContext<EventFormValues>();

  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({
    name: field.name,
    control,
  });

  const stringValue = typeof value === "string" ? value : "";

  return (
    <div className="flex flex-col gap-2">
      {field.label && (
        <label
          htmlFor={field.name}
          className="text-sm font-medium text-foreground"
        >
          {field.label}
          {field.required && <span className="ml-0.5 text-destructive">*</span>}
        </label>
      )}
      {field.hint && (
        <p className="text-xs text-muted-foreground">{field.hint}</p>
      )}
      <RichTextEditor
        value={stringValue}
        onChange={onChange}
        placeholder={field.placeholder}
        ariaLabel={field.label ?? "Rich text editor"}
        className={cn(error && "ring-2 ring-destructive/50")}
      />
      {error?.message && (
        <p className="text-xs font-medium text-destructive">{error.message}</p>
      )}
    </div>
  );
}
