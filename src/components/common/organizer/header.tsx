"use client";

import { CalendarDays, ChevronDown, LucideIcon, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface NavGroup {
  groupLabel: string;
  items: NavItem[];
}

export const ORGANIZERS_NAV_DATA: NavGroup[] = [
  {
    groupLabel: "WORKSPACE",
    items: [
      {
        label: "Events",
        href: "/event-listing",
        icon: CalendarDays,
      },
    ],
  },
];

interface SidebarProps {
  className?: string;
  onCloseMobile?: () => void;
}

export function Sidebar({ className, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "w-64 bg-[#0a0a0a] text-[#a3a3a3] flex flex-col h-full border-r border-neutral-900 px-4 py-6 select-none",
        className,
      )}
    >
      <Link href={"/"}>
        <div className="flex items-center gap-2 px-2 mb-6">
          <span className="text-white text-xl font-bold tracking-tight flex items-center gap-1">
            E
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 inline-block self-end mb-1.5" />
          </span>
          <span className="text-white text-lg font-semibold tracking-tight">
            Event<span className="text-amber-500">Flow</span>
          </span>
        </div>
      </Link>

      {/* Workspace Selector */}
      <div className="bg-[#171717] rounded-xl p-3 border border-neutral-800/60 flex items-center justify-between mb-4 cursor-pointer hover:bg-neutral-800/80 transition-all">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-amber-500 text-black font-bold flex items-center justify-center rounded-lg text-sm">
            SJ
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-medium text-white leading-snug">
              Peter Sean
            </span>
            <span className="text-[10px] font-semibold text-neutral-500 tracking-wider">
              Organizer
            </span>
          </div>
        </div>
        <ChevronDown className="w-4 h-4 text-neutral-500" />
      </div>

      {/* Action Button */}
      <button className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 text-sm font-semibold py-2.5 px-2 rounded-xl flex items-center justify-center transition-colors mb-6 shadow-md shadow-amber-500/5">
        <Link
          href={"/create-event"}
          className="flex items-center gap-2 justify-center"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Create event
        </Link>
      </button>

      <div className="flex-1 space-y-6 overflow-y-auto custom-scrollbar">
        {ORGANIZERS_NAV_DATA.map((group) => (
          <div key={group.groupLabel} className="space-y-1.5">
            <h4 className="text-[11px] font-bold text-neutral-600 tracking-widest px-3">
              {group.groupLabel}
            </h4>
            <nav className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onCloseMobile}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group",
                      isActive
                        ? "bg-[#171717] text-white font-semibold"
                        : "hover:bg-neutral-900/50 hover:text-neutral-200",
                    )}
                  >
                    <item.icon
                      className={cn(
                        "w-4 h-4 transition-colors",
                        isActive
                          ? "text-amber-500"
                          : "text-neutral-500 group-hover:text-neutral-400",
                      )}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>
    </aside>
  );
}
