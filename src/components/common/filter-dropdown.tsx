"use client";

import { ChevronDown, X } from "lucide-react";
import { ReactNode, useRef, useState } from "react";

import { useOutsideClick } from "@/hooks/use-outside-click";
import { cn } from "@/lib/utils";

interface FilterDropdownProps {
  label: string;
  icon?: ReactNode;
  hasValue: boolean;
  onClear: () => void;
  align?: "left" | "right";
  children: ReactNode;
}

export function FilterDropdown({
  label,
  icon,
  hasValue,
  onClear,
  align = "left",
  children,
}: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useOutsideClick(ref, () => setOpen(false));

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "group flex h-9 w-full min-w-[160px] items-center gap-2 rounded-[4px] border border-border bg-white px-3.5 text-[11px] font-semibold text-foreground shadow-sm transition-colors",
          !hasValue &&
            "text-muted-foreground hover:border-foreground/20 hover:text-foreground",
        )}
      >
        {icon && <span className="text-muted-foreground">{icon}</span>}
        <span className="truncate flex-1 text-left">{label}</span>

        {hasValue ? (
          <X
            className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground"
            onClick={(e) => {
              e.stopPropagation();
              onClear();
              setOpen(false);
            }}
          />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground/60" />
        )}
      </button>

      {open && (
        <div
          className={cn(
            "absolute top-[calc(100%+6px)] z-50 min-w-[220px] rounded-[6px] border border-border bg-white p-1 shadow-lg",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}
