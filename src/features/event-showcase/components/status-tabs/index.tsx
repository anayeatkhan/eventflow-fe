import Link from "next/link";

import { cn } from "@/lib/utils";

import { StatusFilter } from "../../types";

interface Tab {
  key: StatusFilter;
  label: string;
  count: number;
}

interface StatusTabsProps {
  counts: Record<StatusFilter, number>;
  activeStatus: StatusFilter;
  search?: string;
}

export function StatusTabs({ counts, activeStatus, search }: StatusTabsProps) {
  const tabs: Tab[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "live", label: "Live", count: counts.live },
    { key: "draft", label: "Draft", count: counts.draft },
    { key: "pending", label: "Pending", count: counts.pending },
    // { key: "past", label: "Past", count: counts.past },
  ];

  function buildHref(status: StatusFilter) {
    const params = new URLSearchParams();
    if (status !== "all") params.set("status", status);
    if (search) params.set("search", search);
    const qs = params.toString();
    return qs ? `/admin/event-moderations?${qs}` : "/admin/event-moderations";
  }

  return (
    <div className="flex items-center gap-0.5">
      {tabs.map((tab) => {
        const isActive = tab.key === activeStatus;
        return (
          <Link
            key={tab.key}
            href={buildHref(tab.key)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-[12px] font-medium transition-all duration-150",
              isActive
                ? "bg-neutral-900 text-white shadow-sm"
                : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700",
            )}
          >
            {tab.label}
            {tab.count > 0 && (
              <span
                className={cn(
                  "inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold tabular-nums",
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-neutral-200 text-neutral-600",
                )}
              >
                {tab.count}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
