import { ArrowRight } from "lucide-react";

const stats = [
  { value: "2,341", label: "APPROVED ORGANISERS" },
  { value: "$58M", label: "PAID OUT IN 2025" },
  { value: "1.4 days", label: "AVG REVIEW TIME" },
];

export default function FooterCTA() {
  return (
    <section className="bg-[#0A0A0A] text-white px-6 py-20 md:py-32 xl:px-0">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div>
          <div className="mb-6 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D49522]" />
            <p className="text-xs font-bold tracking-widest text-[#D49522] uppercase">
              For Organisers
            </p>
          </div>

          <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] mb-8">
            Run your next <br /> event on EventFlow.
          </h2>

          <p className="text-[#A1A1A1] text-lg md:text-xl max-w-md mb-10 leading-relaxed">
            Apply once. Get tools to publish, sell tickets, manage attendees,
            and pay out — all on one platform. We review applications in 2
            business days.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-[#FBAD37] hover:bg-[#e59b2e] text-black font-bold py-4 px-8 rounded-lg flex items-center gap-2 transition-colors">
              Request organiser access <ArrowRight size={20} />
            </button>
            <button className="border border-white/30 hover:bg-white/10 text-white font-bold py-4 px-8 rounded-lg transition-colors">
              See pricing
            </button>
          </div>
        </div>

        {/* Right Stats Section */}
        <div className="flex flex-col justify-center">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="border-b border-white/10 py-8 flex justify-between items-baseline group"
            >
              <span className="text-4xl md:text-5xl font-black tracking-tighter">
                {stat.value}
              </span>
              <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[#666666] uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
