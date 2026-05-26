import { z } from "zod";

export const organiserApplicationSchema = z.object({
  // ── Step 1: About your organisation ──────────────
  organisationName: z.string().min(1, "Organisation name is required"),
  description: z.string().min(1, "Description is required"),
  website: z.string().url("Must be a valid URL").or(z.literal("")).default(""),
  primaryCity: z.string().min(1, "Primary city is required"),
  contactName: z.string().min(1, "Contact name is required"),
  contactEmail: z.string().email("Valid email is required"),

  // ── Step 2: Events you run ───────────────────────
  categories: z.array(z.string()).min(1, "Select at least one category"),
  eventsPerYear: z.string().min(1, "Select events per year"),
  typicalAttendance: z.string().min(1, "Select typical attendance"),
  venues: z.string().min(1, "Venue info is required"),

  // ── Step 3: Fit & references (all optional) ─────
  problemStatement: z.string().default(""),
  pastEvents: z.string().default(""),
  references: z.string().default(""),
});

export type OrganiserApplicationData = z.infer<
  typeof organiserApplicationSchema
>;

// ── Field groups for per-step validation ────────────
export const STEP_1_FIELDS = [
  "organisationName",
  "description",
  "website",
  "primaryCity",
  "contactName",
  "contactEmail",
] as const satisfies readonly (keyof OrganiserApplicationData)[];

export const STEP_2_FIELDS = [
  "categories",
  "eventsPerYear",
  "typicalAttendance",
  "venues",
] as const satisfies readonly (keyof OrganiserApplicationData)[];

// Step 3 is entirely optional → no required fields to validate
export const STEP_3_FIELDS = [
  "problemStatement",
  "pastEvents",
  "references",
] as const satisfies readonly (keyof OrganiserApplicationData)[];

// ── Default values ──────────────────────────────────
export const DEFAULT_FORM_VALUES: OrganiserApplicationData = {
  organisationName: "",
  description: "",
  website: "",
  primaryCity: "",
  contactName: "",
  contactEmail: "",
  categories: [],
  eventsPerYear: "",
  typicalAttendance: "",
  venues: "",
  problemStatement: "",
  pastEvents: "",
  references: "",
};
