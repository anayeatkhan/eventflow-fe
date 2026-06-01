import { Event } from "../types";

export const EVENTS: Event[] = [
  {
    id: "evt_01",
    name: "Summer Sessions: Mahogany",
    date: "Sat 23 Aug",
    time: "7:30 PM",
    venue: "The Warehouse, SF",
    status: "live",
    soldCount: 142,
    capacity: 200,
    revenue: 5964,
  },
  {
    id: "evt_02",
    name: "Mahogany Wave: Album Listening",
    date: "Thu 4 Sep",
    time: "8:00 PM",
    venue: "Public Works, SF",
    status: "live",
    soldCount: 89,
    capacity: 90,
    revenue: 4005,
  },
  {
    id: "evt_03",
    name: "Acoustic Sundays — June",
    date: "Sun 8 Jun",
    time: "6:00 PM",
    venue: "The Chapel, SF",
    status: "pending",
    soldCount: 0,
    capacity: 150,
    revenue: 0,
  },
  {
    id: "evt_04",
    name: "Live with Niko & friends",
    date: "Fri 14 Jun",
    time: "9:00 PM",
    venue: "Public Works, SF",
    status: "draft",
    soldCount: 0,
    capacity: 220,
    revenue: 0,
  },
  {
    id: "evt_05",
    name: "Spring Sessions: Vol. 4",
    date: "Sat 12 Apr",
    time: "7:30 PM",
    venue: "The Warehouse, SF",
    status: "live",
    soldCount: 198,
    capacity: 200,
    revenue: 8316,
  },
  {
    id: "evt_06",
    name: "Spring Sessions: Vol. 3",
    date: "Sat 22 Mar",
    time: "7:30 PM",
    venue: "The Warehouse, SF",
    status: "pending",
    soldCount: 197,
    capacity: 200,
    revenue: 8274,
  },
];

export function getFilteredEvents(status: string, search: string): Event[] {
  let result = EVENTS;

  if (status && status !== "all") {
    result = result.filter((e) => e.status === status);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (e) =>
        e.name.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q),
    );
  }

  return result;
}

export function getStatusCounts() {
  return {
    all: EVENTS.length,
    live: EVENTS.filter((e) => e.status === "live").length,
    draft: EVENTS.filter((e) => e.status === "draft").length,
    pending: EVENTS.filter((e) => e.status === "pending").length,
    // past: EVENTS.filter((e) => e.status === "past").length,
  };
}
