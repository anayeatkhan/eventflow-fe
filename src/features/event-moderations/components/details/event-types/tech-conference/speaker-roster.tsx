import { MicIcon } from "lucide-react";

import { formatNumber } from "@/features/event-moderations/utils/date-helpers";

import type { SpeakerDTO } from "../../../../types";
import { Avatar } from "../../ui-primitives";

export function SpeakerRoster({ speakers }: { speakers: SpeakerDTO[] }) {
  return (
    <div className="mb-4 pb-4 border-b border-neutral-200">
      <p className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
        <MicIcon className="h-3 w-3" />
        Speakers ({formatNumber(speakers.length)})
      </p>

      <div className="flex flex-wrap gap-2">
        {speakers.map((speaker) => (
          <SpeakerCard key={speaker.id} speaker={speaker} />
        ))}
      </div>
    </div>
  );
}

function SpeakerCard({ speaker }: { speaker: SpeakerDTO }) {
  return (
    <div className="flex items-center gap-2 rounded-[3px] border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 transition-all hover:bg-neutral-100">
      <Avatar name={speaker.name} size="sm" />
      <div className="min-w-0">
        <p className="truncate text-[11px] font-semibold text-neutral-900">
          {speaker.name}
        </p>
        {speaker.title && (
          <p className="truncate text-[10px] text-neutral-600">
            {speaker.title}
          </p>
        )}
      </div>
    </div>
  );
}
