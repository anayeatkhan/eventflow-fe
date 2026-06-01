import { ReactNode } from "react";

import type { EventRequestDTO } from "../../types";
import { DiffIndicator } from "../badges/diff-indicator";
import { RequestTypeBadge } from "../badges/request-type-badge";
import { StatusBadge } from "../badges/status-badge";
import { OrganizationAvatar } from "../shared/organization-avatar";

const eventTypeLabel: Record<string, string> = {
  personal: "Personal",
  tech_conference: "Tech Conference",
  free_campaign: "Free Campaign",
};

export type ColumnConfig = {
  id: string;
  header: string;
  className?: string;
  render: (req: EventRequestDTO) => ReactNode;
};

export const REVIEW_COLUMNS: ColumnConfig[] = [
  {
    id: "event",
    header: "Event",
    render: (req) => (
      <div className="flex items-center gap-3">
        <OrganizationAvatar name={req.event.organizer.org_name} />
        <div className="flex flex-col">
          <span className="text-sm font-semibold leading-tight text-foreground">
            {req.event.name}
          </span>
          <span className="mt-0.5 text-xs text-muted-foreground">
            {req.event.organizer.org_name}
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "type",
    header: "Type",
    render: (req) => <RequestTypeBadge type={req.request_type} />,
  },
  {
    id: "category",
    header: "Category",
    className: "hidden md:table-cell",
    render: (req) => (
      <span className="text-xs font-medium text-muted-foreground">
        {eventTypeLabel[req.event.event_type]}
      </span>
    ),
  },
  {
    id: "requestDate",
    header: "Request Date",
    className: "hidden lg:table-cell",
    render: (req) => (
      <span className="text-xs text-muted-foreground">
        {new Date(req.requested_at).toLocaleString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    ),
  },
  {
    id: "eventDate",
    header: "Event Date",
    className: "hidden lg:table-cell",
    render: (req) => (
      <span className="text-xs font-medium text-foreground">
        {new Date(req.event.start_at).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })}
      </span>
    ),
  },
  {
    id: "changes",
    header: "Changes",
    className: "hidden md:table-cell",
    render: (req) =>
      req.request_type === "update" && req.changes ? (
        <DiffIndicator changes={req.changes} />
      ) : (
        <span className="text-xs text-muted-foreground/30">—</span>
      ),
  },
  {
    id: "health",
    header: "Health",
    render: (req) => <StatusBadge status={req.status} />,
  },
];
