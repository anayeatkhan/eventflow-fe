"use client";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { useConferenceStore } from "../store";
import type { ConferenceDay, Session, SessionId, TrackId } from "../types";
import { formatTime, minutes } from "../utils";
import { SessionDialog } from "./session-dialog";
import { SpeakerAvatar } from "./speaker-avatar";

const SLOT_MINUTES = 30;
const ROW_HEIGHT = "minmax(56px, auto)";

interface ScheduleGridProps {
  day: ConferenceDay;
}

export function ScheduleGrid({ day }: ScheduleGridProps) {
  // useShallow prevents new array references on every render, which would
  // cause Zustand's getServerSnapshot to throw "should be cached" and loop.
  const tracks = useConferenceStore(
    useShallow((s) =>
      Object.values(s.tracks)
        .filter((t) => t.dayId === day.id)
        .sort((a, b) => a.position - b.position),
    ),
  );

  const sessions = useConferenceStore(
    useShallow((s) =>
      Object.values(s.sessions).filter((ses) => ses.dayId === day.id),
    ),
  );

  // speakersById is a plain object — reference is stable across renders
  // unless a speaker actually changes, so no useShallow needed here.
  const speakersById = useConferenceStore((s) => s.speakers);

  const addTrack = useConferenceStore((s) => s.addTrack);
  const updateTrack = useConferenceStore((s) => s.updateTrack);
  const removeTrack = useConferenceStore((s) => s.removeTrack);

  const [dialogState, setDialogState] = useState<
    | { mode: "create"; trackId?: TrackId }
    | { mode: "edit"; sessionId: SessionId }
    | null
  >(null);

  const slotCount = Math.max(
    1,
    Math.ceil((day.endMinutes - day.startMinutes) / SLOT_MINUTES),
  );

  const slotStarts = useMemo(
    () =>
      Array.from({ length: slotCount }, (_, i) =>
        minutes(day.startMinutes + i * SLOT_MINUTES),
      ),
    [day.startMinutes, slotCount],
  );

  const gridTemplateColumns = `120px repeat(${Math.max(tracks.length, 1)}, minmax(180px, 1fr))`;
  const gridTemplateRows = `auto repeat(${slotCount}, ${ROW_HEIGHT})`;

  const trackIndex = (id: TrackId) => tracks.findIndex((t) => t.id === id);

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Schedule grid · {day.label}
        </div>
        <Button size="sm" variant="outline" onClick={() => addTrack(day.id)}>
          <Plus className="mr-1.5 h-3.5 w-3.5" /> Track
        </Button>
      </div>

      <div className="overflow-x-auto">
        <div
          className="grid min-w-[640px]"
          style={{ gridTemplateColumns, gridTemplateRows }}
        >
          {/* Header row */}
          <div className="border-b border-r bg-muted/30 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Time
          </div>
          {tracks.length === 0 ? (
            <div className="col-start-2 flex items-center justify-center border-b bg-muted/20 p-6 text-sm text-muted-foreground">
              No tracks yet. Click Track to add one.
            </div>
          ) : (
            tracks.map((t) => (
              <TrackHeader
                key={t.id}
                name={t.name}
                onRename={(name) => updateTrack(t.id, { name })}
                onRemove={() => removeTrack(t.id)}
              />
            ))
          )}

          {/* Time slots + empty cells */}
          {slotStarts.map((m, i) => {
            const isHour = m % 60 === 0;
            return (
              <div
                key={`time-${i}`}
                className={cn(
                  "border-r px-3 text-[11px] text-muted-foreground",
                  i !== slotCount - 1 && "border-b",
                  isHour ? "pt-2 font-medium" : "pt-1 opacity-0",
                )}
                style={{ gridColumn: 1, gridRow: i + 2 }}
              >
                {formatTime(m)}
              </div>
            );
          })}
          {tracks.map((t, colIdx) =>
            slotStarts.map((_, i) => (
              <button
                key={`cell-${t.id}-${i}`}
                type="button"
                onClick={() =>
                  setDialogState({ mode: "create", trackId: t.id })
                }
                aria-label={`Add session in ${t.name}`}
                className={cn(
                  "border-r border-dashed border-border/60 transition-colors hover:bg-accent/40",
                  i !== slotCount - 1 && "border-b",
                )}
                style={{ gridColumn: colIdx + 2, gridRow: i + 2 }}
              />
            )),
          )}

          {/* Sessions rendered on top of cells via grid placement */}
          {sessions.map((ses) => {
            const col = trackIndex(ses.trackId);
            if (col < 0) return null;
            const startSlot = Math.floor(
              (ses.startMinutes - day.startMinutes) / SLOT_MINUTES,
            );
            const span = Math.max(
              1,
              Math.round(ses.durationMinutes / SLOT_MINUTES),
            );
            if (startSlot < 0 || startSlot >= slotCount) return null;
            return (
              <SessionCard
                key={ses.id}
                session={ses}
                speakerNames={ses.speakerIds
                  .map((id) => speakersById[id]?.name)
                  .filter((n): n is string => Boolean(n))}
                style={{
                  gridColumn: col + 2,
                  gridRow: `${startSlot + 2} / span ${Math.min(
                    span,
                    slotCount - startSlot,
                  )}`,
                }}
                onEdit={() =>
                  setDialogState({ mode: "edit", sessionId: ses.id })
                }
              />
            );
          })}
        </div>
      </div>

      <div className="border-t p-3">
        <Button
          variant="outline"
          size="sm"
          className="border-dashed text-primary"
          onClick={() => setDialogState({ mode: "create" })}
          disabled={tracks.length === 0}
        >
          <Plus className="mr-1.5 h-3.5 w-3.5" /> Add session
        </Button>
      </div>

      {dialogState ? (
        <SessionDialog
          open
          onOpenChange={(o) => !o && setDialogState(null)}
          dayId={day.id}
          sessionId={
            dialogState.mode === "edit" ? dialogState.sessionId : undefined
          }
          defaultTrackId={
            dialogState.mode === "create" ? dialogState.trackId : undefined
          }
        />
      ) : null}
    </div>
  );
}

