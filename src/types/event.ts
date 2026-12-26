export interface EventsType {
  _id: string;
  category: string;
  date: string;
  title: string;
  description: string;
  image: string;
  organizerId: string;
  organizer: string;
  role: string;
  avatar: string;
  location: string;
  participants: number | string;
  maxParticipants: number | string;
}
