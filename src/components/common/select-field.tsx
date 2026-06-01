import { clsx } from "clsx";
import React from "react";
import { Controller, useFormContext } from "react-hook-form";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  field: {
    name: string;
    label: string;
    options: SelectOption[];
    hint?: string;
    placeholder?: string;
    required?: boolean;
  };
  value?: string;
}

export const SelectField: React.FC<SelectFieldProps> = ({ field }) => {
  const { control } = useFormContext();
  const errorId = `${field.name}-error`;
  const hintId = `${field.name}-hint`;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label
        htmlFor={field.name}
        className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-0.5"
      >
        {field.label}
        {field.required && (
          <span className="text-rose-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {field.hint && (
        <p id={hintId} className="text-xs text-slate-500 dark:text-slate-400">
          {field.hint}
        </p>
      )}

      <Controller
        control={control}
        name={field.name}
        render={({
          field: { onChange, value, onBlur, ref },
          fieldState: { error },
        }) => (
          <div className="relative mt-1">
            <select
              id={field.name}
              ref={ref}
              value={value as string}
              onChange={onChange}
              onBlur={onBlur}
              aria-invalid={!!error}
              aria-describedby={
                clsx(field.hint && hintId, error && errorId) || undefined
              }
              className={clsx(
                "w-full h-10 px-3 pr-10 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-lg border text-sm font-medium transition-all duration-200 outline-none appearance-none cursor-pointer",
                error
                  ? "border-rose-500 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10"
                  : "border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 hover:border-slate-300 dark:hover:border-slate-700",
              )}
            >
              {field.placeholder && (
                <option value="" disabled className="text-slate-400">
                  {field.placeholder}
                </option>
              )}
              {field.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {/* Custom SVG Chevron Arrow down (Saves setup bundle bloat instead of importing Lucide icons) */}
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>

            {error && (
              <p
                id={errorId}
                className="mt-1.5 text-xs font-medium text-rose-500 animate-in fade-in duration-150"
                role="alert"
              >
                {error.message}
              </p>
            )}
          </div>
        )}
      />
    </div>
  );
};
