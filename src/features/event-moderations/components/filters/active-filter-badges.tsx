import { format } from "date-fns";
import { X } from "lucide-react";

const EVENT_TYPE_OPTIONS = [
  { value: "", label: "All categories" },
  { value: "personal", label: "Personal" },
  { value: "tech_conference", label: "Tech Conference" },
  { value: "free_campaign", label: "Free Campaign" },
] as const;

function fromParam(s: string | null): Date | undefined {
  if (!s) return undefined;
  const d = new Date(s + "T00:00:00");
  return isNaN(d.getTime()) ? undefined : d;
}
const DATE_PRESETS = [
  { value: "today", label: "Today" },
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
  { value: "quarter", label: "This quarter" },
] as const;

function dateDisplayLabel(value: string, fallback: string): string {
  const preset = DATE_PRESETS.find((p) => p.value === value);
  if (preset) return preset.label;
  const d = fromParam(value);
  return d ? format(d, "MMM d, yyyy") : fallback;
}

const BADGE_LABEL: Record<string, (v: string) => string> = {
  search: (v) => `"${v}"`,
  eventType: (v) => EVENT_TYPE_OPTIONS.find((o) => o.value === v)?.label ?? v,
  requestDate: (v) => dateDisplayLabel(v, v),
  eventDate: (v) => dateDisplayLabel(v, v),
};

const BADGE_PREFIX: Record<string, string> = {
  search: "Search",
  eventType: "Category",
  requestDate: "Requested",
  eventDate: "Event date",
};

export function ActiveFilterBadges({
  params,
  onRemove,
}: {
  params: URLSearchParams;
  onRemove: (key: string) => void;
}) {
  const badges = Array.from(params.entries()).filter(
    ([k]) => k !== "requestType" && k in BADGE_LABEL,
  );
  if (badges.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground/50">
        Filters:
      </span>
      {badges.map(([key, value]) => (
        <button
          key={key}
          type="button"
          onClick={() => onRemove(key)}
          className="flex items-center gap-2 rounded-full border border-border/80 bg-muted/40 px-3 py-1 text-[10px] font-semibold text-foreground transition-colors hover:bg-muted/60"
        >
          <span className="text-muted-foreground/70">{BADGE_PREFIX[key]}:</span>
          <span>{BADGE_LABEL[key]?.(value) ?? value}</span>
          <X className="h-3 w-3 text-muted-foreground/70" />
        </button>
      ))}
    </div>
  );
}
