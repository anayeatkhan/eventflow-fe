import { Globe, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";

export type LocationMode = "venue" | "online";

const MODES: ReadonlyArray<{
  value: LocationMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { value: "venue", label: "Venue", icon: MapPin },
  { value: "online", label: "Online", icon: Globe },
];

type Props = {
  value: LocationMode;
  onChange: (mode: LocationMode) => void;
  name: string; // for a11y grouping
};

export function LocationModeToggle({ value, onChange, name }: Props) {
  return (
    <div role="radiogroup" aria-label="Location type" className="flex gap-2">
      {MODES.map(({ value: v, label, icon: Icon }) => {
        const active = v === value;
        return (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={active}
            name={name}
            onClick={() => onChange(v)}
            className={cn(
              "inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900",
              active
                ? "border-zinc-900 bg-zinc-900 text-white"
                : "border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        );
      })}
    </div>
  );
}
