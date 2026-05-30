import { Header } from "@/components/layout/header";
import { OrganizerCard } from "@/components/organizers/organizer-card";
import { fetchOrganizers } from "@/lib/organizer-data";

export default async function Page() {
  const { data: organizers, totalCount } = await fetchOrganizers();

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Header />
      <div className="mx-auto max-w-8xl px-6 pb-20 pt-10">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2 text-xs font-bold tracking-wider text-gray-500 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Directory · {totalCount.toLocaleString()} Organisers
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-gray-900">
            The people behind the events.
          </h2>
        </div>

        {/* Responsive Grid Layout matching designs */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {organizers.map((org) => (
            <OrganizerCard key={org.id} organizer={org} />
          ))}
        </div>
      </div>
    </div>
  );
}
