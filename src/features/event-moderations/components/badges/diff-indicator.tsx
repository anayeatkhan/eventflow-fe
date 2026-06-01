import { RefreshCw } from "lucide-react";

import type { FieldChange } from "../../types";

export function DiffIndicator({ changes }: { changes: FieldChange[] }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-[2px] bg-[oklch(0.93_0.032_250)] px-2 py-0.5 text-[11px] font-semibold text-[oklch(0.39_0.163_250)]">
      <RefreshCw className="h-2.5 w-2.5" />
      {changes.length} field{changes.length !== 1 ? "s" : ""}
    </span>
  );
}
