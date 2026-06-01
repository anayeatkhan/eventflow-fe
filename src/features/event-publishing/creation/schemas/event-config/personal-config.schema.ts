import { z } from "zod";

export const FONT_STYLES = ["Classic", "Elegant", "Bold", "Minimal"] as const;
export const PALETTE_COLORS = [
  "amber",
  "violet",
  "emerald",
  "crimson",
  "obsidian",
] as const;

export type FontStyle = (typeof FONT_STYLES)[number];
export type PaletteColor = (typeof PALETTE_COLORS)[number];

export const personalConfigSchema = z.object({
  cardName: z.string().min(1, "Name is required."),
  cardMessage: z.string().min(1, "Message is required."),
  cardDate: z.string().min(1, "Date is required."),
  cardVenue: z.string().min(1, "Venue is required."),
  fontStyle: z.enum(FONT_STYLES),
  palette: z.enum(PALETTE_COLORS),
  guests: z.array(
    z.object({
      id: z.string(),
      name: z.string().min(1),
      contact: z.string().min(1),
      status: z.enum(["ATTENDING", "MAYBE", "PENDING", "DECLINED"]),
    }),
  ),
});

export type PersonalConfig = z.infer<typeof personalConfigSchema>;
