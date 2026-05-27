"use client";

import { GroupIcon } from "lucide-react";

export default function AdminSidebar() {
  return (
    <aside className="flex w-64 flex-col bg-[#0B0B0B] shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 pt-6 pb-8">
        <span className="flex items-center gap-1 text-lg font-semibold tracking-tight text-white">
          <span className="relative pr-1">
            E
            <span className="absolute -top-0.5 -right-0 text-[10px] font-bold text-orange-400">
              *
            </span>
          </span>
          EventFlow
        </span>
        <span className="rounded-full border border-orange-500/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-orange-400">
          ADMIN
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4">
        <p className="mb-2 px-2 text-[10px] font-semibold tracking-[0.15em] uppercase text-neutral-500">
          REVIEW
        </p>
        <ul className="space-y-0.5">
          <li>
            <div className="flex w-full items-center gap-3 rounded-lg bg-white/5 px-3 py-2.5 text-sm text-white">
              <GroupIcon className="size-4 shrink-0 text-orange-400" />
              <span className="flex-1 text-left">Organisers</span>
              <span className="rounded-md bg-orange-500/15 px-2 py-0.5 text-[11px] font-medium tabular-nums text-orange-400">
                2,341
              </span>
            </div>
          </li>
        </ul>
      </nav>

      {/* User profile footer */}
      <div className="mx-4 mb-4 mt-auto rounded-lg bg-[#141414] p-3">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-neutral-700 text-sm font-semibold text-white">
            SR
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">
              Sara Reyes
            </p>
            <p className="text-xs text-neutral-500">admin · L3</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
