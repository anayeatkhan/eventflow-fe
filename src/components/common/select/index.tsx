import React, { forwardRef } from "react";

import { cn } from "@/lib/utils";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
  error?: boolean;
}

/**
 * Select — thin, styled wrapper around <select>.
 * Accepts a flat list of { value, label } options via props
 * so the parent never needs to render <option> tags manually.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ options, error, className, ...props }, ref) {
    return (
      <div className="relative">
        <select
          ref={ref}
          className={cn(
            "w-full appearance-none rounded-lg border bg-white px-3.5 py-2.5 text-sm text-gray-900",
            "transition-colors duration-150 outline-none",
            "focus:ring-2 focus:ring-offset-0",
            error
              ? "border-red-400 focus:ring-red-200"
              : "border-gray-200 focus:border-indigo-400 focus:ring-indigo-100",
            "disabled:cursor-not-allowed disabled:bg-gray-50",
            "pr-9", // room for chevron
            className,
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Custom chevron */}
        <span
          className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400"
          aria-hidden="true"
        >
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </div>
    );
  },
);
