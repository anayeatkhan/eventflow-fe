/**
 * API Response Types
 *
 * These represent what the backend actually returns over the wire.
 * They are NOT the raw DB rows — they reflect JOIN results, aggregated
 * counts, and nested relations that the API assembles.
 *
 * Naming convention:
 *   - `*DTO`    — plain data transfer object (a row or join result)
 *   - `*Detail` — a fully hydrated resource (used for detail pages)
 *   - `*Summary`— a lightweight shape (used for list pages)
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
  RequestStatus,
  RequestType,
  RsvpStatus,
  SessionStage,
  TrendingWindow,
} from "./enums";
import type { Json } from "./json";

// ─────────────────────────────────────────────────────────────────────────────
// Shared building blocks (reused inside larger shapes)
// ─────────────────────────────────────────────────────────────────────────────

export interface OrganizerSummaryDTO {
  id: string;
  org_name: string;
  slug: string;
  avatar_url: string | null;
  primary_city: string | null;
  contact_email: string;
}

export interface TagDTO {
  id: number;
  name: string;
}

export interface SpeakerDTO {
  id: string;
  name: string;
  title: string | null;
  avatar_url: string | null;
  bio: string | null;
}

export interface SessionDTO {
  id: string;
  stage: SessionStage;
  custom_stage: string | null;
  title: string;
  starts_at: string; // "HH:MM:SS"
  ends_at: string;
  speakers: Pick<SpeakerDTO, "id" | "name" | "title" | "avatar_url">[];
}

export interface ConferenceDayDTO {
  id: string;
  day_number: number;
  day_date: string | null;
  sessions: SessionDTO[];
}

export interface TicketTierDTO {
  id: string;
  name: string;
  price: number; // serialized as number by the API layer
  quantity: number;
  quantity_sold: number;
  quantity_remaining: number; // computed: quantity - quantity_sold
  sale_starts_at: string | null;
  sale_ends_at: string | null;
  sort_order: number;
}

export interface PromoCodeDTO {
  id: string;
  code: string;
  type: PromoCodeType;
  value: number;
  usage_limit: number | null;
  usage_count: number;
  status: PromoCodeStatus;
}

export interface PaymentMethodsDTO {
  cards_stripe_enabled: boolean;
  apple_google_pay_enabled: boolean;
  bank_transfer_enabled: boolean;
  cash_at_door_enabled: boolean;
}

export interface PersonalConfigDTO {
  card_names: string | null;
  card_message: string | null;
  card_date_text: string | null;
  card_venue_text: string | null;
  card_font_style: FontStyle;
  card_palette: string | null;
  moodboard_url: string | null;
}

export interface CampaignConfigDTO {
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
}

export interface ProductCardDTO {
  id: string;
  title: string;
  image_url: string | null;
  cta_label: string | null;
  cta_url: string | null;
  sort_order: number;
}

export interface EventGuestDTO {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  rsvp_status: RsvpStatus;
  invited_at: string;
  responded_at: string | null;
}

export interface EventAnalyticsDTO {
  view_count: number;
  save_count: number;
  share_count: number;
  ticket_count: number;
  trending_score: number;
  trending_velocity: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Event — list item (lightweight, for browse/search pages)
// ─────────────────────────────────────────────────────────────────────────────

export interface EventSummaryDTO {
  id: string;
  event_type: EventType;
  visibility: EventVisibility;
  pricing_model: PricingModel;
  name: string;
  slug: string | null;
  short_desc: string | null;
  banner_url: string | null;
  start_at: string;
  end_at: string;
  timezone: string;
  is_online: boolean;
  venue_name: string | null;
  venue_address: string | null;
  page_theme: PageTheme;
  brand_color: string | null;
  is_published: boolean;
  tags: string[]; // just tag names for display
  organizer: OrganizerSummaryDTO;
  // Ticket info for the "from ৳X" badge
  min_ticket_price: number | null; // null = free event
  // Trending snapshot
  trending: Pick<
    EventAnalyticsDTO,
    "view_count" | "save_count" | "trending_score"
  > | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Event — full detail (for event detail page, admin review, organizer dashboard)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The discriminated union approach: each event_type gets its own shape.
 * This enforces at the type level that a tech_conference always has
 * conference_days/speakers, a personal event always has personal_config, etc.
 */

interface EventDetailBase {
  id: string;
  owner_id: string;
  visibility: EventVisibility;
  pricing_model: PricingModel;
  name: string;
  slug: string | null;
  short_desc: string | null;
  full_desc: Json | null; // rich text as JSONB
  banner_url: string | null;
  start_at: string;
  end_at: string;
  timezone: string;
  capacity: number | null;
  is_online: boolean;
  venue_name: string | null;
  venue_address: string | null;
  venue_lat: number | null;
  venue_lng: number | null;
  page_theme: PageTheme;
  brand_color: string | null;
  font_style: FontStyle;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  organizer: OrganizerSummaryDTO;
  tags: string[];
  analytics: EventAnalyticsDTO | null;
  // Present only for paid events
  ticket_tiers: TicketTierDTO[] | null;
  promo_codes: PromoCodeDTO[] | null;
  refund_policy: RefundPolicy | null;
  payment_methods: PaymentMethodsDTO | null;
}

