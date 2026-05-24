import { formatNumber } from "@/features/event-moderations/utils/date-helpers";

import type { FieldChange } from "../../../../types";
import { Panel, Pill } from "../../ui-primitives";
import { FieldChangeDiff } from "./field-change-diff";

interface Props {
  changes: FieldChange[];
}

export function ChangesDiffSection({ changes }: Props) {
  return (
    <Panel className="col-span-full border-blue-200 bg-blue-50/30">
      <div className="mb-4 flex items-center gap-3 border-b border-blue-200 pb-3">
        <div className="h-8 w-1 shrink-0 rounded-[1px] bg-blue-500" />
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-600">
            Proposed Changes
          </p>
          <p className="text-sm font-bold text-neutral-900">
            {formatNumber(changes.length)} field
            {changes.length !== 1 ? "s" : ""} modified
          </p>
        </div>
        <Pill className="ml-auto bg-blue-100 text-blue-700 border-blue-200">
          UPDATE REQUEST
        </Pill>
      </div>

      <div className="space-y-2">
        {changes.map((change, i) => (
          <FieldChangeDiff key={i} change={change} />
        ))}
      </div>
    </Panel>
  );
}
