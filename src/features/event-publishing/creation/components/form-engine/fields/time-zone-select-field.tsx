import { useController, useFormContext } from "react-hook-form";

import { FormField } from "@/components/common/form-field";
import { Select } from "@/components/common/select";

import { FieldMap } from "../types/form.types";

type Props = { field: FieldMap["timezone"] };
export interface TimezoneOption {
  value: string;
  label: string;
  offset: string;
}
export const TIMEZONE_OPTIONS: TimezoneOption[] = [
  { value: "Pacific/Honolulu", label: "Hawaii", offset: "UTC−10" },
  { value: "America/Anchorage", label: "Alaska", offset: "UTC−9" },
  {
    value: "America/Los_Angeles",
    label: "America/Los_Angeles · PDT",
    offset: "UTC−7",
  },
  { value: "America/Denver", label: "America/Denver · MDT", offset: "UTC−6" },
  { value: "America/Phoenix", label: "America/Phoenix · MST", offset: "UTC−7" },
  { value: "America/Chicago", label: "America/Chicago · CDT", offset: "UTC−5" },
  {
    value: "America/New_York",
    label: "America/New_York · EDT",
    offset: "UTC−4",
  },
  {
    value: "America/Halifax",
    label: "Atlantic Time (Canada)",
    offset: "UTC−3",
  },
  { value: "America/Sao_Paulo", label: "Brasilia", offset: "UTC−3" },
  { value: "Europe/London", label: "London · BST", offset: "UTC+1" },
  { value: "Europe/Paris", label: "Paris · CEST", offset: "UTC+2" },
  { value: "Europe/Berlin", label: "Berlin · CEST", offset: "UTC+2" },
  { value: "Europe/Istanbul", label: "Istanbul", offset: "UTC+3" },
  { value: "Asia/Dubai", label: "Dubai", offset: "UTC+4" },
  { value: "Asia/Kolkata", label: "Mumbai, Kolkata", offset: "UTC+5:30" },
  { value: "Asia/Dhaka", label: "Dhaka", offset: "UTC+6" },
  { value: "Asia/Bangkok", label: "Bangkok", offset: "UTC+7" },
  { value: "Asia/Singapore", label: "Singapore", offset: "UTC+8" },
  { value: "Asia/Tokyo", label: "Tokyo", offset: "UTC+9" },
  { value: "Australia/Sydney", label: "Sydney · AEST", offset: "UTC+10" },
  { value: "Pacific/Auckland", label: "Auckland · NZST", offset: "UTC+12" },
];

const selectOptions = TIMEZONE_OPTIONS.map((tz) => ({
  value: tz.value,
  label: `${tz.label} (${tz.offset})`,
}));

export function TimezoneSelectField({ field }: Props) {
  const { control } = useFormContext();
  const { field: rhf, fieldState } = useController({
    name: field.name,
    control,
  });

  return (
    <FormField
      label="Timezone"
      htmlFor={field.name}
      error={fieldState.error?.message}
      required
    >
      <Select
        id={field.name}
        options={selectOptions}
        error={!!fieldState.error}
        {...rhf}
      />
    </FormField>
  );
}
