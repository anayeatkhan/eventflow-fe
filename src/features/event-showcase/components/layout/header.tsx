import { Bell, Settings } from "lucide-react";
import { Suspense } from "react";

import { EventSearch } from "../search";

export function EventsHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200/80 bg-[#f3f2ed]/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-6">
        {/* Brand */}
        <span className="text-[15px] font-bold tracking-tight text-neutral-900">
          Events
        </span>

        {/* Search — client component, must be inside Suspense */}
        <div className="flex-1 max-w-sm">
          <Suspense
            fallback={
              <div className="h-9 rounded-[6px] border border-neutral-200 bg-white animate-pulse" />
            }
          >
            <EventSearch />
          </Suspense>
        </div>

        {/* Icon actions */}
        <div className="ml-auto flex items-center gap-1.5">
          <button
            aria-label="Notifications"
            className="relative inline-flex items-center justify-center rounded-full p-2 text-neutral-500 transition-colors hover:bg-neutral-200/70"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-amber-400" />
          </button>
          <button
            aria-label="Settings"
            className="inline-flex items-center justify-center rounded-full p-2 text-neutral-500 transition-colors hover:bg-neutral-200/70"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
