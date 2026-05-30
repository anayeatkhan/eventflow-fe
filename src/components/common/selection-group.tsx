"use client";

import React from "react";

import { iconRegistry } from "@/features/event-publishing/creation/components/form-engine/registry/icon-registry";
import { SelectionOption } from "@/features/event-publishing/creation/components/form-engine/types/form.types";
import { cn } from "@/lib/utils";

interface SelectionCardProps<T extends string> {
  option: SelectionOption<T>;
  selected: boolean;
  onSelect: () => void;
}

function SelectionCard<T extends string>({
  option,
  selected,
  onSelect,
}: SelectionCardProps<T>) {
  const Icon = iconRegistry[option.ui.icon];

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        // Base Layout & Sizing
        "group flex w-full items-center gap-3.5 rounded-2xl border bg-white p-4 text-left",
        "transition-all duration-200 ease-out cursor-pointer focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2",
        // Interactive Dynamic States
        selected
          ? "border-stone-950 shadow-[0_0_0_1px_rgba(12,10,9,1)] bg-white"
          : "border-stone-200 hover:border-stone-300 hover:bg-stone-50/40 hover:shadow-sm",
      )}
    >
      {/* Icon Frame Wrapper */}
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-200",
          "group-hover:scale-[1.03]",
          option.ui.iconClass,
        )}
      >
        <Icon className="h-5 w-5 stroke-[2]" />
      </span>

      {/* Copy Block */}
      <span className="flex flex-col gap-0.5 min-w-0">
        <span className="text-sm font-semibold tracking-tight text-stone-900 antialiased">
          {option.label}
        </span>
        <span className="text-xs text-stone-400 leading-normal antialiased chunk-normalize">
          {option.description}
        </span>
      </span>
    </button>
  );
}

interface SelectionGroupProps<T extends string> {
  label: string;
  options: SelectionOption<T>[];
  value: T;
  onChange: (v: T) => void;
}

export function SelectionGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: SelectionGroupProps<T>) {
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    currentIndex: number,
  ) => {
    let nextIndex: number | null = null;

    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % options.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + options.length) % options.length;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      onChange(options[nextIndex].value);

      // Selectively shifts keyboard focus dynamically to match selection change
      const groupContainer = e.currentTarget;
      const buttons = groupContainer.querySelectorAll<HTMLButtonElement>(
        'button[role="radio"]',
      );
      buttons[nextIndex]?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-2.5 w-full">
      {/* Category Heading Label */}
      <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400/90 select-none antialiased">
        {label}
      </p>

      {/* Responsive Grid Pipeline */}
      <div
        role="radiogroup"
        aria-label={label}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 w-full"
      >
        {options.map((opt, idx) => (
          <div
            key={opt.value}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className="w-full flex"
          >
            <SelectionCard
              option={opt}
              selected={value === opt.value}
              onSelect={() => onChange(opt.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
