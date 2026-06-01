import { EventCategory, EventDisplayData } from "@/types/event-discovery";

const MOCK_EVENTS: EventDisplayData[] = [
  {
    id: "evt_1",
    eventType: "personal",
    eventName: "Summer Sessions: Mahogany",
    startDate: "2026-08-23",
    startTime: "19:30",
    location: { mode: "venue", address: "The Warehouse, SF" },
    pricing: "paid",
    lowestPrice: 42,
    attendeesCount: 142,
    colorTheme: "from-orange-500 to-amber-400",
  },
  {
    id: "evt_2",
    eventType: "tech",
    eventName: "FlowConf — Annual organiser summit",
    startDate: "2026-09-11",
    startTime: "09:00",
    location: { mode: "venue", address: "Convention Center, Austin" },
    pricing: "paid",
    lowestPrice: 189,
    attendeesCount: 2341,
    colorTheme: "from-blue-600 to-indigo-500",
  },
  {
    id: "evt_3",
    eventType: "campaign",
    eventName: "Mission Street Food Crawl",
    startDate: "2026-06-08",
    startTime: "11:00",
    location: { mode: "venue", address: "Mission District, SF" },
    pricing: "paid",
    lowestPrice: 28,
    attendeesCount: 410,
    colorTheme: "from-lime-500 to-yellow-400",
  },
  {
    id: "evt_4",
    eventType: "tech",
    eventName: "Next.js Advanced Patterns Workshop",
    startDate: "2026-10-05",
    startTime: "14:00",
    location: { mode: "online", url: "https://zoom.us/..." },
    pricing: "free",
    attendeesCount: 850,
    colorTheme: "from-slate-800 to-slate-600",
  },
  {
    id: "evt_5",
    eventType: "personal",
    eventName: "Acoustic Garden Gathering",
    startDate: "2026-07-19",
    startTime: "18:00",
    location: { mode: "venue", address: "Secret Garden, Oakland" },
    pricing: "free",
    attendeesCount: 95,
    colorTheme: "from-teal-500 to-emerald-400",
  },
  {
    id: "evt_6",
    eventType: "campaign",
    eventName: "Growth Marketers Summit",
    startDate: "2026-11-12",
    startTime: "10:00",
    location: { mode: "venue", address: "Marriott, San Jose" },
    pricing: "paid",
    lowestPrice: 99,
    attendeesCount: 1200,
    colorTheme: "from-purple-600 to-pink-500",
  },
];

export interface PaginatedEventsResponse {
  data: EventDisplayData[];
  metadata: {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

export async function fetchEvents(
  category: EventCategory,
  page: number = 1,
  limit: number = 3,
): Promise<PaginatedEventsResponse> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 200));

  // 1. Apply category filtering
  const filteredEvents =
    category === "all"
      ? MOCK_EVENTS
      : MOCK_EVENTS.filter((event) => event.eventType === category);

  // 2. Compute slice parameters
  const totalCount = filteredEvents.length;
  const totalPages = Math.ceil(totalCount / limit) || 1;

  // Guard values against manual URL manipulation bounds
  const sanitizedPage = Math.max(1, Math.min(page, totalPages));

  const startIndex = (sanitizedPage - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedData = filteredEvents.slice(startIndex, endIndex);

  return {
    data: paginatedData,
    metadata: {
      totalCount,
      totalPages,
      currentPage: sanitizedPage,
      limit,
    },
  };
}
