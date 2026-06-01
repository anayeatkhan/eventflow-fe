/**
 * Conference domain model.
 *
 * Branded ID types prevent accidentally passing a SpeakerId where a SessionId
 * is expected. The shape mirrors what a backend (Supabase / Postgres) schema
 * would look like: every relation is by ID, never nested objects.
 */

export type Brand<T, B extends string> = T & { readonly __brand: B };

export type ConferenceId = Brand<string, "ConferenceId">;
export type DayId = Brand<string, "DayId">;
export type TrackId = Brand<string, "TrackId">;
export type SessionId = Brand<string, "SessionId">;
export type SpeakerId = Brand<string, "SpeakerId">;
export type PassId = Brand<string, "PassId">;

/** ISO date string `YYYY-MM-DD` */
export type ISODate = Brand<string, "ISODate">;
/** Minutes since midnight (0..1440) */
export type MinuteOfDay = Brand<number, "MinuteOfDay">;

export interface Speaker {
  id: SpeakerId;
  name: string;
  role?: string;
  org?: string;
  bio?: string;
  /** Deterministic avatar hue index (0..360). Generated on create. */
  hue: number;
}

export interface Track {
  id: TrackId;
  dayId: DayId;
  name: string;
  /** Ordering within a day (0-based). */
  position: number;
}

export interface Session {
  id: SessionId;
  dayId: DayId;
  trackId: TrackId;
  title: string;
  description?: string;
  startMinutes: MinuteOfDay;
  durationMinutes: number;
  speakerIds: SpeakerId[];
  /** Session pastel color index (0..5) used by the grid. */
  colorIndex: number;
}

export interface ConferenceDay {
  id: DayId;
  conferenceId: ConferenceId;
  label: string;
  date?: ISODate;
  /** Day's visible schedule window. */
  startMinutes: MinuteOfDay;
  endMinutes: MinuteOfDay;
  /** Ordering of the day in the conference (0-based). */
  position: number;
}

export interface Pass {
  id: PassId;
  conferenceId: ConferenceId;
  name: string;
  description: string;
  priceCents: number;
  currency: string;
  /** Display order. */
  position: number;
  /** Highlighted as the recommended / featured tier. */
  featured: boolean;
}

export interface Conference {
  id: ConferenceId;
  name: string;
}

/**
 * Normalized shape, mirroring a relational schema.
 * Easy to swap for a server-backed query result later.
 */
export interface ConferenceState {
  conference: Conference;
  days: Record<DayId, ConferenceDay>;
  tracks: Record<TrackId, Track>;
  sessions: Record<SessionId, Session>;
  speakers: Record<SpeakerId, Speaker>;
  passes: Record<PassId, Pass>;
}
