import { Calendar, Clock, ShieldCheck, User } from "lucide-react";

import { TechConfig } from "@/types/event-detail";

export function TechView({ config }: { config: TechConfig }) {
  const formatMinutes = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    const ampm = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${m.toString().padStart(2, "0")} ${ampm}`;
  };

  return (
    <div className="space-y-10 border-t border-gray-100 pt-10">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
          Conference Schedule & Tracks
        </h2>
        <p className="text-sm text-gray-500 mt-1">{config.conferenceName}</p>
      </div>

      {/* Conference Track Days Matrix */}
      <div className="space-y-8">
        {config.days.map((day) => (
          <div
            key={day.id}
            className="bg-white border border-gray-200/60 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">{day.label}</h3>
              </div>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {formatMinutes(day.startMinutes)} —{" "}
                {formatMinutes(day.endMinutes)}
              </span>
            </div>

            {/* Sessions mapped to tracks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {day.sessions.map((session) => {
                const track = day.tracks.find((t) => t.id === session.trackId);
                return (
                  <div
                    key={session.id}
                    className="p-4 border border-gray-100 rounded-xl bg-gray-50/50 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold tracking-wider text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded">
                          {track?.name || "General"}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="h-3.5 w-3.5" />
                          {formatMinutes(session.startMinutes)} (
                          {session.durationMinutes} mins)
                        </div>
                      </div>
                      <h4 className="font-semibold text-gray-900 text-sm leading-snug mb-3">
                        {session.title}
                      </h4>
                    </div>

                    {/* Mapped Speakers */}
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100/80">
                      {session.speakerIds.map((speakerId) => {
                        const spk = config.speakers.find(
                          (s) => s.id === speakerId,
                        );
                        return spk ? (
                          <div
                            key={speakerId}
                            className="flex items-center gap-1.5 text-xs text-gray-600"
                          >
                            <User className="h-3 w-3 text-gray-400" />
                            <span>
                              {spk.name}{" "}
                              <span className="text-gray-400">
                                ({spk.org || "Independent"})
                              </span>
                            </span>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Conference Pass Tiers Display */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Conference Access Passes
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {config.passes.map((pass) => (
            <div
              key={pass.id}
              className={`p-5 rounded-2xl border ${pass.featured ? "border-blue-600 bg-blue-50/20 ring-1 ring-blue-600" : "border-gray-200 bg-white"} relative`}
            >
              {pass.featured && (
                <span className="absolute -top-2.5 left-4 text-[10px] font-bold tracking-widest text-white bg-blue-600 px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> Featured Pass
                </span>
              )}
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-gray-900">{pass.name}</h4>
                  <p className="text-2xl font-black text-gray-900 mt-2">
                    {(pass.priceCents / 100).toLocaleString("en-US", {
                      style: "currency",
                      currency: pass.currency,
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
