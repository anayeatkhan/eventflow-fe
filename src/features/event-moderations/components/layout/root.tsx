import { getEvents } from "../../services/get-events";
import type { EventRequestDTO } from "../../types";
import { EventModerationFilters } from "../filters";
import { EventModerationTable } from "../table";
import { EventModerationFooter } from "./footer";
import { EventModerationHeader } from "./header";
import { EventModerationStats } from "./stats";

type EventModerationRootProps = {
  search?: string;
  eventType?: string;
  requestDate?: string;
  eventDate?: string;
  requestType?: string;
};

export async function EventModerationRoot({
  search = "",
  eventType = "",
  requestDate = "",
  eventDate = "",
  requestType = "",
}: EventModerationRootProps) {
  const requests: EventRequestDTO[] = await getEvents({
    search,
    eventType,
    requestDate,
    eventDate,
    requestType,
  });

  const counts = {
    all: requests.length,
    pending: requests.filter((r) => r.status === "pending").length,
    approved: requests.filter((r) => r.status === "approved").length,
    rejected: requests.filter((r) => r.status === "rejected").length,
  };

  const filtered = search
    ? requests.filter((r) => {
        const q = search.toLowerCase();
        return (
          r.event.name.toLowerCase().includes(q) ||
          r.event.organizer.org_name.toLowerCase().includes(q)
        );
      })
    : requests;

  const tabCounts = {
    all: requests.length,
    create: requests.filter((r) => r.request_type === "creation").length,
    update: requests.filter((r) => r.request_type === "update").length,
    delete: requests.filter((r) => r.request_type === "deletion").length,
  };

  return (
    <section
      className="min-h-screen w-full px-6 py-10 md:px-10"
      style={{ backgroundColor: "oklch(0.96 0.008 80)" }}
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <EventModerationHeader counts={counts.all} />

        <EventModerationStats counts={counts} />

        <EventModerationFilters tabCounts={tabCounts} />

        <EventModerationTable filteredRequests={filtered} />

        <EventModerationFooter filtered={filtered} requests={requests} />
      </div>
    </section>
  );
}
