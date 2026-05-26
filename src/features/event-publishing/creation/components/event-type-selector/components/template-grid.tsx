import { EventTemplate, EventType } from "../data/event-types";
import { TemplateCard } from "./template-card";

interface TemplateGridProps {
  eventType: EventType;
  selectedTemplate: EventTemplate["id"] | null;
  onSelect: (id: EventTemplate["id"]) => void;
}

export function TemplateGrid({
  eventType,
  selectedTemplate,
  onSelect,
}: TemplateGridProps) {
  if (!eventType.templates?.length) return null;

  return (
    <section
      aria-label={`${eventType.label} templates`}
      className="rounded-2xl border border-stone-200 bg-stone-50 p-6"
    >
      {/* Header */}
      <div className="mb-5">
        <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-amber-500">
          {eventType.label} templates
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-stone-900">
          Pick a starting point.
        </h2>
        <p className="mt-1 text-sm text-stone-400">
          Templates pre-fill copy, palette, and the invitation card style. You
          can customize everything in Step 3.
        </p>
      </div>

      {/* Grid */}
      <div
        role="radiogroup"
        aria-label="Event templates"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
      >
        {eventType.templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            selected={selectedTemplate === template.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
