import { cn } from "@/lib/utils";

import { EventTemplate } from "../data/event-types";

interface TemplateCardProps {
  template: EventTemplate;
  selected: boolean;
  onSelect: (id: EventTemplate["id"]) => void;
}

export function TemplateCard({
  template,
  selected,
  onSelect,
}: TemplateCardProps) {
  const Icon = template.icon;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => onSelect(template.id)}
      className={cn(
        "group flex flex-col gap-3 rounded-2xl border bg-white p-4 text-left",
        "transition-all duration-150 focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-amber-500 focus-visible:ring-offset-2 w-full",
        selected
          ? "border-amber-400 shadow-[0_0_0_1px] shadow-amber-400"
          : "border-stone-200 hover:border-stone-300 hover:shadow-sm",
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-150",
          selected
            ? "bg-amber-50 text-amber-500"
            : "bg-stone-100 text-stone-400 group-hover:bg-stone-200",
        )}
      >
        <Icon className="h-4 w-4" />
      </span>

      <span className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-stone-900">
          {template.label}
        </span>
        <span className="text-xs text-stone-400">
          {template.tags.join(" · ")}
        </span>
      </span>
    </button>
  );
}
