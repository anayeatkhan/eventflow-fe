import type { StatusBadgeProps } from "./types";
import { RSVP_STATUS_STYLES } from "./utils";

const STATUS_DOT: Record<string, string> = {
  ATTENDING: "#16a34a",
  MAYBE: "#d97706",
  PENDING: "#9ca3af",
  DECLINED: "#dc2626",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { bg, text, label } = RSVP_STATUS_STYLES[status];

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 rounded-full px-2.5 py-1
        text-[10px] font-semibold tracking-[0.08em]
        ring-1 ring-inset
        ${bg} ${text}
      `}
      style={{
        // ringColor: `${STATUS_DOT[status]}22`,
        boxShadow: `inset 0 0 0 1px ${STATUS_DOT[status]}22`,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: STATUS_DOT[status] }}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
