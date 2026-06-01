/**
 * Shared UI Primitives
 * ─────────────────────────────────────────
 * Reusable, domain-agnostic UI components following senior-level patterns.
 * Clean interfaces, proper composition, focused responsibilities.
 */

import React, { ReactNode } from "react";

/** Utility: merge className strings */
function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

// ═════════════════════════════════════════════════════════════════════════════
// PANEL COMPONENT
// ═════════════════════════════════════════════════════════════════════════════

// interface PanelProps {
//   children: ReactNode;
//   className?: string;
//   hover?: boolean;
//   accent?: boolean;
// }

/**
 * Panel: The foundational card component.
 * - Subtle shadow for depth
 * - Polished border with proper radius
 * - Optional hover effect for interactivity
 */

interface PanelProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  accent?: boolean;
}

export function Panel({ children, className, hover, accent }: PanelProps) {
  return (
    <div
      className={cn(
        "rounded-[3px]",
        "border",
        accent ? "border-amber-200 bg-amber-50" : "border-neutral-200 bg-white",
        "drop-shadow-[0_1px_2px_rgba(0,0,0,0.05)]",
        // Prevent children from breaking out of panel bounds
        "min-w-0 overflow-hidden",
        hover &&
          "cursor-pointer transition-all duration-150 hover:border-neutral-300 hover:drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)]",
        "p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// SECTION LABEL COMPONENT
// ═════════════════════════════════════════════════════════════════════════════

interface SectionLabelProps {
  icon: ReactNode;
  label: string;
  count?: number;
  accent?: boolean;
}

/**
 * SectionLabel: Semantic header for panel sections.
 * - Icon with context-aware coloring
 * - Uppercase label with tracking for visual hierarchy
 * - Optional count badge
 */
export function SectionLabel({
  icon,
  label,
  count,
  accent,
}: SectionLabelProps) {
  return (
    <div className="mb-3 flex items-center gap-2 border-b border-neutral-150 pb-2.5">
      {/* Icon container */}
      <span
        className={cn(
          "inline-flex h-5 w-5 items-center justify-center rounded-[2px] flex-shrink-0",
          accent
            ? "bg-amber-100 text-amber-600"
            : "bg-neutral-100 text-neutral-600",
        )}
      >
        {icon}
      </span>

      {/* Label */}
      <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-neutral-700">
        {label}
      </h3>

      {/* Count badge (optional) */}
      {count !== undefined && (
        <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-[3px] bg-neutral-100 px-1 py-0 text-[10px] font-bold text-neutral-600 tabular-nums">
          {count}
        </span>
      )}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// KEY-VALUE COMPONENT
// ═════════════════════════════════════════════════════════════════════════════

/**
 * KeyValue: Definition list row for displaying metadata.
 * - Responsive layout
 * - Proper text hierarchy
 * - Optional monospace rendering for codes/IDs
 */

interface KeyValueProps {
  label: string;
  value: ReactNode;
  mono?: boolean;
}

export function KeyValue({ label, value, mono }: KeyValueProps) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-4 border-b border-neutral-150 py-1.5 last:border-b-0">
      <dt className="shrink-0 text-[11px] font-medium text-neutral-600">
        {label}
      </dt>

      {/* min-w-0 allows text to shrink and wrap instead of pushing the row wider */}
      <dd
        className={cn(
          "min-w-0 truncate text-right text-[11px] font-medium text-neutral-900",
          mono && "font-mono text-[10px] text-neutral-700",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// BADGE/PILL COMPONENT
// ═════════════════════════════════════════════════════════════════════════════

interface PillProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md";
}

/**
 * Pill: Inline badge for status/categorization.
 * - Compact, self-contained
 * - Caller owns color scheme via className
 * - Optional sizing
 */
export function Pill({ children, className, size = "md" }: PillProps) {
  const sizeClasses =
    size === "sm" ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-1 text-[10px]";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[2px] font-semibold",
        sizeClasses,
        className,
      )}
    >
      {children}
    </span>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// PROGRESS BAR COMPONENT
// ═════════════════════════════════════════════════════════════════════════════

interface ProgressBarProps {
  value: number;
  max: number;
  color?: "brand" | "success" | "warning" | "neutral";
  size?: "sm" | "md";
}

const PROGRESS_COLORS: Record<
  NonNullable<ProgressBarProps["color"]>,
  string
> = {
  brand: "bg-blue-500",
  success: "bg-emerald-500",
  warning: "bg-amber-400",
  neutral: "bg-neutral-400",
};

const PROGRESS_SIZES: Record<NonNullable<ProgressBarProps["size"]>, string> = {
  sm: "h-1 rounded-full",
  md: "h-1.5 rounded-full",
};

/**
 * ProgressBar: Visual representation of progress/percentage.
 * - Smooth animation
 * - Semantic color variants
 * - Multiple sizes
 */
export function ProgressBar({
  value,
  max,
  color = "brand",
  size = "md",
}: ProgressBarProps) {
  const percentage =
    max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <div
      className={cn(
        "w-full overflow-hidden bg-neutral-200",
        PROGRESS_SIZES[size],
      )}
    >
      <div
        className={cn(
          "h-full transition-all duration-300 ease-out",
          PROGRESS_COLORS[color],
          PROGRESS_SIZES[size],
        )}
        style={{ width: `${percentage}%` }}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// STAT CHIP COMPONENT
// ═════════════════════════════════════════════════════════════════════════════

interface StatChipProps {
  icon: ReactNode;
  value: string;
  label: string;
  variant?: "brand" | "success" | "warning" | "neutral";
}

const STAT_VARIANTS: Record<
  NonNullable<StatChipProps["variant"]>,
  { wrap: string; icon: string; value: string }
> = {
  brand: {
    wrap: "bg-blue-50 border-blue-200",
    icon: "text-blue-500",
    value: "text-blue-700",
  },
  success: {
    wrap: "bg-emerald-50 border-emerald-200",
    icon: "text-emerald-500",
    value: "text-emerald-700",
  },
  warning: {
    wrap: "bg-amber-50 border-amber-200",
    icon: "text-amber-500",
    value: "text-amber-700",
  },
  neutral: {
    wrap: "bg-neutral-100 border-neutral-200",
    icon: "text-neutral-500",
    value: "text-neutral-700",
  },
};

/**
 * StatChip: Compact card displaying a numeric statistic.
 * - Icon + value + label stack
 * - Color-coded variants
 * - Ideal for analytics/metrics
 */
export function StatChip({
  icon,
  value,
  label,
  variant = "neutral",
}: StatChipProps) {
  const v = STAT_VARIANTS[variant];

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1.5 rounded-[3px] border p-3 text-center",
        v.wrap,
      )}
    >
      <span className={cn("h-3.5 w-3.5 flex-shrink-0", v.icon)}>{icon}</span>
      <span className={cn("text-sm font-bold tabular-nums", v.value)}>
        {value}
      </span>
      <span className="text-[10px] text-neutral-600">{label}</span>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// AVATAR COMPONENT
// ═════════════════════════════════════════════════════════════════════════════

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

const AVATAR_SIZES: Record<NonNullable<AvatarProps["size"]>, string> = {
  sm: "h-6 w-6 text-[10px]",
  md: "h-8 w-8 text-xs",
  lg: "h-10 w-10 text-sm",
};

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Avatar: Initials-based avatar with deterministic coloring.
 * - Generates initials from name
 * - Multiple sizes
 * - Consistent, accessible styling
 */
export function Avatar({ name, size = "md" }: AvatarProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white bg-blue-500",
        AVATAR_SIZES[size],
      )}
      title={name}
    >
      {getInitials(name)}
    </span>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// DIVIDER COMPONENT
// ═════════════════════════════════════════════════════════════════════════════

interface DividerProps {
  className?: string;
  vertical?: boolean;
}

/**
 * Divider: Subtle visual separator.
 * - Horizontal (default) or vertical
 * - Customizable via className
 */
export function Divider({ className, vertical }: DividerProps) {
  return (
    <div
      className={cn(
        "bg-neutral-200",
        vertical ? "w-px h-full" : "h-px w-full",
        className,
      )}
    />
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// EMPTY STATE COMPONENT
// ═════════════════════════════════════════════════════════════════════════════

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
}

/**
 * EmptyState: Polished placeholder for empty content.
 * - Icon + title + optional description
 * - Centered, with proper spacing
 */
export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
      {icon && <div className="text-neutral-400">{icon}</div>}
      <h3 className="text-sm font-semibold text-neutral-700">{title}</h3>
      {description && (
        <p className="text-[11px] text-neutral-500">{description}</p>
      )}
    </div>
  );
}
