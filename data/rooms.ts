import { roomImages } from "@/data/room-images";
import type { TariffKey } from "@/data/tariffs";

export const commonAmenities = [
  "Free Wi-Fi",
  "Air Conditioning",
  "Private Bathroom",
  "TV",
  "Refrigerator",
] as const;

export type RoomCategory = "standard" | "deluxe" | "lux";

export type Room = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  capacity: string;
  maxGuests: 1 | 2;
  bed: string;
  amenities: string[];
  tariffKey: TariffKey;
  category: RoomCategory;
  image: string;
  gallery: string[];
};

export const rooms: Room[] = [
  {
    slug: "small-double",
    name: "Small Double Room",
    summary: "A compact, carefully considered room for one guest.",
    description: "A calm and efficient private room for one guest, with the essential comforts of Friday Old City Hotel and authentic hotel photography.",
    capacity: "1 guest",
    maxGuests: 1,
    bed: "Bed details to be confirmed",
    amenities: [...commonAmenities],
    tariffKey: "smallDouble",
    category: "standard",
    image: roomImages.smallDouble[0],
    gallery: [...roomImages.smallDouble],
  },
  {
    slug: "standard-double",
    name: "Standard Double Room",
    summary: "A composed double room for a comfortable Tashkent stay.",
    description: "A welcoming room for two guests at Friday Old City Hotel, presented through the hotel's complete authentic photography collection.",
    capacity: "2 guests",
    maxGuests: 2,
    bed: "Double bed details to be confirmed",
    amenities: [...commonAmenities],
    tariffKey: "standardDouble",
    category: "standard",
    image: roomImages.standardDouble[0],
    gallery: [...roomImages.standardDouble],
  },
  {
    slug: "standard-twin",
    name: "Standard Twin Room",
    summary: "A practical twin room with a calm, comfortable atmosphere.",
    description: "A comfortable twin room for two guests at Friday Old City Hotel, shown through its complete authentic photography collection.",
    capacity: "2 guests",
    maxGuests: 2,
    bed: "Twin bed details to be confirmed",
    amenities: [...commonAmenities],
    tariffKey: "standardTwin",
    category: "standard",
    image: roomImages.standardTwin[0],
    gallery: [...roomImages.standardTwin],
  },
  {
    slug: "deluxe-double",
    name: "Deluxe Double Room",
    summary: "Refined details and an easy sense of residential comfort.",
    description: "A polished double room for two guests, combining Friday's warm atmosphere with practical everyday comfort and authentic hotel photography.",
    capacity: "2 guests",
    maxGuests: 2,
    bed: "Double bed details to be confirmed",
    amenities: [...commonAmenities],
    tariffKey: "deluxeDouble",
    category: "deluxe",
    image: roomImages.deluxeDouble[0],
    gallery: [...roomImages.deluxeDouble],
  },
  {
    slug: "deluxe-twin",
    name: "Deluxe Twin Room",
    summary: "A refined twin setting with an elevated finish and quiet mood.",
    description: "A composed twin room for two guests, balancing individual comfort with Friday's signature warmth and complete authentic photography.",
    capacity: "2 guests",
    maxGuests: 2,
    bed: "Twin bed details to be confirmed",
    amenities: [...commonAmenities],
    tariffKey: "deluxeTwin",
    category: "deluxe",
    image: roomImages.deluxeTwin[0],
    gallery: [...roomImages.deluxeTwin],
  },
  {
    slug: "luxe-twin",
    name: "Luxe Twin Room",
    summary: "A refined twin room with a polished sense of comfort.",
    description: "A polished twin room for two guests at Friday Old City Hotel, represented by its complete authentic photography collection.",
    capacity: "2 guests",
    maxGuests: 2,
    bed: "Twin bed details to be confirmed",
    amenities: [...commonAmenities],
    tariffKey: "luxeTwin",
    category: "lux",
    image: roomImages.luxeTwin[0],
    gallery: [...roomImages.luxeTwin],
  },
];

export function getRelatedRooms(slug: string, count = 3) {
  const index = rooms.findIndex((room) => room.slug === slug);
  if (index < 0) return rooms.slice(0, count);
  return Array.from({ length: Math.min(count, rooms.length - 1) }, (_, offset) => rooms[(index + offset + 1) % rooms.length]);
}
