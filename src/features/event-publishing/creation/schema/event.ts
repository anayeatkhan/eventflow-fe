import { z } from "zod";

// Payment type enum
export const PaymentTypeEnum = z.enum(["stripe", "cash"]);

// Event type enum - Only three types allowed: "personal", "tech_conference", "campaign" (campaign is paid-only)
export const EventTypeEnum = z.enum([
  "personal",
  "tech_conference",
  "campaign",
]);

// Step 1: Basic Information
export const basicInfoSchema = z.object({
  eventName: z
    .string()
    .min(3, "Event name must be at least 3 characters")
    .max(255, "Event name must not exceed 255 characters"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(5000, "Description must not exceed 5000 characters"),
  eventType: EventTypeEnum,
});

export type BasicInfoFormData = z.infer<typeof basicInfoSchema>;

// Step 2: Date & Time
export const dateTimeSchema = z.object({
  startDate: z.date({ message: "Start date is required" }),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Invalid time format (HH:mm)"),
  endDate: z.date({ message: "End date is required" }),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, "Invalid time format (HH:mm)"),
  timezone: z.string().min(1, "Timezone is required"),
});

export type DateTimeFormData = z.infer<typeof dateTimeSchema>;

// Step 3: Location & Capacity
export const locationCapacitySchema = z.object({
  isOnline: z.boolean(),
  location: z
    .string()
    .min(2, "Location is required")
    .optional()
    .or(z.literal("")),
  maxCapacity: z
    .number()
    .int("Capacity must be a whole number")
    .min(1, "Capacity must be at least 1")
    .max(999999, "Capacity must not exceed 999,999"),
  registrationDeadline: z.date({
    message: "Registration deadline is required",
  }),
});

export type LocationCapacityFormData = z.infer<typeof locationCapacitySchema>;

// Step 4: Pricing
export const pricingSchema = z
  .object({
    isFree: z.boolean(),
    basePrice: z
      .number()
      .min(0, "Price must be positive")
      .optional()
      .refine(
        (val) => val === undefined || val === 0 || val > 0,
        "Price must be greater than 0 if not free",
      ),
    earlyBirdPrice: z
      .number()
      .min(0, "Early bird price must be positive")
      .optional(),
    earlyBirdDeadline: z.date().optional(),
    paymentMethods: z
      .array(PaymentTypeEnum)
      .min(1, "At least one payment method must be selected"),
    eventType: z.enum(["personal", "tech_conference", "campaign"]).optional(), // Added for validation context
  })
  .superRefine((data, ctx) => {
    // Campaign events MUST be paid-only
    if (data.eventType === "campaign" && data.isFree === true) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["isFree"],
        message:
          "Campaign events must be paid. Free campaigns are not allowed.",
      });
    }
  });

export type PricingFormData = z.infer<typeof pricingSchema>;

// Step 5: Organizer & Contact
export const organizerSchema = z.object({
  organizerName: z
    .string()
    .min(2, "Organizer name is required")
    .max(255, "Name must not exceed 255 characters"),
  organizerEmail: z.string().email("Invalid email address"),
  organizerPhone: z
    .string()
    .regex(/^\+?[\d\s\-()]+$/, "Invalid phone number")
    .optional()
    .or(z.literal("")),
  organizerWebsite: z.string().url("Invalid URL").optional().or(z.literal("")),
  supportEmail: z.string().email("Invalid email address"),
  supportPhone: z
    .string()
    .regex(/^\+?[\d\s\-()]+$/, "Invalid phone number")
    .optional()
    .or(z.literal("")),
});

export type OrganizerFormData = z.infer<typeof organizerSchema>;

// Step 6: Review & Publish
export const publishSchema = z.object({
  agreeToTerms: z
    .boolean()
    .refine((val) => val === true, "You must agree to the terms"),
  agreeToMarketing: z.boolean(),
});

export type PublishFormData = z.infer<typeof publishSchema>;

// Complete Event Schema - Combines all steps
export const completeEventSchema = basicInfoSchema
  .merge(dateTimeSchema)
  .merge(locationCapacitySchema)
  .merge(pricingSchema)
  .merge(organizerSchema)
  .merge(publishSchema);

export type CompleteEventFormData = z.infer<typeof completeEventSchema>;

// API Request/Response types
export interface CreateEventRequest extends CompleteEventFormData {
  // Additional fields that might be needed by the backend
  createdAt?: string;
}

export interface CreateEventResponse {
  id: string;
  eventName: string;
  createdAt: string;
  status: "draft" | "published";
  // Add other response fields based on your API
}

export interface UpdateEventRequest extends Partial<CompleteEventFormData> {
  id: string;
}

export interface UpdateEventResponse extends CreateEventResponse {}
