import { CalendarIcon, TimerIcon } from "lucide-react";
import React from "react";

import type { TicketTierDTO } from "../../../../types";
import {
  calculateSalesPercentage,
  formatCurrency,
  formatDateOnly,
  formatNumber,
  getProgressBarColor,
} from "../../helpers";
import { ProgressBar } from "../../ui-primitives";

interface Props {
  tier: TicketTierDTO;
}

function getSalePercentageColor(percentage: number): string {
  if (percentage >= 90) return "text-orange-600";
  if (percentage >= 60) return "text-amber-600";
  return "text-emerald-600";
}

export function TicketTierCard({ tier }: Props) {
  const percentage = calculateSalesPercentage(
    tier.quantity_sold,
    tier.quantity,
  );
  const barColor = getProgressBarColor(percentage);
  const percentageColor = getSalePercentageColor(percentage);

  return (
    <div className="rounded-[3px] border border-neutral-200 bg-neutral-50 p-3">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-neutral-900">
            {tier.name}
          </p>

          {tier.sale_ends_at && (
            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-neutral-600">
              <TimerIcon className="h-2.5 w-2.5 shrink-0" />
              Ends {formatDateOnly(tier.sale_ends_at)}
            </p>
          )}

          {tier.sale_starts_at && (
            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-neutral-600">
              <CalendarIcon className="h-2.5 w-2.5 shrink-0" />
              Starts {formatDateOnly(tier.sale_starts_at)}
            </p>
          )}
        </div>

        <span className="shrink-0 text-sm font-bold text-neutral-900">
          {formatCurrency(tier.price)}
        </span>
      </div>

      <div className="mb-1.5 flex items-center justify-between text-[10px] text-neutral-600">
        <span>
          {formatNumber(tier.quantity_sold)} / {formatNumber(tier.quantity)}{" "}
          sold
        </span>
        <span className={`font-bold ${percentageColor}`}>{percentage}%</span>
      </div>

      <ProgressBar
        value={tier.quantity_sold}
        max={tier.quantity}
        color={barColor}
      />
    </div>
  );
}
