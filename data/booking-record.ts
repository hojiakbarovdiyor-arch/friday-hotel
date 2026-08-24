export const bookingStatuses = ["new", "contacted", "confirmed", "declined"] as const;

export type BookingStatus = (typeof bookingStatuses)[number];

export type BookingRecord = {
  id: string;
  createdAt: string;
  status: BookingStatus;
  name: string;
  phone: string;
  email: string;
  arrivalLocation: string;
  arrivalTime: string;
  contactMethod: string;
  room: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  estimatedTotal: number;
  breakfastIncluded: boolean;
  transfer: string;
  notes: string;
  language: string;
};

export type NewBookingRecord = Omit<BookingRecord, "id" | "createdAt" | "status">;
