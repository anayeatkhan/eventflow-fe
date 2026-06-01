import { FormConfig } from "../../components/form-engine/types/form.types";

export const eventTicketsConfig: FormConfig = [
  {
    fields: [
      {
        name: "ticketTiers",
        type: "ticket-tiers",
      },
    ],
  },
  {
    fields: [
      {
        name: "promoCodes",
        type: "promo-codes",
      },
    ],
  },
];
