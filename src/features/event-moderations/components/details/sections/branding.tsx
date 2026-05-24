import { PaletteIcon, TagIcon } from "lucide-react";
import React from "react";

import { KeyValue, Panel, Pill, SectionLabel } from "../ui-primitives";
import type { EventDetail } from "../../../types";

interface Props {
  data: EventDetail;
}

export function BrandingSection({ data }: Props) {
  return (
    <Panel>
      <SectionLabel
        icon={<PaletteIcon className="h-4 w-4" />}
        label="Branding & Design"
      />

      <dl className="space-y-0">
        <KeyValue
          label="Theme"
          value={
            <Pill className="bg-neutral-100 text-neutral-700 border-neutral-200 capitalize">
              {data.page_theme}
            </Pill>
          }
        />

        <KeyValue
          label="Font"
          value={
            <Pill className="bg-neutral-100 text-neutral-700 border-neutral-200 capitalize">
              {data.font_style}
            </Pill>
          }
        />

        {data.brand_color && (
          <KeyValue
            label="Brand Color"
            value={
              <span className="flex items-center justify-end gap-2">
                <span
                  className="h-4 w-4 shrink-0 rounded-[2px] border border-neutral-300"
                  style={{ backgroundColor: data.brand_color }}
                />
                <span className="font-mono text-[10px]">
                  {data.brand_color}
                </span>
              </span>
            }
          />
        )}
      </dl>

      {data.tags.length > 0 && (
        <div className="mt-3 border-t border-neutral-200 pt-3">
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            Tags
          </p>
          <div className="flex flex-wrap gap-1">
            {data.tags.map((tag) => (
              <Pill
                key={tag}
                className="bg-blue-50 text-blue-700 border border-blue-200"
              >
                <TagIcon className="h-2.5 w-2.5" />
                {tag}
              </Pill>
            ))}
          </div>
        </div>
      )}
    </Panel>
  );
}
