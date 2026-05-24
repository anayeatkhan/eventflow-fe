// ─────────────────────────────────────────────────────────────────────────────
// Enums — mirror the DB enum definitions exactly
// ─────────────────────────────────────────────────────────────────────────────

export type EventType = "personal" | "tech_conference" | "free_campaign";
export type EventVisibility = "private" | "public";
export type PricingModel = "free" | "paid";

export type PersonalEventTemplate =
  | "wedding"
  | "birthday"
  | "engagement"
  | "anniversary"
  | "graduation"
  | "baby_shower"
  | "reunion"
  | "blank";

export type FontStyle = "classic" | "elegant" | "bold" | "minimal" | "playful";
export type PageTheme = "light" | "dark" | "gradient" | "custom";
export type RsvpStatus = "pending" | "attending" | "maybe" | "declined";
export type PromoCodeType = "percentage" | "fixed";
export type PromoCodeStatus = "active" | "paused" | "expired";
export type RefundPolicy = "flexible" | "standard" | "strict";
export type CampaignGoal =
  | "brand_awareness"
  | "product_launch"
  | "community_growth";
export type SessionStage =
  | "main_stage"
  | "workshop_a"
  | "workshop_b"
  | "custom";

// Admin / request management
export type RequestType = "creation" | "update" | "deletion";
export type RequestStatus = "pending" | "approved" | "rejected";

export const requestTypeLabel: Record<RequestType, string> = {
  creation: "New Event",
  update: "Update",
  deletion: "Delete",
};

// Organizer application
export type ApplicationStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "withdrawn";
export type OrganizerRole = "owner" | "admin" | "member";

// Engagement
export type ShareChannel = "twitter" | "whatsapp" | "copy_link" | "email";
export type TrendingWindow = "today" | "this_week" | "this_month";
