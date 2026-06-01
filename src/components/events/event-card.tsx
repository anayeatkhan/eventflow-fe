import { Heart, MapPin } from "lucide-react";
import Link from "next/link";

import { EventDisplayData } from "@/types/event-discovery";

// Utility to format "2026-08-23" and "19:30" to "SAT 23 AUG · 7:30 PM"
function formatDateTime(dateStr: string, timeStr: string) {
  const date = new Date(`${dateStr}T${timeStr}`);
  const formattedDate = date
    .toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
    })
    .toUpperCase();

  const formattedTime = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  return `${formattedDate} · ${formattedTime}`;
}

export function EventCard({ event }: { event: EventDisplayData }) {
  return (
    <Link href={`/event-discovery/${event.id}`}>
      <article className="group relative flex h-[400px] flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition-shadow hover:shadow-md cursor-pointer">
        {/* Top Banner (Mocking Image) */}
        <div
          className={`relative h-[60%] w-full bg-gradient-to-br ${event.colorTheme} p-4`}
        >
          <div className="flex items-start justify-between">
            <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-md uppercase">
              {event.eventType}
            </span>
            <button className="rounded-full bg-white/20 p-2 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black">
              <Heart className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex h-[40%] flex-col justify-between p-5">
          <div>
            <p className="text-xs font-semibold text-gray-500">
              {formatDateTime(event.startDate, event.startTime)}
            </p>
            <h3 className="mt-1 line-clamp-2 text-lg font-bold leading-tight text-gray-900 group-hover:text-black">
              {event.eventName}
            </h3>
            <div className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {event.location.mode === "venue"
                  ? event.location.address
                  : "Online Event"}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <p className="text-sm font-medium text-gray-900">
              {event.pricing === "free" ? "Free" : `from $${event.lowestPrice}`}
            </p>
            <p className="text-sm text-gray-500">
              {event.attendeesCount.toLocaleString()} going
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
}
