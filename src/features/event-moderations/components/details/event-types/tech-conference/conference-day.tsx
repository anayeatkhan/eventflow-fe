import { ChevronDownIcon } from "lucide-react";

import { ConferenceDayDTO } from "@/features/event-moderations/types";
import { formatDateOnly } from "@/features/event-moderations/utils/date-helpers";

import { SessionRow } from "./session-row";

interface ConferenceDayProps {
  day: ConferenceDayDTO;
  isOpen: boolean;
  onToggle: () => void;
}

export function ConferenceDay({ day, isOpen, onToggle }: ConferenceDayProps) {
  return (
    <div className="overflow-hidden rounded-[3px] border border-neutral-200">
      {/* Header button */}
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between bg-neutral-50 px-3 py-2.5 text-left transition-all duration-150 hover:bg-neutral-100 active:bg-neutral-200"
      >
        <div className="flex items-center gap-2">
          {/* Day badge */}
          <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-[2px] bg-blue-100 text-[10px] font-bold text-blue-700">
            {day.day_number}
          </span>

          {/* Day info */}
          <span className="text-[11px] font-semibold text-neutral-900">
            Day {day.day_number}
            {day.day_date && (
              <span className="ml-1.5 font-normal text-neutral-600">
                · {formatDateOnly(day.day_date)}
              </span>
            )}
          </span>
        </div>

        {/* Session count + chevron */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-neutral-600">
            {day.sessions.length} session{day.sessions.length !== 1 ? "s" : ""}
          </span>
          <ChevronDownIcon
            className={`h-3.5 w-3.5 text-neutral-600 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {/* Sessions list (expanded) */}
      {isOpen && (
        <div className="divide-y divide-neutral-200 bg-white">
          {day.sessions.map((session) => (
            <SessionRow key={session.id} session={session} />
          ))}
        </div>
      )}
    </div>
  );
}
