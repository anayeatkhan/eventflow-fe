export interface Organiser {
  id: string;
  name: string;
  initials: string;
  city: string;
  state: string;
  sinceMonth: string;
  sinceYear: string;
  tier: "PRO" | "STUDIO" | "STARTER";
  events: number;
  attendees: number;
  gmv: number; // in thousands
  health: "GOOD" | "WARN" | "DOWN";
}
