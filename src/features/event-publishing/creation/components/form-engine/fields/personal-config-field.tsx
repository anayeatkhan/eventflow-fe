"use client";

import { useCallback, useEffect } from "react";
import { useController, useFormContext } from "react-hook-form";

import {
  CardContentForm,
  CardDesignPanel,
} from "@/features/event-publishing/creation/components/personal/card-design-panel";
import { GuestList } from "@/features/event-publishing/creation/components/personal/guest-list";
import { InvitationPreview } from "@/features/event-publishing/creation/components/personal/invitition-preview";
import { deriveGuestMeta } from "@/features/event-publishing/creation/components/personal/utils";

import {
  FontStyle,
  PaletteColor,
  PersonalConfig,
} from "../../../schemas/event-config/personal-config.schema";
import { FormValues, PersonalConfigField } from "../types/form.types";

const DEFAULT_PERSONAL_CONFIG: PersonalConfig = {
  cardName: "",
  cardMessage: "",
  cardDate: "",
  cardVenue: "",
  fontStyle: "Classic",
  palette: "amber",
  guests: [],
};

interface Props {
  field: PersonalConfigField;
}

export function PersonalConfigFieldComponent({ field }: Props) {
  const { control } = useFormContext<FormValues>();

  const {
    field: { value, onChange },
    fieldState: { error },
  } = useController({ name: field.name, control });

  useEffect(() => {
    if (!value) onChange(DEFAULT_PERSONAL_CONFIG);
  }, [onChange, value]);

  const config: PersonalConfig = value ?? DEFAULT_PERSONAL_CONFIG;

  const patch = useCallback(
    (partial: Partial<PersonalConfig>) => onChange({ ...config, ...partial }),
    [config, onChange],
  );

  const cardContent = {
    name: config.cardName,
    message: config.cardMessage,
    date: config.cardDate,
    venue: config.cardVenue,
    rsvpUrl: "eventflow.co",
    classOf: "CLASS OF 2026",
  };

  const cardDesign = {
    fontStyle: config.fontStyle,
    palette: config.palette,
  };

  return (
    <div className="space-y-6">
      {error && <p className="text-xs text-red-500">{error.message}</p>}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="w-[100%]">
          <InvitationPreview
            content={cardContent}
            design={cardDesign}
            className="w-full shadow-xl"
          />
        </div>

        <div className="space-y-4">
          <CardContentForm
            value={cardContent}
            onChange={(patch) =>
              onChange({
                ...config,
                cardName: patch.name ?? config.cardName,
                cardMessage: patch.message ?? config.cardMessage,
                cardDate: patch.date ?? config.cardDate,
                cardVenue: patch.venue ?? config.cardVenue,
              })
            }
          />

          <CardDesignPanel
            design={cardDesign}
            onFontStyleChange={(fontStyle: FontStyle) => patch({ fontStyle })}
            onPaletteChange={(palette: PaletteColor) => patch({ palette })}
          />

          <GuestList
            guests={config.guests}
            meta={deriveGuestMeta(config.guests)}
            onAddGuest={(guest) =>
              patch({
                guests: [
                  ...config.guests,
                  { ...guest, id: `guest_${Date.now()}` },
                ],
              })
            }
            onExportCSV={() => {
              /* TODO: */
            }}
            onStatusChange={(id, status) =>
              patch({
                guests: config.guests.map((g) =>
                  g.id === id ? { ...g, status } : g,
                ),
              })
            }
          />
        </div>
      </div>
    </div>
  );
}
