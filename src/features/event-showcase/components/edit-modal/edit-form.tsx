"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";

import { cn } from "@/lib/utils";

import { updateEvent } from "../../actions/update-event";
import { Event } from "../../types";
import { EditEventSchema, editEventSchema } from "./schema";

interface EditEventFormProps {
  event: Event;
  onSuccess: () => void;
  onCancel: () => void;
}

export function EditEventForm({
  event,
  onSuccess,
  onCancel,
}: EditEventFormProps) {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<EditEventSchema>({
    resolver: zodResolver(editEventSchema),
    defaultValues: {
      name: event.name,
      date: event.date,
      time: event.time,
      venue: event.venue,
      capacity: event.capacity,
    },
  });

  function onSubmit(data: EditEventSchema) {
    startTransition(async () => {
      const result = await updateEvent(event.id, data);
      if (result.success) onSuccess();
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {/* Event Name */}
      <Field label="Event Name" error={errors.name?.message}>
        <input
          {...register("name")}
          placeholder="e.g. Summer Sessions: Mahogany"
          className={inputCls(!!errors.name)}
        />
      </Field>

      {/* Date + Time */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Date" error={errors.date?.message}>
          <input
            {...register("date")}
            placeholder="Sat 23 Aug"
            className={inputCls(!!errors.date)}
          />
        </Field>
        <Field label="Time" error={errors.time?.message}>
          <input
            {...register("time")}
            placeholder="7:30 PM"
            className={inputCls(!!errors.time)}
          />
        </Field>
      </div>

      {/* Venue */}
      <Field label="Venue" error={errors.venue?.message}>
        <input
          {...register("venue")}
          placeholder="The Warehouse, SF"
          className={inputCls(!!errors.venue)}
        />
      </Field>

      {/* Capacity */}
      <Field label="Capacity" error={errors.capacity?.message}>
        <input
          {...register("capacity", { valueAsNumber: true })}
          type="number"
          min={1}
          placeholder="200"
          className={inputCls(!!errors.capacity)}
        />
      </Field>

      {/* Footer */}
      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          className="rounded-[6px] border border-neutral-200 px-4 py-2 text-[12px] font-medium text-neutral-600 transition-colors hover:bg-neutral-50 disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending || !isDirty}
          className={cn(
            "rounded-[6px] bg-neutral-900 px-4 py-2 text-[12px] font-semibold text-white",
            "transition-all hover:bg-neutral-700 active:scale-[0.98]",
            "disabled:cursor-not-allowed disabled:opacity-40",
            isPending && "animate-pulse",
          )}
        >
          {isPending ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}

// ── helpers ──────────────────────────────────────────────────

function inputCls(hasError: boolean) {
  return cn(
    "w-full rounded-[6px] border bg-neutral-50 px-3 py-2 text-[13px] text-neutral-800",
    "outline-none transition-all placeholder:text-neutral-300",
    "focus:bg-white focus:border-neutral-400",
    hasError
      ? "border-red-300 bg-red-50/40 focus:border-red-400"
      : "border-neutral-200",
  );
}

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, error, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
        {label}
      </span>
      {children}
      {error && (
        <span className="text-[11px] font-medium text-red-500">{error}</span>
      )}
    </label>
  );
}
