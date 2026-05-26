"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon } from "lucide-react";
import { useState, useTransition } from "react";
import { FormProvider, type Resolver, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";

import {
  DEFAULT_FORM_VALUES,
  type OrganiserApplicationData,
  organiserApplicationSchema,
  STEP_1_FIELDS,
  STEP_2_FIELDS,
} from "../schemas/organiser-application.schema";
import ProgressIndicator from "./ProgressIndicator";
import Step1AboutOrg from "./Step1AboutOrg";
import Step2EventsYouRun from "./Step2EventsYouRun";
import Step3FitReferences from "./Step3FitReferences";
import Step4ReviewSubmit from "./Step4ReviewSubmit";

const TOTAL_STEPS = 4;

export default function ApplyToOrganiseForm() {
  const [step, setStep] = useState(0);
  const [isPending, startTransition] = useTransition();

  const form = useForm<OrganiserApplicationData>({
    // zodResolver type mismatch with zod v4 — cast is safe at runtime
    resolver: zodResolver(
      organiserApplicationSchema,
    ) as unknown as Resolver<OrganiserApplicationData>,
    defaultValues: DEFAULT_FORM_VALUES,
    mode: "onTouched",
  });

  // ── Step navigation ──────────────────────────────
  async function handleContinue() {
    // Step 3 (index 2) is entirely optional — skip validation
    if (step === 2) {
      setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
      return;
    }

    const fields = step === 0 ? STEP_1_FIELDS : STEP_2_FIELDS;
    const isStepValid = await form.trigger(fields);
    if (isStepValid) {
      setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
    }
  }

  function handleBack() {
    setStep((s) => Math.max(s - 1, 0));
  }

  function handleSubmit() {
    startTransition(() => {
      const data = form.getValues();

      console.log("Application submitted:", data);
      // TODO: Send data to API
    });
  }

  return (
    <FormProvider {...form}>
      <div className="flex flex-col">
        {/* Header and Progress indicator */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3 text-[11px] font-bold tracking-widest text-neutral-500 uppercase">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
            ORGANISER APPLICATION &middot; STEP {step + 1} OF {TOTAL_STEPS}
          </div>
          <h1 className="text-[40px] leading-tight md:text-[44px] font-bold tracking-tight text-neutral-900 mb-8">
            Apply to organise on EventFlow.
          </h1>
          <ProgressIndicator currentStep={step} />
        </div>

        {/* Scrollable form area */}
        <div className="flex-1">
          {step === 0 && <Step1AboutOrg />}
          {step === 1 && <Step2EventsYouRun />}
          {step === 2 && <Step3FitReferences />}
          {step === 3 && <Step4ReviewSubmit />}
        </div>

        {/* Navigation footer */}
        <div className="mt-8 flex items-center justify-between border-t border-neutral-100 pt-6">
          {/* Back button — visible on steps 2, 3, 4 (index ≥ 1) */}
          <div>
            {step >= 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                className="h-11 rounded-lg border-neutral-300 bg-white px-5 text-sm font-medium text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900"
              >
                ← Back
              </Button>
            )}
          </div>

          {/* Continue / Submit button */}
          <div>
            {step < TOTAL_STEPS - 1 ? (
              <Button
                type="button"
                onClick={() => void handleContinue()}
                className="h-11 rounded-lg bg-black px-6 text-sm font-semibold text-white hover:bg-neutral-900 active:bg-neutral-950"
              >
                Continue →
              </Button>
            ) : (
              <Button
                type="button"
                disabled={isPending}
                onClick={handleSubmit}
                className="h-11 rounded-lg bg-amber-500 px-6 text-sm font-semibold text-black hover:bg-amber-400 active:bg-amber-600"
              >
                {isPending ? (
                  <>
                    <Loader2Icon className="mr-1.5 size-4 animate-spin" />
                    Submitting…
                  </>
                ) : (
                  "Submit application →"
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </FormProvider>
  );
}
