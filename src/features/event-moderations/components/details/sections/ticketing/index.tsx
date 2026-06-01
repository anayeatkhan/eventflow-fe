import { TicketIcon } from "lucide-react";

import type { EventDetail } from "../../../../types";
import { calculateTotalRevenue, formatCurrency } from "../../helpers";
import { Panel, SectionLabel } from "../../ui-primitives";
import { PaymentMethodsCard } from "./payment-methods-card";
import { PromoCodes } from "./promo-codes";
import { RefundPolicyCard } from "./refund-policy-card";
import { TicketTierCard } from "./ticket-tier-card";

interface Props {
  data: EventDetail;
}

export function TicketingSection({ data }: Props) {
  if (!data.ticket_tiers?.length) return null;

  const totalRevenue = calculateTotalRevenue(data.ticket_tiers);
  const hasFooter = data.refund_policy || data.payment_methods;

  return (
    <Panel className="col-span-full">
      <SectionLabel
        icon={<TicketIcon className="h-4 w-4" />}
        label="Ticket Tiers"
        count={data.ticket_tiers.length}
        accent
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.ticket_tiers.map((tier) => (
          <TicketTierCard key={tier.id} tier={tier} />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-[3px] border border-blue-200 bg-blue-50 px-3 py-2.5">
        <span className="text-[11px] font-semibold text-blue-700">
          Estimated Revenue
        </span>
        <span className="tabular-nums text-sm font-bold text-blue-700">
          {formatCurrency(totalRevenue)}
        </span>
      </div>

      {data.promo_codes && data.promo_codes.length > 0 && (
        <PromoCodes codes={data.promo_codes} />
      )}

      {hasFooter && (
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-neutral-200 pt-4 sm:grid-cols-2">
          {data.refund_policy && (
            <RefundPolicyCard policy={data.refund_policy} />
          )}
          {data.payment_methods && (
            <PaymentMethodsCard methods={data.payment_methods} />
          )}
        </div>
      )}
    </Panel>
  );
}
