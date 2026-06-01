import { Event } from "../../types";
import { RevenueCell } from "../revenue";
import { ActionsCell } from "../row-actions";
import { SoldBar } from "../sold-bar";
import { StatusBadge } from "../status-badge";

interface EventRowProps {
  event: Event;
}

export function EventRow({ event }: EventRowProps) {
  return (
    <tr className="group border-b border-neutral-100 transition-colors hover:bg-neutral-50/60">
      {/* Event name + meta */}
      <td className="py-4 pl-6 pr-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-[13px] font-semibold text-neutral-900 group-hover:text-neutral-700">
            {event.name}
          </span>

          <span className="text-[11px] text-neutral-400">
            {event.date} · {event.time} · {event.venue}
          </span>
        </div>
      </td>

      {/* Status */}
      <td className="py-4 px-4">
        <StatusBadge status={event.status} />
      </td>

      {/* Sold */}
      <td className="py-4 px-4">
        <SoldBar sold={event.soldCount} capacity={event.capacity} />
      </td>

      {/* Revenue */}
      <td className="py-4 pl-4 pr-6 w-50">
        <RevenueCell event={event} />
      </td>

      {/* Actions */}
      <td className="py-4 pl-4 pr-6">
        <ActionsCell event={event} />
      </td>
    </tr>
  );
}
