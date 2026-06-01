import { EyeOff, Tag } from "lucide-react";

import { CampaignView } from "@/components/event-detail/campaign-view";
import { PersonalView } from "@/components/event-detail/personal-view";
import { EventSidebar } from "@/components/event-detail/sidebar";
import { TechView } from "@/components/event-detail/tech-view";
import { DetailedEvent } from "@/types/event-detail";

// dummy data (temporary)
const COMPLETE_MOCK_EVENT_RECORD: DetailedEvent = {
  visibility: "public",
  pricing: "paid",
  eventType: "campaign", // for seeing other two types, change this value to 'personal' or 'tech'
  templateId: "tech_summit_bold",
  eventName: "Global Tech Architecture Summit 2026",
  startDate: "2026-09-15",
  startTime: "09:00",
  endDate: "2026-09-17",
  endTime: "17:00",
  timezone: "EST (America/New_York)",
  location: {
    mode: "venue",
    address: "Jacob Javits Center, Main Auditorium, New York City, NY",
    coordinates: { lat: 40.7578, lng: -74.0026 },
  },
  banner: {
    url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80",
    name: "summit-banner.jpg",
    size: 2400000,
    type: "image/jpeg",
  },
  shortDescription:
    "Join structural engineers and staff tech practitioners worldwide to discuss patterns, design matrices, and next-generation frameworks.",
  capacity: 750,
  description:
    "Our comprehensive flag-ship event provides unmatched insights into system scale paradigms. Over three highly interactive tracks, we target hard architectural trade-offs, real-time sync performance bounds, robust validation pipelines, and system maintenance best practices. Price includes catering, access to masterclass networking portals, and live streaming materials.",
  tags: ["TypeScript", "Next.js", "Architecture", "Scaling", "Zod"],
  ticketTiers: [
    {
      id: "t_1",
      name: "Early Adopter Pass",
      price: "199.00",
      qty: "150",
      saleWindow: { start: "2026-06-01", end: "2026-07-15" },
    },
    {
      id: "t_2",
      name: "General Admission",
      price: "349.00",
      qty: "500",
      saleWindow: { start: "2026-07-16", end: "2026-09-14" },
    },
  ],
  promoCodes: [
    {
      id: "p_1",
      code: "EARLYBIRD20",
      type: "percentage",
      value: "20",
      limit: "100",
      used: 42,
      status: "active",
    },
    {
      id: "p_2",
      code: "STAFFARCH100",
      type: "fixed",
      value: "100.00",
      limit: "25",
      used: 12,
      status: "active",
    },
  ],

  techConfig: {
    conferenceName: "Enterprise Scalability Platform Tracks",
    speakers: [
      {
        id: "s_1",
        name: "Sarah Jenkins",
        role: "Principal Engineer",
        org: "Vercel",
      },
      {
        id: "s_2",
        name: "Alex Rivers",
        role: "Staff Architect",
        org: "Prisma",
      },
    ],
    days: [
      {
        id: "d_1",
        label: "Day 1: System Foundations",
        startMinutes: 540,
        endMinutes: 1020,
        tracks: [
          { id: "tr_1", name: "Core Infrastructure" },
          { id: "tr_2", name: "Data Modelling Matrices" },
        ],
        sessions: [
          {
            id: "ss_1",
            trackId: "tr_1",
            title: "Streaming Paradigms at Absolute Scale",
            startMinutes: 570,
            durationMinutes: 60,
            speakerIds: ["s_1"],
          },
          {
            id: "ss_2",
            trackId: "tr_2",
            title: "Type-Safe Orchestration Framework Formations",
            startMinutes: 660,
            durationMinutes: 45,
            speakerIds: ["s_2"],
          },
        ],
      },
    ],
    passes: [
      {
        id: "ps_1",
        name: "Full VIP Access Pass Bundle",
        priceCents: 49900,
        currency: "USD",
        featured: true,
      },
      {
        id: "ps_2",
        name: "Standard Virtual Streaming Access",
        priceCents: 9900,
        currency: "USD",
        featured: false,
      },
    ],
  },

  campaignConfig: {
    goal: "product_launch",
    primaryCtaType: "book_ticket",
    primaryCtaLabel: "Lock In Your Summit Spot Now",
    primaryCtaUrl: "https://eventflow.io/checkout/summit-2026",
    leadCaptureEnabled: true,
    leadSuccessMessage:
      "Your secure confirmation slot profile data path has been registered successfully.",
    allowSocialSharing: true,
    metaTitle: "Join the Global Tech Architecture Summit 2026",
    metaDescription:
      "The premiere operational platform event for modern software architecture patterns.",
    trackingPixelId: "px_meta_99381023",
    cards: [
      {
        id: "c_1",
        title: "Masterclass Interactive Workshops",
        shortDescription:
          "Hands-on implementation code sandboxes exploring production systems live.",
        image: null,
        badge: "Exclusive",
        ctaLabel: "View Curriculum",
      },
    ],
    leadFields: {
      name: { enabled: true, required: true },
      email: { enabled: true, required: true },
      phone: { enabled: true, required: false },
      company: { enabled: true, required: false },
    },
  },

  personalConfig: {
    cardName: "Architectural Keynote Gala Invitation",
    cardMessage:
      "Celebrating breakthroughs in distributed systems patterns with friends.",
    cardDate: "Sept 16, 2026",
    cardVenue: "The Manhattan Skyline Terrace Lounge Rooftop",
    fontStyle: "Elegant",
    palette: "violet",
    guests: [
      {
        id: "g_1",
        name: "Marcus Aurelius",
        contact: "marcus@rome.org",
        status: "ATTENDING",
      },
      {
        id: "g_2",
        name: "Linus Torvalds",
        contact: "linus@linux.org",
        status: "MAYBE",
      },
    ],
  },
};

