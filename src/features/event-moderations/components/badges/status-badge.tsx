import { cn } from "@/lib/utils";

import { RequestStatus } from "../data";

export function StatusBadge({ status }: { status: RequestStatus }) {
  const cfg: Record<
    RequestStatus,
    { cls: string; dot: string; label: string }
  > = {
    pending: {
      cls: "bg-[oklch(0.97_0.04_85)] text-[oklch(0.45_0.12_85)]",
      dot: "bg-[oklch(0.75_0.17_85)] animate-pulse",
      label: "PENDING",
    },
    approved: {
      cls: "bg-[oklch(0.95_0.04_145)] text-[oklch(0.40_0.12_145)]",
      dot: "bg-[oklch(0.62_0.17_145)]",
      label: "APPROVED",
    },
    rejected: {
      cls: "bg-[oklch(0.96_0.04_27)] text-[oklch(0.45_0.12_27)]",
      dot: "bg-[oklch(0.58_0.245_27)]",
      label: "REJECTED",
    },
  };
  const { cls, dot, label } = cfg[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest",
        cls,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dot)} />
      {label}
    </span>
  );
}
