"use client";

import { Trash2 } from "lucide-react";
import { useTransition } from "react";

import { cn } from "@/lib/utils";

import { deleteEvent } from "../../actions";

interface DeleteEventButtonProps {
  eventId: string;
  eventName: string;
}

export function DeleteEventButton({
  eventId,
  eventName,
}: DeleteEventButtonProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm(`Delete "${eventName}"? This cannot be undone.`)) return;
    startTransition(async () => {
      await deleteEvent(eventId);
    });
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      aria-label={`Delete ${eventName}`}
      className={cn(
        "inline-flex items-center justify-center rounded-[5px] border border-transparent p-1.5",
        "text-neutral-400 transition-all duration-150",
        "hover:border-red-200 hover:bg-red-50 hover:text-red-500",
        "disabled:cursor-not-allowed disabled:opacity-40",
        isPending && "animate-pulse",
      )}
    >
      <Trash2 className="h-3.5 w-3.5" />
    </button>
  );
}
