import { CampaignConfigFieldComponent } from "../../campaign-config-field";
import { DateTimeInputField } from "../fields/date-time-input-field";
import { EventTypeSelectorField } from "../fields/event-type-selector-field";
import { ImageUpload } from "../fields/image-uploads";
import { LocationInput } from "../fields/location-input";
import { NumberInputField } from "../fields/number-input-field";
import { PersonalConfigFieldComponent } from "../fields/personal-config-field";
import { PromoCodesFieldComponent } from "../fields/promo-codes-field";
import { RichTextField } from "../fields/rich-text-fields";
import { SelectionCardField } from "../fields/selection-card-field";
import { TagSelectorField } from "../fields/tag-selector-field";
import { TechConfigFieldComponent } from "../fields/tech-config-field";
import { TextInputField } from "../fields/text-input-field";
import { TicketTiersFieldComponent } from "../fields/ticket-tiers-field";
import { TimezoneSelectField } from "../fields/time-zone-select-field";
import { FieldMap } from "../types/form.types";

// 1. Resolve a clean union of every configuration object explicitly declared in FieldMap
type AllPossibleFields = FieldMap[keyof FieldMap];

// 2. Pure ESLint-Compliant Registry Contract Definition
export type FieldRegistryContract = {
  [T in AllPossibleFields["type"]]: React.ComponentType<{
    // Constrained precisely to a type matching your explicit configuration shapes
    field: Extract<AllPossibleFields, { type: T }>;
  }>;
};

// 3. Fully Typed Registry Object Blueprint
export const fieldRegistry = {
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
  "tech-config": TechConfigFieldComponent,
  "campaign-config": CampaignConfigFieldComponent,
  "personal-config": PersonalConfigFieldComponent,
  "ticket-tiers": TicketTiersFieldComponent,
  "promo-codes": PromoCodesFieldComponent,
} as const satisfies FieldRegistryContract;
