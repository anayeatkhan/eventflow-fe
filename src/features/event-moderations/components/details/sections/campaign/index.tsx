import {
  CheckIcon,
  ImageIcon,
  MegaphoneIcon,
  StarIcon,
  XIcon,
} from "lucide-react";

import type { FreeCampaignDetail } from "@/features/event-moderations/types";

import {
  CAMPAIGN_CAPTURE_FIELDS,
  CAMPAIGN_GOAL_LABELS,
  formatNumber,
} from "../../helpers";
import { KeyValue, Panel, Pill, SectionLabel } from "../../ui-primitives";
import { ProductCards } from "./product-cards";

interface Props {
  data: FreeCampaignDetail;
}

export function CampaignSection({ data }: Props) {
  const { campaign_config: cfg, campaign_leads_count, product_cards } = data;

  return (
    <Panel className="col-span-full">
      <SectionLabel
        icon={<MegaphoneIcon className="h-4 w-4" />}
        label="Campaign Settings"
        accent
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-3 flex items-center gap-3 rounded-[3px] border border-blue-200 bg-blue-50 px-3 py-2.5">
            <StarIcon className="h-4 w-4 shrink-0 text-blue-600" />
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-medium text-blue-600">
                Campaign Goal
              </p>
              <p className="truncate text-xs font-bold text-blue-700">
                {CAMPAIGN_GOAL_LABELS[cfg.campaign_goal]}
              </p>
            </div>
            {campaign_leads_count !== undefined && (
              <div className="shrink-0 text-right">
                <p className="tabular-nums text-sm font-bold text-blue-700">
                  {formatNumber(campaign_leads_count)}
                </p>
                <p className="text-[10px] text-blue-600">leads</p>
              </div>
            )}
          </div>

          <dl className="space-y-0">
            <KeyValue
              label="Social sharing"
              value={
                cfg.allow_social_sharing ? (
                  <span className="flex items-center justify-end gap-1 text-emerald-700 font-medium">
                    <CheckIcon className="h-3 w-3" />
                    Enabled
                  </span>
                ) : (
                  <span className="text-neutral-600">Disabled</span>
                )
              }
            />

            {cfg.og_image_url && (
              <KeyValue
                label="OG image"
                value={
                  <span className="flex items-center justify-end gap-1 text-blue-600 font-medium">
                    <ImageIcon className="h-3 w-3" />
                    Configured
                  </span>
                }
              />
            )}

            {cfg.tracking_pixel_meta && (
              <KeyValue
                label="Meta pixel"
                value={cfg.tracking_pixel_meta}
                mono
              />
            )}

            {cfg.tracking_pixel_google && (
              <KeyValue
                label="Google tag"
                value={cfg.tracking_pixel_google}
                mono
              />
            )}
          </dl>
        </div>

        <div>
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            Lead Capture Fields
          </p>

          <div className="space-y-1.5">
            {CAMPAIGN_CAPTURE_FIELDS.map(({ key, requiredKey, label }) => {
              const enabled = cfg[key];
              const required = cfg[requiredKey];

              return (
                <div
                  key={key}
                  className={`flex items-center gap-2 rounded-[3px] border px-2.5 py-1.5 text-[11px] transition-colors ${
                    enabled
                      ? "border-emerald-200 bg-emerald-50"
                      : "border-neutral-200 bg-neutral-50"
                  }`}
                >
                  {enabled ? (
                    <CheckIcon className="h-3 w-3 shrink-0 text-emerald-600" />
                  ) : (
                    <XIcon className="h-3 w-3 shrink-0 text-neutral-300" />
                  )}

                  <span
                    className={
                      enabled ? "text-neutral-900" : "text-neutral-500"
                    }
                  >
                    {label}
                  </span>

                  {enabled && (
                    <Pill
                      className={`ml-auto text-[10px] ${
                        required
                          ? "bg-orange-50 text-orange-700 border-orange-200"
                          : "bg-neutral-100 text-neutral-700 border-neutral-200"
                      }`}
                    >
                      {required ? "Required" : "Optional"}
                    </Pill>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {product_cards.length > 0 && <ProductCards cards={product_cards} />}
    </Panel>
  );
}
