import { EventsRootShowcase } from "@/features/event-showcase/components/layout/root";
import { EventModerationRoot } from "@/features/event-moderations/components/layout/root";

export const metadata = {
  title: "Admin - Event Moderation",
  description: "Manage event creation, update, and deletion requests",
};

interface PageProps {
  searchParams: Promise<{ status?: string; search?: string }>;
}

export default async function EventModarationPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <EventModerationRoot />
        {/* <EventsRoot /> */}
        <EventsRootShowcase searchParams={params} />
      </div>
    </main>
  );
}
