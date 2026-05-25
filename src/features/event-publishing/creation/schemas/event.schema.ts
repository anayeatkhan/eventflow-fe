import { z } from "zod";

export const eventSchema = z
  .object({
    visibility: z.enum(["private", "public"]),
    pricing: z.enum(["free", "paid"]),
    eventType: z.enum(["personal", "tech", "campaign"]),
    templateId: z.string().nullable(),
  })
  .superRefine((data, ctx) => {
    if (data.eventType === "personal" && !data.templateId) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select a template to continue.",
        path: ["templateId"],
      });
    }
  });

export type EventFormValues = z.infer<typeof eventSchema>;
