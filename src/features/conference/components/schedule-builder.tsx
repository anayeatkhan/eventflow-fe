"use client";
import { Plus, Settings2, Trash2 } from "lucide-react";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

import { useConferenceStore } from "../store";
import type { ConferenceDay, DayId } from "../types";
import { parseTime, toTimeInputValue } from "../utils";
import { ScheduleGrid } from "./schedule-grid";

export function ScheduleBuilder() {
  // useShallow prevents a new array reference on every render, fixing the
  // "getServerSnapshot should be cached" / infinite-loop errors.
  const days = useConferenceStore(
    useShallow((s) =>
      Object.values(s.days).sort((a, b) => a.position - b.position),
    ),
  );
  const addDay = useConferenceStore((s) => s.addDay);

  const [activeDayId, setActiveDayId] = useState<DayId | null>(
    days[0]?.id ?? null,
  );

  // Pure derivation during render — never call setState here.
  // If the stored activeDayId is no longer valid, fall back to the first day.
  const validActiveDayId: DayId | null =
    days.length === 0
      ? null
      : activeDayId && days.some((d) => d.id === activeDayId)
        ? activeDayId
        : days[0].id;

  const activeDay = days.find((d) => d.id === validActiveDayId) ?? null;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">Schedule</h2>
          <p className="text-sm text-muted-foreground">
            Configure days, tracks, and sessions.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 rounded-lg border bg-card p-1">
            {days.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveDayId(d.id)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  d.id === validActiveDayId
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                {d.label}
              </button>
            ))}
            {days.length === 0 ? (
              <span className="px-3 py-1.5 text-sm text-muted-foreground">
                No days yet
              </span>
            ) : null}
          </div>
          {activeDay ? <DaySettingsPopover day={activeDay} /> : null}
          <Button size="sm" variant="outline" onClick={() => addDay()}>
            <Plus className="mr-1.5 h-3.5 w-3.5" /> Day
          </Button>
        </div>
      </div>

      {activeDay ? (
        <ScheduleGrid day={activeDay} />
      ) : (
        <div className="rounded-xl border border-dashed bg-card p-12 text-center">
          <p className="text-sm text-muted-foreground">
            Add a day to start building your schedule.
          </p>
          <Button className="mt-4" onClick={() => addDay()}>
            <Plus className="mr-1.5 h-4 w-4" /> Add first day
          </Button>
        </div>
      )}
    </section>
  );
}

function DaySettingsPopover({ day }: { day: ConferenceDay }) {
  const updateDay = useConferenceStore((s) => s.updateDay);
  const removeDay = useConferenceStore((s) => s.removeDay);
  const dayCount = useConferenceStore((s) => Object.keys(s.days).length);

  const [label, setLabel] = useState(day.label);
  const [start, setStart] = useState(toTimeInputValue(day.startMinutes));
  const [end, setEnd] = useState(toTimeInputValue(day.endMinutes));

  // Sync local fields when the active day switches — render-time guard.
  const [syncedDayId, setSyncedDayId] = useState(day.id);
  if (day.id !== syncedDayId) {
    setSyncedDayId(day.id);
    setLabel(day.label);
    setStart(toTimeInputValue(day.startMinutes));
    setEnd(toTimeInputValue(day.endMinutes));
  }

  const commit = () => {
    const s = parseTime(start);
    const e = parseTime(end);
    updateDay(day.id, {
      label: label.trim() || day.label,
      ...(s !== null ? { startMinutes: s } : {}),
      ...(e !== null && (s === null || e > s) ? { endMinutes: e } : {}),
    });
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="sm" variant="ghost" aria-label="Day settings">
          <Settings2 className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72 space-y-3">
        <div className="grid gap-2">
          <Label htmlFor="day-label">Label</Label>
          <Input
            id="day-label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onBlur={commit}
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="grid gap-2">
            <Label htmlFor="day-start">Starts</Label>
            <Input
              id="day-start"
              type="time"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              onBlur={commit}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="day-end">Ends</Label>
            <Input
              id="day-end"
              type="time"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              onBlur={commit}
            />
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start text-destructive hover:text-destructive"
          disabled={dayCount <= 1}
          onClick={() => removeDay(day.id)}
        >
          <Trash2 className="mr-2 h-4 w-4" /> Remove day
        </Button>
      </PopoverContent>
    </Popover>
  );
}
