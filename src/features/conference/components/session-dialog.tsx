import { useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { useConferenceStore } from "../store";
import type { DayId, Session, SessionId, SpeakerId, TrackId } from "../types";
import { parseTime, toTimeInputValue } from "../utils";
import { SpeakerAvatar } from "./speaker-avatar";

interface SessionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dayId: DayId;
  sessionId?: SessionId;
  defaultTrackId?: TrackId;
}

export function SessionDialog({
  open,
  onOpenChange,
  dayId,
  sessionId,
  defaultTrackId,
}: SessionDialogProps) {
  const tracks = useConferenceStore(
    useShallow((s) =>
      Object.values(s.tracks)
        .filter((t) => t.dayId === dayId)
        .sort((a, b) => a.position - b.position),
    ),
  );

  const speakers = useConferenceStore(
    useShallow((s) =>
      Object.values(s.speakers).sort((a, b) => a.name.localeCompare(b.name)),
    ),
  );

  const existing = useConferenceStore((s) =>
    sessionId ? s.sessions[sessionId] : undefined,
  );
  const addSession = useConferenceStore((s) => s.addSession);
  const updateSession = useConferenceStore((s) => s.updateSession);
  const removeSession = useConferenceStore((s) => s.removeSession);

  const initial = useMemo<Omit<Session, "id" | "colorIndex" | "dayId">>(() => {
    if (existing) {
      return {
        trackId: existing.trackId,
        title: existing.title,
        description: existing.description,
        startMinutes: existing.startMinutes,
        durationMinutes: existing.durationMinutes,
        speakerIds: existing.speakerIds,
      };
    }
    return {
      trackId: defaultTrackId ?? tracks[0]?.id ?? ("" as TrackId),
      title: "",
      description: "",
      startMinutes: (9 * 60) as Session["startMinutes"],
      durationMinutes: 60,
      speakerIds: [],
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, sessionId]);

  const [title, setTitle] = useState(initial.title);
  const [description, setDescription] = useState(initial.description ?? "");
  const [trackId, setTrackId] = useState<TrackId>(initial.trackId);
  const [startStr, setStartStr] = useState(
    toTimeInputValue(initial.startMinutes),
  );
  const [duration, setDuration] = useState(initial.durationMinutes);
  const [speakerIds, setSpeakerIds] = useState<SpeakerId[]>(initial.speakerIds);

  const canSave =
    title.trim().length > 0 && trackId && parseTime(startStr) !== null;

  const toggleSpeaker = (id: SpeakerId) =>
    setSpeakerIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );

  const handleSave = () => {
    const start = parseTime(startStr);
    if (!start || !canSave) return;
    if (sessionId && existing) {
      updateSession(sessionId, {
        title: title.trim(),
        description: description.trim() || undefined,
        trackId,
        startMinutes: start,
        durationMinutes: duration,
        speakerIds,
      });
    } else {
      addSession({
        dayId,
        trackId,
        title: title.trim(),
        description: description.trim() || undefined,
        startMinutes: start,
        durationMinutes: duration,
        speakerIds,
      });
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {sessionId ? "Edit session" : "New session"}
          </DialogTitle>
          <DialogDescription>
            Schedule a talk, workshop, or panel and assign speakers.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Keynote: The next decade of events"
              autoFocus
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Description (optional)</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Track</Label>
              <Select
                value={trackId}
                onValueChange={(v) => setTrackId(v as TrackId)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select track" />
                </SelectTrigger>
                <SelectContent>
                  {tracks.map((t) => (
                    <SelectItem key={t.id} value={t.id}>
                      {t.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="start">Start</Label>
              <Input
                id="start"
                type="time"
                value={startStr}
                onChange={(e) => setStartStr(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input
              id="duration"
              type="number"
              min={15}
              step={15}
              value={duration}
              onChange={(e) =>
                setDuration(Math.max(15, Number(e.target.value) || 0))
              }
            />
          </div>

          <div className="grid gap-2">
            <Label>Speakers</Label>
            {speakers.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No speakers yet. Add one from the speakers panel.
              </p>
            ) : (
              <ScrollArea className="h-40 rounded-md border">
                <div className="p-2">
                  {speakers.map((sp) => {
                    const checked = speakerIds.includes(sp.id);
                    return (
                      <label
                        key={sp.id}
                        className="flex cursor-pointer items-center gap-3 rounded-md p-2 hover:bg-accent"
                      >
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => toggleSpeaker(sp.id)}
                        />
                        <SpeakerAvatar name={sp.name} hue={sp.hue} size="sm" />
                        <span className="text-sm">
                          {sp.name}
                          {sp.org ? (
                            <span className="text-muted-foreground">
                              {" "}
                              · {sp.org}
                            </span>
                          ) : null}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </ScrollArea>
            )}
          </div>
        </div>

        <DialogFooter className="gap-2 sm:justify-between">
          <div>
            {sessionId ? (
              <Button
                variant="ghost"
                className="text-destructive hover:text-destructive"
                onClick={() => {
                  removeSession(sessionId);
                  onOpenChange(false);
                }}
              >
                Delete
              </Button>
            ) : null}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button disabled={!canSave} onClick={handleSave}>
              {sessionId ? "Save changes" : "Create session"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
