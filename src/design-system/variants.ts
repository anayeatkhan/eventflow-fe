// src/design-system/variants.ts
import { cva } from "class-variance-authority";

// ── Status badge variants ─────────────────────────────
export const statusVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      status: {
        success: "bg-success-subtle text-success",
        warning: "bg-warning-subtle text-warning",
        error: "bg-error-subtle text-error",
        info: "bg-info-subtle text-info",
        neutral: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: { status: "neutral" },
  },
);

// ── Surface (card-like containers) ────────────────────
export const surfaceVariants = cva(
  "rounded-lg border bg-card text-card-foreground",
  {
    variants: {
      elevation: {
        flat: "shadow-none",
        sm: "shadow-sm",
        md: "shadow-md",
        lg: "shadow-lg",
      },
      padding: {
        none: "",
        sm: "p-3",
        md: "p-4",
        lg: "p-6",
        xl: "p-8",
      },
    },
    defaultVariants: {
      elevation: "sm",
      padding: "md",
    },
  },
);

// ── Input field — reuse across all form inputs ────────
export const inputBaseVariants = cva(
  [
    "flex w-full rounded-md border bg-background px-3 py-2 text-sm",
    "transition-colors duration-fast",
    "placeholder:text-muted-foreground",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "aria-invalid:border-error aria-invalid:ring-error/30",
  ],
  {
    variants: {
      size: {
        sm: "h-7 px-2 text-xs",
        md: "h-9 px-3 text-sm",
        lg: "h-10 px-4 text-base",
      },
    },
    defaultVariants: { size: "md" },
  },
);

// ── Text variants ─────────────────────────────────────
export const textVariants = cva("", {
  variants: {
    variant: {
      h1: "scroll-m-20 text-4xl font-bold tracking-tight",
      h2: "scroll-m-20 text-3xl font-semibold tracking-tight",
      h3: "scroll-m-20 text-2xl font-semibold tracking-tight",
      h4: "scroll-m-20 text-xl font-semibold tracking-tight",
      lead: "text-lg text-muted-foreground",
      body: "text-sm leading-relaxed",
      small: "text-xs text-muted-foreground",
      mono: "font-mono text-sm",
      label: "text-sm font-medium leading-none",
      caption: "text-xs text-muted-foreground leading-snug",
    },
    muted: {
      true: "text-muted-foreground",
    },
  },
});
