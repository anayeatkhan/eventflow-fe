import { mockRequests } from "../utils/data";

type AdminReviewQueueProps = {
  search: string;
  eventType: string;
  requestDate: string;
  eventDate: string;
  requestType: string;
};

export async function getEvents({
  search,
  eventType,
  requestDate,
  eventDate,
  requestType,
}: AdminReviewQueueProps) {
  // todo: make api call to the backend
  await new Promise((res) => {
    setTimeout(() => {
      res(1);
    }, 2000);
  });

  return mockRequests;
}
