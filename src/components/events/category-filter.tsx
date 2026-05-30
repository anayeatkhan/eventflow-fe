"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

import { EventCategory } from "@/types/event-discovery";

const CATEGORIES: { id: EventCategory; label: string; dotColor: string }[] = [
  { id: "all", label: "All", dotColor: "" },
  { id: "tech", label: "Tech", dotColor: "bg-blue-500" },
  { id: "personal", label: "Personal", dotColor: "bg-pink-500" },
  { id: "campaign", label: "Campaign", dotColor: "bg-green-500" },
];

export function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category") || "all";

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);
      params.set("page", "1");
      return params.toString();
    },
    [searchParams],
  );

  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-4 pt-6 scrollbar-hide">
      {CATEGORIES.map((cat) => {
        const isActive = currentCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() =>
              router.push(
                `/event-discovery?${createQueryString("category", cat.id)}`,
                {
                  scroll: false,
                },
              )
            }
            className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "border-black bg-black text-white"
                : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            {cat.id !== "all" && (
              <span className={`h-1.5 w-1.5 rounded-full ${cat.dotColor}`} />
            )}
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
