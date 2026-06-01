// src/features/event-curation/components/search-input.tsx
"use client";

import { Search, X } from "lucide-react";
import { ChangeEvent } from "react";

import { cn } from "@/lib/utils";

interface SearchInputProps {
  value: string; // Changed from defaultValue to value
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder,
}: SearchInputProps) {
  return (
    <div className="relative w-full min-w-[200px]">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/40" />
      <input
        type="text"
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.value)
        }
        placeholder={placeholder ?? "Search..."}
        className={cn(
          "h-9 w-full rounded-[4px] border border-border bg-white pl-10 pr-10 text-[11px] font-medium transition-shadow",
          "placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring/20",
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground/60 hover:text-foreground"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}
