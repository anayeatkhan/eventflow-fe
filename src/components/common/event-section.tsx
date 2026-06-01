import { fetchEvents } from "@/lib/data";

import { CategoryFilter } from "../events/category-filter";
import { EventCard } from "../events/event-card";

export async function EventSection() {
  const { data: events } = await fetchEvents("all", 1, 4);

  return (
    <main className="mx-auto max-w-7xl px-6 pb-20">
      <CategoryFilter />

      <div className="mt-6 mb-8">
        <p className="text-xs font-semibold tracking-wider text-gray-500 uppercase mb-2">
          THIS WEEKEND · SAN FRANCISCO
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 capitalize">
          Happening near you.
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
    </main>
  );
}
