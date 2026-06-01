import { ArrowRightIcon, Link2Icon, PackageIcon } from "lucide-react";

import { formatNumber } from "../../helpers";
import type { ProductCardDTO } from "../../../../types";

interface Props {
  cards: ProductCardDTO[];
}

export function ProductCards({ cards }: Props) {
  return (
    <div className="mt-4 border-t border-neutral-200 pt-4">
      <p className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
        <PackageIcon className="h-3 w-3" />
        Product Cards ({formatNumber(cards.length)})
      </p>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {cards.map((card) => (
          <div
            key={card.id}
            className="rounded-[3px] border border-neutral-200 bg-neutral-50 p-3 transition-all hover:bg-neutral-100"
          >
            <p className="break-words text-[11px] font-semibold text-neutral-900">
              {card.title}
            </p>

            {card.cta_label && card.cta_url && (
              <div className="mt-1.5 flex min-w-0 items-center gap-1 text-[10px] text-blue-600">
                <Link2Icon className="h-2.5 w-2.5 shrink-0" />
                <span className="truncate">{card.cta_label}</span>
                <ArrowRightIcon className="ml-auto h-2.5 w-2.5 shrink-0" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
