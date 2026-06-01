/**
 * Event Details Design System Tokens
 * ─────────────────────────────────────────
 * Centralized styling tokens for consistent, polished design.
 * Follows modern design principles: subtle animations, proper spacing, attention to detail.
 */

/** Border radius scale: 2-6px range (no large rounded corners) */
export const BORDER_RADIUS = {
  sm: "2px",
  md: "3px",
  lg: "4px",
  xl: "6px",
} as const;

/** Transitions for smooth interactions (no heavy blur/shadow) */
export const TRANSITIONS = {
  fast: "transition-all duration-100 ease-out",
  normal: "transition-all duration-150 ease-out",
  slow: "transition-all duration-200 ease-out",
} as const;

/** Shadow scale: subtle, performance-friendly (no heavy blur) */
export const SHADOWS = {
  none: "shadow-none",
  xs: "shadow-sm",
  sm: "drop-shadow-[0_1px_2px_rgba(0,0,0,0.05)]",
  md: "drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)]",
} as const;

/** Spacing scale for consistent layout */
export const SPACING = {
  xs: "0.75rem", // 12px
  sm: "1rem", // 16px
  md: "1.5rem", // 24px
  lg: "2rem", // 32px
  xl: "2.5rem", // 40px
} as const;

/** Color palette for semantic use */
export const COLORS = {
  brand: {
    light: "oklch(0.95 0.04 210)",
    lighter: "oklch(0.97 0.02 210)",
    DEFAULT: "oklch(0.62 0.17 210)",
    dark: "oklch(0.52 0.17 210)",
  },
  success: {
    light: "oklch(0.95 0.05 145)",
    DEFAULT: "oklch(0.62 0.17 145)",
    dark: "oklch(0.52 0.17 145)",
  },
  warning: {
    light: "oklch(0.96 0.06 85)",
    DEFAULT: "oklch(0.73 0.15 85)",
    dark: "oklch(0.63 0.15 85)",
  },
  danger: {
    light: "oklch(0.96 0.05 27)",
    DEFAULT: "oklch(0.58 0.245 27)",
    dark: "oklch(0.48 0.245 27)",
  },
  neutral: {
    50: "oklch(0.96 0.008 80)",
    100: "oklch(0.94 0.008 80)",
    200: "oklch(0.89 0.008 80)",
    300: "oklch(0.83 0.008 80)",
    400: "oklch(0.70 0.008 80)",
    500: "oklch(0.60 0.008 80)",
    600: "oklch(0.50 0.008 80)",
  },
} as const;

/** Container styles */
export const CONTAINER_STYLES = {
  panel: `
    rounded-[${BORDER_RADIUS.lg}] 
    border border-neutral-200 
    bg-white 
    drop-shadow-[0_1px_2px_rgba(0,0,0,0.05)]
    ${TRANSITIONS.normal}
  `,
  hoverPanel: `
    hover:border-neutral-300 
    hover:drop-shadow-[0_2px_4px_rgba(0,0,0,0.06)]
  `,
} as const;

/** Button styles */
export const BUTTON_STYLES = {
  primary: `
    px-4 py-2 
    rounded-[${BORDER_RADIUS.md}]
    font-bold text-xs
    ${TRANSITIONS.fast}
    active:scale-95
  `,
  secondary: `
    px-4 py-2 
    rounded-[${BORDER_RADIUS.md}]
    font-medium text-xs
    border border-neutral-200
    ${TRANSITIONS.fast}
    hover:bg-neutral-50
  `,
} as const;

/** Status badge colors */
export const STATUS_BADGE_COLORS = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  paused: "bg-amber-50 text-amber-700 border-amber-200",
  expired: "bg-neutral-100 text-neutral-500 border-neutral-200",
  pending: "bg-neutral-50 text-neutral-500 border-neutral-200",
  approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  rejected: "bg-red-50 text-red-600 border-red-200",
} as const;

/** Typography scales */
export const TYPOGRAPHY = {
  label: "text-[11px] font-bold uppercase tracking-[0.12em] text-neutral-600",
  meta: "text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500",
  value: "text-[11px] font-medium text-neutral-900",
  hint: "text-[10px] text-neutral-500",
} as const;
