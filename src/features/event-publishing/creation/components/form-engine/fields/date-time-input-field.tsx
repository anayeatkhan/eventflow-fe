import { useController, useFormContext } from "react-hook-form";

import { FormField } from "@/components/common/form-field";
import { TextInput } from "@/components/common/text-input";

import { FieldMap } from "../types/form.types";

type DateField = FieldMap["startDate"];
type TimeField = FieldMap["startTime"];
type Props = { field: DateField | TimeField };

export function DateTimeInputField({ field }: Props) {
  const { control } = useFormContext();
  const { field: rhf, fieldState } = useController({
    name: field.name,
    control,
  });

  return (
    <FormField
      label={field.label}
      htmlFor={field.name}
      error={fieldState.error?.message}
      required={field.required ?? false}
    >
      <TextInput
        id={field.name}
        type={field.subtype}
        error={!!fieldState.error}
        {...rhf}
      />
    </FormField>
  );
}
