import { Inbox } from "lucide-react";
import { Fragment } from "react";

import { ExpandableTableRow } from "@/components/common/expandable-table-row";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EventDetails } from "@/features/event-moderations/components/details";

import type { EventRequestDTO } from "../../types";
import { ActionCell } from "./action-cell";
import { REVIEW_COLUMNS } from "./columns";
import { EventModerationRowActions } from "./row-actions";

type EventModerationTableBodyProps = {
  filteredRequests: EventRequestDTO[];
};

export function EventModerationTable({
  filteredRequests,
}: EventModerationTableBodyProps) {
  const totalColumns = REVIEW_COLUMNS.length + 2;

  return (
    <div className="overflow-hidden rounded-[6px] border border-border bg-white">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-border hover:bg-transparent">
            <TableHead className="w-10 py-3" />

            {REVIEW_COLUMNS.map((col) => (
              <TableHead
                key={col.id}
                className={`py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground ${col.className ?? ""}`}
              >
                {col.header}
              </TableHead>
            ))}

            <TableHead className="py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filteredRequests.length === 0 ? (
            <TableRow>
              <TableCell colSpan={totalColumns} className="h-40 text-center">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <Inbox className="h-8 w-8 opacity-20" />
                  <p className="text-sm">No requests found.</p>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            filteredRequests.map((req) => (
              <Fragment key={req.id}>
                <ExpandableTableRow
                  colSpan={9}
                  detail={<EventDetails details={req} />}
                >
                  {REVIEW_COLUMNS.map((col) => (
                    <TableCell
                      key={col.id}
                      className={`py-4 ${col.className ?? ""}`}
                    >
                      {col.render(req)}
                    </TableCell>
                  ))}

                  <ActionCell>
                    <EventModerationRowActions
                      requestId={req.id}
                      status={req.status}
                    />
                  </ActionCell>
                </ExpandableTableRow>
              </Fragment>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
