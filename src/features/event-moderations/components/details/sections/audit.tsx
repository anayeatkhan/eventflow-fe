import { ShieldCheckIcon } from "lucide-react";

import { formatDate } from "@/features/event-moderations/components/details/helpers";
import type {
  EventDetail,
  RequestStatus,
  RequestType,
} from "@/features/event-moderations/types";

import { KeyValue, Panel, SectionLabel } from "../ui-primitives";

interface Props {
  data: EventDetail;
  requestId: string;
  requestType: RequestType;
  status: RequestStatus;
  requestDate: string;
}

export function AuditSection({
  data,
  requestId,
  requestType,
  status,
  requestDate,
}: Props) {
  return (
    <Panel>
      <SectionLabel
        icon={<ShieldCheckIcon className="h-4 w-4" />}
        label="Audit Info"
      />

      <dl className="space-y-0">
        <KeyValue label="Event ID" value={data.id} mono />
        <KeyValue label="Owner ID" value={data.owner_id} mono />
        <KeyValue label="Request ID" value={requestId} mono />
        <KeyValue label="Request type" value={requestType} />
        <KeyValue label="Status" value={status} />
        <KeyValue label="Created" value={formatDate(data.created_at)} />
        <KeyValue label="Updated" value={formatDate(data.updated_at)} />
        <KeyValue label="Requested" value={requestDate} />
      </dl>
    </Panel>
  );
}
