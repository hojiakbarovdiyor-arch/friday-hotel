import { rooms, type Room } from "@/data/rooms";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

const roomDetails: Record<string, { capacity: "capacity2" | "capacity3"; bed: keyof ReturnType<typeof getDictionary>["roomShared"]; size?: "size" | "suiteSize" }> = {
  "premium-double-or-twin": { capacity: "capacity2", bed: "doubleTwin", size: "size" },
  "economy-double": { capacity: "capacity2", bed: "bedPending", size: "size" },
  "standard-double": { capacity: "capacity2", bed: "doubleBed", size: "size" },
  "suite-with-city-view": { capacity: "capacity2", bed: "suiteBed", size: "suiteSize" },
  "luxe-twin": { capacity: "capacity2", bed: "twinBed", size: "size" },
  "deluxe-double": { capacity: "capacity2", bed: "doubleBed", size: "size" },
  "standard-twin-with-balcony": { capacity: "capacity2", bed: "twinBed", size: "size" },
  "standard-twin": { capacity: "capacity2", bed: "twinBed", size: "size" },
  "small-double": { capacity: "capacity2", bed: "doubleBed", size: "size" },
  "standard-triple": { capacity: "capacity3", bed: "tripleBed" },
  "deluxe-twin": { capacity: "capacity2", bed: "twinBed", size: "size" },
  "basic-double-or-twin": { capacity: "capacity2", bed: "doubleTwin", size: "size" },
};

export function getLocalizedRooms(locale: Locale): Room[] {
  const dictionary = getDictionary(locale);

  return rooms.map((room) => {
    const details = roomDetails[room.slug];
    const copy = dictionary.roomCopy[room.slug as keyof typeof dictionary.roomCopy];
    return {
      ...room,
      summary: copy.summary,
      description: copy.description,
      capacity: dictionary.roomShared[details.capacity],
      bed: dictionary.roomShared[details.bed],
      name: room.inventoryType === "onRequest" ? dictionary.pricing.tripleTitle : room.name,
      size: details.size ? dictionary.roomShared[details.size] : undefined,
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
  return Array.from({ length: count }, (_, offset) => localizedRooms[(index + offset + 1) % localizedRooms.length]);
}
