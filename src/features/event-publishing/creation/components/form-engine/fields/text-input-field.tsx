import { useController, useFormContext } from "react-hook-form";

import { FormField } from "@/components/common/form-field";
import { TextInput } from "@/components/common/text-input";
import type { EventFormValues } from "@/features/event-publishing/creation/schemas/event.schema";

import type { FieldMap } from "../types/form.types";

// 🚀 Senior Move: Dynamically extract any field config from FieldMap that is a text-input
type TextInputConfig = Extract<
  FieldMap[keyof FieldMap],
  { type: "text-input" }
>;

type Props = {
  field: TextInputConfig;
};

export function TextInputField({ field }: Props) {
  // 🎯 Bind your EventFormValues here so useController knows
  // that field.name safely maps to a valid schema key path
  const { control } = useFormContext<EventFormValues>();

  const { field: rhf, fieldState } = useController({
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
      <TextInput id={field.name} error={!!fieldState.error} {...rhf} />
    </FormField>
  );
}
