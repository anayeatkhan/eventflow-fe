import { Check } from "lucide-react";

import { OrganizerDisplayData } from "@/types/organizer";

export function OrganizerCard({
  organizer,
}: {
  organizer: OrganizerDisplayData;
}) {
  // Format long numbers easily (e.g., 12300 -> 12,300)
  const formatNumber = (num: number) => num.toLocaleString("en-US");

  return (
    <div className="flex flex-col justify-between p-6 rounded-2xl bg-white border border-gray-100 shadow-sm transition-shadow hover:shadow-md">
      {/* Upper Profile Container */}
      <div className="flex items-center gap-4">
        {/* Monogram Brand Initial Avatar */}
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-bold text-lg tracking-wider ${organizer.avatarBgColor}`}
        >
          {organizer.avatarText}
        </div>

        {/* Brand Meta */}
        <div className="overflow-hidden">
          <h3 className="font-bold text-gray-900 truncate leading-snug">
            {organizer.name}
          </h3>
          <p className="text-sm text-gray-500 truncate mt-0.5">
            {organizer.location}
          </p>

          {organizer.isVerified && (
            <div className="flex items-center gap-1 mt-1 text-[10px] font-bold tracking-wider text-amber-600 uppercase">
              <span className="flex h-3 w-3 items-center justify-center rounded-full bg-amber-100">
                <Check className="h-2 w-2 stroke-[4]" />
              </span>
              Verified
            </div>
          )}
        </div>
      </div>

      <hr className="my-5 border-gray-100" />

      {/* Grid Layout Metrics Section */}
      <div className="grid grid-cols-3 gap-2 text-left">
        <div>
          <p className="text-xl font-bold text-gray-900">
            {organizer.metrics.eventsCount}
          </p>
          <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase mt-0.5">
            Events
          </p>
        </div>
        <div>
          <p className="text-xl font-bold text-gray-900">
            {formatNumber(organizer.metrics.followersCount)}
          </p>
          <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase mt-0.5">
            Followers
          </p>
        </div>
        <div>
          <p className="text-xl font-bold text-gray-900">
            {organizer.metrics.rating.toFixed(1)}
          </p>
          <p className="text-[10px] font-bold tracking-wider text-gray-400 uppercase mt-0.5">
            Rating
          </p>
        </div>
      </div>
    </div>
  );
}
