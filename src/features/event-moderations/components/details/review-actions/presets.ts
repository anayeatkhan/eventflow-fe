export const REJECT_PRESETS = [
  "Invalid event details",
  "Spam or promotional content",
  "Violates platform guidelines",
  "Duplicate request",
] as const;

export type RejectPreset = (typeof REJECT_PRESETS)[number];
