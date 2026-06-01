import { z } from "zod";

export const promoCodeSchema = z.object({
  id: z.string(),
  code: z.string().trim().min(1).toUpperCase(),
  type: z.enum(["percentage", "fixed"]),
  value: z
    .string()
    .refine((v) => v !== "" && !isNaN(parseFloat(v)) && parseFloat(v) > 0, {
      message: "Enter a valid discount value.",
    }),
  limit: z.string(), // "" = unlimited; validated loosely
  used: z.number().int().nonnegative(),
  status: z.enum(["active", "paused"]),
});

export const promoCodesSchema = z.array(promoCodeSchema);

export type PromoCodeValue = z.infer<typeof promoCodeSchema>;
export type PromoCodesValue = z.infer<typeof promoCodesSchema>;
