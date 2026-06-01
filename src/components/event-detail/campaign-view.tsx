import { ArrowUpRight, CheckCircle, Share2 } from "lucide-react";

import { CampaignConfig } from "@/types/event-detail";

export function CampaignView({ config }: { config: CampaignConfig }) {
  return (
    <div className="space-y-10 border-t border-gray-100 pt-10">
      <div>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            Campaign Highlights
          </h2>
          {config.allowSocialSharing && (
            <button className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 border border-gray-200 rounded-full px-3 py-1 hover:bg-gray-50">
              <Share2 className="h-3.5 w-3.5" /> Share Showcase
            </button>
          )}
        </div>
        <span className="inline-block mt-2 text-[11px] font-bold tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md uppercase">
          Goal: {config.goal.replace("_", " ")}
        </span>
      </div>

      {/* Dynamic Highlight Showcase Matrix Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {config.cards.map((card) => (
          <div
            key={card.id}
            className="border border-gray-100 bg-white rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div>
              {card.image ? (
                <img
                  src={card.image.url}
                  alt={card.title}
                  className="w-full h-44 object-cover"
                />
              ) : (
                <div className="w-full h-44 bg-gradient-to-br from-emerald-500 to-teal-600 p-4 flex items-end">
                  {card.badge && (
                    <span className="text-[10px] font-bold text-emerald-900 bg-white/90 backdrop-blur px-2 py-0.5 rounded">
                      {card.badge}
                    </span>
                  )}
                </div>
              )}
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-base leading-snug">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-500 mt-2 line-clamp-3 leading-relaxed">
                  {card.shortDescription}
                </p>
              </div>
            </div>
            <div className="p-5 pt-0">
              {card.ctaUrl ? (
                <a
                  href={card.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 text-xs font-bold text-gray-900 bg-gray-100 hover:bg-gray-200 transition-colors py-2 rounded-xl w-full"
                >
                  {card.ctaLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button className="text-xs font-bold text-gray-400 bg-gray-50 border border-gray-100 py-2 rounded-xl w-full cursor-not-allowed">
                  {card.ctaLabel}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Conversion Engine Box Capture Matrix Layout */}
      {config.leadCaptureEnabled && (
        <div className="border border-gray-200/80 rounded-2xl p-6 bg-gray-50/50">
          <h3 className="font-bold text-gray-900 mb-1">Stay Updated</h3>
          <p className="text-sm text-gray-500 mb-6">
            Register your expression of interest below.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(config.leadFields).map(([fieldName, control]) => {
              if (!control.enabled) return null;
              return (
                <div key={fieldName}>
                  <label className="block text-xs font-bold text-gray-600 capitalize mb-1">
                    {fieldName}{" "}
                    {control.required && (
                      <span className="text-red-500">*</span>
                    )}
                  </label>
                  <input
                    type={
                      fieldName === "email"
                        ? "email"
                        : fieldName === "phone"
                          ? "tel"
                          : "text"
                    }
                    placeholder={`Enter your ${fieldName}`}
                    disabled
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white cursor-not-allowed placeholder:text-gray-300"
                  />
                </div>
              );
            })}
          </div>

          <button className="w-full mt-6 bg-black text-white text-sm font-bold py-2.5 rounded-xl transition-opacity opacity-90 cursor-not-allowed">
            {config.primaryCtaLabel}
          </button>

          <div className="flex items-center gap-2 mt-4 text-xs text-gray-500 bg-white border border-gray-100 p-3 rounded-xl">
            <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>
              <strong>System Notice:</strong> &ldquo;{config.leadSuccessMessage}
              &rdquo;
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
