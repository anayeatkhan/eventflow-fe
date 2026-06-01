import { FileEdit, FilePlus, FileX } from "lucide-react";

import { cn } from "@/lib/utils";

import { RequestType, requestTypeLabel } from "../../types";

export function RequestTypeBadge({ type }: { type: RequestType }) {
  const cfg: Record<RequestType, { cls: string; icon: React.ReactNode }> = {
    creation: {
      cls: "bg-[oklch(0.75_0.17_85)] text-[oklch(0.22_0.06_85)] border-transparent",
      icon: <FilePlus className="h-3 w-3" />,
    },
    update: {
      cls: "bg-foreground text-background border-transparent",
      icon: <FileEdit className="h-3 w-3" />,
    },
    deletion: {
      cls: "bg-transparent text-foreground border border-border",
      icon: <FileX className="h-3 w-3" />,
    },
  };
  const { cls, icon } = cfg[type];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide",
        cls,
      )}
    >
      {icon}
      {requestTypeLabel[type]}
    </span>
  );
}
