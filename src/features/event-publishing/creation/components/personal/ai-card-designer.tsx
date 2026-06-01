"use client";

import type { AICardDesignerProps } from "./types";

export function AICardDesigner({
  onGenerate,
  isGenerating = false,
}: AICardDesignerProps) {
  return (
    <div className="rounded-2xl bg-gray-900 text-white p-5 space-y-3">
      <div className="flex items-center gap-2">
        <SparkleIcon />
        <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
          AI Card Designer
        </span>
      </div>

      <div>
        <p className="text-base font-bold leading-snug">
          Upload a brand. Get a card.
        </p>
        <p className="text-xs text-gray-400 mt-1 leading-relaxed">
          Drop your moodboard or palette and we&apos;ll generate a card layout
          in your colours and type style.
        </p>
      </div>

      <button
        type="button"
        onClick={onGenerate}
        disabled={isGenerating}
        className="
          w-full flex items-center justify-center gap-2
          bg-amber-400 hover:bg-amber-300
          disabled:opacity-60 disabled:cursor-not-allowed
          text-gray-900 font-semibold text-sm
          rounded-xl py-3 transition-colors
        "
        aria-busy={isGenerating}
      >
        {isGenerating ? (
          <>
            <LoadingSpinner />
            Generating…
          </>
        ) : (
          <>
            <SparkleIcon className="text-gray-900" />
            Generate card design
          </>
        )}
      </button>
    </div>
  );
}

function SparkleIcon({ className = "text-amber-400" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M7 1v3M7 10v3M1 7h3M10 7h3M3.05 3.05l2.12 2.12M8.83 8.83l2.12 2.12M3.05 10.95l2.12-2.12M8.83 5.17l2.12-2.12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="7"
        cy="7"
        r="5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.3"
      />
      <path
        d="M7 1.5A5.5 5.5 0 0 1 12.5 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
