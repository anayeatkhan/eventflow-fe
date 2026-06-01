import { PercentIcon } from "lucide-react";

import type { PromoCodeDTO } from "../../../../types";
import {
  formatCurrency,
  formatNumber,
  PROMO_STATUS_STYLES,
} from "../../helpers";
import { Pill } from "../../ui-primitives";

interface Props {
  codes: PromoCodeDTO[];
}

export function PromoCodes({ codes }: Props) {
  return (
    <div className="mt-4 border-t border-neutral-200 pt-4">
      <p className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
        <PercentIcon className="h-3 w-3" />
        Promo Codes
      </p>

      <div className="space-y-1.5">
        {codes.map((code) => (
          <div
            key={code.id}
            className="flex flex-wrap items-center gap-2 rounded-[3px] border border-neutral-200 bg-white px-3 py-2"
          >
            <span className="rounded-[2px] bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-neutral-900">
              {code.code}
            </span>

            <Pill className={`border ${PROMO_STATUS_STYLES[code.status]}`}>
              {code.status}
            </Pill>

            <span className="text-[10px] text-neutral-600">
              {code.type === "percentage"
                ? `${code.value}% off`
                : `${formatCurrency(code.value)} off`}
            </span>

            <span className="ml-auto tabular-nums text-[10px] text-neutral-600">
              {formatNumber(code.usage_count)}
              {code.usage_limit != null
                ? `/${formatNumber(code.usage_limit)}`
                : ""}{" "}
              uses
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
