import type { InvitationPreviewProps } from "./types";
import { PALETTE_HEX_MAP } from "./utils";

const FONT_STYLE_CLASSES = {
  Classic: {
    heading: "font-serif tracking-tight font-normal",
    sub: "font-serif italic text-neutral-500",
  },
  Elegant: {
    heading: "font-sans tracking-tight font-extralight",
    sub: "font-sans font-light tracking-wide text-neutral-400",
  },
  Bold: {
    heading: "font-sans font-black tracking-tighter uppercase",
    sub: "font-mono text-xs tracking-wider uppercase text-neutral-500",
  },
  Minimal: {
    heading: "font-mono font-medium tracking-tight",
    sub: "font-mono text-xs tracking-normal text-neutral-500",
  },
} as const;

export function InvitationPreview({
  content,
  design,
  className = "",
}: InvitationPreviewProps) {
  const accentColor = PALETTE_HEX_MAP[design.palette];
  const fonts = FONT_STYLE_CLASSES[design.fontStyle];
  const monogram = (content.name || "").trim().charAt(0).toUpperCase();

  return (
    <div
      className={`relative rounded-[24px] overflow-hidden aspect-[4/5] w-full flex flex-col bg-white transition-all duration-500 ease-out ${className}`}
      style={{
        background: `
          radial-gradient(100% 100% at 50% 0%, ${accentColor}0D 0%, transparent 70%),
          radial-gradient(80% 60% at 80% 100%, ${accentColor}08 0%, transparent 100%),
          #FFFFFF
        `,
        border: `1px solid rgba(0, 0, 0, 0.04)`,
        boxShadow: `
          0 1px 2px rgba(0, 0, 0, 0.02),
          0 4px 16px rgba(0, 0, 0, 0.02),
          0 24px 48px -12px rgba(0, 0, 0, 0.06),
          0 40px 80px -20px rgba(0, 0, 0, 0.08)
        `,
      }}
      aria-label="Invitation card preview"
    >
      {/* Micro-dot grid mesh texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20'><circle cx='2' cy='2' r='0.6' fill='%23000'/></svg>\")",
        }}
      />

      {/* Ambient blur light leak */}
      <div
        className="pointer-events-none absolute top-0 left-1/4 w-1/2 h-1/3 rounded-full blur-[60px] opacity-30"
        style={{
          background: `radial-gradient(circle, ${accentColor}44 0%, transparent 80%)`,
        }}
        aria-hidden="true"
      />

      {/* Minimal outer hairline framing */}
      <div
        className="pointer-events-none absolute inset-4 rounded-[10px]"
        style={{ border: `1px solid rgba(0, 0, 0, 0.02)` }}
        aria-hidden="true"
      />

      {/* Corner marks */}
      <CornerMark color={accentColor} position="top-left" />
      <CornerMark color={accentColor} position="top-right" />
      <CornerMark color={accentColor} position="bot-left" />
      <CornerMark color={accentColor} position="bot-right" />

      {/* Content Body */}
      {/* ADJUSTED: Increased horizontal padding (px-16) so text scales beautifully across the wider space */}
      <div className="relative flex flex-col items-center justify-center flex-1 px-16 py-14 text-center gap-4">
        {content.classOf && (
          <div className="flex items-center gap-2">
            <p
              className="text-[10px] tracking-[0.4em] font-medium uppercase text-neutral-400"
              style={{ color: `${accentColor}CC` }}
            >
              {content.classOf}
            </p>
          </div>
        )}

        {/* Monogram Seal */}
        {monogram && (
          <div
            className="mt-2 flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-500 hover:scale-105"
            style={{
              border: `1px solid rgba(0, 0, 0, 0.06)`,
              background: "#FFFFFF",
              boxShadow: `
                0 2px 8px -2px rgba(0, 0, 0, 0.05),
                inset 0 1px 1px rgba(255, 255, 255, 0.8)
              `,
            }}
            aria-hidden="true"
          >
            <span
              className="text-xs font-mono font-medium tracking-tighter"
              style={{ color: accentColor }}
            >
              {monogram}
            </span>
          </div>
        )}

        {/* Premium Typography Heading */}
        <h1
          className={`text-[2.25rem] font-normal leading-[1.15] text-neutral-900 mt-2 ${fonts.heading}`}
          style={{
            fontFamily:
              design.fontStyle === "Classic"
                ? "ui-serif, Georgia, serif"
                : undefined,
          }}
        >
          {content.name}
        </h1>

        {/* Minimalist Divider */}
        <div
          className="mt-1 flex items-center justify-center w-6 h-px bg-neutral-200"
          aria-hidden="true"
          style={{ backgroundColor: `${accentColor}33` }}
        />

        {/* ADJUSTED: Max width reduced slightly to ensure text wraps nicely on the wider layout */}
        <p className={`text-[13px] leading-relaxed max-w-[75%] ${fonts.sub}`}>
          {content.message}
        </p>

        {/* Event Meta Blocks */}
        <div className="mt-4 space-y-1.5">
          <p className="text-[14px] font-medium tracking-tight text-neutral-800">
            {content.date}
          </p>
          <p className="text-[11px] tracking-widest uppercase font-medium text-neutral-400">
            {content.venue}
          </p>
        </div>
      </div>

      {/* Footer / CTA Element */}
      <div className="relative pb-8 px-16 text-center">
        <p
          className="text-[9px] font-semibold text-neutral-400 tracking-[0.35em] uppercase"
          style={{ color: `${accentColor}A3` }}
        >
          RSVP · {content.rsvpUrl.toUpperCase()}
        </p>
      </div>
    </div>
  );
}

// ─── Precision Corner Marks ──────────────────────────────────────────────────

type CornerPosition = "top-left" | "top-right" | "bot-left" | "bot-right";

function CornerMark({
  color,
  position,
}: {
  color: string;
  position: CornerPosition;
}) {
  const posClass = {
    "top-left": "top-6 left-6",
    "top-right": "top-6 right-6",
    "bot-left": "bottom-6 left-6",
    "bot-right": "bottom-6 right-6",
  }[position];

  const isTop = position.startsWith("top");
  const isLeft = position.endsWith("left");

  return (
    <span
      className={`absolute ${posClass} w-2.5 h-2.5 opacity-40`}
      aria-hidden="true"
      style={{
        borderTop: isTop ? `1px solid ${color}` : "none",
        borderBottom: !isTop ? `1px solid ${color}` : "none",
        borderLeft: isLeft ? `1px solid ${color}` : "none",
        borderRight: !isLeft ? `1px solid ${color}` : "none",
      }}
    />
  );
}