export default function EventDetailPage() {
  const event: DetailedEvent = COMPLETE_MOCK_EVENT_RECORD;

  return (
    <div className="min-h-screen bg-[#fafafa] pb-24">
      <div className="relative h-72 md:h-96 w-full bg-neutral-900 overflow-hidden">
        {event.banner ? (
          <img
            src={event.banner.url}
            alt={event.eventName}
            className="w-full h-full object-cover opacity-60"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-zinc-800 to-slate-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute bottom-0 inset-x-0 max-w-7xl mx-auto px-6 pb-8 text-white">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-[11px] font-bold tracking-widest uppercase bg-amber-500 text-black px-2.5 py-0.5 rounded-md">
              {event.eventType}
            </span>
            {event.visibility === "private" && (
              <span className="text-[11px] font-bold tracking-widest uppercase bg-red-600 text-white px-2.5 py-0.5 rounded-md flex items-center gap-1">
                <EyeOff className="h-3 w-3" /> Private
              </span>
            )}
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight max-w-4xl leading-none">
            {event.eventName}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
              Overview Brief
            </h2>
            <p className="text-lg text-gray-700 font-medium leading-relaxed italic border-l-4 border-black pl-4">
              {event.shortDescription}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">
              About This Event
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 text-xs font-semibold text-gray-600 bg-gray-100 rounded-lg px-3 py-1.5 border border-gray-200/40"
              >
                <Tag className="h-3 w-3 text-gray-400" /> {tag}
              </span>
            ))}
          </div>

          {event.eventType === "tech" && event.techConfig && (
            <TechView config={event.techConfig} />
          )}
          {event.eventType === "campaign" && event.campaignConfig && (
            <CampaignView config={event.campaignConfig} />
          )}
          {event.eventType === "personal" && event.personalConfig && (
            <PersonalView config={event.personalConfig} />
          )}
        </div>

        <EventSidebar event={event} />
      </div>
    </div>
  );
}
