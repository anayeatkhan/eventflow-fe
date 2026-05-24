"use client";

import { Check, Eye, X } from "lucide-react";
import { useTransition } from "react";

import { approveRequest, rejectRequest } from "../../actions";

type RowActionsProps = {
  requestId: string;
  status: "pending" | "approved" | "rejected";
  // onViewToggle: () => void; // lifted up from parent if needed
};

export function EventModerationRowActions({
  requestId,
  status,
}: RowActionsProps) {
  const [isPending, startTransition] = useTransition();

  if (status !== "pending") {
    return (
      <div className="flex items-center gap-1">
        <button className="flex h-7 w-7 items-center justify-center rounded-[2px] bg-muted text-muted-foreground transition-colors duration-100 hover:bg-muted/80">
          <Eye className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <button
        disabled={isPending}
        onClick={() => startTransition(() => approveRequest(requestId))}
        title="Approve"
        className="flex h-7 w-7 items-center justify-center rounded-[2px] bg-[oklch(0.95_0.04_145)] text-[oklch(0.40_0.12_145)] transition-colors duration-100 hover:bg-[oklch(0.62_0.17_145)] hover:text-white disabled:opacity-40"
      >
        <Check className="h-3.5 w-3.5" />
      </button>
      <button
        disabled={isPending}
        onClick={() => startTransition(() => rejectRequest(requestId, ""))}
        title="Reject"
        className="flex h-7 w-7 items-center justify-center rounded-[2px] bg-[oklch(0.96_0.04_27)] text-[oklch(0.45_0.12_27)] transition-colors duration-100 hover:bg-[oklch(0.58_0.245_27)] hover:text-white disabled:opacity-40"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
