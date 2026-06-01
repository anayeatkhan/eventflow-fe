import { Plus } from "lucide-react";
import Link from "next/link";

import { getFilteredEvents, getStatusCounts } from "../../data/events";
import { StatusFilter } from "../../types";
import { EventTable } from "../event-table";
import { EventsStatusBar } from "./status";

interface EventsRootShowcaseProps {
  searchParams?: { status?: string; search?: string };
}

/**
 * EventsRootShowcase
 * ─────────────────────────────────────────
 * Self-contained server component for the full Events page.
 * Drop it anywhere — pass searchParams from the nearest page.tsx.
 *
 * Usage:
 *   <EventsRootShowcase searchParams={await searchParams} />
 */
export function EventsRootShowcase({
  searchParams = {},
}: EventsRootShowcaseProps) {
  const activeStatus = (searchParams.status as StatusFilter) || "all";
  const searchQuery = searchParams.search || "";

  // Data fetching — replace with real DB calls
  const events = getFilteredEvents(activeStatus, searchQuery);
  const raw = getStatusCounts();

  const counts: Record<StatusFilter, number> = {
    all: raw.all,
    live: raw.live,
    draft: raw.draft,
    pending: raw.pending,
    // past: raw.past,
  };

  return (
    <div className="min-h-screen bg-[#f3f2ed] font-[family-name:var(--font-geist-sans)]">
      {/* ── Header ─────────────────────────────── */}
      {/* <EventsHeader /> */}

      {/* ── Main content ───────────────────────── */}
      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* Page title row */}
        <div className="mb-7 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-400">
              Events · {counts.all} Total
            </p>
            <h1 className="text-[28px] font-bold tracking-tight text-neutral-900">
              All events
            </h1>
          </div>

          <button className="inline-flex items-center gap-2 rounded-[7px] bg-neutral-900 px-4 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-all hover:bg-neutral-700 active:scale-[0.98]">
            <Link
              href={"/create-event"}
              className="flex gap-2 items-center justify-center"
            >
              <Plus className="h-4 w-4" />
              Create event
            </Link>
          </button>
        </div>

        {/* Table card */}
        <div className="overflow-hidden rounded-[10px] border border-neutral-200 bg-white shadow-sm">
          {/* ── Status bar ─────────────────────── */}
          <EventsStatusBar
            counts={counts}
            activeStatus={activeStatus}
            search={searchQuery}
          />

          {/* ── Event table ────────────────────── */}
          <EventTable events={events} />
        </div>
      </main>
    </div>
  );
}
