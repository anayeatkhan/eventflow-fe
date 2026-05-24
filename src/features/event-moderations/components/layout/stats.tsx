import { StatPill } from "../badges/stat-pill";

interface QueueMetrics {
  pending: number;
  approved: number;
  rejected: number;
}

interface ModerationStatsProps {
  counts: QueueMetrics;
}

export function EventModerationStats({ counts }: ModerationStatsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <StatPill
        label="Pending"
        value={counts.pending}
        accent="border-[oklch(0.75_0.17_85)]/30"
      />
      <StatPill
        label="Approved"
        value={counts.approved}
        accent="border-[oklch(0.62_0.17_145)]/30"
      />
      <StatPill
        label="Rejected"
        value={counts.rejected}
        accent="border-[oklch(0.58_0.245_27)]/30"
      />
    </div>
  );
}
