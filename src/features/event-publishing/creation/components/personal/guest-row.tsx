import { StatusBadge } from "./status-badge";
import type { GuestRowProps, RSVPStatus } from "./types";

const STATUS_CYCLE: RSVPStatus[] = [
  "ATTENDING",
  "MAYBE",
  "PENDING",
  "DECLINED",
];

function nextStatus(current: RSVPStatus): RSVPStatus {
  return STATUS_CYCLE[
    (STATUS_CYCLE.indexOf(current) + 1) % STATUS_CYCLE.length
  ];
}

export function GuestRow({ guest, onStatusChange }: GuestRowProps) {
  return (
    <div className="group flex items-center justify-between py-3.5 transition-colors hover:bg-gray-50/60 -mx-5 px-5 first:rounded-t-xl last:rounded-b-xl">
      <div className="flex items-center gap-3 min-w-0">
        {/* Monogram avatar */}
        <div className="h-7 w-7 flex-shrink-0 rounded-full bg-gray-100 flex items-center justify-center">
          <span className="text-[10px] font-semibold text-gray-500 tracking-wide">
            {guest.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-gray-900 truncate leading-tight">
            {guest.name}
          </p>
          <p className="text-[11px] text-gray-400 truncate mt-0.5 leading-tight">
            {guest.contact}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onStatusChange?.(guest.id, nextStatus(guest.status))}
        title="Click to cycle status"
        className="ml-4 flex-shrink-0 opacity-90 transition-opacity hover:opacity-100"
        aria-label={`Status: ${guest.status}. Click to change.`}
      >
        <StatusBadge status={guest.status} />
      </button>
    </div>
  );
}
