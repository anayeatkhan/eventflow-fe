import { clsx } from "clsx";
import React from "react";
import { Controller, useFormContext } from "react-hook-form";

interface CheckboxOption {
  value: string;
  label: string;
}

interface CheckboxGroupFieldProps {
  field: {
    name: string;
    label: string;
    options: CheckboxOption[];
    hint?: string;
    required?: boolean;
  };
}

export const CheckboxGroupField: React.FC<CheckboxGroupFieldProps> = ({
  field,
}) => {
  const { control } = useFormContext();
  const errorId = `${field.name}-error`;
  const hintId = `${field.name}-hint`;

  return (
    <div className="flex flex-col gap-2 w-full">
      <div>
        <legend className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-0.5">
          {field.label}
          {field.required && (
            <span className="text-rose-500" aria-hidden="true">
              *
            </span>
          )}
        </legend>
        {field.hint && (
          <p
            id={hintId}
            className="text-xs text-slate-500 dark:text-slate-400 mt-0.5"
          >
            {field.hint}
          </p>
        )}
      </div>

      <Controller
        control={control}
        name={field.name}
        defaultValue={[]}
        render={({ field: { onChange, value }, fieldState: { error } }) => {
          const currentValues: string[] = Array.isArray(value)
            ? (value as string[])
            : [];

          const handleCheckboxChange = (
            optionValue: string,
            checked: boolean,
          ) => {
            if (checked) {
              onChange([...currentValues, optionValue]);
            } else {
              onChange(currentValues.filter((v: string) => v !== optionValue));
            }
          };

          return (
            <div className="flex flex-col gap-2.5 mt-1">
              <fieldset
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                aria-invalid={!!error}
                aria-describedby={
                  clsx(field.hint && hintId, error && errorId) || undefined
                }
              >
                {field.options.map((option) => {
                  const isChecked = currentValues.includes(option.value);
                  const optionId = `${field.name}-${option.value}`;

                  return (
                    <label
                      key={option.value}
                      htmlFor={optionId}
                      className={clsx(
                        "flex items-center gap-3 p-3 rounded-xl border text-sm font-medium cursor-pointer transition-all duration-150 select-none",
                        isChecked
                          ? "border-indigo-600 bg-indigo-50/20 text-indigo-900 dark:text-indigo-100 dark:bg-indigo-950/10"
                          : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/50",
                      )}
                    >
                      <input
                        id={optionId}
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) =>
                          handleCheckboxChange(option.value, e.target.checked)
                        }
                        className="h-4 w-4 rounded border-slate-300 text-indigo-600 accent-indigo-600 focus:ring-indigo-500 dark:border-slate-700 bg-transparent"
                      />
                      <span>{option.label}</span>
                    </label>
                  );
                })}
              </fieldset>

              {error && (
                <p
                  id={errorId}
                  className="text-xs font-medium text-rose-500 animate-in fade-in duration-150"
                  role="alert"
                >
                  {error.message}
                </p>
              )}
            </div>
          );
        }}
      />
    </div>
  );
};
