"use client";

import { Bell, Menu, Search, Settings } from "lucide-react";
import { usePathname } from "next/navigation";

interface AdminHeaderProps {
  onMenuTrigger: () => void;
}

export function AdminHeader({ onMenuTrigger }: AdminHeaderProps) {
  const pathname = usePathname();

  // Format current page segment path as human-readable header text
  const currentTitle = pathname.split("/").pop() || "Dashboard";
  const displayTitle =
    currentTitle.charAt(0).toUpperCase() + currentTitle.slice(1);

  return (
    <header className="h-16 border-b border-neutral-200/80 bg-white flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30">
      {/* Mobile Menu Trigger & Context Heading */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuTrigger}
          className="p-1.5 text-neutral-500 hover:bg-neutral-100 rounded-lg md:hidden transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-neutral-900 hidden sm:block">
          {displayTitle}
        </h1>
      </div>

      {/* Global Command Search Box */}
      <div className="relative max-w-md w-full mx-4 flex-1 sm:flex-initial">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
        <input
          type="text"
          placeholder="Search events, attendees, codes..."
          className="w-full h-10 bg-[#f5f5f5] pl-10 pr-12 rounded-full text-sm font-normal text-neutral-800 placeholder-neutral-400 outline-none border border-transparent focus:bg-white focus:border-neutral-200 transition-all"
        />
        <kbd className="absolute right-3.5 top-1/2 -translate-y-1/2 hidden md:inline-flex h-5 items-center gap-0.5 rounded border border-neutral-200 bg-white px-1.5 font-sans text-[11px] font-medium text-neutral-400 shadow-sm">
          ⌘K
        </kbd>
      </div>

      {/* Utilities Right Tray */}
      <div className="flex items-center gap-2">
        <button className="w-9 h-9 flex items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-50 relative transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-amber-500 rounded-full border border-white" />
        </button>
        <button className="w-9 h-9 flex items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-50 transition-colors">
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
