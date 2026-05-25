import { EventTypeSelectorField } from "../fields/event-type-selector-field";
import { SelectionCardField } from "../fields/selection-card-field";

export const fieldRegistry = {
  "selection-card": SelectionCardField,
  "event-type-selector": EventTypeSelectorField,
} as const;
