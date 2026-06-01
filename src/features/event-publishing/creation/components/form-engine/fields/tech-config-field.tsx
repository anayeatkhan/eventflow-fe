"use client";
import { useEffect } from "react";
import { useController } from "react-hook-form";

import { PassesPanel } from "@/features/conference/components/passes-panel";
import { ScheduleBuilder } from "@/features/conference/components/schedule-builder";
import { SpeakersPanel } from "@/features/conference/components/speakers-panel";
import { useConferenceStore } from "@/features/conference/store";

import type { TechConfigField } from "../types/form.types";

interface Props {
  field: TechConfigField;
}

/**
 * Bridge: Zustand store → React Hook Form.
 *
 * The Zustand store is the live editor state.
 * On every store change, we project a snapshot into RHF so
 * validation (and the stepper gate) always reflects current state.
 */
export function TechConfigFieldComponent({ field: _field }: Props) {
  const { field: rhfField, fieldState } = useController({
    name: "techConfig",
  });

  // Project Zustand → RHF on every store mutation.
  // useConferenceStore subscription is fine here because this component
  // only mounts when eventType === "tech" (step 2).
  useEffect(() => {
    return useConferenceStore.subscribe((state) => {
      const days = Object.values(state.days).sort(
        (a, b) => a.position - b.position,
      );
      const snapshot = {
        conferenceName: state.conference.name,
        days: days.map((d) => ({
          id: d.id,
          label: d.label,
          startMinutes: d.startMinutes,
          endMinutes: d.endMinutes,
          tracks: Object.values(state.tracks)
            .filter((t) => t.dayId === d.id)
            .sort((a, b) => a.position - b.position)
            .map((t) => ({ id: t.id, name: t.name })),
          sessions: Object.values(state.sessions)
            .filter((s) => s.dayId === d.id)
            .map((s) => ({
              id: s.id,
              trackId: s.trackId,
              title: s.title,
              startMinutes: s.startMinutes,
              durationMinutes: s.durationMinutes,
              speakerIds: s.speakerIds,
            })),
        })),
        speakers: Object.values(state.speakers).map((sp) => ({
          id: sp.id,
          name: sp.name,
          role: sp.role,
          org: sp.org,
        })),
        passes: Object.values(state.passes).map((p) => ({
          id: p.id,
          name: p.name,
          priceCents: p.priceCents,
          currency: p.currency,
          featured: p.featured,
        })),
      };
      rhfField.onChange(snapshot);
    });
  }, [rhfField]);

  return (
    <div className="space-y-8">
      {fieldState.error && (
        <p className="text-sm font-medium text-destructive">
          {fieldState.error.message}
        </p>
      )}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <ScheduleBuilder />
        <SpeakersPanel />
      </div>
      <PassesPanel />
    </div>
  );
}
