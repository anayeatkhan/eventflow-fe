export function EventModerationHeader({ counts }: { counts: number }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Event Review Queue · {counts} total
        </p>
        <h1
          className="mt-1 text-4xl font-bold tracking-tight text-foreground"
          style={{ fontFamily: "var(--font-display, var(--font-sans))" }}
        >
          Event Requests by Organizers
        </h1>
      </div>
    </header>
  );
}
