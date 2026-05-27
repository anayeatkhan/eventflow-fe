"use client";

import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

import { cn } from "@/lib/utils";

export function EventSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      const params = new URLSearchParams(searchParams.toString());
      if (val) {
        params.set("search", val);
      } else {
        params.delete("search");
      }
      startTransition(() => {
        router.replace(`${pathname}?${params.toString()}`);
      });
    },
    [pathname, router, searchParams],
  );

  return (
    <div
      className={cn(
        "relative flex items-center gap-2 rounded-[6px] border border-neutral-200 bg-white px-3 py-2 shadow-sm transition-opacity",
        isPending && "opacity-60",
      )}
    >
      <Search className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
      <input
        type="text"
        defaultValue={searchParams.get("search") ?? ""}
        onChange={handleChange}
        placeholder="Search events, attendees, codes..."
        className="w-full min-w-0 bg-transparent text-[13px] text-neutral-700 placeholder:text-neutral-400 outline-none"
      />
      <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[10px] font-medium text-neutral-400">
        ⌘K
      </kbd>
    </div>
  );
}
