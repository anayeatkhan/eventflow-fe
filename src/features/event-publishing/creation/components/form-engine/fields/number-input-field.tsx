// 📁 features/event-publishing/creation/components/form-engine/fields/NumberInputField.tsx
"use client";

import { useController, useFormContext } from "react-hook-form";

import { FormField } from "@/components/common/form-field";
import { TextInput } from "@/components/common/text-input";
import type { EventFormValues } from "@/features/event-publishing/creation/schemas/event.schema";

import type { FieldMap } from "../types/form.types";

type NumberInputConfig = Extract<
  FieldMap[keyof FieldMap],
  { type: "number-input" }
>;

type Props = {
  field: NumberInputConfig;
};

export function NumberInputField({ field }: Props) {
  const { control } = useFormContext<EventFormValues>();

  // 🚀 Senior Fix: Destructure properties inline to isolate the 'ref' key
  // and satisfy the React Compiler's render-pass rules.
  const {
    field: { name, onBlur, onChange, value, ref: inputRef },
    fieldState,
  } = useController({
    name: field.name,
    control,
  });

  return (
    <FormField
      label={field.label}
      htmlFor={field.name}
      hint={field.hint}
      error={fieldState.error?.message}
      required={field.required ?? false}
    >
      <TextInput
        id={field.name}
        type="number"
        min={field.min}
        max={field.max}
        step={field.step}
        error={!!fieldState.error}
        name={name}
        onBlur={onBlur}
        ref={inputRef}
        value={value ?? ""}
        onChange={(e) => {
          const val = e.target.value;
          onChange(val === "" ? null : Number(val));
        }}
      />
    </FormField>
  );
}
