// types/event-detail.ts
export type EventType = "personal" | "tech" | "campaign";
export type PricingModel = "free" | "paid";
export type VisibilityType = "private" | "public";

export interface UploadedImage {
  url: string;
  name: string;
  size: number;
  type: string;
  width?: number;
  height?: number;
}

export interface LocationDetail {
  mode: "venue" | "online";
  address?: string;
  coordinates?: { lat: number; lng: number } | null;
  url?: string;
}

export interface TicketTier {
  id: string;
  name: string;
  price: string;
  qty: string;
  saleWindow: { start: string; end: string };
}

export interface PromoCode {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  value: string;
  limit: string;
  used: number;
  status: "active" | "paused";
}

// ─── TECH CONFIG STRUCTURE ──────────────────────────────────────────
export interface TechSession {
  id: string;
  trackId: string;
  title: string;
  startMinutes: number;
  durationMinutes: number;
  speakerIds: string[];
}

export interface TechTrack {
  id: string;
  name: string;
}

export interface TechDay {
  id: string;
  label: string;
  startMinutes: number;
  endMinutes: number;
  tracks: TechTrack[];
  sessions: TechSession[];
}

export interface TechSpeaker {
  id: string;
  name: string;
  role?: string;
  org?: string;
}

export interface TechPass {
  id: string;
  name: string;
  priceCents: number;
  currency: string;
  featured: boolean;
}

export interface TechConfig {
  conferenceName: string;
  days: TechDay[];
  speakers: TechSpeaker[];
  passes: TechPass[];
}

// ─── CAMPAIGN CONFIG STRUCTURE ──────────────────────────────────────
export interface CampaignCard {
  id: string;
  title: string;
  shortDescription: string;
  image: UploadedImage | null;
  badge?: string;
  ctaLabel: string;
  ctaUrl?: string;
}

export interface LeadFieldControl {
  enabled: boolean;
  required: boolean;
}

export interface CampaignConfig {
  goal: "brand_awareness" | "product_launch" | "community_growth";
  cards: CampaignCard[];
  primaryCtaType:
    | "register"
    | "book_ticket"
    | "join_waitlist"
    | "learn_more"
    | "external_link";
  primaryCtaLabel: string;
  primaryCtaUrl?: string;
  leadCaptureEnabled: boolean;
  leadFields: {
    name: LeadFieldControl;
    email: LeadFieldControl;
    phone: LeadFieldControl;
    company: LeadFieldControl;
  };
  leadSuccessMessage: string;
  allowSocialSharing: boolean;
  metaTitle?: string;
  metaDescription?: string;
  trackingPixelId?: string;
}

// ─── PERSONAL CONFIG STRUCTURE ──────────────────────────────────────
export interface GuestRSVP {
  id: string;
  name: string;
  contact: string;
  status: "ATTENDING" | "MAYBE" | "PENDING" | "DECLINED";
}

export interface PersonalConfig {
  cardName: string;
  cardMessage: string;
  cardDate: string;
  cardVenue: string;
  fontStyle: "Classic" | "Elegant" | "Bold" | "Minimal";
  palette: "amber" | "violet" | "emerald" | "crimson" | "obsidian";
  guests: GuestRSVP[];
}

// Main Complete Aggregate Event Record Interface
export interface DetailedEvent {
  visibility: VisibilityType;
  pricing: PricingModel;
  eventType: EventType;
  templateId: string | null;
  eventName: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  timezone: string;
  location: LocationDetail;
  banner: UploadedImage | null;
  shortDescription: string;
  capacity: number;
  description: string;
  tags: string[];
  techConfig: TechConfig | null;
  campaignConfig: CampaignConfig | null;
  personalConfig: PersonalConfig | null;
  ticketTiers: TicketTier[];
  promoCodes: PromoCode[];
}
