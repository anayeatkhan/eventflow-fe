"use client";

import { useController, useFormContext } from "react-hook-form";

import { PromoCode, PromoCodes } from "@/components/common/promo-code-section";

import type { EventFormValues } from "../../../schemas/event.schema";
import type { PromoCodesField } from "../types/form.types";

interface Props {
  field: PromoCodesField;
}

export function PromoCodesFieldComponent({ field }: Props) {
  const { control } = useFormContext<EventFormValues>();

  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({
    name: "promoCodes",
    control,
  });

  return (
    <div className="col-span-full flex flex-col gap-2">
      <PromoCodes.Root
        initialCodes={value ?? []}
        onChange={(codes: PromoCode[]) => onChange(codes)}
      />
      {error?.message && (
        <p className="text-xs text-red-500">{error.message}</p>
      )}
    </div>
  );
}
