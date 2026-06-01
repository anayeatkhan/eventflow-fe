/**
 * DB Row Types
 *
 * These are 1:1 mappings to database table columns.
 * - All server-generated fields (id, created_at, updated_at) are present.
 * - Nullable columns use `T | null`, NOT optional `T | undefined`.
 *   A column being NULL in the DB means the value IS there — it's null.
 *   Optional (`?`) means the field may not be present at all (e.g. in partial responses).
 */

import type {
  ApplicationStatus,
  CampaignGoal,
  EventType,
  EventVisibility,
  FontStyle,
  OrganizerRole,
  PageTheme,
  PersonalEventTemplate,
  PricingModel,
  PromoCodeStatus,
  PromoCodeType,
  RefundPolicy,
  RsvpStatus,
  SessionStage,
  ShareChannel,
  TrendingWindow,
} from "./enums";
import type { Json } from "./json";

// ─── users ────────────────────────────────────────────────────────────────────

export interface UserRow {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: string;
  is_active: boolean;
  password: string;
  password_changed_at: string | null;
  password_reset_token: string | null;
  password_reset_expires: string | null;
  created_at: string;
  updated_at: string;
}

// ─── events ───────────────────────────────────────────────────────────────────

export interface EventRow {
  id: string;
  owner_id: string;
  event_type: EventType;
  visibility: EventVisibility;
  pricing_model: PricingModel;
  template: PersonalEventTemplate | null; // only set when event_type = 'personal'
  name: string;
  slug: string | null;
  short_desc: string | null;
  full_desc: Json | null; // JSONB
  banner_url: string | null;
  start_at: string;
  end_at: string;
  timezone: string;
  capacity: number | null;
  is_online: boolean;
  venue_name: string | null;
  venue_address: string | null;
  venue_lat: string | null; // NUMERIC comes back as string from pg
  venue_lng: string | null;
  page_theme: PageTheme;
  brand_color: string | null; // CHAR(7) hex, e.g. "#7F77DD"
  font_style: FontStyle;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

// ─── tags / event_tags ────────────────────────────────────────────────────────

export interface TagRow {
  id: number; // SMALLSERIAL
  name: string;
}

export interface EventTagRow {
  event_id: string;
  tag_id: number;
}

// ─── personal_event_config ────────────────────────────────────────────────────

export interface PersonalEventConfigRow {
  id: string;
  event_id: string;
  card_names: string | null;
  card_message: string | null;
  card_date_text: string | null;
  card_venue_text: string | null;
  card_font_style: FontStyle;
  card_palette: string | null;
  moodboard_url: string | null;
  created_at: string;
  updated_at: string;
}

// ─── event_guests ─────────────────────────────────────────────────────────────

export interface EventGuestRow {
  id: string;
  event_id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  rsvp_status: RsvpStatus;
  invited_at: string;
  responded_at: string | null;
}

// ─── tech_conference_config ───────────────────────────────────────────────────

export interface TechConferenceConfigRow {
  id: string;
  event_id: string;
  created_at: string;
  updated_at: string;
}

// ─── conference_days ──────────────────────────────────────────────────────────

export interface ConferenceDayRow {
  id: string;
  event_id: string;
  day_number: number; // SMALLINT
  day_date: string | null; // DATE as ISO string
  created_at: string;
}

// ─── conference_sessions ──────────────────────────────────────────────────────

export interface ConferenceSessionRow {
  id: string;
  event_id: string;
  day_id: string;
  stage: SessionStage;
  custom_stage: string | null; // only when stage = 'custom'
  title: string;
  starts_at: string; // TIME as "HH:MM:SS"
  ends_at: string;
  created_at: string;
  updated_at: string;
}

// ─── speakers ─────────────────────────────────────────────────────────────────

export interface SpeakerRow {
  id: string;
  event_id: string;
  name: string;
  title: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
}

export interface SessionSpeakerRow {
  session_id: string;
  speaker_id: string;
}

// ─── free_campaign_config ─────────────────────────────────────────────────────

export interface FreeCampaignConfigRow {
  id: string;
  event_id: string;
  campaign_goal: CampaignGoal;
  capture_name: boolean;
  capture_name_required: boolean;
  capture_email: boolean;
  capture_email_required: boolean;
  capture_phone: boolean;
  capture_phone_required: boolean;
  capture_company: boolean;
  capture_company_required: boolean;
  og_image_url: string | null;
  tracking_pixel_meta: string | null;
  tracking_pixel_google: string | null;
  allow_social_sharing: boolean;
  created_at: string;
  updated_at: string;
}

// ─── campaign_product_cards ───────────────────────────────────────────────────

export interface CampaignProductCardRow {
  id: string;
  event_id: string;
  title: string;
  image_url: string | null;
  cta_label: string | null;
  cta_url: string | null;
  sort_order: number; // SMALLINT
  created_at: string;
  updated_at: string;
}

// ─── ticket_tiers ─────────────────────────────────────────────────────────────

export interface TicketTierRow {
  id: string;
  event_id: string;
  name: string;
  price: string; // NUMERIC comes back as string from pg drivers
  quantity: number;
  quantity_sold: number;
  sale_starts_at: string | null;
  sale_ends_at: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

// ─── promo_codes ──────────────────────────────────────────────────────────────

export interface PromoCodeRow {
  id: string;
  event_id: string;
  code: string;
  type: PromoCodeType;
  value: string; // NUMERIC
  usage_limit: number | null;
  usage_count: number;
  status: PromoCodeStatus;
  created_at: string;
  updated_at: string;
}

// ─── event_refund_policies ────────────────────────────────────────────────────

export interface EventRefundPolicyRow {
  id: string;
  event_id: string;
  policy: RefundPolicy;
  created_at: string;
  updated_at: string;
}

// ─── event_payment_methods ────────────────────────────────────────────────────

export interface EventPaymentMethodsRow {
  id: string;
  event_id: string;
  cards_stripe_enabled: boolean;
  apple_google_pay_enabled: boolean;
  bank_transfer_enabled: boolean;
  cash_at_door_enabled: boolean;
  created_at: string;
  updated_at: string;
}

// ─── orders ───────────────────────────────────────────────────────────────────

export interface OrderRow {
  id: string;
  event_id: string;
  buyer_id: string | null; // NULL for guest checkout
  buyer_email: string;
  buyer_name: string | null;
  subtotal: string; // NUMERIC
  discount_amount: string;
  platform_fee: string;
  payment_fee: string;
  total: string;
  promo_code_id: string | null;
  stripe_payment_intent: string | null;
  created_at: string;
  updated_at: string;
}

// ─── order_items ──────────────────────────────────────────────────────────────

export interface OrderItemRow {
  id: string;
  order_id: string;
  tier_id: string;
  quantity: number;
  unit_price: string; // NUMERIC
  created_at: string;
}

// ─── tickets ──────────────────────────────────────────────────────────────────

export interface TicketRow {
  id: string;
  order_item_id: string;
  event_id: string;
  tier_id: string;
  holder_name: string | null;
  holder_email: string | null;
  qr_code: string | null;
  checked_in_at: string | null;
  created_at: string;
}

// ─── campaign_leads ───────────────────────────────────────────────────────────

export interface CampaignLeadRow {
  id: string;
  event_id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  company: string | null;
  captured_at: string;
}

// ─── organizers ───────────────────────────────────────────────────────────────

export interface OrganizerRow {
  id: string;
  user_id: string;
  org_name: string;
  slug: string;
  org_description: string | null;
  website: string | null;
  avatar_url: string | null;
  banner_url: string | null;
  primary_city: string | null;
  contact_name: string;
  contact_email: string;
  is_active: boolean;
  suspended_at: string | null;
  suspension_reason: string | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

// ─── organizer_members ────────────────────────────────────────────────────────

export interface OrganizerMemberRow {
  id: string;
  organizer_id: string;
  user_id: string;
  role: OrganizerRole;
  invited_by: string | null;
  invited_at: string;
  joined_at: string | null;
  deleted_at: string | null;
}

// ─── organizer_applications ───────────────────────────────────────────────────

export interface OrganizerApplicationRow {
  id: string;
  user_id: string;
  org_name: string;
  org_description: string;
  website: string | null;
  primary_city: string | null;
  contact_name: string;
  contact_email: string;
  events_per_year: string | null;
  typical_attendance: string | null;
  hosting_locations: string | null;
  why_eventflow: string | null;
  past_event_links: string[] | null; // postgres native array
  references_text: string | null;
  status: ApplicationStatus;
  rejection_reason: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  organizer_id: string | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrganizerApplicationCategoryRow {
  id: string;
  application_id: string;
  category: string;
}

export interface OrganizerApplicationAuditRow {
  id: string;
  application_id: string;
  changed_by: string;
  old_status: string | null;
  new_status: string | null;
  note: string | null;
  created_at: string;
}

// ─── event engagement ─────────────────────────────────────────────────────────

export interface EventViewRow {
  id: string;
  event_id: string;
  user_id: string | null;
  session_id: string;
  ip_hash: string | null;
  created_at: string;
}

export interface EventSaveRow {
  id: string;
  event_id: string;
  user_id: string;
  deleted_at: string | null;
  created_at: string;
}

export interface EventShareRow {
  id: string;
  event_id: string;
  user_id: string | null;
  channel: ShareChannel;
  created_at: string;
}

// ─── trending ─────────────────────────────────────────────────────────────────

export interface EventTrendingScoreRow {
  id: string;
  event_id: string;
  window_type: TrendingWindow;
  view_count: number;
  save_count: number;
  share_count: number;
  ticket_count: number;
  score: string; // NUMERIC
  prev_score: string;
  velocity: string;
  window_start: string;
  window_end: string;
  computed_at: string;
}

export interface EventTrendingScoreHistoryRow {
  id: string;
  event_id: string;
  window_type: TrendingWindow;
  score: string;
  view_count: number;
  save_count: number;
  share_count: number;
  ticket_count: number;
  computed_at: string;
}
