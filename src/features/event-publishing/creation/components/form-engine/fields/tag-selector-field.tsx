// 📁 features/event-publishing/creation/components/form-engine/fields/TagSelectorField.tsx
"use client";

import { useController, useFormContext } from "react-hook-form";

import { FormField } from "@/components/common/form-field";
import type { EventFormValues } from "@/features/event-publishing/creation/schemas/event.schema";
import { cn } from "@/lib/utils";

import type { FieldMap } from "../types/form.types";

type Props = {
  field: Extract<FieldMap[keyof FieldMap], { type: "tag-selector" }>;
};

export function TagSelectorField({ field }: Props) {
  const { control } = useFormContext<EventFormValues>();
  const {
    field: { onChange, value = [] },
    fieldState,
  } = useController({ name: field.name, control });

  const handleTagToggle = (tag: string) => {
    const currentTags = Array.isArray(value) ? value : [];
    if (currentTags.includes(tag)) {
      onChange(currentTags.filter((t) => t !== tag));
    } else if (currentTags.length < 5) {
      onChange([...currentTags, tag]);
    }
  };

  return (
    <FormField
      label={field.label}
      htmlFor={field.name}
      hint={field.hint}
      error={fieldState.error?.message}
    >
      {/* 🚀 Highly Responsive Layout Wrap Rule */}
      <div className="flex flex-wrap items-center gap-2.5 py-1">
        {field.options.map((option) => {
          const isSelected = value.includes(option);
          const isDisabled = !isSelected && value.length >= 5;

          return (
            <button
              key={option}
              type="button"
              disabled={isDisabled}
              onClick={() => handleTagToggle(option)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-150",
                "focus:outline-none focus:ring-2 focus:ring-indigo-100",
                isSelected
                  ? "bg-zinc-900 border-zinc-900 text-white shadow-sm"
                  : "bg-white border-gray-200 text-gray-700 hover:border-gray-400 hover:bg-gray-50",
                isDisabled &&
                  "opacity-40 cursor-not-allowed hover:bg-white hover:border-gray-200",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </FormField>
  );
}
