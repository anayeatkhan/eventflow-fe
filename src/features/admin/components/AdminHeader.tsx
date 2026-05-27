"use client";

import { BellIcon, SearchIcon } from "lucide-react";

export default function AdminHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-6 border-b border-neutral-200 bg-white px-8">
      {/* Left: Breadcrumb */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-neutral-900">
          Admin <span className="text-neutral-400">·</span> Organisers
        </span>
        <span className="rounded-full bg-neutral-900 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase text-amber-400">
          INTERNAL · ADMIN L3
        </span>
      </div>

      {/* Center: Search */}
      <div className="flex flex-1 justify-center">
        <div className="relative w-full max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Q Find organiser, application, ticket code..."
            className="w-full rounded-lg border-0 bg-[#F4F4F2] py-2 pl-9 pr-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-300"
          />
        </div>
      </div>

      {/* Right: Notifications */}
      <div className="relative shrink-0">
        <button className="flex size-9 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 transition-colors">
          <BellIcon className="size-5" />
        </button>
        <span className="absolute top-2 right-2.5 size-1.5 rounded-full bg-orange-500 ring-2 ring-white" />
      </div>
    </header>
  );
}
