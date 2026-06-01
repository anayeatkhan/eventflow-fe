import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

import { EventType } from "../data/event-types";

interface EventTypeCardProps {
  eventType: EventType;
  selected: boolean;
  disabled: boolean;
  disabledReason: string | null;
  onSelect: (id: EventType["id"]) => void;
}

export function EventTypeCard({
  eventType,
  selected,
  onSelect,
  disabled,
  disabledReason,
}: EventTypeCardProps) {
  const Icon = eventType.icon;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onSelect(eventType.id)}
      className={cn(
        // base
        "group relative flex flex-col gap-3 rounded-2xl border bg-white p-5 text-left",
        "transition-all duration-150 focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-amber-500 focus-visible:ring-offset-2 w-full",
        // states
        selected
          ? "border-amber-400 shadow-[0_0_0_1px] shadow-amber-400"
          : "border-stone-200 hover:border-stone-300 hover:shadow-sm",
      )}
      disabled={disabled}
    >
      {/* Selected badge */}
      {selected && (
        <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400">
          <Check className="h-3 w-3 text-white" strokeWidth={3} />
        </span>
      )}

      {/* Icon */}
      <span
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-150",
          selected
            ? "bg-amber-50 text-amber-500"
            : "bg-stone-100 text-stone-500 group-hover:bg-stone-200",
        )}
      >
        <Icon className="h-5 w-5" />
      </span>

      {/* Text */}
      <span className="flex flex-col gap-1">
        <span className="text-sm font-semibold text-stone-900">
          {eventType.label}
        </span>
        <span className="text-xs leading-snug text-stone-400">
          {eventType.description}
        </span>
      </span>

      {disabledReason && (
        <span className="text-[10px] text-red-500 font-medium tracking-wide mt-1">
          {disabledReason}
        </span>
      )}
    </button>
  );
}
