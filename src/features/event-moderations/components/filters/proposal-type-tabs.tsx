// src/features/event-curation/components/proposal-type-tabs.tsx
"use client";

import { cn } from "@/lib/utils";

interface TabCounts {
  all: number;
  create: number;
  update: number;
  delete: number;
}

interface ProposalTypeTabsProps {
  active: string;
  counts: TabCounts;
  onChange: (value: string) => void;
}

export function ProposalTypeTabs({
  active,
  counts,
  onChange,
}: ProposalTypeTabsProps) {
  // Map internal values to display names and counter values
  const tabs = [
    { value: "", label: "All Requests", count: counts.all },
    { value: "create", label: "Creations", count: counts.create },
    { value: "update", label: "Modifications", count: counts.update },
    { value: "delete", label: "Deletions", count: counts.delete },
  ];

  // Fallback to "All Requests" tab if active parameter is unexpected
  const normalizedActive = tabs.some((t) => t.value === active) ? active : "";

  return (
    <nav
      className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0"
      aria-label="Proposal type filters"
    >
      {tabs.map((tab) => {
        const isActive = normalizedActive === tab.value;
        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => onChange(tab.value)}
            className={cn(
              "flex items-center gap-2 rounded-[4px] px-3 py-1.5 text-[11px] font-semibold transition-all whitespace-nowrap",
              isActive
                ? "bg-foreground text-background shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <span>{tab.label}</span>
            <span
              className={cn(
                "rounded-[3px] px-1.5 py-0.5 text-[9px] font-bold tracking-normal transition-colors",
                isActive
                  ? "bg-background/20 text-background"
                  : "bg-muted text-muted-foreground group-hover:bg-muted-foreground/10",
              )}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
