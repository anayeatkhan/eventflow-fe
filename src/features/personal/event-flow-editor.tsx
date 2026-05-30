"use client";

import { AICardDesigner } from "./ai-card-designer";
import { CardContentForm, CardDesignPanel } from "./card-design-panel";
import { GuestList } from "./guest-list";
import { InvitationPreview } from "./invitition-preview";
import { useEventConfig } from "./use-event-config";
import { deriveGuestMeta } from "./utils";

export function EventFlowEditor() {
  const {
    config,
    isGenerating,
    updateCardContent,
    updateFontStyle,
    updatePalette,
    addGuest,
    updateGuestStatus,
    exportGuestsCSV,
    generateCardDesign,
  } = useEventConfig();

  const { card, design, guests } = config;

  return (
    <div className="min-h-screen bg-[#F5F4F0] font-sans">
      {/* Top bar */}
      <header className="px-6 py-3 border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <p className="text-[11px] tracking-widest text-gray-400 uppercase font-medium">
          Live Preview · Invitation
        </p>
      </header>

      {/* Main grid */}
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
        {/* Left: card preview */}
        <div className="flex items-start justify-center">
          <InvitationPreview
            content={card}
            design={design}
            className="w-full max-w-sm shadow-xl"
          />
        </div>

        {/* Right: control panels */}
        <aside className="space-y-4">
          <AICardDesigner
            onGenerate={() => void generateCardDesign()}
            isGenerating={isGenerating}
          />

          <CardContentForm value={card} onChange={updateCardContent} />

          <CardDesignPanel
            design={design}
            onFontStyleChange={updateFontStyle}
            onPaletteChange={updatePalette}
          />

          <GuestList
            guests={guests}
            meta={deriveGuestMeta(guests)}
            onAddGuest={addGuest}
            onExportCSV={exportGuestsCSV}
            onStatusChange={updateGuestStatus}
          />
        </aside>
      </div>
    </div>
  );
}
