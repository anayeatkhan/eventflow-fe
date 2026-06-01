"use client";

import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import type { OrganiserApplicationData } from "../schemas/organiser-application.schema";

export default function Step1AboutOrg() {
  const {
    register,
    formState: { errors },
  } = useFormContext<OrganiserApplicationData>();

  const error = (field: keyof OrganiserApplicationData) =>
    errors[field]?.message;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
          About your organisation.
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          The basics — we use this on your public organiser page and to verify
          your business.
        </p>
      </div>

      {/* Organisation name */}
      <div className="space-y-1.5">
        <Label htmlFor="organisationName">Organisation name</Label>
        <Input
          id="organisationName"
          placeholder="Mahogany Wave"
          className="h-10 rounded-md border-neutral-200 px-3 text-base"
          {...register("organisationName")}
        />
        {error("organisationName") ? (
          <p className="text-xs text-red-500">{error("organisationName")}</p>
        ) : (
          <p className="text-xs text-neutral-400">
            This appears on every event page you publish.
          </p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label htmlFor="description">What does your organisation do?</Label>
        <Textarea
          id="description"
          placeholder="Tell us about your organisation..."
          className="min-h-[120px] rounded-md border-neutral-200 text-base"
          {...register("description")}
        />
        {error("description") ? (
          <p className="text-xs text-red-500">{error("description")}</p>
        ) : (
          <p className="text-xs text-neutral-400">
            One paragraph. We share this with reviewers verbatim.
          </p>
        )}
      </div>

      {/* Website + Primary city — side by side on desktop */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="website">Website</Label>
          <Input
            id="website"
            placeholder="https://mahoganywave.co"
            className="h-10 rounded-md border-neutral-200 px-3 text-base"
            {...register("website")}
          />
          {error("website") && (
            <p className="text-xs text-red-500">{error("website")}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="primaryCity">Primary city</Label>
          <Input
            id="primaryCity"
            placeholder="San Francisco, CA"
            className="h-10 rounded-md border-neutral-200 px-3 text-base"
            {...register("primaryCity")}
          />
          {error("primaryCity") && (
            <p className="text-xs text-red-500">{error("primaryCity")}</p>
          )}
        </div>
      </div>

      {/* Contact name + Email — side by side on desktop */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contactName">Founder / contact name</Label>
          <Input
            id="contactName"
            placeholder="Tom Chen"
            className="h-10 rounded-md border-neutral-200 px-3 text-base"
            {...register("contactName")}
          />
          {error("contactName") && (
            <p className="text-xs text-red-500">{error("contactName")}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contactEmail">Contact email</Label>
          <Input
            id="contactEmail"
            type="email"
            placeholder="tom@mahoganywave.co"
            className="h-10 rounded-md border-neutral-200 px-3 text-base"
            {...register("contactEmail")}
          />
          {error("contactEmail") ? (
            <p className="text-xs text-red-500">{error("contactEmail")}</p>
          ) : (
            <p className="text-xs text-neutral-400">
              We email this address with your decision.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
