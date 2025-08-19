export type eventWithoutTime = {
  type: EventType;
  data: any;
};

export type eventWithTime = eventWithoutTime & {
  timestamp: number;
  delay?: number;
};