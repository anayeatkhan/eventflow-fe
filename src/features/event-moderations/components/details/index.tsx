import { approveRequest, rejectRequest } from "../../actions";
import { EventRequestDTO } from "../../types";
import { ConferenceSchedule } from "./event-types/tech-conference/conference-schedule";
import { ReviewActionsPanel } from "./review-actions";
import {
  AnalyticsSection,
  AuditSection,
  BrandingSection,
  CampaignSection,
  ChangesDiffSection,
  CoreInfoSection,
  OrganizerSection,
  PersonalConfigSection,
  RejectionNotice,
  ScheduleSection,
  TicketingSection,
} from "./sections";

interface EventDetailsProps {
  details: EventRequestDTO;
}

export function EventDetails({ details }: EventDetailsProps) {
  const request = details;
  const { event } = request;

  return (
    <div
      className="border-t border-neutral-200 space-y-4 overflow-hidden"
      style={{ backgroundColor: "oklch(0.96 0.008 80)" }}
    >
      {/* Section: Proposed changes (update requests only) */}
      {request.request_type === "update" && request.changes && (
        <div className="px-4 md:px-6">
          <ChangesDiffSection changes={request.changes} />
        </div>
      )}

      {/* Section: Core details (3-column grid) */}
      <div className="px-4 md:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
          <CoreInfoSection data={event} />
          <ScheduleSection data={event} />
          <div className="flex flex-col gap-4 min-w-0">
            <OrganizerSection data={event} />
            <BrandingSection data={event} />
          </div>
        </div>
      </div>

      {/* Section: Analytics (full-width) */}
      <div className="px-4 md:px-6">
        <AnalyticsSection data={event} />
      </div>

      {/* Section: Event type-specific details */}
      <div className="px-4 md:px-6">
        {event.event_type === "tech_conference" && (
          <ConferenceSchedule data={event} />
        )}
        {event.event_type === "personal" && (
          <PersonalConfigSection data={event} />
        )}
        {event.event_type === "free_campaign" && (
          <CampaignSection data={event} />
        )}
      </div>

      {/* Section: Ticketing (paid events only) */}
      {event.pricing_model === "paid" && (
        <div className="px-4 md:px-6">
          <TicketingSection data={event} />
        </div>
      )}

      {/* Section: Metadata + rejection notice */}
      <div className="px-4 md:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
          <AuditSection
            data={event}
            requestId={request.id}
            requestType={request.request_type}
            status={request.status}
            requestDate={request.requested_at}
          />
          {request.status === "rejected" && request.reject_reason && (
            <RejectionNotice reason={request.reject_reason} />
          )}
        </div>
      </div>

      {/* Section: Review actions */}
      <div className="px-4 md:px-6 pb-4">
        <ReviewActionsPanel
          request={request}
          onApprove={approveRequest}
          onReject={rejectRequest}
        />
      </div>
    </div>
  );
}
