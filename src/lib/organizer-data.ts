// lib/organizer-data.ts
import { OrganizerDisplayData } from "@/types/organizer";

const MOCK_ORGANIZERS: OrganizerDisplayData[] = [
  {
    id: "org_1",
    name: "Mahogany Wave",
    location: "San Francisco",
    isVerified: true,
    avatarText: "MW",
    avatarBgColor: "bg-neutral-900 text-amber-500",
    metrics: { eventsCount: 47, followersCount: 12300, rating: 4.9 },
  },
  {
    id: "org_2",
    name: "Subterrain Collective",
    location: "Brooklyn, NY",
    isVerified: true,
    avatarText: "SC",
    avatarBgColor: "bg-neutral-900 text-amber-500",
    metrics: { eventsCount: 124, followersCount: 28400, rating: 4.8 },
  },
  {
    id: "org_3",
    name: "Field Trip Studios",
    location: "Portland, OR",
    isVerified: true,
    avatarText: "FT",
    avatarBgColor: "bg-neutral-900 text-amber-500",
    metrics: { eventsCount: 36, followersCount: 8100, rating: 4.9 },
  },
  {
    id: "org_4",
    name: "Workshop SF",
    location: "San Francisco",
    isVerified: false,
    avatarText: "WS",
    avatarBgColor: "bg-neutral-900 text-amber-500",
    metrics: { eventsCount: 18, followersCount: 2400, rating: 4.7 },
  },
];

export interface PaginatedOrganizersResponse {
  data: OrganizerDisplayData[];
  totalCount: number;
}

export async function fetchOrganizers(): Promise<PaginatedOrganizersResponse> {
  // Simulate network roundtrip latency
  await new Promise((resolve) => setTimeout(resolve, 150));

  return {
    data: MOCK_ORGANIZERS,
    totalCount: MOCK_ORGANIZERS.length,
  };
}
