"use client";

import { X } from "lucide-react";
import { useState } from "react";

import { AdminHeader } from "@/components/common/admin/header";
import { Sidebar } from "@/components/common/organizer/header";

export default function OrganizerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#fafafa]">
      <Sidebar className="hidden md:flex flex-col shrink-0" />

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />

          <div className="relative flex flex-col w-64 h-full animate-in slide-in-from-left duration-200">
            <button
              onClick={() => setIsMobileOpen(false)}
              className="absolute top-5 -right-12 p-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <Sidebar
              className="w-full"
              onCloseMobile={() => setIsMobileOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="flex flex-col flex-1 min-w-0 h-full overflow-hidden">
        <AdminHeader onMenuTrigger={() => setIsMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto p-2">{children}</main>
      </div>
    </div>
  );
}
