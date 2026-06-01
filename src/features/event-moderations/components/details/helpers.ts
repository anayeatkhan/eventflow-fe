import type {
  CampaignGoal,
  FontStyle,
  PaymentMethodsDTO,
  PromoCodeStatus,
  RefundPolicy,
  RsvpStatus,
  SessionStage,
  TicketTierDTO,
} from "../../types";

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateOnly(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatCurrency(value: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function calculateTotalRevenue(tiers: TicketTierDTO[]): number {
  return tiers.reduce((sum, tier) => sum + tier.quantity_sold * tier.price, 0);
}

export function calculateSalesPercentage(sold: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((sold / total) * 100));
}

export function getProgressBarColor(
  percentage: number,
): "brand" | "success" | "warning" | "neutral" {
  if (percentage >= 90) return "warning";
  if (percentage >= 60) return "success";
  return "neutral";
}

export const PROMO_STATUS_STYLES: Record<PromoCodeStatus, string> = {
  active:
    "bg-[oklch(0.95_0.04_145)] text-[oklch(0.4_0.12_145)] border-blue-200",
  paused:
    "bg-[oklch(0.97_0.04_85)] text-[oklch(0.45_0.12_85)] border-amber-200",
  expired: "bg-muted text-muted-foreground border-muted-foreground/20",
};

export type PaymentMethodKey = keyof PaymentMethodsDTO;

export const PAYMENT_METHOD_OPTIONS: Array<{
  key: PaymentMethodKey;
  label: string;
}> = [
  { key: "cards_stripe_enabled", label: "Stripe cards" },
  { key: "cash_at_door_enabled", label: "Cash at door" },
];

export const REFUND_POLICY_DETAILS: Record<
  RefundPolicy,
  { label: string; description: string }
> = {
  flexible: {
    label: "Flexible",
    description: "Full refund up to 24h before the event.",
  },
  standard: {
    label: "Standard",
    description: "50% refund up to 7 days before the event.",
  },
  strict: {
    label: "Strict",
    description: "No refunds after purchase.",
  },
};

export const RSVP_STATUS_CONFIG: Record<
  RsvpStatus,
  {
    label: string;
    bgColor: string;
    textColor: string;
    dotColor: string;
  }
> = {
  attending: {
    label: "Attending",
    bgColor: "bg-[oklch(0.95_0.04_145)]",
    textColor: "text-[oklch(0.40_0.12_145)]",
    dotColor: "bg-[oklch(0.62_0.17_145)]",
  },
  maybe: {
    label: "Maybe",
    bgColor: "bg-[oklch(0.97_0.04_85)]",
    textColor: "text-[oklch(0.45_0.12_85)]",
    dotColor: "bg-[oklch(0.75_0.17_85)]",
  },
  pending: {
    label: "Pending",
    bgColor: "bg-muted",
    textColor: "text-muted-foreground",
    dotColor: "bg-muted-foreground/40",
  },
  declined: {
    label: "Declined",
    bgColor: "bg-[oklch(0.96_0.04_27)]",
    textColor: "text-[oklch(0.45_0.12_27)]",
    dotColor: "bg-[oklch(0.58_0.245_27)]",
  },
};

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function avatarHue(name: string): number {
  return Array.from(name).reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 0);
}

export const CAMPAIGN_GOAL_LABELS: Record<CampaignGoal, string> = {
  brand_awareness: "Brand Awareness",
  product_launch: "Product Launch",
  community_growth: "Community Growth",
};

export type CampaignCaptureFieldKey =
  | "capture_name"
  | "capture_email"
  | "capture_phone"
  | "capture_company";

export type CampaignCaptureRequiredKey =
  | "capture_name_required"
  | "capture_email_required"
  | "capture_phone_required"
  | "capture_company_required";

export type CampaignCaptureField = {
  key: CampaignCaptureFieldKey;
  requiredKey: CampaignCaptureRequiredKey;
  label: string;
};

export const CAMPAIGN_CAPTURE_FIELDS: CampaignCaptureField[] = [
  { key: "capture_name", requiredKey: "capture_name_required", label: "Name" },
  {
    key: "capture_email",
    requiredKey: "capture_email_required",
    label: "Email",
  },
  {
    key: "capture_phone",
    requiredKey: "capture_phone_required",
    label: "Phone",
  },
  {
    key: "capture_company",
    requiredKey: "capture_company_required",
    label: "Company",
  },
];

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);
}

export const rsvpCfg: Record<RsvpStatus, { cls: string; dot: string }> = {
  attending: {
    cls: "bg-[oklch(0.95_0.04_145)] text-[oklch(0.40_0.12_145)]",
    dot: "bg-[oklch(0.62_0.17_145)]",
  },
  maybe: {
    cls: "bg-[oklch(0.97_0.04_85)] text-[oklch(0.45_0.12_85)]",
    dot: "bg-[oklch(0.75_0.17_85)]",
  },
  pending: {
    cls: "bg-muted text-muted-foreground",
    dot: "bg-muted-foreground/40",
  },
  declined: {
    cls: "bg-[oklch(0.96_0.04_27)] text-[oklch(0.45_0.12_27)]",
    dot: "bg-[oklch(0.58_0.245_27)]",
  },
};

export const stageLabel: Record<SessionStage, string> = {
  main_stage: "Main Stage",
  workshop_a: "Workshop A",
  workshop_b: "Workshop B",
  custom: "Custom",
};

export const promoStatusCls: Record<PromoCodeStatus, string> = {
  active: "bg-[oklch(0.95_0.04_145)] text-[oklch(0.40_0.12_145)]",
  paused: "bg-[oklch(0.97_0.04_85)] text-[oklch(0.45_0.12_85)]",
  expired: "bg-muted text-muted-foreground",
};

export const refundLabel: Record<
  RefundPolicy,
  { label: string; desc: string }
> = {
  flexible: {
    label: "Flexible",
    desc: "Full refund up to 24h before the event.",
  },
  standard: {
    label: "Standard",
    desc: "50% refund up to 7 days before the event.",
  },
  strict: { label: "Strict", desc: "No refunds after purchase." },
};

export const fontStyleLabel: Record<FontStyle, string> = {
  classic: "Classic",
  elegant: "Elegant",
  bold: "Bold",
  minimal: "Minimal",
  playful: "Playful",
};
