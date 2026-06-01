"use client";

import type {
  CardContentFormProps,
  CardDesign,
  FontStyle,
  FontStyleSelectorProps,
  PaletteColor,
  PaletteSelectorProps,
} from "./types";
import { PALETTE_OPTIONS } from "./utils";

// ─── Font Style Selector ──────────────────────────────────────────────────────

const FONT_STYLES: FontStyle[] = ["Classic", "Elegant", "Bold", "Minimal"];

export function FontStyleSelector({ value, onChange }: FontStyleSelectorProps) {
  return (
    <div>
      <Label>Font Style</Label>
      <div className="flex gap-2 mt-1">
        {FONT_STYLES.map((style) => (
          <button
            key={style}
            type="button"
            onClick={() => onChange(style)}
            className={`
              flex-1 py-2 rounded-[4px] text-xs font-semibold border transition-all
              ${
                value === style
                  ? "bg-amber-400 border-amber-400 text-gray-900"
                  : "border-gray-200 text-gray-600 hover:border-gray-300 bg-white"
              }
            `}
            aria-pressed={value === style}
          >
            {style}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Palette Selector ─────────────────────────────────────────────────────────

export function PaletteSelector({ value, onChange }: PaletteSelectorProps) {
  return (
    <div>
      <Label>Palette</Label>
      <div className="flex gap-3 mt-2">
        {PALETTE_OPTIONS.map(({ id, hex, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-label={label}
            aria-pressed={value === id}
            style={{ backgroundColor: hex }}
            className={`
              w-8 h-8 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2
              ${value === id ? "ring-2 ring-offset-2 ring-gray-900 scale-110" : "hover:scale-105"}
            `}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Card Content Form ────────────────────────────────────────────────────────

export function CardContentForm({ value, onChange }: CardContentFormProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
      <h3 className="text-sm font-bold text-gray-900">Card content</h3>

      <Field label="Names">
        <input
          value={value.name}
          onChange={(e) => onChange({ name: e.target.value })}
          className="input-base"
          placeholder="Guest name"
        />
      </Field>

      <Field label="Message">
        <input
          value={value.message}
          onChange={(e) => onChange({ message: e.target.value })}
          className="input-base"
          placeholder="graduates from Stanford"
        />
      </Field>

      <Field label="Date">
        <input
          value={value.date}
          onChange={(e) => onChange({ date: e.target.value })}
          className="input-base"
          placeholder="Saturday, 13 June 2026"
        />
      </Field>

      <Field label="Venue">
        <input
          value={value.venue}
          onChange={(e) => onChange({ venue: e.target.value })}
          className="input-base"
          placeholder="Memorial Auditorium"
        />
      </Field>
    </div>
  );
}

// ─── Card Design Panel (composes the above) ───────────────────────────────────

interface CardDesignPanelProps {
  design: CardDesign;
  onFontStyleChange: (style: FontStyle) => void;
  onPaletteChange: (color: PaletteColor) => void;
}

export function CardDesignPanel({
  design,
  onFontStyleChange,
  onPaletteChange,
}: CardDesignPanelProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-5">
      <FontStyleSelector
        value={design.fontStyle}
        onChange={onFontStyleChange}
      />
      <PaletteSelector value={design.palette} onChange={onPaletteChange} />
    </div>
  );
}

// ─── Shared sub-components ────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[11px] font-semibold tracking-widest text-gray-400 uppercase mb-1">
      {children}
    </span>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1">
      <Label>{label}</Label>
      {children}
    </label>
  );
}
