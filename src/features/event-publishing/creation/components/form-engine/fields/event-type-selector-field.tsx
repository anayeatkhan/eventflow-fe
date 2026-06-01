// ─── OPTIMIZED EVENT TYPE SELECTOR FIELD ─────────────────────────────────────
"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { EventTypeSelector } from "@/features/event-publishing/creation/components/event-type-selector";

import { FormValues } from "../types/form.types";

export function EventTypeSelectorField() {
  const {
    setValue,
    control,
    formState: { errors },
  } = useFormContext<FormValues>();

  // Use watch hooks to create a single source of truth reactive tracking engine
  const currentType = useWatch({ control, name: "eventType" });
  const currentTemplate = useWatch({ control, name: "templateId" });
  const currentPricing = useWatch({ control, name: "pricing" });

  return (
    <div className="space-y-4">
      <EventTypeSelector
        selectedTypeId={currentType}
        selectedTemplateId={currentTemplate}
        currentPricing={currentPricing}
        onChange={(eventTypeId, templateId) => {
          setValue("eventType", eventTypeId, { shouldValidate: true });
          setValue("templateId", templateId, { shouldValidate: true });
        }}
      />
      {errors.templateId && (
        <p className="text-sm font-medium text-red-500" role="alert">
          {errors.templateId.message}
        </p>
      )}
    </div>
  );
}
