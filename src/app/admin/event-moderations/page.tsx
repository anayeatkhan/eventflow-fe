import { EventModerationRoot } from "@/features/event-moderations/components/layout/root";

export const metadata = {
  title: "Admin - Event Moderation",
  description: "Manage event creation, update, and deletion requests",
};

export default function EventModarationPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <EventModerationRoot />
      </div>
    </main>
  );
}
