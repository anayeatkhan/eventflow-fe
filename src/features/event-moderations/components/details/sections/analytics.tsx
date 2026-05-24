import {
  BookmarkIcon,
  EyeIcon,
  ShareIcon,
  TicketIcon,
  TrendingUpIcon,
  ZapIcon,
} from "lucide-react";

import { formatNumber } from "@/features/event-moderations/components/details/helpers";

import type { EventDetail } from "../../../types";
import { Panel, SectionLabel, StatChip } from "../ui-primitives";

interface Props {
  data: EventDetail;
}

export function AnalyticsSection({ data }: Props) {
  if (!data.analytics) return null;

  const a = data.analytics;

  const stats = [
    {
      icon: <EyeIcon className="h-4 w-4" />,
      value: formatNumber(a.view_count),
      label: "Views",
      variant: "neutral" as const,
    },
    {
      icon: <BookmarkIcon className="h-4 w-4" />,
      value: formatNumber(a.save_count),
      label: "Saves",
      variant: "brand" as const,
    },
    {
      icon: <ShareIcon className="h-4 w-4" />,
      value: formatNumber(a.share_count),
      label: "Shares",
      variant: "neutral" as const,
    },
    {
      icon: <TicketIcon className="h-4 w-4" />,
      value: formatNumber(a.ticket_count),
      label: "Tickets",
      variant: "success" as const,
    },
    {
      icon: <ZapIcon className="h-4 w-4" />,
      value: a.trending_score.toFixed(1),
      label: "Trending",
      variant: "warning" as const,
    },
  ];

  return (
    <Panel className="col-span-full">
      <SectionLabel
        icon={<TrendingUpIcon className="h-4 w-4" />}
        label="Analytics"
        accent
      />

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map(({ icon, value, label, variant }) => (
          <StatChip
            key={label}
            icon={icon}
            value={value}
            label={label}
            variant={variant}
          />
        ))}
      </div>
    </Panel>
  );
}
