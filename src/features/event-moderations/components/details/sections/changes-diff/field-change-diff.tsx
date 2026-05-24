import React from "react";

import type { FieldChange } from "../../../../types";

interface Props {
  change: FieldChange;
}

export function FieldChangeDiff({ change }: Props) {
  return (
    <div className="overflow-hidden rounded-[3px] border border-neutral-200">
      <div className="border-b border-neutral-200 bg-neutral-100 px-3 py-1.5">
        <span className="text-[11px] font-bold uppercase tracking-wide text-neutral-900">
          {change.field}
        </span>
      </div>

      <div className="grid grid-cols-2 divide-x divide-neutral-200">
        <div className="min-w-0 px-3 py-2.5">
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            Before
          </p>
          <p className="break-words text-[11px] font-medium text-orange-600 line-through">
            {change.old_value ?? "—"}
          </p>
        </div>

        <div className="min-w-0 px-3 py-2.5">
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            After
          </p>
          <p className="break-words text-[11px] font-bold text-emerald-700">
            {change.new_value ?? "—"}
          </p>
        </div>
      </div>
    </div>
  );
}
