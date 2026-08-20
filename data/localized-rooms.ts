import { rooms, type Room } from "@/data/rooms";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

const roomDetails: Record<string, { capacity: "capacity1" | "capacity2"; bed: "bedPending" | "doubleBed" | "twinBed" }> = {
  "small-double": { capacity: "capacity1", bed: "bedPending" },
  "standard-double": { capacity: "capacity2", bed: "doubleBed" },
  "standard-twin": { capacity: "capacity2", bed: "twinBed" },
  "deluxe-double": { capacity: "capacity2", bed: "doubleBed" },
  "deluxe-twin": { capacity: "capacity2", bed: "twinBed" },
  "luxe-twin": { capacity: "capacity2", bed: "twinBed" },
};

export function getLocalizedRooms(locale: Locale): Room[] {
  const dictionary = getDictionary(locale);

  return rooms.map((room) => {
    const details = roomDetails[room.slug];
    const copy = dictionary.roomCopy[room.slug as keyof typeof dictionary.roomCopy];
    return {
      ...room,
      name: copy.name,
      summary: copy.summary,
      description: copy.description,
      capacity: dictionary.roomShared[details.capacity],
      bed: dictionary.roomShared[details.bed],
      amenities: room.amenities.map((amenity) => dictionary.amenityNames[amenity as keyof typeof dictionary.amenityNames] ?? amenity),
    };
  });
}

export function getLocalizedRoom(locale: Locale, slug: string) {
  return getLocalizedRooms(locale).find((room) => room.slug === slug);
}

export function getLocalizedRelatedRooms(locale: Locale, slug: string, count = 3) {
  const localizedRooms = getLocalizedRooms(locale);
  const index = localizedRooms.findIndex((room) => room.slug === slug);
  if (index < 0) return localizedRooms.slice(0, count);
  return Array.from({ length: Math.min(count, localizedRooms.length - 1) }, (_, offset) => localizedRooms[(index + offset + 1) % localizedRooms.length]);
}
