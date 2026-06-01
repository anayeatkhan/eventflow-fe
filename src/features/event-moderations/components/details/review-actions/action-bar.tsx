import { CheckIcon, XIcon } from "lucide-react";

interface Props {
  isPending: boolean;
  onApprove: () => void;
  onRejectClick: () => void;
}

export function ActionBar({ isPending, onApprove, onRejectClick }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <p className="mr-2 text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-600">
        Awaiting Review
      </p>

      <button
        onClick={onApprove}
        disabled={isPending}
        className="inline-flex items-center gap-1.5 rounded-[3px] bg-emerald-500 px-4 py-2 text-xs font-bold text-white transition-all duration-150 hover:bg-emerald-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <CheckIcon className="h-3.5 w-3.5" />
        Approve
      </button>

      <button
        onClick={onRejectClick}
        disabled={isPending}
        className="inline-flex items-center gap-1.5 rounded-[3px] border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition-all duration-150 hover:bg-red-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <XIcon className="h-3.5 w-3.5" />
        Reject
      </button>
    </div>
  );
}
