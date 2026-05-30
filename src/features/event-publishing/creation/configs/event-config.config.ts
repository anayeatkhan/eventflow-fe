import { EventTypeId } from "../components/event-type-selector";
import { FormConfig } from "../components/form-engine/types/form.types";

// ─── TECH CONFIG ──────────────────────────────────────────────────────────────
const techConfig = [
  {
    fields: [
      {
        name: "config_tech.hasTracks",
        type: "toggle",
        label: "Enable tracks",
        description:
          "Split your schedule into parallel tracks (e.g. Main Stage, Workshop A).",
      },
      {
        name: "config_tech.allowSpeakerSubmissions",
        type: "toggle",
        label: "Open speaker submissions",
        description:
          "Let speakers submit talk proposals directly from the event page.",
      },
    ],
  },
] as const satisfies FormConfig;

// ─── PERSONAL CONFIG ──────────────────────────────────────────────────────────
const personalConfig = [
  {
    fields: [
      {
        name: "config_personal.cardNames",
        type: "text-input",
        label: "Names on card",
        placeholder: "e.g. Sarah & James",
        required: true,
      },
      {
        name: "config_personal.cardMessage",
        type: "text-input",
        label: "Card message",
        placeholder: "A short note for your guests.",
      },
    ],
  },
  {
    fields: [
      {
        name: "config_personal.cardFontStyle",
        type: "select",
        label: "Font style",
        options: [
          { value: "classic", label: "Classic" },
          { value: "elegant", label: "Elegant" },
          { value: "bold", label: "Bold" },
          { value: "minimal", label: "Minimal" },
          { value: "playful", label: "Playful" },
        ],
      },
      {
        name: "config_personal.cardPalette",
        type: "text-input",
        label: "Card palette (hex)",
        placeholder: "#1a1a2e",
      },
    ],
  },
  {
    fields: [
      {
        name: "config_personal.moodboardUrl",
        type: "text-input",
        label: "Layout inspiration link",
        placeholder: "https://pinterest.com/…",
      },
    ],
  },
] as const satisfies FormConfig;

// ─── CAMPAIGN CONFIG ──────────────────────────────────────────────────────────
const campaignConfig = [
  {
    fields: [
      {
        name: "config_campaign.campaignGoal",
        type: "select",
        label: "Campaign goal",
        options: [
          { value: "brand_awareness", label: "Brand awareness" },
          { value: "product_launch", label: "Product launch" },
          { value: "community_growth", label: "Community growth" },
        ],
      },
    ],
  },
  {
    fields: [
      {
        name: "config_campaign.captureFields",
        type: "checkbox-group",
        label: "Lead capture fields",
        options: [
          { value: "name", label: "Name" },
          { value: "email", label: "Email" },
          { value: "phone", label: "Phone" },
          { value: "company", label: "Company" },
        ],
      },
      {
        name: "config_campaign.allowSocialSharing",
        type: "toggle",
        label: "Enable social sharing",
        description: "Add share buttons to the event registration page.",
      },
    ],
  },
  {
    fields: [
      {
        name: "config_campaign.trackingPixelMeta",
        type: "text-input",
        label: "Meta Pixel ID",
        placeholder: "123456789012345",
      },
      {
        name: "config_campaign.trackingPixelGoogle",
        type: "text-input",
        label: "Google Tag ID",
        placeholder: "G-XXXXXXXXXX",
      },
    ],
  },
] as const satisfies FormConfig;

// ─── CONFIG REGISTRY ──────────────────────────────────────────────────────────
// This is the extensibility seam. Adding a new event type = add one entry here.
// The type constraint ensures every registered EventTypeId has a FormConfig.

type ConfigRegistry = Record<EventTypeId, FormConfig>;

const CONFIG_REGISTRY = {
  personal: personalConfig,
  tech: techConfig,
  campaign: campaignConfig,
} as const satisfies ConfigRegistry;

// ─── PUBLIC DISPATCHER ────────────────────────────────────────────────────────
export function getStep02Config(eventType: EventTypeId): FormConfig {
  return CONFIG_REGISTRY[eventType];
}
