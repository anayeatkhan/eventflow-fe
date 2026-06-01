"use client";

import { X } from "lucide-react";
import { useState } from "react";

import { Event } from "../../types";
import { EditEventForm } from "./edit-form";

interface EditModalProps {
  event: Event;
  trigger: React.ReactNode; // edit button inject করা হবে বাইরে থেকে
}

export function EditModal({ event, trigger }: EditModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Trigger — যা দেবে তাই দেখাবে, click করলে modal open */}
      <span onClick={() => setOpen(true)} className="contents">
        {trigger}
      </span>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Panel */}
          <div className="relative z-10 w-full max-w-md rounded-[12px] border border-neutral-200 bg-white p-6 shadow-xl">
            {/* Header */}
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[15px] font-bold text-neutral-900">
                  Edit event
                </h2>
                <p className="mt-0.5 text-[12px] text-neutral-400 line-clamp-1">
                  {event.name}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Form */}
            <EditEventForm
              event={event}
              onSuccess={() => setOpen(false)}
              onCancel={() => setOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
