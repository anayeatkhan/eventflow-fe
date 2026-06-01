import {
  ArrowRight,
  Calendar,
  Globe,
  MapPin,
  Percent,
  Ticket,
  Users,
} from "lucide-react";

import { DetailedEvent } from "@/types/event-detail";

interface EventSidebarProps {
  event: DetailedEvent;
}

export function EventSidebar({ event }: EventSidebarProps) {
  // Gracefully fallback to a fallback CTA if campaignConfig is absent
  const ctaLabel =
    event.campaignConfig?.primaryCtaLabel || "Register For Event";
  const ctaUrl = event.campaignConfig?.primaryCtaUrl || "#";

  return (
    <div className="bg-white border border-gray-200/80 rounded-3xl p-6 shadow-xl shadow-gray-100/40 space-y-6 lg:sticky lg:top-6 h-fit">
      {/* SECTION 1: CORE META TIMING & LOGISTICS */}
      <div className="space-y-4">
        {/* Date & Time Row */}
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-600 border border-gray-100">
            <Calendar className="h-5 w-5 stroke-[1.75]" />
          </div>
          <div className="space-y-0.5">
            <span className="block text-[11px] font-bold tracking-wider text-gray-400 uppercase">
              Date and Time
            </span>
            <p className="text-sm font-semibold text-gray-900">
              {event.startDate} — {event.endDate}
            </p>
            <p className="text-xs font-medium text-gray-500">
              {event.startTime} to {event.endTime}{" "}
              <span className="text-gray-300 mx-1">|</span> {event.timezone}
            </p>
          </div>
        </div>

        {/* Location Row (Dynamic Discriminator) */}
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-600 border border-gray-100">
            {event.location.mode === "venue" ? (
              <MapPin className="h-5 w-5 stroke-[1.75]" />
            ) : (
              <Globe className="h-5 w-5 stroke-[1.75]" />
            )}
          </div>
          <div className="space-y-0.5">
            <span className="block text-[11px] font-bold tracking-wider text-gray-400 uppercase">
              {event.location.mode === "venue"
                ? "Physical Venue"
                : "Digital Stream"}
            </span>
            {event.location.mode === "venue" ? (
              <p className="text-sm font-semibold text-gray-900 leading-snug">
                {event.location.address}
              </p>
            ) : (
              <a
                href={event.location.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-blue-600 hover:underline break-all block"
              >
                {event.location.url}
              </a>
            )}
          </div>
        </div>

        {/* Attendance Capacity Row */}
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-600 border border-gray-100">
            <Users className="h-5 w-5 stroke-[1.75]" />
          </div>
          <div className="space-y-0.5">
            <span className="block text-[11px] font-bold tracking-wider text-gray-400 uppercase">
              Capacity Bounds
            </span>
            <p className="text-sm font-semibold text-gray-900">
              {event.capacity.toLocaleString()} Available Access Seats
            </p>
          </div>
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* SECTION 2: PREMIUM TICKET OPTIONS CONTAINER */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
          <Ticket className="h-4 w-4 text-gray-400 stroke-[1.75]" /> Ticket
          Options
        </h3>

        <div className="space-y-2.5">
          {event.ticketTiers.map((tier) => (
            <div
              key={tier.id}
              className="group p-4 border border-gray-100 rounded-2xl bg-gray-50/40 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all duration-200 flex justify-between items-center"
            >
              <div className="space-y-1">
                <p className="font-bold text-gray-900 text-sm tracking-tight group-hover:text-black">
                  {tier.name}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] font-medium text-gray-400">
                  <span>Ends {tier.saleWindow.end}</span>
                </div>
              </div>

              <div className="text-right space-y-1">
                <p className="font-extrabold text-gray-900 text-base">
                  $
                  {parseFloat(tier.price).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>
                <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-100/50">
                  {tier.qty} LEFT
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: DASHED PROMO VOUCHERS AREA */}
      {event.promoCodes.length > 0 && (
        <>
          <hr className="border-gray-100" />
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
              <Percent className="h-4 w-4 text-gray-400 stroke-[1.75]" /> Active
              Promo Codes
            </h3>
            <div className="flex flex-wrap gap-2">
              {event.promoCodes.map((code) => (
                <div
                  key={code.id}
                  className="inline-flex items-center gap-2 rounded-xl border border-dashed border-gray-300 bg-gray-50/60 px-3 py-1.5 font-mono text-xs transition-colors hover:border-gray-400"
                >
                  <span className="font-bold text-gray-900 select-all tracking-wide">
                    {code.code}
                  </span>
                  <span className="text-gray-300 font-sans">|</span>
                  <span className="text-gray-500 font-sans font-semibold">
                    {code.type === "percentage"
                      ? `${code.value}% OFF`
                      : `$${code.value} OFF`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* SECTION 4: HIGH-CONVERSION CONTEXTUAL PRIMARY CTA */}
      <div className="pt-2">
        <a
          href={ctaUrl}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-black px-4 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-black/10 transition-all hover:bg-neutral-900 hover:shadow-xl hover:translate-y-[-1px] active:translate-y-0"
        >
          {ctaLabel}
          <ArrowRight className="h-4 w-4 stroke-[2.5]" />
        </a>
      </div>
    </div>
  );
}
