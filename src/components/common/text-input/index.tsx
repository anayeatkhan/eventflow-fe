import React, { forwardRef } from "react";

import { cn } from "@/lib/utils";

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

/**
 * TextInput — thin, styled wrapper around <input>.
 * Uses forwardRef so parent components / hook-form can register refs.
 */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput({ error, className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-gray-900",
          "placeholder:text-gray-400",
          "transition-colors duration-150 outline-none",
          "focus:ring-2 focus:ring-offset-0",
          error
            ? "border-red-400 focus:ring-red-200"
            : "border-gray-200 focus:border-indigo-400 focus:ring-indigo-100",
          "disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400",
          className,
        )}
        {...props}
      />
    );
  },
);