export interface PersonalEventDetail extends EventDetailBase {
  event_type: "personal";
  template: PersonalEventTemplate;
  personal_config: PersonalConfigDTO;
  guests: EventGuestDTO[];
  // these are never on a personal event
  conference_days: null;
  speakers: null;
  campaign_config: null;
  product_cards: null;
  campaign_leads_count: null;
}

export interface TechConferenceDetail extends EventDetailBase {
  event_type: "tech_conference";
  template: null;
  conference_days: ConferenceDayDTO[];
  speakers: SpeakerDTO[];
  // these are never on a conference
  personal_config: null;
  guests: null;
  campaign_config: null;
  product_cards: null;
  campaign_leads_count: null;
}

export interface FreeCampaignDetail extends EventDetailBase {
  event_type: "free_campaign";
  template: null;
  campaign_config: CampaignConfigDTO;
  product_cards: ProductCardDTO[];
  campaign_leads_count: number;
  // pricing is always free for campaigns — confirmed by DB check constraint
  ticket_tiers: null;
  promo_codes: null;
  refund_policy: null;
  payment_methods: null;
  // these are never on a campaign
  personal_config: null;
  guests: null;
  conference_days: null;
  speakers: null;
}

/** The discriminated union — use this everywhere */
export type EventDetail =
  | PersonalEventDetail
  | TechConferenceDetail
  | FreeCampaignDetail;

// ─────────────────────────────────────────────────────────────────────────────
// Orders & Tickets
// ─────────────────────────────────────────────────────────────────────────────

export interface OrderItemDTO {
  id: string;
  tier_id: string;
  tier_name: string; // joined from ticket_tiers
  quantity: number;
  unit_price: number;
  line_total: number; // computed: quantity * unit_price
}

export interface OrderDTO {
  id: string;
  event_id: string;
  event_name: string; // joined
  buyer_id: string | null;
  buyer_email: string;
  buyer_name: string | null;
  subtotal: number;
  discount_amount: number;
  platform_fee: number;
  payment_fee: number;
  total: number;
  promo_code: Pick<PromoCodeDTO, "id" | "code" | "type" | "value"> | null;
  stripe_payment_intent: string | null;
  items: OrderItemDTO[];
  created_at: string;
  updated_at: string;
}

export interface TicketDTO {
  id: string;
  event_id: string;
  event_name: string;
  tier_id: string;
  tier_name: string;
  holder_name: string | null;
  holder_email: string | null;
  qr_code: string | null;
  checked_in_at: string | null;
  created_at: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Organizer
// ─────────────────────────────────────────────────────────────────────────────

export interface OrganizerDetailDTO {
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
  created_at: string;
  updated_at: string;
  members: OrganizerMemberDTO[];
  // Aggregate stats
  total_events: number;
  total_tickets_sold: number;
}

export interface OrganizerMemberDTO {
  id: string;
  user_id: string;
  user_name: string | null; // joined from users
  user_email: string; // joined from users
  user_avatar: string | null;
  role: OrganizerRole;
  joined_at: string | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Organizer Applications (admin panel)
// ─────────────────────────────────────────────────────────────────────────────

export interface OrganizerApplicationDTO {
  id: string;
  user_id: string;
  applicant_name: string | null; // joined from users.full_name
  applicant_email: string; // joined from users.email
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
  past_event_links: string[] | null;
  references_text: string | null;
  categories: string[];
  status: ApplicationStatus;
  rejection_reason: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  organizer_id: string | null;
  created_at: string;
  updated_at: string;
  audit_trail: ApplicationAuditEntryDTO[];
}

export interface ApplicationAuditEntryDTO {
  id: string;
  changed_by: string;
  changed_by_name: string | null;
  old_status: string | null;
  new_status: string | null;
  note: string | null;
  created_at: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Admin — Event Requests (approval workflow)
// ─────────────────────────────────────────────────────────────────────────────

export interface FieldChange {
  field: string;
  old_value: string | null;
  new_value: string | null;
}

export interface EventRequestDTO {
  id: string;
  request_type: RequestType;
  status: RequestStatus;
  requested_at: string;
  reject_reason: string | null;
  changes: FieldChange[] | null; // only populated for 'update' requests
  event: EventDetail;
}

export interface EventRequestListItemDTO {
  id: string;
  request_type: RequestType;
  status: RequestStatus;
  event_id: string;
  event_name: string;
  event_type: EventType;
  event_date: string; // start_at
  organizer_name: string;
  organizer_slug: string;
  requested_at: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Trending
// ─────────────────────────────────────────────────────────────────────────────

export interface TrendingEventDTO {
  event: EventSummaryDTO;
  window_type: TrendingWindow;
  score: number;
  velocity: number; // positive = accelerating, negative = slowing
  rank: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Paginated list wrapper (generic)
// ─────────────────────────────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    per_page: number;
    total_pages: number;
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// API error
// ─────────────────────────────────────────────────────────────────────────────

export interface ApiError {
  status: number;
  code: string; // machine-readable, e.g. "EVENT_NOT_FOUND"
  message: string; // human-readable
  details?: Record<string, string[]>; // validation errors keyed by field
}
