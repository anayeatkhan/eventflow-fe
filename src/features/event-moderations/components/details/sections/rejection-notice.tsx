import { AlertCircleIcon } from "lucide-react";

import { Panel } from "../ui-primitives";

interface Props {
  reason: string;
}

export function RejectionNotice({ reason }: Props) {
  return (
    <Panel className="border-orange-200 bg-orange-50/40 sm:col-span-2">
      <div className="flex items-start gap-2.5">
        <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wide text-orange-700">
            Rejection Reason
          </p>
          <p className="mt-1 break-words text-xs text-neutral-900">{reason}</p>
        </div>
      </div>
    </Panel>
  );
}
