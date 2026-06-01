"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Discover", href: "/" },
  { label: "Categories", href: "/event-discovery" },
  { label: "Organisers", href: "/organizers" },
  { label: "Admin", href: "/event-moderations" },
  { label: "Create Event", href: "/create-event" },
  { label: "Apply to organizer", href: "/apply-to-organise" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="flex h-16 items-center justify-between px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight">Event Flow</span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          </Link>

          {/* Data-driven Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium h-16">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center h-full border-b-2 transition-colors relative top-[1px] ${
                    isActive
                      ? "text-black border-black font-semibold"
                      : "text-gray-600 border-transparent hover:text-black"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search events..."
              className="h-9 w-[250px] rounded-full bg-gray-100 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-black/5"
            />
          </div>

          <Link
            href="/sign-in"
            className="text-sm font-medium hover:text-gray-600"
          >
            Sign in
          </Link>

          <Link
            href="/sign-up"
            className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
}
