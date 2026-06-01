import { isAfter, isValid, parse } from "date-fns";
import { z } from "zod";

import { EVENT_TYPES, TemplateId } from "../components/event-type-selector";
import { campaignConfigSchema } from "./event-config/campaign-config.schema";
import { personalConfigSchema } from "./event-config/personal-config.schema";
import { techConfigSchema } from "./event-config/tech-config.schema";
import { promoCodesSchema } from "./promo-codes.schema";
import { uploadedImageSchema } from "./shared/image.schema";
import { ticketTiersSchema } from "./ticket-tiers.schema";

export const isValidDateTimeRange = (
  startDate: string,
  startTime: string,
  endDate: string,
  endTime: string,
): boolean => {
  const formatString = "yyyy-MM-dd HH:mm"; // Matches standard HTML5 date/time inputs

  const start = parse(`${startDate} ${startTime}`, formatString, new Date());
  const end = parse(`${endDate} ${endTime}`, formatString, new Date());

  // Defensive check: Ensure both dates successfully parsed into valid date objects
  if (!isValid(start) || !isValid(end)) {
    return false;
  }

  return isAfter(end, start);
};

const venueLocationSchema = z.object({
  mode: z.literal("venue"),
  address: z.string().trim().min(3, "Address is required.").max(200),
  coordinates: z
    .object({ lat: z.number(), lng: z.number() })
    .nullable()
    .optional(),
});

const onlineLocationSchema = z.object({
  mode: z.literal("online"),
  url: z.string().trim().url("Enter a valid URL (https://…).").max(500),
});

export const locationSchema = z.discriminatedUnion("mode", [
  venueLocationSchema,
  onlineLocationSchema,
]);

const VALID_PERSONAL_TEMPLATES =
  EVENT_TYPES.find((e) => e.id === "personal")?.templates?.map((t) => t.id) ||
  [];

export const eventSchema = z
  .object({
    visibility: z.enum(["private", "public"]),
    pricing: z.enum(["free", "paid"]),
    eventType: z.enum(["personal", "tech", "campaign"]),
    // templateId: z.string().nullable(),
    templateId: z.custom<TemplateId>().nullable(),
    eventName: z.string().min(3, "Event name must be at least 3 characters."),
    startDate: z.string().min(1, "Start date is required."),
    startTime: z.string().min(1, "Start time is required."),
    endDate: z.string().min(1, "End date is required."),
    endTime: z.string().min(1, "End time is required."),
    timezone: z.string().min(1, "Timezone is required."),
    location: locationSchema,
    banner: uploadedImageSchema.nullable(),
    shortDescription: z
      .string()
      .trim()
      .min(10)
      .max(200)
      .refine((val) => val.split(" ").length >= 3, {
        message: "Please add a more meaningful description",
      }),

    capacity: z
      .number()
      .int("Must be a whole number")
      .positive("Must be greater than 0")
      .max(10000, "Too large capacity"),

    description: z
      .string()
      .min(20, "Please provide a more detailed event description."),

    // 🎯 Rigid array validator enforcing the max limit seen in the asset layout
    tags: z
      .array(z.string())
      .min(1, "Please select at least one tag.")
      .max(5, "You can select up to 5 tags only."),

    techConfig: techConfigSchema.nullable(),
    campaignConfig: campaignConfigSchema.nullable(),
    personalConfig: personalConfigSchema.nullable(),

    ticketTiers: ticketTiersSchema,
    promoCodes: promoCodesSchema,
  })
  .superRefine((data, ctx) => {
    // ─── 1. Strict Template Verification ─────────────────────────────────────
    if (data.eventType === "personal") {
      if (!data.templateId) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please select a template to continue.",
          path: ["templateId"],
        });
      } else if (!VALID_PERSONAL_TEMPLATES.includes(data.templateId)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Selected template is invalid or corrupted.",
          path: ["templateId"],
        });
      }
    }

    if (data.eventType === "personal") {
      if (!data.personalConfig) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please complete your invitation card setup.",
          path: ["personalConfig"],
        });
      }
    }

    // ─── 3. Tech Config Required When eventType === "tech" ──────────────────────
    if (data.eventType === "tech") {
      if (!data.techConfig) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            "Please configure your conference schedule, speakers, and passes.",
          path: ["techConfig"],
        });
      }
      // Zod already validates the shape if techConfig is non-null,
      // but we surface a top-level sentinel so the stepper can block "Continue".
    }

    // ─── 2. Pricing Model Compatibility Matrix ──────────────────────────────
    const selectedTypeConfig = EVENT_TYPES.find((e) => e.id === data.eventType);

    if (selectedTypeConfig) {
      const allowedModel = selectedTypeConfig.pricing; // "free" | "paid" | "both"

      // Form is 'free', but target event type demands 'paid'
      if (data.pricing === "free" && allowedModel === "paid") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `"${selectedTypeConfig.label}" is exclusive to paid tiers.`,
          path: ["eventType"],
        });
      }

      // Form is 'paid', but target event type only permits 'free' (Resiliency fallback)
      if (data.pricing === "paid" && allowedModel === "free") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `"${selectedTypeConfig.label}" cannot accept payments.`,
          path: ["eventType"],
        });
      }
    }

    // Clean, robust date checking
    const hasAllFields =
      data.startDate && data.endDate && data.startTime && data.endTime;
    if (
      hasAllFields &&
      !isValidDateTimeRange(
        data.startDate,
        data.startTime,
        data.endDate,
        data.endTime,
      )
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "End date/time must be after start date/time.",
        path: ["endDate"],
      });
    }
  });

export type EventFormValues = z.infer<typeof eventSchema>;
