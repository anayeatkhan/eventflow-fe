import { z } from "zod";

import { uploadedImageSchema } from "../shared/image.schema";

/**
 * Domain-Specific Branded Type for absolute structural safety
 */
declare const brand: unique symbol;
export type CardId = string & { [brand]: "CardId" };

export const CAMPAIGN_GOALS = [
  {
    id: "brand_awareness",
    label: "Brand Awareness",
    description: "Reach new audiences and scale systemic visibility.",
  },
  {
    id: "product_launch",
    label: "Product Launch",
    description:
      "Drive explicit interest and capture orders for a new offering.",
  },
  {
    id: "community_growth",
    label: "Community Growth",
    description: "Build an active, highly recurring digital or local audience.",
  },
] as const;

export type CampaignGoalId = (typeof CAMPAIGN_GOALS)[number]["id"];

/**
 * Individual Showcase/Highlight Card layout
 */
export const campaignCardSchema = z.object({
  // Using z.custom ensures the type definition matches CardId across input/output phases
  id: z.custom<CardId>((val) => typeof val === "string"),
  title: z
    .string()
    .trim()
    .min(3, "Card title must be at least 3 characters.")
    .max(80),
  shortDescription: z
    .string()
    .trim()
    .min(10, "Provide a more meaningful card description.")
    .max(250),
  image: uploadedImageSchema.nullable(),
  badge: z.string().trim().max(20).optional(),
  ctaLabel: z.string().trim().min(1, "Button text is required.").max(25),
  ctaUrl: z
    .string()
    .trim()
    .url("Enter a valid conversion URL.")
    .or(z.literal(""))
    .optional(),
});

export type CampaignCard = z.infer<typeof campaignCardSchema>;

/**
 * Dynamic Field Field Configuration Framework for Lead Capture Management
 */
const leadFieldControlSchema = z.object({
  enabled: z.boolean(),
  required: z.boolean(),
});

export const campaignConfigSchema = z
  .object({
    goal: z.enum(["brand_awareness", "product_launch", "community_growth"], {
      message: "Please select a core strategic campaign goal.",
    }),

    // Core conversion content matrices
    cards: z
      .array(campaignCardSchema)
      .min(1, "Add at least one highlight card to convert visitors.")
      .max(
        4,
        "Limit campaign showcases to 4 highlights for optimal layout density.",
      ),

    // Primary Core CTA Matrix
    primaryCtaType: z.enum([
      "register",
      "book_ticket",
      "join_waitlist",
      "learn_more",
      "external_link",
    ]),
    primaryCtaLabel: z
      .string()
      .trim()
      .min(2, "Main action label is required.")
      .max(30),
    primaryCtaUrl: z
      .string()
      .trim()
      .url("Provide a valid external URL.")
      .or(z.literal(""))
      .optional(),

    // Lead Capture Engine Config
    leadCaptureEnabled: z.boolean(),
    leadFields: z.object({
      name: leadFieldControlSchema,
      email: leadFieldControlSchema,
      phone: leadFieldControlSchema,
      company: leadFieldControlSchema,
    }),
    leadSuccessMessage: z
      .string()
      .trim()
      .min(5, "Provide a helpful confirmation message.")
      .max(150),

    // Distribution SEO metrics
    allowSocialSharing: z.boolean(),
    metaTitle: z.string().trim().max(70).optional(),
    metaDescription: z.string().trim().max(160).optional(),
    trackingPixelId: z.string().trim().optional(),
  })
  .superRefine((data, ctx) => {
    // Architectural Rule: If Primary Action targets an external asset, an absolute URL is required.
    if (data.primaryCtaType === "external_link" && !data.primaryCtaUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          "External links require a fully qualified path target (https://...).",
        path: ["primaryCtaUrl"],
      });
    }

    // Architectural Rule: Enforce Email collection integrity if Lead Capture is enabled.
    if (data.leadCaptureEnabled && !data.leadFields.email.enabled) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Email collection must be enabled if lead capture is active.",
        path: ["leadFields", "email", "enabled"],
      });
    }

    if (data.leadCaptureEnabled && data.leadSuccessMessage.trim().length < 5) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Provide a helpful confirmation message.",
        path: ["leadSuccessMessage"],
      });
    }
  });

export type CampaignConfig = z.infer<typeof campaignConfigSchema>;
