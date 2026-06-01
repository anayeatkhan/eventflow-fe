import { Mail, UserCheck } from "lucide-react";

import { PersonalConfig } from "@/types/event-detail";

const PALETTE_MAP = {
  amber: "from-amber-500 to-orange-600 text-white border-amber-200",
  violet: "from-violet-600 to-indigo-700 text-white border-violet-200",
  emerald: "from-emerald-500 to-teal-600 text-white border-emerald-200",
  crimson: "from-rose-600 to-red-700 text-white border-rose-200",
  obsidian: "from-neutral-900 to-neutral-800 text-white border-neutral-700",
};

const FONT_MAP = {
  Classic: "font-serif tracking-wide",
  Elegant: "font-light tracking-widest uppercase",
  Bold: "font-black tracking-tight uppercase",
  Minimal: "font-sans font-medium tracking-normal",
};

export function PersonalView({ config }: { config: PersonalConfig }) {
  return (
    <div className="space-y-10 border-t border-gray-100 pt-10">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
          Invitation Card Spec
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Configured styling framework options applied.
        </p>
      </div>

      {/* Styled Branded Card Simulated Graphic Container */}
      <div
        className={`w-full max-w-xl mx-auto rounded-3xl bg-gradient-to-br ${PALETTE_MAP[config.palette]} p-8 shadow-xl border text-center aspect-[1.51/1] flex flex-col justify-between items-center`}
      >
        <div className="text-[10px] uppercase font-bold tracking-widest bg-white/10 px-3 py-1 rounded-full backdrop-blur">
          Exclusive Invitation
        </div>

        <div className="space-y-3 my-4">
          <h3
            className={`text-3xl font-bold leading-tight ${FONT_MAP[config.fontStyle]}`}
          >
            {config.cardName}
          </h3>
          <p className="text-sm opacity-90 max-w-sm mx-auto font-sans italic">
            &ldquo;{config.cardMessage}&rdquo;
          </p>
        </div>

        <div className="w-full border-t border-white/20 pt-4 flex justify-between text-xs font-semibold opacity-80">
          <div>📍 {config.cardVenue}</div>
          <div>🗓️ {config.cardDate}</div>
        </div>
      </div>

      {/* Guest Invitation RSVP Tracker List Component */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <UserCheck className="h-5 w-5 text-gray-700" /> Guest List Tracker (
          {config.guests.length})
        </h3>
        <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3">Guest Name</th>
                  <th className="px-6 py-3">Contact Handle</th>
                  <th className="px-6 py-3 text-right">RSVP Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {config.guests.map((guest) => (
                  <tr
                    key={guest.id}
                    className="hover:bg-gray-50/60 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {guest.name}
                    </td>
                    <td className="px-6 py-4 text-gray-500 flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-gray-400" />{" "}
                      {guest.contact}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`inline-block text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full ${
                          guest.status === "ATTENDING"
                            ? "bg-green-100 text-green-800"
                            : guest.status === "MAYBE"
                              ? "bg-amber-100 text-amber-800"
                              : guest.status === "PENDING"
                                ? "bg-gray-100 text-gray-600"
                                : "bg-red-100 text-red-800"
                        }`}
                      >
                        {guest.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
