export type EventCategory = "all" | "tech" | "personal" | "campaign";

export interface EventDisplayData {
  id: string;
  eventType: "tech" | "personal" | "campaign";
  eventName: string;
  startDate: string; // "yyyy-MM-dd"
  startTime: string; // "HH:mm"
  location: {
    mode: "venue" | "online";
    address?: string;
    url?: string;
  };
  pricing: "free" | "paid";
  lowestPrice?: number;
  attendeesCount: number;
  colorTheme: string; // Used to mock the image/gradient backgrounds
}
