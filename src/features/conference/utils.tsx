"use client";

import type { MinuteOfDay } from "./types";

export const minutes = (n: number): MinuteOfDay => n as MinuteOfDay;

export function formatTime(m: MinuteOfDay): string {
  const h = Math.floor(m / 60);
  const min = m % 60;
  const period = h >= 12 ? "PM" : "AM";
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${min.toString().padStart(2, "0")} ${period}`;
}

export function parseTime(value: string): MinuteOfDay | null {
  // Accepts "HH:MM" 24h
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return minutes(h * 60 + m);
}

export function toTimeInputValue(m: MinuteOfDay): string {
  const h = Math.floor(m / 60)
    .toString()
    .padStart(2, "0");
  const min = (m % 60).toString().padStart(2, "0");
  return `${h}:${min}`;
}

export function formatPrice(cents: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? "").join("");
}

/** Deterministic hue from a string (for speaker avatars without randomness). */
export function stringToHue(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 360;
}

export function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}

// Hey I am building this create event form with utmost care. I want this to be build like a senior architect and stuff software engineer and world class software engineer would build their form for their enterprise grade software. So please help me to build that.

// When User select tech then configuration should be according to tech and validation must be that way that only tech config can be taken.

// when User select personal then they have to select a template that personal event type has then they able to proceed the next step. and also for config also, they have to fill personal's configuarion fields.

// similarly when they select campaign, they have to have fields of configuation about campaign not tech and not personal and not other types of events config fields (I am telling that because in future we probably will add more event types, so I want my form to be built so that I can add these future extensibilty with ease like a enterprise scale software does)

// I gave all of my set up I did till now for you.

// right now your only task is to set up the tech event type as I already have all the UI components built for the config, you just have a look carefully and then make the zod schema, form-types, connect with zustand store's value with react hook form and other things like a true enterprise and true type-safe just like experiences and top class engineer does. You don't need to build any UI related code as I already have those. just focus on make the form a true enterprise. You can tell me step by step of what I need to do and how to do then I will be able make it absolute best form. I hope you get it.
// just focus on the tech config nothing else, other two config I will do later, now all focus should be on tech config.
