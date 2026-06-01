"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  Conference,
  ConferenceDay,
  ConferenceId,
  ConferenceState,
  DayId,
  MinuteOfDay,
  Pass,
  PassId,
  Session,
  SessionId,
  Speaker,
  SpeakerId,
  Track,
  TrackId,
} from "./types";
import { minutes, stringToHue, uid } from "./utils";

interface Actions {
  // Days
  addDay: (
    input?: Partial<
      Pick<ConferenceDay, "label" | "startMinutes" | "endMinutes">
    >,
  ) => DayId;
  updateDay: (
    id: DayId,
    patch: Partial<Omit<ConferenceDay, "id" | "conferenceId">>,
  ) => void;
  removeDay: (id: DayId) => void;
  // Tracks
  addTrack: (dayId: DayId, name?: string) => TrackId;
  updateTrack: (id: TrackId, patch: Partial<Pick<Track, "name">>) => void;
  removeTrack: (id: TrackId) => void;
  // Sessions
  addSession: (
    input: Omit<Session, "id" | "colorIndex"> & { colorIndex?: number },
  ) => SessionId;
  updateSession: (
    id: SessionId,
    patch: Partial<Omit<Session, "id" | "dayId">>,
  ) => void;
  removeSession: (id: SessionId) => void;
  // Speakers
  addSpeaker: (input: Omit<Speaker, "id" | "hue">) => SpeakerId;
  updateSpeaker: (
    id: SpeakerId,
    patch: Partial<Omit<Speaker, "id" | "hue">>,
  ) => void;
  removeSpeaker: (id: SpeakerId) => void;
  // Passes
  addPass: (input: Omit<Pass, "id" | "conferenceId" | "position">) => PassId;
  updatePass: (
    id: PassId,
    patch: Partial<Omit<Pass, "id" | "conferenceId">>,
  ) => void;
  removePass: (id: PassId) => void;
  // Conference
  renameConference: (name: string) => void;
  resetToDemo: () => void;
}

export type ConferenceStore = ConferenceState & Actions;

function emptyConference(name = "EventFlow Summit"): ConferenceState {
  const id = uid("conf") as ConferenceId;
  const conference: Conference = { id, name };
  return {
    conference,
    days: {},
    tracks: {},
    sessions: {},
    speakers: {},
    passes: {},
  };
}

function demoState(): ConferenceState {
  const base = emptyConference();
  const confId = base.conference.id;

  const d1 = uid("day") as DayId;
  const d2 = uid("day") as DayId;
  base.days[d1] = {
    id: d1,
    conferenceId: confId,
    label: "Day 1",
    position: 0,
    startMinutes: minutes(9 * 60),
    endMinutes: minutes(15 * 60),
  };
  base.days[d2] = {
    id: d2,
    conferenceId: confId,
    label: "Day 2",
    position: 1,
    startMinutes: minutes(9 * 60),
    endMinutes: minutes(15 * 60),
  };

  const mkTrack = (dayId: DayId, name: string, position: number): TrackId => {
    const id = uid("trk") as TrackId;
    base.tracks[id] = { id, dayId, name, position };
    return id;
  };
  const t1 = mkTrack(d1, "Main Stage", 0);
  const t2 = mkTrack(d1, "Workshop A", 1);
  const t3 = mkTrack(d1, "Workshop B", 2);
  mkTrack(d2, "Main Stage", 0);
  mkTrack(d2, "Workshop A", 1);

  const mkSpeaker = (name: string, role: string, org: string): SpeakerId => {
    const id = uid("spk") as SpeakerId;
    base.speakers[id] = { id, name, role, org, hue: stringToHue(name) };
    return id;
  };
  const sTom = mkSpeaker("Tom Chen", "Founder", "EventFlow");
  const sNiko = mkSpeaker("Niko Pavlov", "", "Subterrain Collective");
  const sSara = mkSpeaker("Sara Reyes", "Engineering", "Stripe");
  const sRavi = mkSpeaker("Ravi Tan", "Platform", "EventFlow");
  mkSpeaker("Avery Tan", "", "Field Trip Studios");

  const mkSession = (
    dayId: DayId,
    trackId: TrackId,
    title: string,
    startH: number,
    durationMin: number,
    speakerIds: SpeakerId[],
    colorIndex: number,
  ) => {
    const id = uid("ses") as SessionId;
    base.sessions[id] = {
      id,
      dayId,
      trackId,
      title,
      startMinutes: minutes(startH * 60),
      durationMinutes: durationMin,
      speakerIds,
      colorIndex,
    };
  };
  mkSession(d1, t1, "Keynote: The next decade of events", 9, 60, [sTom], 0);
  mkSession(d1, t2, "Building organiser tools that scale", 10, 90, [sNiko], 1);
  mkSession(d1, t3, "Hands-on: Stripe integrations", 10, 60, [sSara], 2);
  mkSession(
    d1,
    t1,
    "Panel: Future of ticketing",
    11,
    60,
    [sTom, sSara, sRavi],
    3,
  );
  mkSession(d1, t2, "Building EventFlow's API", 13, 90, [sRavi], 4);
  mkSession(d1, t3, "Lightning talks", 13, 60, [], 5);

  const mkPass = (
    name: string,
    description: string,
    priceCents: number,
    position: number,
    featured = false,
  ) => {
    const id = uid("pass") as PassId;
    base.passes[id] = {
      id,
      conferenceId: confId,
      name,
      description,
      priceCents,
      currency: "USD",
      position,
      featured,
    };
  };
  mkPass("Full pass", "All sessions + workshops", 48900, 0, true);
  mkPass("Day pass", "Single-day access", 24900, 1);
  mkPass("Workshop only", "Friday workshops only", 14900, 2);

  return base;
}

