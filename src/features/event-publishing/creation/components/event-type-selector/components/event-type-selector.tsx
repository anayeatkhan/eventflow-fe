// ─── REFACTORED CONTROLLED CHANNELS ──────────────────────────────────────────
"use client";

import { EVENT_TYPES, EventTemplate, EventType } from "../data/event-types";
import { EventTypeCard } from "./event-type-card";
import { TemplateGrid } from "./template-grid";

interface EventTypeSelectorProps {
  selectedTypeId: EventType["id"];
  selectedTemplateId: EventTemplate["id"] | null;
  currentPricing: "free" | "paid";
  onChange: (
    typeId: EventType["id"],
    templateId: EventTemplate["id"] | null,
  ) => void;
  eventTypes?: EventType[];
}

export function EventTypeSelector({
  selectedTypeId,
  selectedTemplateId,
  currentPricing,
  onChange,
  eventTypes = EVENT_TYPES,
}: EventTypeSelectorProps) {
  const selectedTypeConfig = eventTypes.find((t) => t.id === selectedTypeId);

  return (
    <div className="flex flex-col gap-6">
      <section aria-label="Event type selection tracks">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-stone-400">
          Event type
        </p>
        <div
          role="radiogroup"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {eventTypes.map((et) => {
            // Implement reactive validation rules visually on the fly!
            const isInvalidPricing =
              currentPricing === "free" && et.pricing === "paid";

            return (
              <EventTypeCard
                key={et.id}
                eventType={et}
                selected={selectedTypeId === et.id}
                disabled={isInvalidPricing}
                disabledReason={
                  isInvalidPricing ? "Exclusive to paid billing tiers" : null
                }
                onSelect={(id) => {
                  // If changing types, reset the template pointer safely
                  onChange(id, id === "personal" ? "blank" : null);
                }}
              />
            );
          })}
        </div>
      </section>

      {selectedTypeConfig?.templates && (
        <TemplateGrid
          eventType={selectedTypeConfig}
          selectedTemplate={selectedTemplateId}
          onSelect={(templateId) => onChange(selectedTypeId, templateId)}
        />
      )}
    </div>
  );
}
