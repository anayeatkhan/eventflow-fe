export const EVENT_TYPE_OPTIONS = [
  { value: "conference", label: "Conferences" },
  { value: "webinar", label: "Webinars & Seminars" },
  { value: "networking", label: "Networking Events" },
  { value: "workshop", label: "Workshops & Training" },
];

export const DATE_PRESETS = [
  { value: "today", label: "Today" },
  { value: "this-week", label: "This Week" },
  { value: "this-month", label: "This Month" },
];

/**
 * Converts a Date object into an ISO-standard YYYY-MM-DD string format
 * safe for URL query parameters.
 */
export function formatDateToString(date: Date): string {
  if (!(date instanceof Date) || isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/**
 * Parses a YYYY-MM-DD URL parameter string back into a valid JavaScript Date object
 * for UI components like calendars. Returns undefined for invalid strings or presets.
 */
export function parseDateString(
  dateString: string | null | undefined,
): Date | undefined {
  if (!dateString) return undefined;

  // Guard against keywords/presets matching standard date parsing
  if (["today", "this-week", "this-month"].includes(dateString)) {
    return undefined;
  }

  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return undefined;

  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return isNaN(date.getTime()) ? undefined : date;
}

/** Format number with localization: "1,234" */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat("en-US").format(num);
};

/** Locale-aware date-only formatter: "Jan 15, 2025" */
const dateOnlyFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
});

export const formatDateOnly = (isoString: string): string => {
  try {
    return dateOnlyFormatter.format(new Date(isoString));
  } catch {
    return isoString;
  }
};
