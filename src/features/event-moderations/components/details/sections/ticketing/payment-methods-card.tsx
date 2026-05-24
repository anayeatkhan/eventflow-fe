import { CheckIcon, CreditCardIcon, XIcon } from "lucide-react";

import type { PaymentMethodsDTO } from "../../../../types";
import { PAYMENT_METHOD_OPTIONS } from "../../helpers";

interface Props {
  methods: PaymentMethodsDTO;
}

export function PaymentMethodsCard({ methods }: Props) {
  return (
    <div className="rounded-[3px] border border-neutral-200 p-3">
      <p className="mb-2 flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
        <CreditCardIcon className="h-3 w-3" />
        Payment Methods
      </p>

      <div className="space-y-1.5">
        {PAYMENT_METHOD_OPTIONS.map(({ key, label }) => {
          const enabled = methods[key];

          return (
            <div key={key} className="flex items-center gap-1.5 text-[11px]">
              {enabled ? (
                <CheckIcon className="h-3 w-3 shrink-0 text-emerald-600" />
              ) : (
                <XIcon className="h-3 w-3 shrink-0 text-neutral-300" />
              )}
              <span
                className={enabled ? "text-neutral-900" : "text-neutral-400"}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
