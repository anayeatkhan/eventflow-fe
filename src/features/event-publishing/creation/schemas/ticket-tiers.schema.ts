import { z } from "zod";

export const ticketTierSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(1, "Tier name is required."),
  price: z
    .string()
    .trim()
    .refine((v) => v === "" || (!isNaN(parseFloat(v)) && parseFloat(v) >= 0), {
      message: "Enter a valid price.",
    }),
  qty: z
    .string()
    .trim()
    .refine((v) => v === "" || (!isNaN(parseInt(v)) && parseInt(v) > 0), {
      message: "Enter a valid quantity.",
    }),
  saleWindow: z.object({
    start: z.string().min(1, "Sale start is required."),
    end: z.string().min(1, "Sale end is required."),
  }),
});

export const ticketTiersSchema = z
  .array(ticketTierSchema)
  .min(1, "Add at least one ticket tier.");

export type TicketTierValue = z.infer<typeof ticketTierSchema>;
export type TicketTiersValue = z.infer<typeof ticketTiersSchema>;
