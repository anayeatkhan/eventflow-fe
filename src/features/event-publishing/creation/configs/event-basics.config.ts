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
            ui: {
              icon: "lock",
              iconClass: "bg-amber-50 text-amber-600 dark:bg-amber-950/20",
            },
          },
          {
            value: "public",
            label: "Public",
            description: "Marketplace",
            ui: {
              icon: "globe",
              iconClass: "bg-blue-50 text-blue-600 dark:bg-blue-950/20",
            },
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
