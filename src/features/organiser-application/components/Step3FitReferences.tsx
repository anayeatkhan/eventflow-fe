"use client";

import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import type { OrganiserApplicationData } from "../schemas/organiser-application.schema";

export default function Step3FitReferences() {
  const { register } = useFormContext<OrganiserApplicationData>();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
          Why EventFlow?
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          Optional, but it helps us understand fit. Reviewers read every answer.
        </p>
      </div>

      {/* Problem statement */}
      <div className="space-y-1.5">
        <Label htmlFor="problemStatement">What are you trying to solve?</Label>
        <Textarea
          id="problemStatement"
          placeholder="Tell us what's broken about your current setup..."
          className="min-h-[120px] rounded-md border-neutral-200 text-base"
          {...register("problemStatement")}
        />
        <p className="text-xs text-neutral-400">
          Be specific — what&apos;s broken about your current setup?
        </p>
      </div>

      {/* Past events */}
      <div className="space-y-1.5">
        <Label htmlFor="pastEvents">Where can we see your past events?</Label>
        <Textarea
          id="pastEvents"
          placeholder="Links to your last 1–3 events on any platform..."
          className="min-h-[100px] rounded-md border-neutral-200 text-base"
          {...register("pastEvents")}
        />
        <p className="text-xs text-neutral-400">
          Links to your last 1–3 events on any platform.
        </p>
      </div>

      {/* References */}
      <div className="space-y-1.5">
        <Label htmlFor="references">Anyone we should talk to?</Label>
        <Input
          id="references"
          placeholder="e.g. Jane @ Brick Hall, jane@brickhall.co"
          className="h-10 rounded-md border-neutral-200 px-3 text-base"
          {...register("references")}
        />
        <p className="text-xs text-neutral-400">
          Optional. References we can contact.
        </p>
      </div>
    </div>
  );
}
