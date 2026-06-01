export default function HeroSection() {
  return (
    <section className="bg-white px-6 py-16 md:py-24 lg:py-32 xl:px-0">
      <div className="mx-auto max-w-7xl">
        {/* Top Tagline */}
        <div className="mb-6 flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full bg-[#D49522]"
            aria-hidden="true"
          />
          <p className="text-xs font-bold tracking-widest text-[#555555] uppercase sm:text-sm">
            For Organisers and Attendees
          </p>
        </div>

        {/* Main Heading */}
        <h1 className="max-w-4xl text-5xl font-black tracking-tight text-black sm:text-6xl md:text-7xl lg:text-8xl">
          Events that <span className="text-[#D49522]">run</span>
          <br className="hidden sm:inline" />
          <span className="text-[#D49522]"> themselves.</span>
        </h1>

        {/* Description Paragraph */}
        <p className="mt-8 max-w-2xl text-lg font-normal leading-relaxed text-[#333333] sm:text-xl md:text-2xl">
          Publish, sell, and manage in one place. Built for organisers who take
          it seriously — and for the people who show up.
        </p>
      </div>
    </section>
  );
}
