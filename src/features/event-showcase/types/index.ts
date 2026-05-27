export type EventStatus = "live" | "draft" | "pending";

export interface Event {
  id: string;
  name: string;
  date: string; // e.g. "Sat 23 Aug"
  time: string; // e.g. "7:30 PM"
  venue: string; // e.g. "The Warehouse, SF"
  status: EventStatus;
  soldCount: number;
  capacity: number;
  revenue: number;
}

export type StatusFilter = "all" | EventStatus;
