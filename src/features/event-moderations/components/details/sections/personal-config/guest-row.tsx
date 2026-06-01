import React from "react";

import { RSVP_STATUS_CONFIG } from "../../helpers";
import type { EventGuestDTO } from "../../../../types";
import { Avatar, Pill } from "../../ui-primitives";

interface Props {
  guest: EventGuestDTO;
}

export function GuestRow({ guest }: Props) {
  const cfg = RSVP_STATUS_CONFIG[guest.rsvp_status];
  const displayName = guest.name ?? guest.email ?? "Unknown";

  return (
    <div className="flex min-w-0 items-center gap-2 rounded-[3px] border border-neutral-200 px-2.5 py-1.5">
      <Avatar name={displayName} size="sm" />

      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] font-medium text-neutral-900">
          {guest.name ?? "—"}
        </p>
        {guest.email && (
          <p className="truncate text-[10px] text-neutral-600">{guest.email}</p>
        )}
      </div>

      <Pill
        className={`${cfg.bgColor} ${cfg.textColor} border ${cfg.bgColor.replace("bg-", "border-")}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${cfg.dotColor}`} />
        {cfg.label}
      </Pill>
    </div>
  );
}
