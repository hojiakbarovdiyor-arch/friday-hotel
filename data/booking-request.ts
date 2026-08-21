export const tripleOccupancyKey = "triple-on-request" as const;

export type BookingRequestPayload = {
  locale: "uz" | "ru" | "en";
  fullName: string;
  phone: string;
  email: string;
  arrivalFrom: string;
  expectedArrivalTime: string;
  preferredContact: string;
  guests: number;
  selectedRoomKey: string;
  checkin: string;
  checkout: string;
  rooms: number;
  transferNeeded: string;
  additionalInformation: string;
  consent: boolean;
  website: string;
};
