// app/page.tsx
import { CategoryFilter } from "@/components/events/category-filter";
import { EventCard } from "@/components/events/event-card";
import { Pagination } from "@/components/events/pagination";
import { Header } from "@/components/layout/header";
import { fetchEvents } from "@/lib/data";
import { EventCategory } from "@/types/event-discovery";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function EventsPage({ searchParams }: PageProps) {
  const params = await searchParams;

  // Extract inputs and establish page limit guidelines
  const category = (
    typeof params.category === "string" ? params.category : "all"
  ) as EventCategory;
  const page = typeof params.page === "string" ? parseInt(params.page, 10) : 1;
  const ITEMS_PER_PAGE = 3;

  // React Server Component Server Side Data Grab
  const { data: events, metadata } = await fetchEvents(
    category,
    page,
    ITEMS_PER_PAGE,
  );

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />

      <main className="mx-auto max-w-7xl px-6 pb-20">
        <CategoryFilter />

        <div className="mt-6 mb-8">
          <p className="text-xs font-semibold tracking-wider text-gray-500 uppercase mb-2">
            {metadata.totalCount}{" "}
            {metadata.totalCount === 1 ? "Event" : "Events"}
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 capitalize">
            {category === "all" ? "All events" : `${category} events`}
          </h1>
        </div>

        {/* Display Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.length > 0 ? (
            events.map((event) => <EventCard key={event.id} event={event} />)
          ) : (
            <div className="col-span-full py-20 text-center text-gray-500 border border-dashed rounded-xl bg-white">
              No events found for this page segment.
            </div>
          )}
        </div>

        {/* Dynamic Pagination Matrix Component */}
        <Pagination
          currentPage={metadata.currentPage}
          totalPages={metadata.totalPages}
        />
      </main>
    </div>
  );
}
