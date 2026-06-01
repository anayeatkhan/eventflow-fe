"use client";

import { SlidersHorizontal } from "lucide-react";

import { FilterDropdown } from "@/components/common/filter-dropdown";
import { SearchInput } from "@/components/common/search-input";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

import { useModerationFilters } from "../../hooks/use-moderation-filters";
import {
  DATE_PRESETS,
  EVENT_TYPE_OPTIONS,
  formatDateToString,
  parseDateString,
} from "../../utils/date-helpers";
import { ActiveFilterBadges } from "./active-filter-badges"; // Extracted badge list component
import { ProposalTypeTabs } from "./proposal-type-tabs";

interface ModerationFiltersProps {
  tabCounts: { all: number; create: number; update: number; delete: number };
}

export function EventModerationFilters({ tabCounts }: ModerationFiltersProps) {
  const {
    activeFilters,
    searchParams,
    setFilter,
    clearAllFilters,
    hasActiveFilters,
    isPending,
  } = useModerationFilters();

  return (
    <section
      className={cn(
        "rounded-[6px] border border-border bg-white shadow-sm",
        isPending && "opacity-60",
      )}
    >
      {/* Upper Navigation Section */}
      <div className="flex flex-col gap-3 border-b border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <ProposalTypeTabs
          active={activeFilters.proposalType}
          counts={tabCounts}
          onChange={(val) => setFilter("proposalType", val)}
        />
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground/70">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Refine Results
        </div>
      </div>

      {/* Inputs Layout Grid */}
      <div className="grid gap-3 p-4 sm:grid-cols-2 md:grid-cols-4">
        {/* Category Selection Filter */}
        <FilterDropdown
          label={
            EVENT_TYPE_OPTIONS.find((o) => o.value === activeFilters.eventType)
              ?.label ?? "All Categories"
          }
          hasValue={Boolean(activeFilters.eventType)}
          onClear={() => setFilter("eventType", "")}
        >
          <div className="py-1">
            {EVENT_TYPE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFilter("eventType", opt.value)}
                className={cn(
                  "w-full px-3 py-2 text-left text-[11px] font-medium transition-colors hover:bg-muted",
                  activeFilters.eventType === opt.value && "bg-muted font-bold",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </FilterDropdown>

        {/* Submission/Requested Date Filter */}
        <FilterDropdown
          label={
            activeFilters.requestDate
              ? `Requested: ${activeFilters.requestDate}`
              : "Submission Date"
          }
          hasValue={Boolean(activeFilters.requestDate)}
          onClear={() => setFilter("requestDate", "")}
        >
          <div className="p-2 space-y-2">
            <div className="flex gap-1.5 flex-wrap">
              {DATE_PRESETS.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setFilter("requestDate", p.value)}
                  className="rounded border border-border bg-white px-2 py-1 text-[10px] font-semibold hover:border-foreground/40"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <Calendar
              mode="single"
              selected={parseDateString(activeFilters.requestDate)}
              onSelect={(date) =>
                date && setFilter("requestDate", formatDateToString(date))
              }
              className="border border-border rounded"
            />
          </div>
        </FilterDropdown>

        {/* Live Event Target Date Filter */}
        <FilterDropdown
          label={
            activeFilters.eventDate
              ? `Event: ${activeFilters.eventDate}`
              : "Target Event Date"
          }
          hasValue={Boolean(activeFilters.eventDate)}
          onClear={() => setFilter("eventDate", "")}
        >
          <div className="p-2">
            <Calendar
              mode="single"
              selected={parseDateString(activeFilters.eventDate)}
              onSelect={(date) =>
                date && setFilter("eventDate", formatDateToString(date))
              }
              className="border border-border rounded"
            />
          </div>
        </FilterDropdown>

        <SearchInput
          value={activeFilters.search}
          onChange={(val) => setFilter("search", val)}
          placeholder="Search items or groups..."
        />
      </div>

      {/* Footer Active Cleanup Region */}
      {hasActiveFilters && (
        <div className="flex items-center justify-between border-t border-border px-4 py-3 bg-muted/20">
          <ActiveFilterBadges
            params={searchParams}
            onRemove={(key) => setFilter(key, "")}
          />
          <button
            type="button"
            onClick={clearAllFilters}
            className="rounded-[4px] border border-border bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground hover:bg-muted"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
