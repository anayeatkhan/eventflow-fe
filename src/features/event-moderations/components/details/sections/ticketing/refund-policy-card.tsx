import { RotateCcwIcon } from "lucide-react";
import type { RefundPolicy } from "../../../../types";
import { REFUND_POLICY_DETAILS } from "../../helpers";

interface Props {
  policy: RefundPolicy;
}

export function RefundPolicyCard({ policy }: Props) {
  const { label, description } = REFUND_POLICY_DETAILS[policy];

  return (
    <div className="rounded-[3px] border border-neutral-200 p-3">
      <p className="mb-2 flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
        <RotateCcwIcon className="h-3 w-3" />
        Refund Policy
      </p>
      <p className="text-xs font-bold text-neutral-900">{label}</p>
      <p className="mt-0.5 text-[10px] text-neutral-600">{description}</p>
    </div>
  );
}
