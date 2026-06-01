import { clsx } from "clsx";
import React from "react";
import { Controller, useFormContext } from "react-hook-form";

interface ToggleFieldProps {
  field: {
    name: string;
    label: string;
    description?: string;
  };
}

export const ToggleField: React.FC<ToggleFieldProps> = ({ field }) => {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={field.name}
      render={({ field: { onChange, value } }) => {
        const isChecked = !!value;

        return (
          <div className="flex items-start justify-between gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/30 transition-colors duration-200">
            <div className="flex flex-col gap-0.5">
              <label
                htmlFor={field.name}
                className="text-sm font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
              >
                {field.label}
              </label>
              {field.description && (
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-[85%]">
                  {field.description}
                </p>
              )}
            </div>

            <button
              id={field.name}
              type="button"
              role="switch"
              aria-checked={isChecked}
              onClick={() => onChange(!isChecked)}
              className={clsx(
                "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out outline-none focus:ring-4 focus:ring-indigo-500/20",
                isChecked ? "bg-indigo-600" : "bg-slate-200 dark:bg-slate-800",
              )}
            >
              <span
                aria-hidden="true"
                className={clsx(
                  "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                  isChecked ? "translate-x-5" : "translate-x-0",
                )}
              />
            </button>
          </div>
        );
      }}
    />
  );
};
