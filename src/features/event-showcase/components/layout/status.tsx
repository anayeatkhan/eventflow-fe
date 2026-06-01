import { Download } from "lucide-react";

import { StatusFilter } from "../../types";
import { StatusTabs } from "../status-tabs";

interface EventsStatusBarProps {
  counts: Record<StatusFilter, number>;
  activeStatus: StatusFilter;
  search?: string;
}

export function EventsStatusBar({
  counts,
  activeStatus,
  search,
}: EventsStatusBarProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-neutral-100 px-6 py-3.5">
      <StatusTabs counts={counts} activeStatus={activeStatus} search={search} />

      <button className="inline-flex items-center gap-1.5 rounded-[6px] border border-neutral-200 bg-white px-3 py-1.5 text-[12px] font-medium text-neutral-600 shadow-sm transition-all hover:bg-neutral-50 active:scale-[0.97]">
        <Download className="h-3.5 w-3.5" />
        Export CSV
      </button>
    </div>
  );
}