export const useConferenceStore = create<ConferenceStore>()(
  persist(
    (set, get) => ({
      ...demoState(),

      addDay: (input) => {
        const id = uid("day") as DayId;
        const days = get().days;
        const position = Object.keys(days).length;
        set((s) => ({
          days: {
            ...s.days,
            [id]: {
              id,
              conferenceId: s.conference.id,
              label: input?.label ?? `Day ${position + 1}`,
              position,
              startMinutes: input?.startMinutes ?? minutes(9 * 60),
              endMinutes: input?.endMinutes ?? minutes(17 * 60),
            },
          },
        }));
        return id;
      },
      updateDay: (id, patch) =>
        set((s) =>
          s.days[id]
            ? { days: { ...s.days, [id]: { ...s.days[id], ...patch } } }
            : s,
        ),
      removeDay: (id) =>
        set((s) => {
          const { [id]: _, ...rest } = s.days;
          const trackIds = Object.values(s.tracks)
            .filter((t) => t.dayId === id)
            .map((t) => t.id);
          const tracks = { ...s.tracks };
          const sessions = { ...s.sessions };
          for (const tid of trackIds) delete tracks[tid];
          for (const ses of Object.values(s.sessions)) {
            if (ses.dayId === id) delete sessions[ses.id];
          }
          return { days: rest, tracks, sessions };
        }),

      addTrack: (dayId, name) => {
        const id = uid("trk") as TrackId;
        const position = Object.values(get().tracks).filter(
          (t) => t.dayId === dayId,
        ).length;
        set((s) => ({
          tracks: {
            ...s.tracks,
            [id]: {
              id,
              dayId,
              name: name ?? `Track ${position + 1}`,
              position,
            },
          },
        }));
        return id;
      },
      updateTrack: (id, patch) =>
        set((s) =>
          s.tracks[id]
            ? { tracks: { ...s.tracks, [id]: { ...s.tracks[id], ...patch } } }
            : s,
        ),
      removeTrack: (id) =>
        set((s) => {
          const { [id]: _, ...rest } = s.tracks;
          const sessions = { ...s.sessions };
          for (const ses of Object.values(s.sessions)) {
            if (ses.trackId === id) delete sessions[ses.id];
          }
          return { tracks: rest, sessions };
        }),

      addSession: (input) => {
        const id = uid("ses") as SessionId;
        const colorIndex =
          input.colorIndex ?? Object.keys(get().sessions).length % 6;
        set((s) => ({
          sessions: { ...s.sessions, [id]: { ...input, id, colorIndex } },
        }));
        return id;
      },
      updateSession: (id, patch) =>
        set((s) =>
          s.sessions[id]
            ? {
                sessions: {
                  ...s.sessions,
                  [id]: { ...s.sessions[id], ...patch },
                },
              }
            : s,
        ),
      removeSession: (id) =>
        set((s) => {
          const { [id]: _, ...rest } = s.sessions;
          return { sessions: rest };
        }),

      addSpeaker: (input) => {
        const id = uid("spk") as SpeakerId;
        set((s) => ({
          speakers: {
            ...s.speakers,
            [id]: { ...input, id, hue: stringToHue(input.name || id) },
          },
        }));
        return id;
      },
      updateSpeaker: (id, patch) =>
        set((s) =>
          s.speakers[id]
            ? {
                speakers: {
                  ...s.speakers,
                  [id]: { ...s.speakers[id], ...patch },
                },
              }
            : s,
        ),
      removeSpeaker: (id) =>
        set((s) => {
          const { [id]: _, ...rest } = s.speakers;
          const sessions = { ...s.sessions };
          for (const ses of Object.values(s.sessions)) {
            if (ses.speakerIds.includes(id)) {
              sessions[ses.id] = {
                ...ses,
                speakerIds: ses.speakerIds.filter((sid) => sid !== id),
              };
            }
          }
          return { speakers: rest, sessions };
        }),

      addPass: (input) => {
        const id = uid("pass") as PassId;
        const position = Object.keys(get().passes).length;
        set((s) => ({
          passes: {
            ...s.passes,
            [id]: { ...input, id, conferenceId: s.conference.id, position },
          },
        }));
        return id;
      },
      updatePass: (id, patch) =>
        set((s) =>
          s.passes[id]
            ? { passes: { ...s.passes, [id]: { ...s.passes[id], ...patch } } }
            : s,
        ),
      removePass: (id) =>
        set((s) => {
          const { [id]: _, ...rest } = s.passes;
          return { passes: rest };
        }),

      renameConference: (name) =>
        set((s) => ({ conference: { ...s.conference, name } })),
      resetToDemo: () => set(() => demoState()),
    }),
    { name: "conference-config-v1" },
  ),
);

// Selectors -------------------------------------------------------------

export const selectDaysOrdered = (s: ConferenceState): ConferenceDay[] =>
  Object.values(s.days).sort((a, b) => a.position - b.position);

export const selectTracksForDay = (s: ConferenceState, dayId: DayId): Track[] =>
  Object.values(s.tracks)
    .filter((t) => t.dayId === dayId)
    .sort((a, b) => a.position - b.position);

export const selectSessionsForDay = (
  s: ConferenceState,
  dayId: DayId,
): Session[] => Object.values(s.sessions).filter((ses) => ses.dayId === dayId);

export const selectPassesOrdered = (s: ConferenceState): Pass[] =>
  Object.values(s.passes).sort((a, b) => a.position - b.position);

export const selectSpeakers = (s: ConferenceState): Speaker[] =>
  Object.values(s.speakers).sort((a, b) => a.name.localeCompare(b.name));

export type { MinuteOfDay };
