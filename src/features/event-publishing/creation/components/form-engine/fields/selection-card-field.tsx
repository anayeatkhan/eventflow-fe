"use client";

import { useFormContext } from "react-hook-form";

import { SelectionGroup } from "@/components/common/selection-group";

import { FormValues, type SelectionCardField } from "../types/form.types";

export function SelectionCardField<T extends string>({
  field,
}: {
  field: SelectionCardField<T>;
}) {
  const { watch, setValue } = useFormContext<FormValues>();
  const currentValue = watch(field.name as keyof FormValues) as T;

  return (
    <SelectionGroup
      label={field.label}
      options={field.options}
      value={currentValue}
      onChange={(value) =>
        setValue(field.name as keyof FormValues, value as never)
      }
    />
  );
}
