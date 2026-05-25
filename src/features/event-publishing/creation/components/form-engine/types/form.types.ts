import { EventFormValues } from "../../../schemas/event.schema";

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

export type SelectionCardField<T extends string> = {
  name: string;
  type: "selection-card";
  label: string;
  options: SelectionOption<T>[];
};

export type FormValues = EventFormValues;

export type FieldMap = {
  eventType: EventTypeSelectorField;
  visibility: SelectionCardField<FormValues["visibility"]>;
  pricing: SelectionCardField<FormValues["pricing"]>;
};

export type FormField<K extends keyof FieldMap> = FieldMap[K];
type ConfigField = FieldMap[keyof FieldMap];

export type FormConfig = Array<{
  fields: ConfigField[];
}>;

export type EventTypeSelectorField = {
  name: "eventType";
  type: "event-type-selector";
};
