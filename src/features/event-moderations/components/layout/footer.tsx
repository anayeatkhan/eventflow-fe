import { EventRequestDTO } from "../../types";

export function EventModerationFooter({
  filtered,
  requests,
}: {
  filtered: EventRequestDTO[];
  requests: EventRequestDTO[];
}) {
  return (
    <p className="text-center text-[11px] font-medium uppercase tracking-widest text-muted-foreground/60">
      Showing {filtered.length} of {requests.length} requests
    </p>
  );
}
