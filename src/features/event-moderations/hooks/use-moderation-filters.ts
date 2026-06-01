import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

export function useModerationFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const activeFilters = {
    proposalType: searchParams.get("proposalType") ?? "",
    search: searchParams.get("search") ?? "",
    eventType: searchParams.get("eventType") ?? "",
    requestDate: searchParams.get("requestDate") ?? "",
    eventDate: searchParams.get("eventDate") ?? "",
  };

  const setFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);

      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [router, pathname, searchParams],
  );

  const clearAllFilters = useCallback(() => {
    startTransition(() => router.push(pathname, { scroll: false }));
  }, [router, pathname]);

  const hasActiveFilters = Object.entries(activeFilters).some(
    ([key, val]) => key !== "proposalType" && Boolean(val),
  );

  return {
    activeFilters,
    searchParams,
    setFilter,
    clearAllFilters,
    hasActiveFilters,
    isPending,
  };
}
