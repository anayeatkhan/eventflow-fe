export function EventModerationHeader({ counts }: { counts: number }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {/* Overline meta */}
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Event Review Queue · {counts} total
        </p>
        <h1
          className="mt-1 text-4xl font-bold tracking-tight text-foreground"
          style={{ fontFamily: "var(--font-display, var(--font-sans))" }}
        >
          Event Requests
        </h1>
      </div>

      {/* Right-side actions — bordered buttons matching screenshot */}
      {/* <div className="flex items-center gap-2">
        <button className="flex h-9 items-center gap-1.5 rounded-[2px] border border-border bg-white px-3.5 text-xs font-semibold text-foreground shadow-sm transition-colors duration-100 hover:bg-muted/60">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters
        </button>
        <button className="flex h-9 items-center gap-1.5 rounded-[2px] border border-border bg-white px-3.5 text-xs font-semibold text-foreground shadow-sm transition-colors duration-100 hover:bg-muted/60">
          <Download className="h-3.5 w-3.5" />
          Export
        </button>
      </div> */}
    </header>
  );
}
