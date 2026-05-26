"use client";

import { useWatch } from "react-hook-form";

import type { OrganiserApplicationData } from "../schemas/organiser-application.schema";

type ReviewRow = {
  label: string;
  value: string;
};

export default function Step4ReviewSubmit() {
  const values =
    useWatch<OrganiserApplicationData>() as OrganiserApplicationData;

  const rows: ReviewRow[] = [
    { label: "ORGANISATION", value: values.organisationName },
    { label: "DESCRIPTION", value: values.description },
    { label: "WEBSITE", value: values.website || "—" },
    { label: "PRIMARY CITY", value: values.primaryCity },
    {
      label: "CONTACT",
      value: `${values.contactName} · ${values.contactEmail}`,
    },
    {
      label: "CATEGORIES",
      value: (values.categories ?? []).join(", ") || "—",
    },
    { label: "EVENTS / YEAR", value: values.eventsPerYear },
    { label: "TYPICAL ATTENDANCE", value: values.typicalAttendance },
    { label: "VENUES", value: values.venues },
    { label: "PROBLEM", value: values.problemStatement || "—" },
    { label: "PAST EVENTS", value: values.pastEvents || "—" },
    { label: "REFERENCES", value: values.references || "—" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
          Review your application.
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          Check the details below. You can edit before submitting.
        </p>
      </div>

      {/* Review table */}
      <div className="divide-y divide-neutral-100 overflow-hidden rounded-lg border border-neutral-200 bg-white">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[140px_1fr] gap-4 px-5 py-4 text-sm"
          >
            <span className="text-[11px] font-bold tracking-widest text-neutral-500 uppercase mt-0.5">
              {row.label}
            </span>
            <span className="text-neutral-900 whitespace-pre-wrap">{row.value}</span>
          </div>
        ))}
      </div>

      {/* Status callout */}
      <div className="rounded-lg bg-[#FFFBEB] px-5 py-4 text-sm leading-relaxed text-amber-900">
        We review applications in the order they arrive. Expect a decision
        within <strong>2 business days</strong>. We&apos;ll email{" "}
        <strong>{values.contactEmail}</strong> when it&apos;s ready.
      </div>
    </div>
  );
}
