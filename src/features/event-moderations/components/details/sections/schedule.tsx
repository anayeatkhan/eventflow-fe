import { CalendarIcon, MapPinIcon, MonitorIcon, UsersIcon } from "lucide-react";

import type { EventDetail } from "../../../types";
import { formatDate, formatNumber } from "../helpers";
import { KeyValue, Panel, SectionLabel } from "../ui-primitives";

interface Props {
  data: EventDetail;
}

export function ScheduleSection({ data }: Props) {
  return (
    <Panel>
      <SectionLabel
        icon={<CalendarIcon className="h-4 w-4" />}
        label="Schedule & Venue"
      />

      <dl className="space-y-0">
        <KeyValue label="Starts" value={formatDate(data.start_at)} />
        <KeyValue label="Ends" value={formatDate(data.end_at)} />
        <KeyValue label="Timezone" value={data.timezone} mono />

        <KeyValue
          label="Format"
          value={
            data.is_online ? (
              <span className="flex items-center justify-end gap-1 text-blue-600 font-medium">
                <MonitorIcon className="h-3 w-3" />
                Online
              </span>
            ) : (
              <span className="flex items-center justify-end gap-1 text-orange-600 font-medium">
                <MapPinIcon className="h-3 w-3" />
                In-person
              </span>
            )
          }
        />

        {data.capacity && (
          <KeyValue
            label="Capacity"
            value={
              <span className="flex items-center justify-end gap-1">
                <UsersIcon className="h-3 w-3 text-neutral-500" />
                {formatNumber(data.capacity)}
              </span>
            }
          />
        )}
      </dl>

      {!data.is_online && (data.venue_name || data.venue_address) && (
        <div className="mt-3 rounded-[3px] border border-neutral-200 bg-neutral-50 p-3">
          <div className="flex items-start gap-2">
            <MapPinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
            <div className="min-w-0">
              {data.venue_name && (
                <p className="break-words text-[11px] font-semibold text-neutral-900">
                  {data.venue_name}
                </p>
              )}
              {data.venue_address && (
                <p className="mt-0.5 break-words text-[11px] text-neutral-600">
                  {data.venue_address}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </Panel>
  );
}
