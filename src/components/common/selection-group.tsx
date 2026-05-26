import { iconRegistry } from "@/features/event-publishing/creation/components/form-engine/registry/icon-registry";
import { SelectionOption } from "@/features/event-publishing/creation/components/form-engine/types/form.types";
import { cn } from "@/lib/utils";

// type Option<T extends string> = {
//   value: T;
//   label: string;
//   description: string;
//   icon: IconName;
//   iconClass: string;
// };

function SelectionCard<T extends string>({
  option,
  selected,
  onSelect,
}: {
  option: SelectionOption<T>;
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = iconRegistry[option.ui.icon];
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      onKeyDown={(e) => e.key === " " && onSelect()}
      className={cn(
        "flex items-center gap-3 rounded-xl border bg-white px-4 py-3 text-left",
        "transition-all duration-100 focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-stone-800 focus-visible:ring-offset-2 w-full cursor-pointer",
        selected
          ? "border-stone-800 ring-1 ring-stone-800"
          : "border-stone-200 hover:border-stone-400",
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
          option.ui.iconClass,
        )}
      >
        <Icon />
      </span>
      <span className="flex flex-col">
        <span className="text-sm font-semibold text-stone-900">
          {option.label}
        </span>
        <span className="text-xs text-stone-400">{option.description}</span>
      </span>
    </button>
  );
}

export function SelectionGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: SelectionOption<T>[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400">
        {label}
      </p>
      <div role="radiogroup" aria-label={label} className="flex flex-col gap-2">
        {options.map((opt) => (
          <SelectionCard
            key={opt.value}
            option={opt}
            selected={value === opt.value}
            onSelect={() => onChange(opt.value)}
          />
        ))}
      </div>
    </div>
  );
}