function TrackHeader({
  name,
  onRename,
  onRemove,
}: {
  name: string;
  onRename: (name: string) => void;
  onRemove: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(name);

  return (
    <div className="group flex items-center justify-between gap-1 border-b border-r bg-muted/30 px-3 py-2">
      {editing ? (
        <Input
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={() => {
            const trimmed = value.trim();
            if (trimmed) onRename(trimmed);
            else setValue(name);
            setEditing(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
            if (e.key === "Escape") {
              setValue(name);
              setEditing(false);
            }
          }}
          className="h-7 text-xs uppercase tracking-wider"
        />
      ) : (
        <span className="truncate text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {name}
        </span>
      )}
      <div className="flex shrink-0 items-center opacity-0 transition-opacity group-hover:opacity-100">
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6"
          onClick={() => setEditing(true)}
          aria-label="Rename track"
        >
          <Pencil className="h-3 w-3" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="h-6 w-6 text-muted-foreground hover:text-destructive"
          onClick={onRemove}
          aria-label="Remove track"
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
}

function SessionCard({
  session,
  speakerNames,
  style,
  onEdit,
}: {
  session: Session;
  speakerNames: string[];
  style: React.CSSProperties;
  onEdit: () => void;
}) {
  const bgVar = `var(--session-${session.colorIndex + 1}-bg)`;
  const bdVar = `var(--session-${session.colorIndex + 1}-bd)`;
  const speakerSummary =
    speakerNames.length > 0 ? speakerNames.join(", ") : "No speakers";
  const hint = `${session.title}\n${formatTime(session.startMinutes)} · ${session.durationMinutes} min\n${speakerSummary}`;
  return (
    <button
      type="button"
      onClick={onEdit}
      title={hint}
      className="m-1 flex flex-col items-start gap-1 rounded-md border-l-4 px-3 py-2 text-left transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      style={{
        ...style,
        backgroundColor: bgVar,
        borderLeftColor: bdVar,
      }}
    >
      <span className="line-clamp-2 text-sm font-medium text-foreground">
        {session.title}
      </span>
      <span className="text-[11px] text-muted-foreground">
        {speakerNames.length === 0
          ? "Unassigned"
          : speakerNames.length === 1
            ? speakerNames[0]
            : `+${speakerNames.length} speakers`}
      </span>
    </button>
  );
}

export { SpeakerAvatar };
