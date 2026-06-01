"use client";

import {
  CheckCircle2,
  Layers,
  Megaphone,
  Plus,
  ShieldCheck,
  Sliders,
  Trash2,
} from "lucide-react";
import React, { useState } from "react";
import {
  useController,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type {
  FieldMap,
  ImageUploadField,
} from "@/features/event-publishing/creation/components/form-engine/types/form.types";
import type { EventFormValues } from "@/features/event-publishing/creation/schemas/event.schema";
import { cn } from "@/lib/utils";

import {
  CAMPAIGN_GOALS,
  type CampaignConfig,
  type CardId,
} from "../schemas/event-config/campaign-config.schema";
import { Dropzone } from "./form-engine/fields/image-uploads/dropzone";
import { ImagePreview } from "./form-engine/fields/image-uploads/preview";
import { useImageUpload } from "./form-engine/fields/image-uploads/use-image-upload";

interface FormValues {
  campaignConfig: CampaignConfig;
}

/**
 * --------------------------------------------------------------------
 * INTERNAL CORE COMPONENT: STRONGLY TYPED IMAGE UPLOADER
 * --------------------------------------------------------------------
 * Senior Move: Extracted cleanly to consume custom field shapes,
 * using useController to bypass context lifecycle collisions inside loops.
 */
type ImageUploadProps = { field: ImageUploadField };

export function ImageUpload({ field }: ImageUploadProps) {
  const { control } = useFormContext<EventFormValues>();
  const [replaceKey, setReplaceKey] = useState(0);

  const { field: rhf, fieldState } = useController({
    name: field.name, // Casted dynamically to safely map multi-layered array sub-paths
    control,
  });

  const value = rhf.value;

  const { handleFiles, clear, dropzoneProps, isDragging, accept, maxSize } =
    useImageUpload({
      value,
      onChange: rhf.onChange,
      accept: field.accept,
      maxSize: field.maxSize,
    });

  const showPreview = !!value && replaceKey % 2 === 0;

  return (
    <div className="space-y-2" data-invalid={fieldState.invalid}>
      {field.label ? (
        <label
          htmlFor={rhf.name}
          className="text-xs font-semibold text-zinc-600 block"
        >
          {field.label}
          {field.required ? <span className="text-destructive"> *</span> : null}
        </label>
      ) : null}

      {showPreview ? (
        <ImagePreview
          image={value}
          aspectRatio={field.aspectRatio}
          onReplace={() => {
            clear();
            setReplaceKey((k) => k + 1);
          }}
          onRemove={clear}
        />
      ) : (
        <Dropzone
          accept={accept}
          isDragging={isDragging}
          aspectRatio={field.aspectRatio}
          recommendedSize={field.recommendedSize}
          maxSize={maxSize}
          onSelectFiles={(files) => void handleFiles(files)}
          dropzoneProps={dropzoneProps}
          invalid={!!fieldState.error}
        />
      )}

      {fieldState.invalid && fieldState.error?.message ? (
        <p className="text-xs font-medium text-destructive">
          {fieldState.error.message}
        </p>
      ) : null}
    </div>
  );
}

/**
 * --------------------------------------------------------------------
 * MAIN EXPORT: CAMPAIGN CONFIGURATION FIELD COMPONENT
 * --------------------------------------------------------------------
 */
export function CampaignConfigFieldComponent({
  field,
}: {
  field: FieldMap["campaignConfig"];
}) {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<FormValues>();

  const currentGoal = useWatch({
    control,
    name: `${field.name}.goal` as const,
  });

  const leadCaptureActive = useWatch({
    control,
    name: `${field.name}.leadCaptureEnabled` as const,
  });

  const leadFieldsState = useWatch({
    control,
    name: `${field.name}.leadFields` as const,
  });

  const {
    fields: cardFields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: `${field.name}.cards` as const,
  });

  const handleGoalSelection = (goalId: CampaignConfig["goal"]) => {
    setValue(`${field.name}.goal` as const, goalId, { shouldValidate: true });
  };

  const createBlankCard = () => {
    if (cardFields.length >= 4) return;
    append({
      id: `card_${Math.random().toString(36).substring(2, 9)}` as CardId,
      title: "",
      shortDescription: "",
      image: null,
      badge: "",
      ctaLabel: "Learn More",
      ctaUrl: "",
    });
  };

  const campaignErrors = errors[field.name];

  return (
    <div className="w-full space-y-10">
      {/* 1. STRATEGIC CAMPAIGN GOAL SELECTOR */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-900 flex items-center gap-2">
            <Megaphone className="h-4 w-4 text-amber-500" /> 1. Strategic
            Campaign Goal
          </h3>
          <p className="text-sm text-zinc-500">
            Select the execution criteria for this active canvas workflow layer.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {CAMPAIGN_GOALS.map((goal) => {
            const isSelected = currentGoal === goal.id;
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => handleGoalSelection(goal.id)}
                className={cn(
                  "flex flex-col text-left p-5 rounded-xl border transition-all relative focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500",
                  isSelected
                    ? "border-amber-500 bg-amber-50/40 shadow-sm"
                    : "border-zinc-200 bg-white hover:border-zinc-300",
                )}
              >
                {isSelected && (
                  <CheckCircle2 className="h-4 w-4 text-amber-600 absolute top-4 right-4 animate-in fade-in zoom-in-75 duration-200" />
                )}
                <span
                  className={cn(
                    "text-sm font-semibold tracking-tight",
                    isSelected ? "text-amber-900" : "text-zinc-900",
                  )}
                >
                  {goal.label}
                </span>
                <span className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  {goal.description}
                </span>
              </button>
            );
          })}
        </div>
        {campaignErrors?.goal && (
          <p className="text-xs font-medium text-destructive mt-1">
            {campaignErrors.goal.message}
          </p>
        )}
      </div>

      {/* 2. DYNAMIC WORKFLOW SHOWCASE BUILDER */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-zinc-900 flex items-center gap-2">
              <Layers className="h-4 w-4 text-amber-500" /> 2. Campaign
              Highlights & Showcases
            </h3>
            <p className="text-sm text-zinc-500">
              Configure content blocks targeting structural business conversion
              steps.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={createBlankCard}
            disabled={cardFields.length >= 4}
            className="border-dashed border-zinc-300 text-zinc-700 hover:border-zinc-400"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5 text-zinc-500" /> Add Showcase
            Card ({cardFields.length}/4)
          </Button>
        </div>

        {campaignErrors?.cards?.root && (
          <p className="text-xs font-medium text-destructive">
            {campaignErrors.cards.root.message}
          </p>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {cardFields.map((cardField, index) => {
            const itemError = campaignErrors?.cards?.[index];

            // Structural alignment transformation mapping to match engine field contract
            const dynamicImageConfig: ImageUploadField = {
              type: "image-upload",
              name: `${field.name}.cards.${index}.image` as unknown as ImageUploadField["name"],
              label: "Showcase Feature Image",
              required: false,
              aspectRatio: 1,
              recommendedSize: {
                width: 1280,
                height: 720,
              },
              maxSize: 8 * 1024 * 1024,
              accept: ["image/jpeg", "image/png", "image/webp"],
            };

            return (
              <Card
                key={cardField.id}
                className="border-zinc-200 shadow-sm relative overflow-visible bg-white"
              >
                <div className="absolute -top-2.5 -left-2.5 bg-zinc-900 text-white font-mono text-[10px] w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  {index + 1}
                </div>
                <CardHeader className="pb-3 pt-4 px-5 flex flex-row items-center justify-between space-y-0">
                  <div className="pr-4">
                    <CardTitle className="text-sm font-medium text-zinc-800">
                      Highlight Block Configuration
                    </CardTitle>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-zinc-400 hover:text-destructive hover:bg-zinc-50 rounded-lg"
                    onClick={() => remove(index)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4 px-5 pb-5">
                  {/* END-TO-END SYSTEM ASSET UPLOADER MOUNT */}
                  <div className="w-full pb-2">
                    <ImageUpload field={dynamicImageConfig} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs text-zinc-600">Heading</Label>
                      <Input
                        className="h-8 text-xs"
                        placeholder="e.g. Founders' VIP Pre-order"
                        {...register(
                          `${field.name}.cards.${index}.title` as const,
                        )}
                      />
                      {itemError?.title && (
                        <p className="text-[11px] text-destructive font-medium">
                          {itemError.title.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-zinc-600">
                        Ribbon Badge (Optional)
                      </Label>
                      <Input
                        className="h-8 text-xs"
                        placeholder="e.g. Limited Supply"
                        {...register(
                          `${field.name}.cards.${index}.badge` as const,
                        )}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label className="text-xs text-zinc-600">
                      Short Sub-description
                    </Label>
                    <Input
                      className="h-8 text-xs"
                      placeholder="Explain the unique value proposition clearly..."
                      {...register(
                        `${field.name}.cards.${index}.shortDescription` as const,
                      )}
                    />
                    {itemError?.shortDescription && (
                      <p className="text-[11px] text-destructive font-medium">
                        {itemError.shortDescription.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs text-zinc-600">
                        Action Label
                      </Label>
                      <Input
                        className="h-8 text-xs"
                        placeholder="e.g. Claim Access"
                        {...register(
                          `${field.name}.cards.${index}.ctaLabel` as const,
                        )}
                      />
                      {itemError?.ctaLabel && (
                        <p className="text-[11px] text-destructive font-medium">
                          {itemError.ctaLabel.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-zinc-600">
                        Conversion Link URL (Optional)
                      </Label>
                      <Input
                        className="h-8 text-xs"
                        placeholder="https://your-domain.com/asset"
                        {...register(
                          `${field.name}.cards.${index}.ctaUrl` as const,
                        )}
                      />
                      {itemError?.ctaUrl && (
                        <p className="text-[11px] text-destructive font-medium">
                          {itemError.ctaUrl.message}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          {cardFields.length === 0 && (
            <div className="col-span-full border border-dashed border-zinc-200 rounded-xl p-8 text-center bg-zinc-50/50">
              <p className="text-sm text-zinc-400 font-medium">
                No conversion cards added yet.
              </p>
              <Button
                type="button"
                size="sm"
                variant="link"
                className="text-amber-600 p-0 h-auto mt-1"
                onClick={createBlankCard}
              >
                Add your first highlight block
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* 3. CORE PLATFORM PRIMARY CALL TO ACTION */}
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-900 flex items-center gap-2">
            <Sliders className="h-4 w-4 text-amber-500" /> 3. Primary Conversion
            Anchor
          </h3>
          <p className="text-sm text-zinc-500">
            Define the global page anchor strategy executed across the template
            viewport.
          </p>
        </div>
        <Card className="border-zinc-200 bg-white">
          <CardContent className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-zinc-700">
                Action Type Strategy
              </Label>
              <select
                className="w-full h-9 rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
                {...register(`${field.name}.primaryCtaType` as const)}
              >
                <option value="register">Register for Launch Event</option>
                <option value="book_ticket">Acquire Admission Passes</option>
                <option value="join_waitlist">Join Enterprise Waitlist</option>
                <option value="learn_more">Navigate to Knowledge Base</option>
                <option value="external_link">
                  Redirect to External Node Asset
                </option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-zinc-700">
                Global Button Label
              </Label>
              <Input
                className="h-9 text-sm"
                placeholder="e.g. Join the Beta Workflow"
                {...register(`${field.name}.primaryCtaLabel` as const)}
              />
              {campaignErrors?.primaryCtaLabel && (
                <p className="text-xs font-medium text-destructive mt-1">
                  {campaignErrors.primaryCtaLabel.message}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-zinc-700">
                Global Action URL Target
              </Label>
              <Input
                className="h-9 text-sm"
                placeholder="https://external-resource.com"
                {...register(`${field.name}.primaryCtaUrl` as const)}
              />
              {campaignErrors?.primaryCtaUrl && (
                <p className="text-xs font-medium text-destructive mt-1">
                  {campaignErrors.primaryCtaUrl.message}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4. PROGRAMMATIC LEAD CAPTURE SYSTEM */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-zinc-900 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-amber-500" /> 4. Lead Capture
              Engine
            </h3>
            <p className="text-sm text-zinc-500">
              Inject real-time demographic entry forms onto visitor page
              landfalls.
            </p>
          </div>
          <Switch
            checked={!!leadCaptureActive}
            onCheckedChange={(val) =>
              setValue(`${field.name}.leadCaptureEnabled` as const, val, {
                shouldValidate: true,
              })
            }
          />
        </div>

        {leadCaptureActive && (
          <Card className="border-zinc-200 bg-white animate-in fade-in slide-in-from-top-2 duration-200">
            <CardContent className="p-5 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 border-b border-zinc-100 pb-5">
                {(["name", "email", "phone", "company"] as const).map(
                  (fieldName) => {
                    const isFieldEnabled =
                      fieldName === "email"
                        ? true
                        : !!leadFieldsState?.[fieldName]?.enabled;

                    return (
                      <div
                        key={fieldName}
                        className="flex flex-col p-3 rounded-lg bg-zinc-50 border border-zinc-200/60 justify-between gap-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-zinc-800 capitalize">
                            {fieldName}
                          </span>
                          <Switch
                            disabled={fieldName === "email"}
                            checked={isFieldEnabled}
                            onCheckedChange={(val) =>
                              setValue(
                                `${field.name}.leadFields.${fieldName}.enabled` as const,
                                val,
                              )
                            }
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id={`req-${fieldName}`}
                            disabled={fieldName === "email"}
                            className="rounded border-zinc-300 text-amber-600 focus:ring-amber-500 w-3.5 h-3.5"
                            {...register(
                              `${field.name}.leadFields.${fieldName}.required` as const,
                            )}
                          />
                          <label
                            htmlFor={`req-${fieldName}`}
                            className="text-[11px] font-medium text-zinc-500 select-none"
                          >
                            Enforce Required Status
                          </label>
                        </div>
                      </div>
                    );
                  },
                )}
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-zinc-700">
                  Post-Submission UX Acknowledgement Message
                </Label>
                <Input
                  className="h-9 text-sm"
                  placeholder="Thank you! Our operations deck will reach out within one business window."
                  {...register(`${field.name}.leadSuccessMessage` as const)}
                />
                {campaignErrors?.leadSuccessMessage && (
                  <p className="text-xs font-medium text-destructive mt-1">
                    {campaignErrors.leadSuccessMessage.message}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
