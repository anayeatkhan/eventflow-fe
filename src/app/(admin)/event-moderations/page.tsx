import { EventModerationRoot } from "@/features/event-moderations/components/layout/root";

export const metadata = {
  title: "Admin - Event Moderation",
  description: "Manage event creation, update, and deletion requests",
};

export default function EventModarationPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-8xl px-2 py-8 sm:px-6 lg:px-2">
        <EventModerationRoot />
      </div>
    </main>
  );
}
