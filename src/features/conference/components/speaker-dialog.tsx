import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { useConferenceStore } from "../store";
import type { SpeakerId } from "../types";

interface SpeakerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  speakerId?: SpeakerId;
}

export function SpeakerDialog({
  open,
  onOpenChange,
  speakerId,
}: SpeakerDialogProps) {
  const existing = useConferenceStore((s) =>
    speakerId ? s.speakers[speakerId] : undefined,
  );
  const addSpeaker = useConferenceStore((s) => s.addSpeaker);
  const updateSpeaker = useConferenceStore((s) => s.updateSpeaker);
  const removeSpeaker = useConferenceStore((s) => s.removeSpeaker);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [org, setOrg] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    if (!open) return;
    // setName(existing?.name ?? "");
    // setRole(existing?.role ?? "");
    // setOrg(existing?.org ?? "");
    // setBio(existing?.bio ?? "");
  }, [open, existing]);

  const canSave = name.trim().length > 0;

  const handleSave = () => {
    if (!canSave) return;
    const payload = {
      name: name.trim(),
      role: role.trim() || undefined,
      org: org.trim() || undefined,
      bio: bio.trim() || undefined,
    };
    if (speakerId) updateSpeaker(speakerId, payload);
    else addSpeaker(payload);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {speakerId ? "Edit speaker" : "New speaker"}
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="role">Role</Label>
              <Input
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="org">Organisation</Label>
              <Input
                id="org"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="bio">Bio (optional)</Label>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
            />
          </div>
        </div>
        <DialogFooter className="gap-2 sm:justify-between">
          <div>
            {speakerId ? (
              <Button
                variant="ghost"
                className="text-destructive hover:text-destructive"
                onClick={() => {
                  removeSpeaker(speakerId);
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
              {speakerId ? "Save" : "Create"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
