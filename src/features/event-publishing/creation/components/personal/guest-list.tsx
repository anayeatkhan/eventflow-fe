"use client";

import { useState } from "react";

import { AddGuestModal } from "./add-guest-modal";
import { GuestRow } from "./guest-row";
import type { GuestListProps } from "./types";
import { deriveGuestMeta } from "./utils";

export function GuestList({
  guests,
  onAddGuest,
  onExportCSV,
  onStatusChange,
}: GuestListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { total, confirmed } = deriveGuestMeta(guests);

  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_1px_4px_rgba(0,0,0,0.04),0_4px_16px_rgba(0,0,0,0.04)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/60 px-5 py-3.5">
          <div>
            <h3 className="text-[13px] font-semibold text-gray-900 tracking-[-0.01em]">
              Guest list
            </h3>
            <p className="text-[11px] text-gray-400 mt-0.5 tabular-nums">
              {total} guests · {confirmed} confirmed
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExportCSV}
              aria-label="Export guest list as CSV"
              className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-gray-500 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-all hover:border-gray-300 hover:text-gray-700 hover:shadow-[0_1px_4px_rgba(0,0,0,0.08)] active:scale-[.98]"
            >
              <ExportIcon />
              Export
            </button>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 rounded-lg bg-gray-900 px-3 py-1.5 text-[11px] font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.15)] transition-all hover:bg-gray-700 hover:shadow-[0_2px_8px_rgba(0,0,0,0.2)] active:scale-[.98]"
            >
              <PlusIcon />
              Add guest
            </button>
          </div>
        </div>

        {/* Guest rows */}
        <div className="px-5">
          {guests.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-[13px] font-medium text-gray-400">
                No guests yet
              </p>
              <p className="text-[11px] text-gray-300 mt-1">
                Add your first guest above
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {guests.map((guest) => (
                <GuestRow
                  key={guest.id}
                  guest={guest}
                  onStatusChange={onStatusChange}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <AddGuestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={onAddGuest}
      />
    </>
  );
}

function ExportIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 8.5v1a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5v-1M6 1v6.5M3.5 4 6 1.5 8.5 4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 1.5v9M1.5 6h9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
