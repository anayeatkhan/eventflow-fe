import { SparklesIcon } from "lucide-react";

import type { PersonalEventDetail } from "@/features/event-moderations/types";

import { KeyValue, Panel, Pill, SectionLabel } from "../../ui-primitives";
import { GuestList } from "./guest-list";

interface Props {
  data: PersonalEventDetail;
}

export function PersonalConfigSection({ data }: Props) {
  const { personal_config: cfg, guests } = data;

  return (
    <Panel className="col-span-full">
      <SectionLabel
        icon={<SparklesIcon className="h-4 w-4" />}
        label="Invitation Card"
        accent
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <dl className="space-y-0">
          {cfg.card_names && (
            <KeyValue label="Names on card" value={cfg.card_names} />
          )}

          {cfg.card_message && (
            <KeyValue
              label="Message"
              value={
                <span className="block max-w-[200px] break-words text-right italic text-neutral-600">
                  &ldquo;{cfg.card_message}&rdquo;
                </span>
              }
            />
          )}

          {cfg.card_date_text && (
            <KeyValue label="Date text" value={cfg.card_date_text} />
          )}

          {cfg.card_venue_text && (
            <KeyValue label="Venue text" value={cfg.card_venue_text} />
          )}

          <KeyValue
            label="Card font"
            value={
              <Pill className="bg-neutral-100 text-neutral-700 border-neutral-200 capitalize">
                {cfg.card_font_style}
              </Pill>
            }
          />

          {cfg.card_palette && (
            <KeyValue
              label="Card color"
              value={
                <span className="flex items-center justify-end gap-2">
                  <span
                    className="h-4 w-4 shrink-0 rounded-[2px] border border-neutral-300"
                    style={{ backgroundColor: cfg.card_palette }}
                  />
                  <span className="font-mono text-[10px]">
                    {cfg.card_palette}
                  </span>
                </span>
              }
            />
          )}
        </dl>

        {cfg.moodboard_url && (
          <div className="overflow-hidden rounded-[3px] border border-neutral-200">
            <img
              src={cfg.moodboard_url}
              alt="Moodboard"
              className="h-36 w-full object-cover"
            />
            <p className="border-t border-neutral-200 bg-neutral-50 py-1.5 text-center text-[10px] text-neutral-600">
              Moodboard
            </p>
          </div>
        )}
      </div>

      {guests.length > 0 && <GuestList guests={guests} />}
    </Panel>
  );
}
