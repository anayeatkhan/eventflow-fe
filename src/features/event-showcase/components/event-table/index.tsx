import { CalendarX } from "lucide-react";

import { Event } from "../../types";
import { EventRow } from "./event-row";

interface EventTableProps {
  events: Event[];
}

export function EventTable({ events }: EventTableProps) {
  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
        <CalendarX className="h-8 w-8 text-neutral-300" />
        <p className="text-[13px] font-semibold text-neutral-500">
          No events found
        </p>
        <p className="text-[12px] text-neutral-400">
          Try adjusting your filters or search query.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-neutral-150">
            <th className="py-3 pl-6 pr-4 text-left text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-400">
              Event
            </th>
            <th className="py-3 px-4 text-left text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-400">
              Status
            </th>
            <th className="py-3 px-4 text-left text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-400">
              Sold
            </th>
            <th className="py-3 pl-4 pr-6 text-left text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-400">
              Revenue
            </th>
            <th className="py-3 pl-4 pr-6 text-left text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-400">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <EventRow key={event.id} event={event} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
