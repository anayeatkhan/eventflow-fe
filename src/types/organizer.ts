export interface OrganizerDisplayData {
  id: string;
  name: string;
  location: string;
  isVerified: boolean;
  avatarText: string;
  avatarBgColor: string; // Tailored tailwind background colors for initials
  metrics: {
    eventsCount: number;
    followersCount: number;
    rating: number;
  };
}
