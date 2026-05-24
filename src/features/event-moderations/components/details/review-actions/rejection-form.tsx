import { AlertCircleIcon, XIcon } from "lucide-react";

import { REJECT_PRESETS } from "./presets";

interface Props {
  reason: string;
  isPending: boolean;
  onReasonChange: (reason: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export function RejectionForm({
  reason,
  isPending,
  onReasonChange,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <div className="space-y-3">
      <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-red-600">
        <AlertCircleIcon className="h-4 w-4" />
        Provide Rejection Reason
      </p>

      <div className="flex flex-wrap gap-1.5">
        {REJECT_PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => onReasonChange(preset)}
            className={`rounded-[3px] border px-2.5 py-0.5 text-[11px] font-medium transition-all duration-150 ${
              reason === preset
                ? "border-red-300 bg-red-100 text-red-700"
                : "border-neutral-200 bg-white text-neutral-600 hover:border-red-200 hover:text-red-600"
            }`}
          >
            {preset}
          </button>
        ))}
      </div>

      <textarea
        value={reason}
        onChange={(e) => onReasonChange(e.target.value)}
        placeholder="Or write a custom reason…"
        rows={2}
        className="w-full resize-none rounded-[3px] border border-neutral-200 bg-white px-3 py-2 text-[11px] text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-red-300"
      />

      <div className="flex flex-wrap gap-2">
        <button
          onClick={onConfirm}
          disabled={!reason.trim() || isPending}
          className="inline-flex items-center gap-1.5 rounded-[3px] bg-red-600 px-4 py-2 text-xs font-bold text-white transition-all duration-150 hover:bg-red-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <XIcon className="h-3.5 w-3.5" />
          Confirm Rejection
        </button>

        <button
          onClick={onCancel}
          disabled={isPending}
          className="inline-flex items-center rounded-[3px] border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-600 transition-all duration-150 hover:bg-neutral-50 active:scale-95 disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
