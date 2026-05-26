import { Heart, type LucideIcon, Megaphone, Monitor } from "lucide-react";

// ─── Domain types ────────────────────────────────────────────────────────────

export type EventTypeId = "personal" | "tech" | "campaign";
export type TemplateId =
  | "wedding"
  | "birthday"
  | "engagement"
  | "anniversary"
  | "graduation"
  | "baby-shower"
  | "reunion"
  | "blank";

export type PricingModel = "free" | "paid" | "both";

export interface EventTemplate {
  id: TemplateId;
  label: string;
  tags: string[];
  icon: LucideIcon;
}

export interface EventType {
  id: EventTypeId;
  label: string;
  description: string;
  icon: LucideIcon;
  pricing: PricingModel;
  templates: EventTemplate[] | null; // null = no template step
}

// ─── Data ────────────────────────────────────────────────────────────────────

export const EVENT_TYPES: EventType[] = [
  {
    id: "personal",
    label: "Personal event",
    description:
      "Weddings, birthdays, anniversaries. Start blank or from a template.",
    icon: Heart,
    pricing: "free",
    templates: [
      {
        id: "wedding",
        label: "Wedding",
        tags: ["Formal", "romantic", "golden"],
        icon: Heart,
      },
      {
        id: "birthday",
        label: "Birthday",
        tags: ["Celebratory", "playful"],
        icon: Heart,
      },
      {
        id: "engagement",
        label: "Engagement",
        tags: ["Intimate", "announce"],
        icon: Heart,
      },
      {
        id: "anniversary",
        label: "Anniversary",
        tags: ["Milestone", "classic"],
        icon: Heart,
      },
      {
        id: "graduation",
        label: "Graduation",
        tags: ["Achievement", "formal"],
        icon: Heart,
      },
      {
        id: "baby-shower",
        label: "Baby shower",
        tags: ["Soft", "pastel"],
        icon: Heart,
      },
      {
        id: "reunion",
        label: "Reunion",
        tags: ["Family", "cohort"],
        icon: Heart,
      },
      {
        id: "blank",
        label: "Start blank",
        tags: ["Custom", "build from scratch"],
        icon: Heart,
      },
    ],
  },
  {
    id: "tech",
    label: "Tech / Conference",
    description:
      "Multi-session events with a speaker lineup and schedule grid.",
    icon: Monitor,
    pricing: "both",
    templates: null,
  },
  {
    id: "campaign",
    label: "Free campaign",
    description: "Promotional page with product showcases and lead capture.",
    icon: Megaphone,
    pricing: "paid",
    templates: null,
  },
];
