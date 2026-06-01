// ─── Guest Types ─────────────────────────────────────────────────────────────

export type RSVPStatus = "ATTENDING" | "MAYBE" | "PENDING" | "DECLINED";

export interface Guest {
  id: string;
  name: string;
  contact: string; // email or phone
  status: RSVPStatus;
  // addedAt: Date;
}

export interface GuestListMeta {
  total: number;
  confirmed: number;
}

// ─── Invitation Card Types ────────────────────────────────────────────────────

export type FontStyle = "Classic" | "Elegant" | "Bold" | "Minimal";

export type PaletteColor =
  | "amber"
  | "violet"
  | "emerald"
  | "crimson"
  | "obsidian";

export interface PaletteOption {
  id: PaletteColor;
  hex: string;
  label: string;
}

export interface CardContent {
  name: string;
  message: string;
  date: string;
  venue: string;
  rsvpUrl: string;
  classOf?: string;
}

export interface CardDesign {
  fontStyle: FontStyle;
  palette: PaletteColor;
}

// ─── Event Types ─────────────────────────────────────────────────────────────

export interface EventConfig {
  card: CardContent;
  design: CardDesign;
  guests: Guest[];
}

// ─── Component Prop Types ─────────────────────────────────────────────────────

export interface InvitationPreviewProps {
  content: CardContent;
  design: CardDesign;
  className?: string;
}

export interface AICardDesignerProps {
  onGenerate: () => void;
  isGenerating?: boolean;
}

export interface CardContentFormProps {
  value: CardContent;
  onChange: (updated: Partial<CardContent>) => void;
}

export interface FontStyleSelectorProps {
  value: FontStyle;
  onChange: (style: FontStyle) => void;
}

export interface PaletteSelectorProps {
  value: PaletteColor;
  onChange: (color: PaletteColor) => void;
}

export interface GuestListProps {
  guests: Guest[];
  meta: GuestListMeta;
  onAddGuest: (guest: Omit<Guest, "id" | "addedAt">) => void;
  onExportCSV: () => void;
  onStatusChange?: (id: string, status: RSVPStatus) => void;
}

export interface GuestRowProps {
  guest: Guest;
  onStatusChange?: (id: string, status: RSVPStatus) => void;
}

export interface StatusBadgeProps {
  status: RSVPStatus;
}

export interface AddGuestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (guest: Omit<Guest, "id" | "addedAt">) => void;
}
