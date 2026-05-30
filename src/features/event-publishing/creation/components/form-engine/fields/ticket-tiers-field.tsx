"use client";

import { useController, useFormContext } from "react-hook-form";

import { TicketTier, TicketTiers } from "@/components/common/ticket-tiers";

import type { EventFormValues } from "../../../schemas/event.schema";
import type { TicketTiersField } from "../types/form.types";

interface Props {
  field: TicketTiersField;
}

export function TicketTiersFieldComponent({ field }: Props) {
  const { control } = useFormContext<EventFormValues>();

  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({
    name: "ticketTiers",
    control,
  });

  return (
    <div className="col-span-full flex flex-col gap-2">
      <TicketTiers.Root
        initialTiers={value}
        onChange={(tiers: TicketTier[]) => onChange(tiers)}
      />
      {error && <p className="text-xs text-red-500">{error.message}</p>}
    </div>
  );
}
