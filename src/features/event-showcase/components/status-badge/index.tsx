import { cn } from "@/lib/utils";

import { EventStatus } from "../../types";

const STATUS_CONFIG: Record<
  EventStatus,
  { label: string; cls: string; dot: string }
> = {
  live: {
    label: "LIVE",
    cls: "bg-[oklch(0.95_0.05_145)] text-[oklch(0.38_0.14_145)] border border-[oklch(0.88_0.07_145)]",
    dot: "bg-[oklch(0.58_0.20_145)] animate-pulse",
  },
  pending: {
    label: "PENDING",
    cls: "bg-[oklch(0.97_0.05_75)] text-[oklch(0.45_0.13_75)] border border-[oklch(0.90_0.08_75)]",
    dot: "bg-[oklch(0.72_0.18_75)] animate-pulse",
  },
  draft: {
    label: "DRAFT",
    cls: "bg-neutral-100 text-neutral-500 border border-neutral-200",
    dot: "bg-neutral-400",
  },
  // past: {
  //   label: "PAST",
  //   cls: "bg-neutral-100 text-neutral-400 border border-neutral-200",
  //   dot: "bg-neutral-300",
  // },
};

interface StatusBadgeProps {
  status: EventStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, cls, dot } = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest",
        cls,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", dot)} />
      {label}
    </span>
  );
}
