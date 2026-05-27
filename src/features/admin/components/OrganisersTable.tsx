"use client";

import type { Organiser } from "../data/mock-organisers";

interface Props {
  organisers: Organiser[];
}

function TierBadge({ tier }: { tier: Organiser["tier"] }) {
  const styles = {
    PRO: "bg-amber-400 text-black",
    STUDIO: "bg-black text-white",
    STARTER: "bg-neutral-100 text-neutral-700",
  };
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${styles[tier]}`}
    >
      {tier}
    </span>
  );
}

function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

function formatGmv(k: number): string {
  return `$${k}k`;
}

export default function OrganisersTable({ organisers }: Props) {
  return (
    <div className="flex-1 overflow-auto px-8 py-6">
      {/* Section title block */}
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="mb-1 text-[11px] font-bold tracking-[0.15em] text-neutral-400 uppercase">
            MANAGED ORGANISERS · {organisers.length.toLocaleString()} TOTAL
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
            Organisers
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-lg border border-neutral-200 px-3.5 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50">
            ↕ Filters
          </button>
          <button className="rounded-lg border border-neutral-200 px-3.5 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50">
            ↓ Export
          </button>
        </div>
      </div>

      {/* Table card */}
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-neutral-100">
              <th className="px-5 py-3.5 text-left text-[11px] font-bold tracking-[0.12em] text-neutral-400 uppercase">
                Organiser
              </th>
              <th className="px-5 py-3.5 text-left text-[11px] font-bold tracking-[0.12em] text-neutral-400 uppercase">
                Tier
              </th>
              <th className="px-5 py-3.5 text-right text-[11px] font-bold tracking-[0.12em] text-neutral-400 uppercase">
                Events
              </th>
              <th className="px-5 py-3.5 text-right text-[11px] font-bold tracking-[0.12em] text-neutral-400 uppercase">
                Attendees
              </th>
              <th className="px-5 py-3.5 text-right text-[11px] font-bold tracking-[0.12em] text-neutral-400 uppercase">
                GMV
              </th>
              <th className="px-5 py-3.5 text-center text-[11px] font-bold tracking-[0.12em] text-neutral-400 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {organisers.map((org) => (
              <tr
                key={org.id}
                className="border-b border-neutral-100 last:border-b-0 transition-colors hover:bg-neutral-50/80"
              >
                {/* Organiser column */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-neutral-900 text-sm font-bold text-white">
                      {org.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-neutral-900">
                        {org.name}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {org.city}, {org.state} · since {org.sinceMonth}{" "}
                        {org.sinceYear}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Tier column */}
                <td className="px-5 py-4">
                  <TierBadge tier={org.tier} />
                </td>

                {/* Events column */}
                <td className="px-5 py-4 text-right text-sm font-semibold tabular-nums text-neutral-900">
                  {org.events}
                </td>

                {/* Attendees column */}
                <td className="px-5 py-4 text-right text-sm font-semibold tabular-nums text-neutral-900">
                  {formatNumber(org.attendees)}
                </td>

                {/* GMV column */}
                <td className="px-5 py-4 text-right text-sm font-semibold tabular-nums text-neutral-900">
                  {formatGmv(org.gmv)}
                </td>

                {/* Actions column - Approve / Reject per user request */}
                <td className="px-5 py-4">
                  <div className="flex items-center justify-center gap-1.5">
                    <button className="rounded-md border border-green-200 px-3 py-1 text-[11px] font-semibold text-green-700 transition-colors hover:bg-green-50">
                      Approve
                    </button>
                    <button className="rounded-md border border-red-200 px-3 py-1 text-[11px] font-semibold text-red-600 transition-colors hover:bg-red-50">
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
