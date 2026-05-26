import { FormConfig } from "../components/form-engine/types/form.types";

export const eventBasicsConfig = [
  {
    fields: [
      {
        name: "visibility",
        type: "selection-card",
        label: "Visibility",
        options: [
          {
            value: "private",
            label: "Private",
            description: "Invite only",
            ui: { icon: "lock" },
          },
          {
            value: "public",
            label: "Public",
            description: "Marketplace",
            ui: { icon: "globe" },
          },
        ],
      },
      {
        name: "pricing",
        type: "selection-card",
        label: "Pricing",
        options: [
          {
            value: "free",
            label: "Free",
            description: "RSVP only",
            ui: { icon: "sparkles" },
          },
          {
            value: "paid",
            label: "Paid",
            description: "Ticketing",
            ui: { icon: "creditCard" },
          },
        ],
      },
    ],
  },

  {
    fields: [
      {
        name: "eventType",
        type: "event-type-selector",
      },
    ],
  },
] as const satisfies FormConfig;
