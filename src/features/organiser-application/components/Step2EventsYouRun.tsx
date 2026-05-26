"use client";

import { useController, useFormContext, useWatch } from "react-hook-form";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import type { OrganiserApplicationData } from "../schemas/organiser-application.schema";

// ── Category definitions ────────────────────────────
const CATEGORIES = [
  { label: "Music", dotColor: "bg-red-500" },
  { label: "Tech", dotColor: "bg-purple-500" },
  { label: "Sports", dotColor: "bg-cyan-500" },
  { label: "Food", dotColor: "bg-green-500" },
  { label: "Nightlife", dotColor: "bg-pink-500" },
  { label: "Workshops", dotColor: "bg-blue-500" },
  { label: "Arts", dotColor: "bg-red-500" },
  { label: "Community", dotColor: "bg-emerald-500" },
  { label: "Business", dotColor: "bg-violet-500" },
] as const;

// ── Select options ──────────────────────────────────
const EVENTS_PER_YEAR_OPTIONS = [
  "1 – 6",
  "7 – 12",
  "13 – 24",
  "25 – 50",
  "50+",
] as const;

const ATTENDANCE_OPTIONS = [
  "1 – 50",
  "50 – 200",
  "200 – 500",
  "500 – 2000",
  "2000+",
] as const;

type ControlledSelectProps = {
  label: string;
  name: keyof OrganiserApplicationData;
  placeholder: string;
  options: readonly string[];
};

function ControlledSelect({
  label,
  name,
  placeholder,
  options,
}: ControlledSelectProps) {
  const {
    field,
    fieldState: { error },
  } = useController<OrganiserApplicationData>({ name });

  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      {/* safe cast: ControlledSelect is only used with string-typed fields */}
      <Select value={field.value as string} onValueChange={field.onChange}>
        <SelectTrigger
          id={name}
          className={cn(
            "h-10 w-full rounded-md border-neutral-200 px-3 text-base",
            !field.value && "text-muted-foreground",
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error?.message && (
        <p className="text-xs text-red-500">{error.message}</p>
      )}
    </div>
  );
}

export default function Step2EventsYouRun() {
  const {
    setValue,
    register: registerFn,
    formState: { errors },
  } = useFormContext<OrganiserApplicationData>();

  const selectedCategories =
    (useWatch<OrganiserApplicationData>({ name: "categories" }) as
      | string[]
      | undefined) ?? [];

  const toggleCategory = (label: string) => {
    const next = selectedCategories.includes(label)
      ? selectedCategories.filter((c) => c !== label)
      : [...selectedCategories, label];
    setValue("categories", next, { shouldValidate: true });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
          Tell us about your events.
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          What you run, how often, and how big.
        </p>
      </div>

      {/* Categories – 3×3 pill grid */}
      <div className="space-y-1.5">
        <Label>Categories you run</Label>
        <div className="grid grid-cols-3 gap-3">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategories.includes(cat.label);
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => toggleCategory(cat.label)}
                className={cn(
                  "flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all duration-150",
                  isSelected
                    ? "border-amber-400 bg-amber-50 text-amber-800 shadow-sm"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:bg-neutral-50",
                )}
              >
                <span
                  className={cn(
                    "h-2.5 w-2.5 shrink-0 rounded-full",
                    cat.dotColor,
                  )}
                />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
        {errors.categories?.message ? (
          <p className="text-xs text-red-500">{errors.categories.message}</p>
        ) : (
          <p className="text-xs text-neutral-400">
            Pick all that apply. We use this to match you with the right
            tooling.
          </p>
        )}
      </div>

      {/* Events per year + Typical attendance — side by side */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ControlledSelect
          label="Events per year"
          name="eventsPerYear"
          placeholder="13 – 24"
          options={EVENTS_PER_YEAR_OPTIONS}
        />
        <ControlledSelect
          label="Typical attendance"
          name="typicalAttendance"
          placeholder="200 – 500"
          options={ATTENDANCE_OPTIONS}
        />
      </div>

      {/* Where do you host? */}
      <div className="space-y-1.5">
        <Label htmlFor="venues">Where do you host?</Label>
        <Textarea
          id="venues"
          placeholder="Specific venues, cities, or online — whatever applies."
          className="min-h-[100px] rounded-md border-neutral-200 text-base"
          {...registerFn("venues")}
        />
        {errors.venues?.message ? (
          <p className="text-xs text-red-500">{errors.venues.message}</p>
        ) : (
          <p className="text-xs text-neutral-400">
            Specific venues, cities, or online — whatever applies.
          </p>
        )}
      </div>
    </div>
  );
}
