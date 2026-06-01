import { BuildingIcon, MailIcon, MapPinIcon } from "lucide-react";

import { Avatar, KeyValue, Panel, SectionLabel } from "../ui-primitives";
import type { EventDetail } from "../../../types";

interface Props {
  data: EventDetail;
}

export function OrganizerSection({ data }: Props) {
  const { organizer } = data;

  return (
    <Panel>
      <SectionLabel
        icon={<BuildingIcon className="h-4 w-4" />}
        label="Organizer"
      />

      <div className="mb-3 flex items-center gap-3">
        <Avatar name={organizer.org_name} size="md" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-neutral-900">
            {organizer.org_name}
          </p>
          <p className="truncate font-mono text-[10px] text-neutral-600">
            @{organizer.slug}
          </p>
        </div>
      </div>

      <dl className="space-y-0">
        {organizer.primary_city && (
          <KeyValue
            label="City"
            value={
              <span className="flex items-center justify-end gap-1">
                <MapPinIcon className="h-3 w-3" />
                {organizer.primary_city}
              </span>
            }
          />
        )}

        <KeyValue
          label="Email"
          value={
            <span className="flex min-w-0 items-center justify-end gap-1">
              <MailIcon className="h-3 w-3 shrink-0" />
              <span className="truncate">{organizer.contact_email}</span>
            </span>
          }
        />
      </dl>
    </Panel>
  );
}
