"use client";
import "@/features/event-publishing/creation/components/form-engine/types/assertions";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";

import { Step, Stepper } from "@/components/common/stepper";
import { cn } from "@/lib/utils";

import { eventBasicsConfig } from "../configs/event-basics.config";
import { eventCampaignConfigConfig } from "../configs/event-campaign-config";
import { eventDetailsConfig } from "../configs/event-details.config";
import { eventPersonalConfigConfig } from "../configs/event-personal-config.config";
import { eventTechConfigConfig } from "../configs/event-tech-config.config";
import { eventTicketsConfig } from "../configs/event-ticket.config";
import { EventFormValues, eventSchema } from "../schemas/event.schema";
import { FieldRenderer } from "./form-engine/renderer/field-renderer";
import { FormConfig } from "./form-engine/types/form.types";

const EVENT_CREATION_STEPS: Step[] = [
  { id: "type", label: "Type", description: "Event type" },
  { id: "details", label: "Details", description: "Core details" },
  { id: "config", label: "Config", description: "Type setup" },
  { id: "tickets", label: "Tickets", description: "Pricing" },
  { id: "page", label: "Page", description: "Personalize" },
  { id: "publish", label: "Publish", description: "Review" },
];

const STEP_FIELDS: Record<number, (keyof EventFormValues)[]> = {
  0: ["eventType", "templateId", "visibility", "pricing"],
  1: [
    "eventName",
    "startDate",
    "startTime",
    "endDate",
    "endTime",
    "timezone",
    "location",
    "banner",
    "capacity",
    "shortDescription",
    "description",
    "tags",
  ],
  2: ["techConfig", "campaignConfig", "personalConfig"],
  3: ["ticketTiers", "promoCodes"],
};

export default function EventPublishingWidget() {
  const [currentStep, setCurrentStep] = useState(0);

  const isFirst = currentStep === 0;
  const isLast = currentStep === EVENT_CREATION_STEPS.length - 1;

  const methods = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),

    defaultValues: {
      visibility: "public",
      pricing: "free",
      eventType: "personal",
      templateId: "wedding",
      eventName: "React Talks",
      startDate: "2026-05-29",
      endDate: "2026-06-02",
      startTime: "11:52",
      endTime: "11:52",
      timezone: "",
      location: {
        mode: "venue",
        address: "Via del sole 21",
        coordinates: {
          lat: 24.9181,
          lng: 23.19189,
        },
      },
      banner: null,
      capacity: 1,
      shortDescription: "",
      techConfig: null,
      description: "",
      tags: [],
      campaignConfig: null,
      personalConfig: null,

      ticketTiers: [
        {
          id: "default-1",
          name: "General admission",
          price: "",
          qty: "",
          saleWindow: { start: "now", end: "event day" },
        },
      ],
      promoCodes: [],
    },
  });

  const eventType = useWatch({ control: methods.control, name: "eventType" });
  const STEP_CONFIGS: Record<number, FormConfig> = {
    0: eventBasicsConfig,
    1: eventDetailsConfig,
    2:
      eventType === "tech"
        ? eventTechConfigConfig
        : eventType === "campaign"
          ? eventCampaignConfigConfig
          : eventType === "personal"
            ? eventPersonalConfigConfig
            : [],
    3: eventTicketsConfig, // 👈 add this
  };

  const handleStepNavigation = async (targetStep: number) => {
    // Rule 1: If the user is navigating BACKWARDS, always let them through immediately.
    if (targetStep < currentStep) {
      setCurrentStep(targetStep);
      return;
    }

    // Rule 2: If they are trying to jump FORWARDS via headers, force-validate the current step fields first.
    const fields = STEP_FIELDS[currentStep];
    const isValid = fields ? await methods.trigger(fields) : true;
    console.log(isValid, 19);
    if (isValid) {
      setCurrentStep(targetStep);
    }
  };

  const handleContinue = async () => {
    console.log(methods.formState, 198);
    const fields = STEP_FIELDS[currentStep];

    const isValid = fields ? await methods.trigger(fields) : true;
    console.log(isValid, 22);

    if (isValid) {
      if (!isLast) setCurrentStep((s) => s + 1);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50">
      <FormProvider {...methods}>
        <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white shadow-sm">
          <div className="mx-auto max-w-5xl">
            <Stepper
              steps={EVENT_CREATION_STEPS}
              currentStep={currentStep}
              onStepClick={(targetStep: number) =>
                void handleStepNavigation(targetStep)
              }
              allowStepClick="completed"
            />
          </div>
        </header>

        {/* Page body */}
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="rounded border border-zinc-200 bg-white p-8">
            {(STEP_CONFIGS[currentStep] ?? []).map((section, sectionIdx) => (
              <div
                key={sectionIdx}
                // 🚀 Senior Move: This turns every "fields" object into a stylized row/grid group!
                className={cn(
                  "grid gap-5 border-b border-zinc-100 pb-6 last:border-0 last:pb-0",
                  section.fields.length > 1
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1",
                )}
              >
                {section.fields.map((field) => (
                  <FieldRenderer key={field.name} field={field} />
                ))}
              </div>
            ))}
          </div>

          {/* Nav controls */}
          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              disabled={isFirst}
              onClick={() => setCurrentStep((s) => s - 1)}
              className="rounded border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Back
            </button>

            <button
              type="button"
              onClick={() => {
                void handleContinue();
              }}
              className="rounded bg-amber-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-amber-600 active:scale-[.98] disabled:opacity-50"
            >
              {isLast ? "Publish" : "Continue"}
            </button>
          </div>
        </div>
      </FormProvider>
    </main>
  );
}
