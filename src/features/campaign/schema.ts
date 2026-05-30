import { z } from "zod";

import { uploadedImageSchema } from "../event-publishing/creation/schemas/shared/image.schema";
import {
  CAMPAIGN_GOAL_IDS,
  CAMPAIGN_HIGHLIGHT_LIMITS,
  type CampaignGoalId,
  LEAD_CAPTURE_FIELD_KEYS,
  type LeadCaptureFieldKey,
  type PrimaryActionType,
} from "./data";

/* -------------------------------------------------------------------------- */
/*  Primitives                                                                */
/* -------------------------------------------------------------------------- */

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .url("Enter a valid URL (https://…).")
  .optional()
  .or(z.literal("").transform(() => undefined));

/* -------------------------------------------------------------------------- */
/*  Highlight Cards                                                           */
/* -------------------------------------------------------------------------- */

export const campaignHighlightCardSchema = z.object({
  id: z.string().min(1),
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters.")
    .max(80, "Keep titles under 80 characters."),
  shortDescription: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters.")
    .max(200, "Keep it under 200 characters."),
  image: uploadedImageSchema.nullable(),
  badge: z
    .string()
    .trim()
    .max(32, "Badge must be under 32 characters.")
    .optional()
    .or(z.literal("").transform(() => undefined)),
  cta: z.object({
    label: z
      .string()
      .trim()
      .min(2, "CTA label is required.")
      .max(32, "Keep CTA labels short."),
    url: optionalUrl,
  }),
});

export type CampaignHighlightCard = z.infer<typeof campaignHighlightCardSchema>;

/* -------------------------------------------------------------------------- */
/*  Primary Action                                                            */
/* -------------------------------------------------------------------------- */

const PRIMARY_ACTION_TYPES = [
  "register",
  "book_ticket",
  "join_waitlist",
  "learn_more",
  "external_link",
] as const satisfies readonly PrimaryActionType[];

export const primaryActionSchema = z
  .object({
    type: z.enum(PRIMARY_ACTION_TYPES),
    label: z
      .string()
      .trim()
      .min(2, "CTA label is required.")
      .max(32, "Keep CTA labels short."),
    url: optionalUrl,
  })
  .superRefine((data, ctx) => {
    // External-link / learn-more flows must point somewhere.
    const requiresUrl =
      data.type === "external_link" || data.type === "learn_more";
    if (requiresUrl && !data.url) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["url"],
        message: "A destination URL is required for this action.",
      });
    }
  });

export type PrimaryAction = z.infer<typeof primaryActionSchema>;

/* -------------------------------------------------------------------------- */
/*  Lead Capture                                                              */
/* -------------------------------------------------------------------------- */

const leadCaptureFieldSchema = z.object({
  enabled: z.boolean(),
  required: z.boolean(),
});

export type LeadCaptureFieldConfig = z.infer<typeof leadCaptureFieldSchema>;

/**
 * Build the lead-capture shape programmatically from the registry so adding
 * a new field key only requires touching `LEAD_CAPTURE_FIELD_KEYS`.
 */
const leadCaptureFieldsShape = LEAD_CAPTURE_FIELD_KEYS.reduce(
  (acc, key) => {
    acc[key] = leadCaptureFieldSchema;
    return acc;
  },
  {} as Record<LeadCaptureFieldKey, typeof leadCaptureFieldSchema>,
);

export const leadCaptureSchema = z
  .object({
    enabled: z.boolean(),
    fields: z.object(leadCaptureFieldsShape),
    successMessage: z
      .string()
      .trim()
      .max(160, "Keep it under 160 characters.")
      .optional()
      .or(z.literal("").transform(() => undefined)),
  })
  .superRefine((data, ctx) => {
    if (!data.enabled) return;

    // Rule: if capture is on, email MUST be enabled AND required.
    if (!data.fields.email.enabled || !data.fields.email.required) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["fields", "email", "required"],
        message: "Email must be enabled and required when lead capture is on.",
      });
    }

    // Rule: at least one field beyond email is fine, but require ≥1 enabled.
    const anyEnabled = LEAD_CAPTURE_FIELD_KEYS.some(
      (k) => data.fields[k].enabled,
    );
    if (!anyEnabled) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["fields"],
        message: "Enable at least one field to collect leads.",
      });
    }
  });

export type LeadCaptureConfig = z.infer<typeof leadCaptureSchema>;

/* -------------------------------------------------------------------------- */
/*  Sharing & SEO                                                             */
/* -------------------------------------------------------------------------- */

export const sharingSeoSchema = z.object({
  socialSharingEnabled: z.boolean(),
  ogImage: uploadedImageSchema.nullable(),
  metaTitle: z
    .string()
    .trim()
    .max(60, "Meta titles should be under 60 characters.")
    .optional()
    .or(z.literal("").transform(() => undefined)),
  metaDescription: z
    .string()
    .trim()
    .max(160, "Meta descriptions should be under 160 characters.")
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

export type SharingSeoConfig = z.infer<typeof sharingSeoSchema>;

/* -------------------------------------------------------------------------- */
/*  Campaign Config (root)                                                    */
/* -------------------------------------------------------------------------- */

export const campaignGoalSchema = z.enum(
  CAMPAIGN_GOAL_IDS as readonly [CampaignGoalId, ...CampaignGoalId[]],
);

export const campaignConfigSchema = z.object({
  goal: campaignGoalSchema,
  highlights: z
    .array(campaignHighlightCardSchema)
    .min(
      CAMPAIGN_HIGHLIGHT_LIMITS.min,
      `Add at least ${CAMPAIGN_HIGHLIGHT_LIMITS.min} highlight card.`,
    )
    .max(
      CAMPAIGN_HIGHLIGHT_LIMITS.max,
      `You can add up to ${CAMPAIGN_HIGHLIGHT_LIMITS.max} highlight cards.`,
    ),
  primaryAction: primaryActionSchema,
  leadCapture: leadCaptureSchema,
  sharingSeo: sharingSeoSchema,
});

export type CampaignConfig = z.infer<typeof campaignConfigSchema>;

/* -------------------------------------------------------------------------- */
/*  Defaults                                                                  */
/* -------------------------------------------------------------------------- */

export const createDefaultLeadCapture = (): LeadCaptureConfig => ({
  enabled: false,
  successMessage: "Thanks! We'll be in touch soon.",
  fields: {
    name: { enabled: true, required: false },
    email: { enabled: true, required: true },
    phone: { enabled: false, required: false },
    company: { enabled: false, required: false },
  },
});

export const createDefaultHighlightCard = (
  overrides: Partial<CampaignHighlightCard> = {},
): CampaignHighlightCard => ({
  id:
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `card_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
  title: "",
  shortDescription: "",
  image: null,
  badge: undefined,
  cta: { label: "Learn more", url: undefined },
  ...overrides,
});

export const createDefaultCampaignConfig = (
  goal: CampaignGoalId = "brand_awareness",
): CampaignConfig => ({
  goal,
  highlights: [createDefaultHighlightCard()],
  primaryAction: { type: "learn_more", label: "Learn more", url: undefined },
  leadCapture: createDefaultLeadCapture(),
  sharingSeo: {
    socialSharingEnabled: true,
    ogImage: null,
    metaTitle: undefined,
    metaDescription: undefined,
  },
});
