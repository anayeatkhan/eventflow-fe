import { FormConfig } from "../components/form-engine/types/form.types";

export const eventBasicsConfig = [
  {
    fields: [
      {
        name: "visibility" as const,
        type: "selection-card" as const,
        label: "Visibility",
        options: [
          {
            value: "private" as const,
            label: "Private",
            description: "Invite only",
            ui: { icon: "lock" as const },
          },
          {
            value: "public" as const,
            label: "Public",
            description: "Marketplace",
            ui: { icon: "globe" as const },
          },
        ],
      },
      {
        name: "pricing" as const,
        type: "selection-card" as const,
        label: "Pricing",
        options: [
          {
            value: "free" as const,
            label: "Free",
            description: "RSVP only",
            ui: { icon: "sparkles" as const },
          },
          {
            value: "paid" as const,
            label: "Paid",
            description: "Ticketing",
            ui: { icon: "creditCard" as const },
          },
        ],
      },
    ],
  },

  {
    fields: [
      {
        name: "eventType" as const,
        type: "event-type-selector" as const,
      },
    ],
  },
] satisfies FormConfig;
