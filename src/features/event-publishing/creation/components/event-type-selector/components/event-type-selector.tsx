"use client";

import { EVENT_TYPES, EventTemplate, EventType } from "../data/event-types";
import { useEventTypeSelection } from "../hooks/use-event-type-selection";
import { EventTypeCard } from "./event-type-card";
import { TemplateGrid } from "./template-grid";

interface EventTypeSelectorProps {
  /**
   * Called whenever the user's selection changes.
   * `templateId` will be null for event types that have no templates,
   * or when a type is chosen but no template selected yet.
   */
  onChange?: (
    eventTypeId: EventType["id"],
    templateId: EventTemplate["id"] | null,
  ) => void;
  /** Optionally override the event-type list (e.g. for feature flags). */
  eventTypes?: EventType[];
}

export function EventTypeSelector({
  onChange,
  eventTypes = EVENT_TYPES,
}: EventTypeSelectorProps) {
  const { selection, selectedEventType, selectEventType, selectTemplate } =
    useEventTypeSelection();

  const handleTypeSelect = (id: EventType["id"]) => {
    selectEventType(id, eventTypes);
    onChange?.(id, null);
  };

  const handleTemplateSelect = (id: EventTemplate["id"]) => {
    selectTemplate(id);
    if (selection.eventTypeId) {
      onChange?.(selection.eventTypeId, id);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* ── Event type row ────────────────────────────────────────────── */}
      <section aria-label="Event type">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-stone-400">
          Event type
        </p>
        <div
          role="radiogroup"
          aria-label="Select event type"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {eventTypes.map((et) => (
            <EventTypeCard
              key={et.id}
              eventType={et}
              selected={selection.eventTypeId === et.id}
              onSelect={handleTypeSelect}
            />
          ))}
        </div>
      </section>

      {/* ── Template picker (conditional) ─────────────────────────────── */}
      {selectedEventType?.templates && (
        <TemplateGrid
          eventType={selectedEventType}
          selectedTemplate={selection.templateId}
          onSelect={handleTemplateSelect}
        />
      )}
    </div>
  );
}
