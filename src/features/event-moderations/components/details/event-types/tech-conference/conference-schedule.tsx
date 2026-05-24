"use client";

import { CalendarIcon } from "lucide-react";
import { useState } from "react";

import type { TechConferenceDetail } from "../../../../types";
import { Panel, SectionLabel } from "../../ui-primitives";
import { ConferenceDay } from "./conference-day";
import { SpeakerRoster } from "./speaker-roster";

interface ConferenceScheduleProps {
  data: TechConferenceDetail;
}

export function ConferenceSchedule({ data }: ConferenceScheduleProps) {
  const [openDayId, setOpenDayId] = useState<string | null>(null);

  if (!data.conference_days.length) {
    return null;
  }

  function toggleDay(id: string) {
    setOpenDayId((prev) => (prev === id ? null : id));
  }

  return (
    <Panel className="col-span-full">
      <SectionLabel
        icon={<CalendarIcon className="h-4 w-4" />}
        label="Conference Schedule"
        count={data.conference_days.length}
        accent
      />

      {data.speakers.length > 0 && <SpeakerRoster speakers={data.speakers} />}

      <div className="space-y-1.5">
        {data.conference_days.map((day) => (
          <ConferenceDay
            key={day.id}
            day={day}
            isOpen={openDayId === day.id}
            onToggle={() => toggleDay(day.id)}
          />
        ))}
      </div>
    </Panel>
  );
}
