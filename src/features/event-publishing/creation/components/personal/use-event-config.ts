"use client";

import { useCallback, useState } from "react";

import type {
  CardContent,
  CardDesign,
  EventConfig,
  FontStyle,
  Guest,
  PaletteColor,
  RSVPStatus,
} from "./types";
import { downloadCSV, generateGuestId, guestsToCSV } from "./utils";

// ─── Default State ────────────────────────────────────────────────────────────

const DEFAULT_CARD_CONTENT: CardContent = {
  name: "Jordan Chen",
  message: "graduates from Stanford",
  date: "Saturday, 13 June 2026",
  venue: "Memorial Auditorium",
  rsvpUrl: "eventflow.co/eli-priya",
  classOf: "CLASS OF 2026",
};

const DEFAULT_DESIGN: CardDesign = {
  fontStyle: "Classic",
  palette: "amber",
};

const DEFAULT_GUESTS: Guest[] = [
  {
    id: "g1",
    name: "Niko Pavlov",
    contact: "niko@subterrain.co",
    status: "ATTENDING",
  },
  {
    id: "g2",
    name: "Sarah Lim",
    contact: "+1 415 555 0142",
    status: "MAYBE",
  },
  {
    id: "g3",
    name: "Marcus Rhodes",
    contact: "marcus.r@kbf.co",
    status: "PENDING",
  },
];

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useEventConfig() {
  const [config, setConfig] = useState<EventConfig>({
    card: DEFAULT_CARD_CONTENT,
    design: DEFAULT_DESIGN,
    guests: DEFAULT_GUESTS,
  });

  const [isGenerating, setIsGenerating] = useState(false);

  // Card content updates
  const updateCardContent = useCallback((patch: Partial<CardContent>) => {
    setConfig((prev) => ({ ...prev, card: { ...prev.card, ...patch } }));
  }, []);

  // Design updates
  const updateFontStyle = useCallback((fontStyle: FontStyle) => {
    setConfig((prev) => ({ ...prev, design: { ...prev.design, fontStyle } }));
  }, []);

  const updatePalette = useCallback((palette: PaletteColor) => {
    setConfig((prev) => ({ ...prev, design: { ...prev.design, palette } }));
  }, []);

  // Guest operations
  const addGuest = useCallback((guest: Omit<Guest, "id" | "addedAt">) => {
    setConfig((prev) => ({
      ...prev,
      guests: [
        ...prev.guests,
        { ...guest, id: generateGuestId(), addedAt: new Date() },
      ],
    }));
  }, []);

  const updateGuestStatus = useCallback((id: string, status: RSVPStatus) => {
    setConfig((prev) => ({
      ...prev,
      guests: prev.guests.map((g) => (g.id === id ? { ...g, status } : g)),
    }));
  }, []);

  const exportGuestsCSV = useCallback(() => {
    const csv = guestsToCSV(config.guests);
    downloadCSV("guest-list.csv", csv);
  }, [config.guests]);

  // AI Card Generation (simulated)
  const generateCardDesign = useCallback(async () => {
    setIsGenerating(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsGenerating(false);
  }, []);

  return {
    config,
    isGenerating,
    updateCardContent,
    updateFontStyle,
    updatePalette,
    addGuest,
    updateGuestStatus,
    exportGuestsCSV,
    generateCardDesign,
  };
}
