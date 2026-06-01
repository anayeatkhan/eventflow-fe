import { EventFormValues } from "@/features/event-publishing/creation/schemas/event.schema";

import { EventTypeId } from "../../event-type-selector";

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

export type FieldPath<T> = T extends RegExp | Date
  ? never
  : T extends object
    ? {
        [K in keyof T & string]: T[K] extends object
          ? `${K}` | `${K}.${FieldPath<T[K]>}`
          : `${K}`;
      }[keyof T & string]
    : never;

type BaseField<
  FormSchema extends object,
  Type extends string,
  NameRestriction extends FieldPath<FormSchema> = FieldPath<FormSchema>,
> = {
  name: NameRestriction;
  type: Type;
  label?: string;
  hint?: string;
  required?: boolean;
};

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
  placeholder?: string;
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
> & {
  getDisabledState?: (
    optionId: EventTypeId,
    currentFormState: FormValues,
  ) => {
    disabled: boolean;
    reason?: string;
  };
};

export type LocationField = BaseField<
  FormValues,
  "location-input",
  "location"
> & {
  label?: string;
};

export type ImageUploadField = BaseField<
  FormValues,
  "image-upload",
  "banner"
> & {
  recommendedSize?: { width: number; height: number };
  maxSize?: number;
  accept?: readonly string[];
  aspectRatio?: number;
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

export type TechConfigField = BaseField<
  FormValues,
  "tech-config",
  "techConfig"
>;

export type CampaignConfigField = BaseField<
  FormValues,
  "campaign-config",
  "campaignConfig"
>;

export type PersonalConfigField = BaseField<
  FormValues,
  "personal-config",
  "personalConfig"
>;

export type TicketTiersField = BaseField<
  FormValues,
  "ticket-tiers",
  "ticketTiers"
>;

export type PromoCodesField = BaseField<
  FormValues,
  "promo-codes",
  "promoCodes"
>;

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
  techConfig: TechConfigField;
  campaignConfig: CampaignConfigField;
  personalConfig: PersonalConfigField;

  ticketTiers: TicketTiersField;
  promoCodes: PromoCodesField;
};

export type FormField<K extends keyof FieldMap> = FieldMap[K];
type ConfigField = FieldMap[keyof FieldMap];

export type FormConfig = Array<{
  fields: ConfigField[];
}>;

export type FieldRegistryContract = {
  [T in FieldMap[keyof FieldMap]["type"]]: React.ComponentType<{
    field: Extract<FieldMap[keyof FieldMap], { type: T }>;
  }>;
};
