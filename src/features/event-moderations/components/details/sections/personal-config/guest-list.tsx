import { UsersIcon } from "lucide-react";

import type { EventGuestDTO, RsvpStatus } from "../../../../types";
import { formatNumber, RSVP_STATUS_CONFIG } from "../../helpers";
import { GuestRow } from "./guest-row";

interface Props {
  guests: EventGuestDTO[];
}

const RSVP_STATUSES: RsvpStatus[] = [
  "attending",
  "maybe",
  "pending",
  "declined",
];

export function GuestList({ guests }: Props) {
  const statusCounts: Array<{
    status: RsvpStatus;
    count: number;
    cfg: (typeof RSVP_STATUS_CONFIG)[RsvpStatus];
  }> = RSVP_STATUSES.map((status) => ({
    status,
    count: guests.filter((g) => g.rsvp_status === status).length,
    cfg: RSVP_STATUS_CONFIG[status],
  }));

  return (
    <div className="mt-4 border-t border-neutral-200 pt-4">
      <p className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
        <UsersIcon className="h-3 w-3" />
        Guest List ({formatNumber(guests.length)})
      </p>

      <div className="mb-3 grid grid-cols-4 gap-1.5">
        {statusCounts.map(({ status, count, cfg }) => (
          <div
            key={status}
            className={`rounded-[3px] border border-current p-2 text-center ${cfg.bgColor}`}
          >
            <p className="tabular-nums text-base font-bold">
              {formatNumber(count)}
            </p>
            <p className="text-[10px] capitalize">{cfg.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-1">
        {guests.map((guest) => (
          <GuestRow key={guest.id} guest={guest} />
        ))}
      </div>
    </div>
  );
}
