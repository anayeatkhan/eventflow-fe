/**
 * API Request Payload Types
 *
 * What the frontend sends TO the backend.
 * Rules:
 *   - Omit all server-generated fields (id, created_at, updated_at, etc.)
 *   - Use `Partial<>` only for genuine partial-update endpoints (PATCH)
 *   - Required fields on creation stay non-optional here
 *   - NUMERIC fields sent as `number`, not string
 */

import type {
  CampaignGoal,
  EventType,
  EventVisibility,
  FontStyle,
  PageTheme,
  PersonalEventTemplate,
  PricingModel,
  PromoCodeStatus,
  PromoCodeType,
  RefundPolicy,
  RsvpStatus,
  SessionStage,
} from "./enums";
import type { Json } from "./json";

// ─────────────────────────────────────────────────────────────────────────────
// Event creation
// ─────────────────────────────────────────────────────────────────────────────

export interface CreateEventPayload {
  event_type: EventType;
  visibility: EventVisibility;
  pricing_model: PricingModel;
  template?: PersonalEventTemplate; // required when event_type = 'personal'
  name: string;
  slug?: string;
  short_desc?: string;
  full_desc?: Json;
  banner_url?: string;
  start_at: string;
  end_at: string;
  timezone: string;
  capacity?: number;
  is_online: boolean;
  venue_name?: string;
  venue_address?: string;
  venue_lat?: number;
  venue_lng?: number;
  page_theme?: PageTheme;
  brand_color?: string;
  font_style?: FontStyle;
  tags?: string[]; // tag names; backend upserts into tags table
}

export type UpdateEventPayload = Partial<
  Omit<CreateEventPayload, "event_type">
>;

// ─────────────────────────────────────────────────────────────────────────────
// Personal event config
// ─────────────────────────────────────────────────────────────────────────────

export interface UpsertPersonalConfigPayload {
  card_names?: string;
  card_message?: string;
  card_date_text?: string;
  card_venue_text?: string;
  card_font_style?: FontStyle;
  card_palette?: string;
  moodboard_url?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Guests (personal events)
// ─────────────────────────────────────────────────────────────────────────────

export interface InviteGuestPayload {
  name?: string;
  email?: string;
  phone?: string;
}

export interface UpdateGuestRsvpPayload {
  rsvp_status: RsvpStatus;
}

// ─────────────────────────────────────────────────────────────────────────────
// Conference config
// ─────────────────────────────────────────────────────────────────────────────

export interface CreateConferenceDayPayload {
  day_number: number;
  day_date?: string;
}

export interface CreateSessionPayload {
  day_id: string;
  stage: SessionStage;
  custom_stage?: string;
  title: string;
  starts_at: string; // "HH:MM"
  ends_at: string;
  speaker_ids?: string[]; // existing speakers to link
}

export type UpdateSessionPayload = Partial<
  Omit<CreateSessionPayload, "day_id">
>;

export interface CreateSpeakerPayload {
  name: string;
  title?: string;
  avatar_url?: string;
  bio?: string;
}

export type UpdateSpeakerPayload = Partial<CreateSpeakerPayload>;

// ─────────────────────────────────────────────────────────────────────────────
// Campaign config
// ─────────────────────────────────────────────────────────────────────────────

export interface UpsertCampaignConfigPayload {
  campaign_goal?: CampaignGoal;
  capture_name?: boolean;
  capture_name_required?: boolean;
  capture_email?: boolean;
  capture_email_required?: boolean;
  capture_phone?: boolean;
  capture_phone_required?: boolean;
  capture_company?: boolean;
  capture_company_required?: boolean;
  og_image_url?: string;
  tracking_pixel_meta?: string;
  tracking_pixel_google?: string;
  allow_social_sharing?: boolean;
}

export interface CreateProductCardPayload {
  title: string;
  image_url?: string;
  cta_label?: string;
  cta_url?: string;
  sort_order?: number;
}

export type UpdateProductCardPayload = Partial<CreateProductCardPayload>;

// ─────────────────────────────────────────────────────────────────────────────
// Ticket tiers & promo codes
// ─────────────────────────────────────────────────────────────────────────────

export interface CreateTicketTierPayload {
  name: string;
  price: number;
  quantity: number;
  sale_starts_at?: string;
  sale_ends_at?: string;
  sort_order?: number;
}

export type UpdateTicketTierPayload = Partial<CreateTicketTierPayload>;

export interface CreatePromoCodePayload {
  code: string;
  type: PromoCodeType;
  value: number;
  usage_limit?: number;
  status?: PromoCodeStatus;
}

export interface UpdatePromoCodePayload {
  status?: PromoCodeStatus;
  usage_limit?: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Refund policy & payment methods
// ─────────────────────────────────────────────────────────────────────────────

export interface UpsertRefundPolicyPayload {
  policy: RefundPolicy;
}

export interface UpsertPaymentMethodsPayload {
  cards_stripe_enabled?: boolean;
  apple_google_pay_enabled?: boolean;
  bank_transfer_enabled?: boolean;
  cash_at_door_enabled?: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// Orders (checkout)
// ─────────────────────────────────────────────────────────────────────────────

export interface CreateOrderPayload {
  event_id: string;
  buyer_email: string;
  buyer_name?: string;
  items: {
    tier_id: string;
    quantity: number;
  }[];
  promo_code?: string; // the code string, backend resolves to id
}

// ─────────────────────────────────────────────────────────────────────────────
// Organizer application
// ─────────────────────────────────────────────────────────────────────────────

export interface SubmitOrganizerApplicationPayload {
  // Step 1
  org_name: string;
  org_description: string;
  website?: string;
  primary_city?: string;
  contact_name: string;
  contact_email: string;
  // Step 2
  events_per_year?: string;
  typical_attendance?: string;
  hosting_locations?: string;
  // Step 3
  why_eventflow?: string;
  past_event_links?: string[];
  references_text?: string;
  categories: string[];
}

export interface ReviewApplicationPayload {
  status: "approved" | "rejected";
  rejection_reason?: string; // required when status = 'rejected'
  note?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Admin — event request review
// ─────────────────────────────────────────────────────────────────────────────

export interface ReviewEventRequestPayload {
  status: "approved" | "rejected";
  reject_reason?: string;
}
