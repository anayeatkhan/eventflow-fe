export const colors = {
  // ── Brand (Blue) ────────────────────────────────
  // oklch values mirror globals.css exactly
  brand: {
    50: "oklch(0.97  0.013 250)",
    100: "oklch(0.93  0.032 250)",
    200: "oklch(0.86  0.063 250)",
    300: "oklch(0.76  0.103 250)",
    400: "oklch(0.65  0.143 250)",
    500: "oklch(0.55  0.175 250)", // primary action
    600: "oklch(0.47  0.175 250)",
    700: "oklch(0.39  0.163 250)",
    800: "oklch(0.31  0.143 250)", // hover state
    900: "oklch(0.24  0.113 250)",
    950: "oklch(0.17  0.083 250)",
  },

  // ── Semantic ─────────────────────────────────────
  semantic: {
    success: "oklch(0.62 0.17  145)",
    successSubtle: "oklch(0.95 0.04  145)",
    warning: "oklch(0.75 0.17   85)",
    warningSubtle: "oklch(0.97 0.04   85)",
    error: "oklch(0.58 0.245  27)", // matches your --destructive
    errorSubtle: "oklch(0.96 0.04   27)",
    info: "oklch(0.60 0.175 250)",
    infoSubtle: "oklch(0.95 0.04  250)",
  },
} as const;

export const typography = {
  fontFamily: {
    sans: "var(--font-sans)",
    mono: "var(--font-mono)",
    display: "var(--font-display)",
  },
  fontSize: {
    xs: ["0.75rem", { lineHeight: "1rem" }],
    sm: ["0.875rem", { lineHeight: "1.25rem" }],
    base: ["1rem", { lineHeight: "1.5rem" }],
    lg: ["1.125rem", { lineHeight: "1.75rem" }],
    xl: ["1.25rem", { lineHeight: "1.75rem" }],
    "2xl": ["1.5rem", { lineHeight: "2rem" }],
    "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
    "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
  },
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
} as const;

export const spacing = {
  px: "1px",
  0: "0",
  0.5: "0.125rem",
  1: "0.25rem",
  1.5: "0.375rem",
  2: "0.5rem",
  2.5: "0.625rem",
  3: "0.75rem",
  3.5: "0.875rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
} as const;

export const elevation = {
  sm: "0 1px 2px 0 oklch(0 0 0 / 0.05)",
  md: "0 4px 6px -1px oklch(0 0 0 / 0.07), 0 2px 4px -2px oklch(0 0 0 / 0.05)",
  lg: "0 10px 15px -3px oklch(0 0 0 / 0.08), 0 4px 6px -4px oklch(0 0 0 / 0.04)",
  xl: "0 20px 25px -5px oklch(0 0 0 / 0.09), 0 8px 10px -6px oklch(0 0 0 / 0.04)",
  "2xl": "0 25px 50px -12px oklch(0 0 0 / 0.18)",
} as const;

export const animation = {
  duration: {
    instant: "50ms",
    fast: "100ms",
    normal: "200ms",
    slow: "300ms",
    slower: "500ms",
  },
  easing: {
    linear: "linear",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
} as const;
