import { MoreHorizontal, Pencil } from "lucide-react";

import { Event } from "../../types";
import { DeleteEventButton } from "../delete-button";
import { EditModal } from "../edit-modal";

interface RowActionsProps {
  event: Event;
}

export function ActionsCell({ event }: RowActionsProps) {
  return (
    <div className="flex items-center gap-0.5">
      {/* Edit — modal open/close CLIENT, save SERVER ACTION */}
      <EditModal
        event={event}
        trigger={
          <button
            aria-label={`Edit ${event.name}`}
            className="inline-flex items-center justify-center rounded-[5px] border border-transparent p-1.5 text-neutral-400 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-500"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
        }
      />

      {/* Delete */}
      <DeleteEventButton eventId={event.id} eventName={event.name} />

      {/* More */}
      <button
        aria-label="More options"
        className="inline-flex items-center justify-center rounded-[5px] border border-transparent p-1.5 text-neutral-400 transition-all hover:border-neutral-200 hover:bg-neutral-50 hover:text-neutral-600"
      >
        <MoreHorizontal className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
