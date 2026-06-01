import { Search } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="flex h-16 items-center justify-between px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight">Event Flow</span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="/" className="hover:text-black">
              Discover
            </Link>
            <Link
              href="/events"
              className="text-black border-b-2 border-black py-5"
            >
              Categories
            </Link>
            <Link href="/organizers" className="hover:text-black">
              Organisers
            </Link>
            <Link href="/" className="hover:text-black">
              Pricing
            </Link>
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
          <button className="text-sm font-medium hover:text-gray-600">
            Sign in
          </button>
          <button className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 transition-colors">
            Request access
          </button>
        </div>
      </div>
    </header>
  );
}
