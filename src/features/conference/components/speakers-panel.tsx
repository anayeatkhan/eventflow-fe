"use client";
import { MoreHorizontal, Plus } from "lucide-react";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useConferenceStore } from "../store";
import type { SpeakerId } from "../types";
import { SpeakerAvatar } from "./speaker-avatar";
import { SpeakerDialog } from "./speaker-dialog";

export function SpeakersPanel() {
  const speakers = useConferenceStore(
    useShallow((s) =>
      Object.values(s.speakers).sort((a, b) => a.name.localeCompare(b.name)),
    ),
  );
  const removeSpeaker = useConferenceStore((s) => s.removeSpeaker);

  const [dialogState, setDialogState] = useState<
    { mode: "create" } | { mode: "edit"; id: SpeakerId } | null
  >(null);

  return (
    <div className="rounded-xl border bg-card">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h3 className="text-sm font-semibold">Speakers</h3>
        <Button size="sm" onClick={() => setDialogState({ mode: "create" })}>
          <Plus className="mr-1.5 h-3.5 w-3.5" /> Add
        </Button>
      </div>
      <ul className="divide-y">
        {speakers.length === 0 ? (
          <li className="px-4 py-8 text-center text-sm text-muted-foreground">
            No speakers yet.
          </li>
        ) : (
          speakers.map((sp) => (
            <li
              key={sp.id}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <SpeakerAvatar name={sp.name} hue={sp.hue} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{sp.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {[sp.role, sp.org].filter(Boolean).join(" · ") || "—"}
                  </p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground"
                    aria-label={`Actions for ${sp.name}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={() => setDialogState({ mode: "edit", id: sp.id })}
                  >
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onClick={() => removeSpeaker(sp.id)}
                  >
                    Remove
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          ))
        )}
      </ul>

      {dialogState ? (
        <SpeakerDialog
          open
          onOpenChange={(o) => !o && setDialogState(null)}
          speakerId={dialogState.mode === "edit" ? dialogState.id : undefined}
        />
      ) : null}
    </div>
  );
}
