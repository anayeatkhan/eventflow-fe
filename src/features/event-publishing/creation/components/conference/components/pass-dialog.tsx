"use client";

import { useMemo, useState } from "react";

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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

import { useConferenceStore } from "../store";
import type { PassId } from "../types";

interface PassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  passId?: PassId;
}

function PassDialogContent({
  onOpenChange,
  passId,
}: Omit<PassDialogProps, "open">) {
  const addPass = useConferenceStore((s) => s.addPass);
  const updatePass = useConferenceStore((s) => s.updatePass);
  const removePass = useConferenceStore((s) => s.removePass);

  const initialForm = useMemo(() => {
    const pass = passId
      ? useConferenceStore.getState().passes[passId]
      : undefined;
    return {
      name: pass?.name ?? "",
      description: pass?.description ?? "",
      price: pass ? pass.priceCents / 100 : 0,
      featured: pass?.featured ?? false,
    };
  }, [passId]);

  const [form, setForm] = useState(initialForm);

  const canSave = form.name.trim().length > 0 && form.price >= 0;

  const handleSave = () => {
    if (!canSave) return;
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      priceCents: Math.round(form.price * 100),
      currency: "USD",
      featured: form.featured,
    };
    if (passId) updatePass(passId, payload);
    else addPass(payload);
    onOpenChange(false);
  };

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>{passId ? "Edit pass" : "New pass"}</DialogTitle>
      </DialogHeader>
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="passname">Name</Label>
          <Input
            id="passname"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            placeholder="Full pass"
            autoFocus
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="passdesc">Description</Label>
          <Textarea
            id="passdesc"
            value={form.description}
            onChange={(e) =>
              setForm((p) => ({ ...p, description: e.target.value }))
            }
            rows={2}
            placeholder="All sessions + workshops"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="price">Price (USD)</Label>
          <Input
            id="price"
            type="number"
            min={0}
            step={1}
            value={form.price}
            onChange={(e) =>
              setForm((p) => ({ ...p, price: Number(e.target.value) || 0 }))
            }
          />
        </div>
        <div className="flex items-center justify-between rounded-md border p-3">
          <div>
            <p className="text-sm font-medium">Featured tier</p>
            <p className="text-xs text-muted-foreground">
              Highlighted with an accent border.
            </p>
          </div>
          <Switch
            checked={form.featured}
            onCheckedChange={(checked) =>
              setForm((p) => ({ ...p, featured: checked }))
            }
          />
        </div>
      </div>
      <DialogFooter className="gap-2 sm:justify-between">
        <div>
          {passId ? (
            <Button
              variant="ghost"
              className="text-destructive hover:text-destructive"
              onClick={() => {
                removePass(passId);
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
            {passId ? "Save" : "Create"}
          </Button>
        </div>
      </DialogFooter>
    </DialogContent>
  );
}

export function PassDialog({ open, onOpenChange, passId }: PassDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <PassDialogContent
          key={`${passId ?? "new"}`}
          onOpenChange={onOpenChange}
          passId={passId}
        />
      )}
    </Dialog>
  );
}
