import type {
  Guest,
  GuestListMeta,
  PaletteColor,
  PaletteOption,
  RSVPStatus,
} from "./types";

// ─── Palette Config ───────────────────────────────────────────────────────────

export const PALETTE_OPTIONS: PaletteOption[] = [
  { id: "amber", hex: "#F5A623", label: "Amber" },
  { id: "violet", hex: "#7B5EA7", label: "Violet" },
  { id: "emerald", hex: "#1E6E3E", label: "Emerald" },
  { id: "crimson", hex: "#B22222", label: "Crimson" },
  { id: "obsidian", hex: "#1A1A1A", label: "Obsidian" },
];

export const PALETTE_HEX_MAP: Record<PaletteColor, string> = Object.fromEntries(
  PALETTE_OPTIONS.map(({ id, hex }) => [id, hex]),
) as Record<PaletteColor, string>;

// ─── RSVP Status Config ───────────────────────────────────────────────────────

export const RSVP_STATUS_STYLES: Record<
  RSVPStatus,
  { bg: string; text: string; label: string }
> = {
  ATTENDING: { bg: "bg-green-50", text: "text-green-700", label: "ATTENDING" },
  MAYBE: { bg: "bg-amber-50", text: "text-amber-600", label: "MAYBE" },
  PENDING: { bg: "bg-gray-100", text: "text-gray-500", label: "PENDING" },
  DECLINED: { bg: "bg-red-50", text: "text-red-600", label: "DECLINED" },
};

// ─── Guest Utilities ──────────────────────────────────────────────────────────

export function deriveGuestMeta(guests: Guest[]): GuestListMeta {
  return {
    total: guests.length,
    confirmed: guests.filter((g) => g.status === "ATTENDING").length,
  };
}

export function generateGuestId(): string {
  return `guest_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

// ─── CSV Export ───────────────────────────────────────────────────────────────

const CSV_HEADERS = ["Name", "Contact", "Status", "Added At"] as const;

function escapeCsvCell(value: string): string {
  if (/[",\n\r]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export function guestsToCSV(guests: Guest[]): string {
  const rows = guests.map((g) =>
    [g.name, g.contact, g.status].map(escapeCsvCell).join(","),
  );
  return [CSV_HEADERS.join(","), ...rows].join("\n");
}

export function downloadCSV(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
