import { DateTimeInputField } from "../fields/date-time-input-field";
import { EventTypeSelectorField } from "../fields/event-type-selector-field";
import { ImageUpload } from "../fields/image-uploads";
import { LocationInput } from "../fields/location-input";
import { NumberInputField } from "../fields/number-input-field";
import { RichTextField } from "../fields/rich-text-fields";
import { SelectionCardField } from "../fields/selection-card-field";
import { TagSelectorField } from "../fields/tag-selector-field";
import { TextInputField } from "../fields/text-input-field";
import { TimezoneSelectField } from "../fields/time-zone-select-field";
// In your field-registry.ts or types file
import { FieldMap } from "../types/form.types";

// 1. Senior Utility: Given a type string (like "text-input"), find its exact Field Type matching it
type LookUpFieldType<T extends FieldMap[keyof FieldMap]["type"]> = Extract<
  FieldMap[keyof FieldMap],
  { type: T }
>;

// 2. The Registry Type Contract
export type FieldRegistryContract = {
  [T in FieldMap[keyof FieldMap]["type"]]: React.ComponentType<{
    field: LookUpFieldType<T>;
  }>;
};

export const fieldRegistry: FieldRegistryContract = {
  "selection-card": SelectionCardField,
  "event-type-selector": EventTypeSelectorField,
  "text-input": TextInputField,
  "date-input": DateTimeInputField,
  "time-input": DateTimeInputField,
  "timezone-select": TimezoneSelectField,
  "location-input": LocationInput,
  "image-upload": ImageUpload,
  "number-input": NumberInputField,
  "rich-text": RichTextField,
  "tag-selector": TagSelectorField,
} as const;
