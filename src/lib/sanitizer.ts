import { eventWithTime } from "@/types/rrweb";

export function sanitizeEvent(event: eventWithTime): eventWithTime {
  // type 2 = input change, type 3 = mouse input etc.
  if (event.type === 2) {
    return {
      ...event,
      data: {
        ...event.data,
        text: '{REDACTED}', // input value replace
      },
    };
  }

  // mask URLs, emails, etc. if needed
  if (event.type === 1 && event.data?.source?.includes('@')) {
    return {
      ...event,
      data: {
        ...event.data,
        source: '{REDACTED_EMAIL}',
      },
    };
  }

  return event;
}
