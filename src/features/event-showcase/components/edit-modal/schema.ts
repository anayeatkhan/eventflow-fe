import { z } from "zod";

export const editEventSchema = z.object({
  name: z
    .string()
    .min(3, "Event name must be at least 3 characters")
    .max(100, "Event name too long"),

  date: z
    .string()
    .min(1, "Date is required")
    .regex(/^[A-Za-z]{3}\s\d{1,2}\s[A-Za-z]{3}$/, "Format: Sat 23 Aug"),

  time: z
    .string()
    .min(1, "Time is required")
    .regex(/^\d{1,2}:\d{2}\s(AM|PM)$/, "Format: 7:30 PM"),

  venue: z
    .string()
    .min(3, "Venue must be at least 3 characters")
    .max(100, "Venue name too long"),

  capacity: z.coerce
    .number()
    .int("Capacity must be a whole number")
    .min(1, "Capacity must be at least 1")
    .max(100000, "Capacity too large"),
});

export type EditEventSchema = z.infer<typeof editEventSchema>;
