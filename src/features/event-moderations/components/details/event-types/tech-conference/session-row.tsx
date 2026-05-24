import { ConferenceDayDTO } from "@/features/event-moderations/types";

import { Avatar, Pill } from "../../ui-primitives";
import { stageLabel } from "../../helpers";

export function SessionRow({
  session,
}: {
  session: ConferenceDayDTO["sessions"][number];
}) {
  return (
    <div className="px-3 py-2.5 hover:bg-neutral-50/50">
      <div className="flex items-start justify-between gap-3">
        {/* Session info */}
        <div className="min-w-0 flex-1">
          <p className="break-words text-[11px] font-semibold text-neutral-900">
            {session.title}
          </p>

          {/* Time + stage */}
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-0.5 text-[10px] text-neutral-600">
              {session.starts_at} – {session.ends_at}
            </span>

            <Pill className="bg-blue-50 text-blue-700 border border-blue-200">
              {stageLabel[session.stage]}
              {session.custom_stage && `: ${session.custom_stage}`}
            </Pill>
          </div>
        </div>

        {/* Speaker avatars */}
        {session.speakers.length > 0 && (
          <div className="flex shrink-0 -space-x-1.5">
            {session.speakers.slice(0, 3).map((sp) => (
              <Avatar key={sp.id} name={sp.name} size="sm" />
            ))}
            {session.speakers.length > 3 && (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-400 text-[10px] font-bold text-white">
                +{session.speakers.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
