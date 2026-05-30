"use client";
import { Pencil, Plus } from "lucide-react";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { useConferenceStore } from "../store";
import type { PassId } from "../types";
import { formatPrice } from "../utils";
import { PassDialog } from "./pass-dialog";

export function PassesPanel() {
  const passes = useConferenceStore(
    useShallow((s) =>
      Object.values(s.passes).sort((a, b) => a.position - b.position),
    ),
  );
  const [dialogState, setDialogState] = useState<
    { mode: "create" } | { mode: "edit"; id: PassId } | null
  >(null);

  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">Passes</h2>
          <p className="text-sm text-muted-foreground">
            Pricing tiers attendees can choose from.
          </p>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setDialogState({ mode: "create" })}
        >
          <Plus className="mr-1.5 h-3.5 w-3.5" /> New pass
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {passes.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setDialogState({ mode: "edit", id: p.id })}
            className={cn(
              "group relative rounded-xl border bg-card p-5 text-left transition-shadow hover:shadow-sm",
              p.featured && "border-primary ring-1 ring-primary/30",
            )}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold">{p.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {p.description || "—"}
                </p>
              </div>
              <Pencil className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <p
              className={cn(
                "mt-4 text-2xl font-semibold tracking-tight",
                p.featured ? "text-primary" : "text-foreground",
              )}
            >
              {formatPrice(p.priceCents, p.currency)}
            </p>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setDialogState({ mode: "create" })}
          className="flex items-center justify-center rounded-xl border border-dashed p-5 text-sm text-muted-foreground transition-colors hover:bg-accent/30 hover:text-foreground"
        >
          <Plus className="mr-1.5 h-4 w-4" /> Add pass tier
        </button>
      </div>

      {dialogState ? (
        <PassDialog
          open
          onOpenChange={(o) => !o && setDialogState(null)}
          passId={dialogState.mode === "edit" ? dialogState.id : undefined}
        />
      ) : null}
    </section>
  );
}
