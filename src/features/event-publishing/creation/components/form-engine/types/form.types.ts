import { EventFormValues } from "@/features/event-publishing/creation/schemas/event.schema";

export type IconName = "lock" | "globe" | "sparkles" | "creditCard";

export type SelectionOption<T extends string> = {
  value: T;
  label: string;
  description: string;
  ui: {
    icon: IconName;
    iconClass?: string;
  };
};

export type FormValues = EventFormValues;

// 1. The Senior Magic: Recursive Path Finder
export type FieldPath<T> = T extends RegExp | Date
  ? never
  : T extends object
    ? {
        [K in keyof T & string]: T[K] extends object
          ? `${K}` | `${K}.${FieldPath<T[K]>}`
          : `${K}`;
      }[keyof T & string]
    : never;

// 2. The Updated BaseField Definition
// It takes the full FormSchema, the field type, and constrains the permitted names
type BaseField<
  FormSchema extends object,
  Type extends string,
  NameRestriction extends FieldPath<FormSchema> = FieldPath<FormSchema>,
> = {
  name: NameRestriction; // Must be a valid string path from the schema
  type: Type;
  label?: string;
  hint?: string;
  required?: boolean;
};

// 3. Refactored Field Definitions
export type SelectionCardField<T extends string> = BaseField<
  FormValues,
  "selection-card",
  "visibility" | "pricing"
> & {
  label: string;
  options: SelectionOption<T>[];
};

export type TextInputField<
  Name extends FieldPath<FormValues> = FieldPath<FormValues>,
> = BaseField<FormValues, "text-input", Name> & {
  label: string;
};
export type DateInputField = BaseField<
  FormValues,
  "date-input",
  "startDate" | "endDate"
> & {
  label: string;
  subtype: "date";
};

export type TimeInputField = BaseField<
  FormValues,
  "time-input",
  "startTime" | "endTime"
> & {
  label: string;
  subtype: "time";
};

export type TimezoneField = BaseField<
  FormValues,
  "timezone-select",
  "timezone"
>;

export type EventTypeSelectorField = BaseField<
  FormValues,
  "event-type-selector",
  "eventType"
>;

export type LocationField = BaseField<
  FormValues,
  "location-input",
  "location"
> & {
  label?: string;
};

// 🚀 Senior Fix: Convert to a type intersection and supply the generic parameters
export type ImageUploadField = BaseField<
  FormValues,
  "image-upload",
  "banner" // 🎯 Constrained directly to the 'banner' property in your eventSchema
> & {
  /** "1600x900" style hint shown under the dropzone */
  recommendedSize?: { width: number; height: number };
  /** bytes; defaults to MAX_IMAGE_BYTES */
  maxSize?: number;
  /** mime types; defaults to ACCEPTED_IMAGE_TYPES */
  accept?: readonly string[];
  /** aspect ratio of the preview frame */
  aspectRatio?: number; // e.g. 16/9
};

export type NumberInputField<
  Name extends FieldPath<FormValues> = FieldPath<FormValues>,
> = BaseField<FormValues, "number-input", Name> & {
  label: string;
  min?: number;
  max?: number;
  step?: number;
};

export type RichTextField = BaseField<
  FormValues,
  "rich-text",
  "description"
> & {
  label: string;
  placeholder?: string;
};

export type TagSelectorField = BaseField<FormValues, "tag-selector", "tags"> & {
  label: string;
  options: string[];
};

// 4. Mapping and Configuration remain unchanged but are now 100% type-safe
export type FieldMap = {
  eventType: EventTypeSelectorField;
  visibility: SelectionCardField<FormValues["visibility"]>;
  pricing: SelectionCardField<FormValues["pricing"]>;
  eventName: TextInputField<"eventName">;
  startDate: DateInputField;
  startTime: TimeInputField;
  endDate: DateInputField;
  endTime: TimeInputField;
  timezone: TimezoneField;
  location: LocationField;
  banner: ImageUploadField;
  shortDescription: TextInputField<"shortDescription">;
  capacity: NumberInputField<"capacity">;
  description: RichTextField;
  tags: TagSelectorField;
};

export type FormField<K extends keyof FieldMap> = FieldMap[K];
type ConfigField = FieldMap[keyof FieldMap];

export type FormConfig = Array<{
  fields: ConfigField[];
}>;
