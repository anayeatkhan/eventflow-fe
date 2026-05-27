import { Event } from "../../types";

interface RevenueActionCellProps {
  event: Event;
}

export function RevenueCell({ event }: RevenueActionCellProps) {
  return (
    <div className="flex items-center justify-between gap-3 w-full">
      {/* Revenue */}
      <span
        className={
          event.revenue > 0
            ? "text-[13px] font-semibold text-neutral-800 tabular-nums"
            : "text-[13px] text-neutral-400"
        }
      >
        {event.revenue > 0 ? `$${event.revenue.toLocaleString()}` : "$0"}
      </span>
    </div>
  );
}
