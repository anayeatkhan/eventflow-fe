"use client";
import { Controller, useFormContext } from "react-hook-form";

import type { FormField, FormValues } from "../../types/form.types";
import { type LocationMode, LocationModeToggle } from "./mode-toggle";
import { OnlinePicker } from "./online-picker";
import { VenuePicker } from "./venue-picker";

type LocationValue = FormValues["location"];

// Default factories keep mode-switch state predictable
const DEFAULTS: Record<LocationMode, LocationValue> = {
  venue: { mode: "venue", address: "", coordinates: null },
  online: { mode: "online", url: "" },
};

interface Props {
  field: FormField<"location">;
}

export function LocationInput({ field }: Props) {
  const { control } = useFormContext<FormValues>();
  const inputId = `field-${field.name}`;

  return (
    <Controller
      control={control}
      name={field.name}
      render={({ field: rhf, fieldState }) => {
        const value = rhf.value ?? DEFAULTS.venue;
        const error = fieldState.error;

        const handleModeChange = (mode: LocationMode) => {
          if (mode === value.mode) return;
          rhf.onChange(DEFAULTS[mode]);
        };

        return (
          <fieldset className="space-y-3">
            {field.label && (
              <legend className="text-sm font-semibold text-zinc-900">
                {field.label}
              </legend>
            )}

            <LocationModeToggle
              value={value.mode}
              onChange={handleModeChange}
              name={field.name}
            />

            {value.mode === "venue" ? (
              <VenuePicker
                inputId={inputId}
                value={{
                  address: value.address,
                  coordinates: value.coordinates,
                }}
                onChange={(next) => rhf.onChange({ mode: "venue", ...next })}
                error={getNestedError(error, "address")}
              />
            ) : (
              <OnlinePicker
                inputId={inputId}
                value={{ url: value.url }}
                onChange={(next) => rhf.onChange({ mode: "online", ...next })}
                error={getNestedError(error, "url")}
              />
            )}
          </fieldset>
        );
      }}
    />
  );
}

// RHF surfaces discriminated-union errors as nested objects
function getNestedError(error: unknown, key: string): string | undefined {
  if (!error || typeof error !== "object") return undefined;
  const root = error as Record<string, { message?: string } | undefined>;
  return root[key]?.message ?? (root as { message?: string }).message;
}
