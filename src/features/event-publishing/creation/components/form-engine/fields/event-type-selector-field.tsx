"use client";

import { useFormContext } from "react-hook-form";

import { EventTypeSelector } from "@/features/event-publishing/creation/components/event-type-selector";

import { FormValues } from "../types/form.types";

export function EventTypeSelectorField() {
  const {
    setValue,
    formState: { errors },
  } = useFormContext<FormValues>();

  return (
    <div>
      <EventTypeSelector
        onChange={(eventTypeId, templateId) => {
          setValue("eventType", eventTypeId);
          setValue("templateId", templateId);
        }}
      />
      {errors.templateId && (
        <p className="mt-2 text-sm text-red-500">{errors.templateId.message}</p>
      )}
    </div>
  );
}
