import { useState } from "react";

import { EventTemplate, EventType } from "../data/event-types";

export interface EventTypeSelection {
  eventTypeId: EventType["id"] | null;
  templateId: EventTemplate["id"] | null;
}

interface UseEventTypeSelectionReturn {
  selection: EventTypeSelection;
  selectedEventType: EventType | null;
  selectEventType: (id: EventType["id"], eventTypes: EventType[]) => void;
  selectTemplate: (id: EventTemplate["id"]) => void;
}

/**
 * Encapsulates all event-type / template selection logic.
 * Selecting a new event type resets the template choice.
 */
export function useEventTypeSelection(): UseEventTypeSelectionReturn {
  const [selection, setSelection] = useState<EventTypeSelection>({
    eventTypeId: null,
    templateId: null,
  });
  const [selectedEventType, setSelectedEventType] = useState<EventType | null>(
    null,
  );

  const selectEventType = (id: EventType["id"], eventTypes: EventType[]) => {
    const found = eventTypes.find((et) => et.id === id) ?? null;
    setSelectedEventType(found);
    setSelection({ eventTypeId: id, templateId: null });
  };

  const selectTemplate = (id: EventTemplate["id"]) => {
    setSelection((prev) => ({ ...prev, templateId: id }));
  };

  return { selection, selectedEventType, selectEventType, selectTemplate };
}
