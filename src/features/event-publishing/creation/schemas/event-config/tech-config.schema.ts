import { z } from "zod";

// Mirror only what the form needs to validate — not the full store shape.
// The store is the runtime editor; this schema is the "commit checkpoint."

export const techConfigSchema = z.object({
  conferenceName: z.string().min(1, "Conference name is required."),
  days: z
    .array(
      z.object({
        id: z.string(),
        label: z.string().min(1),
        startMinutes: z.number(),
        endMinutes: z.number(),
        tracks: z
          .array(
            z.object({
              id: z.string(),
              name: z.string().min(1),
            }),
          )
          .min(1, "Each day needs at least one track."),
        sessions: z.array(
          z.object({
            id: z.string(),
            trackId: z.string(),
            title: z.string().min(1),
            startMinutes: z.number(),
            durationMinutes: z.number().min(15),
            speakerIds: z.array(z.string()),
          }),
        ),
      }),
    )
    .min(1, "Add at least one conference day."),
  speakers: z.array(
    z.object({
      id: z.string(),
      name: z.string().min(1),
      role: z.string().optional(),
      org: z.string().optional(),
    }),
  ),
  passes: z
    .array(
      z.object({
        id: z.string(),
        name: z.string().min(1),
        priceCents: z.number().nonnegative(),
        currency: z.string(),
        featured: z.boolean(),
      }),
    )
    .min(1, "Add at least one pass tier."),
});

export type TechConfig = z.infer<typeof techConfigSchema>;
