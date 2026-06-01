"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { AddGuestModalProps, RSVPStatus } from "./types";

const INITIAL_FORM = { name: "", contact: "", status: "PENDING" as RSVPStatus };

export function AddGuestModal({ isOpen, onClose, onAdd }: AddGuestModalProps) {
  const [form, setForm] = useState(INITIAL_FORM);
  const nameRef = useRef<HTMLInputElement>(null);

  // Focus the name input whenever the modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => nameRef.current?.focus(), 60);
    }
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setForm(INITIAL_FORM); // reset in event handler, not an effect
    onClose();
  }, [onClose]);

  const handleSubmit = useCallback(() => {
    if (!form.name.trim() || !form.contact.trim()) return;
    onAdd(form);
    handleClose();
  }, [form, onAdd, handleClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "Enter" && isOpen) handleSubmit();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, handleClose, handleSubmit]);

  const isValid = form.name.trim().length > 0 && form.contact.trim().length > 0;

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-sm mx-4 mb-4 sm:mb-0 rounded-2xl bg-white shadow-[0_32px_80px_rgba(0,0,0,0.18),0_8px_24px_rgba(0,0,0,0.1)] overflow-hidden">
        <div className="flex justify-center pt-3 pb-0 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-gray-200" />
        </div>

        <div className="flex items-center justify-between px-5 py-4">
          <h2
            id="modal-title"
            className="text-[15px] font-semibold text-gray-900 tracking-[-0.01em]"
          >
            Add guest
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="flex h-7 w-7 items-center justify-center rounded-[4px] bg-gray-100 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-700"
            aria-label="Close"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 1l10 10M11 1 1 11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="h-px bg-gray-100 mx-5" />

        <div className="px-5 py-4 space-y-3">
          <ModalField label="Full name">
            <input
              ref={nameRef}
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g. Jordan Chen"
              className="modal-input"
            />
          </ModalField>

          <ModalField label="Email or phone">
            <input
              value={form.contact}
              onChange={(e) =>
                setForm((p) => ({ ...p, contact: e.target.value }))
              }
              placeholder="name@example.com or +1 555 000"
              className="modal-input"
            />
          </ModalField>

          <ModalField label="RSVP status">
            <select
              value={form.status}
              onChange={(e) =>
                setForm((p) => ({ ...p, status: e.target.value as RSVPStatus }))
              }
              className="modal-input"
            >
              <option value="PENDING">Pending</option>
              <option value="ATTENDING">Attending</option>
              <option value="MAYBE">Maybe</option>
              <option value="DECLINED">Declined</option>
            </select>
          </ModalField>
        </div>

        <div className="flex gap-2.5 px-5 pb-5">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 rounded-[4px] border border-gray-200 bg-white py-2.5 text-[13px] font-medium text-gray-600 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all hover:bg-gray-50 hover:border-gray-300 active:scale-[.98]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!isValid}
            className="flex-1 rounded-[4px] bg-gray-900 py-2.5 text-[13px] font-semibold text-white shadow-[0_1px_3px_rgba(0,0,0,0.2)] transition-all hover:bg-gray-700 hover:shadow-[0_2px_8px_rgba(0,0,0,0.25)] disabled:opacity-35 disabled:cursor-not-allowed active:scale-[.98]"
          >
            Add guest
          </button>
        </div>
      </div>
    </div>
  );
}

function ModalField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-[11px] font-semibold tracking-[0.06em] text-gray-400 uppercase">
        {label}
      </span>
      {children}
    </label>
  );
}
