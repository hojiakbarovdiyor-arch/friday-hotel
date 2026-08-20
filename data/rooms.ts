import type { TariffKey } from "@/data/tariffs";
import { roomImages } from "@/data/room-images";

export const commonAmenities = [
  "Free Wi-Fi",
  "Air Conditioning",
  "Private Bathroom",
  "TV",
  "Refrigerator",
] as const;

export type Room = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  capacity: string;
  bed: string;
  size?: string;
  amenities: string[];
  tariffKey?: TariffKey;
  inventoryType?: "permanent" | "onRequest";
  hasRealPhotography?: boolean;
  image: string;
  gallery: string[];
};

const images = {
  warmKing:
    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=2000&q=88",
  ivoryTwin:
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=2000&q=88",
  citySuite:
    "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=2000&q=88",
  greenRoom:
    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=2000&q=88",
  balcony:
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=2000&q=88",
  compact:
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=2000&q=88",
  triple:
    "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=2000&q=88",
  deluxeTwin:
    "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=2000&q=88",
  basic:
    "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=2000&q=88",
  detailOne:
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1800&q=86",
  detailTwo:
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=86",
  detailThree:
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=86",
};

function gallery(primary: string, offset = 0) {
  const details = [images.detailOne, images.detailTwo, images.detailThree];
  return [
    primary,
    details[offset % details.length],
    details[(offset + 1) % details.length],
    details[(offset + 2) % details.length],
  ];
}

export const rooms: Room[] = [
  {
    slug: "premium-double-or-twin",
    name: "Premium Double or Twin",
    summary: "A generous retreat with a composed, contemporary atmosphere.",
    description:
      "Designed as a calm base in the city, this premium room pairs considered proportions with understated materials and attentive everyday comforts. Final room photography and specifications will be added soon.",
    capacity: "Up to 2 guests",
    bed: "Double or twin configuration — to be confirmed",
    size: "Room size to be confirmed",
    amenities: [...commonAmenities],
    image: images.warmKing,
    gallery: gallery(images.warmKing, 0),
  },
  {
    slug: "economy-double",
    name: "Economy Double",
    summary: "A thoughtfully planned room for simple, comfortable stays.",
    description:
      "A quietly efficient room shaped around the essentials of a restful stay. Warm finishes and a practical layout create an inviting private retreat after a day in Tashkent.",
    capacity: "Up to 2 guests",
    bed: "Bed configuration to be confirmed",
    size: "Room size to be confirmed",
    amenities: [...commonAmenities],
    image: images.compact,
    gallery: gallery(images.compact, 1),
  },
  {
    slug: "standard-double",
    name: "Standard Double Room",
    summary: "A composed double room presented with its authentic hotel photography.",
    description:
      "A welcoming double room at Friday Old City Hotel, shown through the hotel's real photography. Final measurements and bed specifications will be confirmed separately.",
    capacity: "Up to 2 guests",
    bed: "Double bed details to be confirmed",
    size: "Room size to be confirmed",
    amenities: [...commonAmenities],
    tariffKey: "standardDouble",
    hasRealPhotography: true,
    image: roomImages.standardDouble[0],
    gallery: [...roomImages.standardDouble],
  },
  {
    slug: "suite-with-city-view",
    name: "Suite with City View",
    summary: "An elevated stay with more space and a view across Tashkent.",
    description:
      "Created for guests who value a little more room, the suite offers an elegant setting for slower mornings and relaxed evenings, with a city outlook that connects the interior to Tashkent beyond.",
    capacity: "Up to 2 guests",
    bed: "Suite bed configuration to be confirmed",
    size: "Suite size to be confirmed",
    amenities: [...commonAmenities, "City View"],
    image: images.citySuite,
    gallery: gallery(images.citySuite, 2),
  },
  {
    slug: "luxe-twin",
    name: "Luxe Twin Room",
    summary: "A refined twin room presented through its authentic hotel photography.",
    description:
      "A polished twin room at Friday Old City Hotel, now represented by the complete real photography collection. Final measurements and specifications will be confirmed separately.",
    capacity: "Up to 2 guests",
    bed: "Twin bed details to be confirmed",
    size: "Room size to be confirmed",
    amenities: [...commonAmenities],
    hasRealPhotography: true,
    image: roomImages.luxeTwin[0],
    gallery: [...roomImages.luxeTwin],
  },
  {
    slug: "deluxe-double",
    name: "Deluxe Double",
    summary: "Refined details and an easy sense of residential comfort.",
    description:
      "The Deluxe Double brings together tactile materials, a relaxed palette and practical comforts in a polished room designed for an effortless Tashkent stay.",
    capacity: "Up to 2 guests",
    bed: "Double bed details to be confirmed",
    size: "Room size to be confirmed",
    amenities: [...commonAmenities],
    tariffKey: "deluxeDouble",
    hasRealPhotography: true,
    image: roomImages.deluxeDouble[0],
    gallery: [...roomImages.deluxeDouble],
  },
  {
    slug: "standard-twin-with-balcony",
    name: "Standard Twin with Balcony",
    summary: "A bright twin room with the added pleasure of outdoor space.",
    description:
      "A comfortable twin room with a private balcony placeholder, bringing natural light and a welcome connection to the neighborhood into the guest experience.",
    capacity: "Up to 2 guests",
    bed: "Twin bed details to be confirmed",
    size: "Room size to be confirmed",
    amenities: [...commonAmenities, "Balcony"],
    image: images.balcony,
    gallery: gallery(images.balcony, 1),
  },
  {
    slug: "standard-twin",
    name: "Standard Twin Room",
    summary: "A comfortable twin room presented with its authentic hotel photography.",
    description:
      "A practical twin room at Friday Old City Hotel, shown with the complete real photography collection. Final measurements and specifications will be confirmed separately.",
    capacity: "Up to 2 guests",
    bed: "Twin bed details to be confirmed",
    size: "Room size to be confirmed",
    amenities: [...commonAmenities],
    hasRealPhotography: true,
    image: roomImages.standardTwin[0],
    gallery: [...roomImages.standardTwin],
  },
  {
    slug: "small-double",
    name: "Small Double",
    summary: "Compact, calm and carefully considered for shorter stays.",
    description:
      "Every detail is planned with purpose in this intimate room. It offers the essential comforts of Friday Old City Hotel in a compact, refined setting.",
    capacity: "Up to 2 guests",
    bed: "Double bed details to be confirmed",
    size: "Room size to be confirmed",
    amenities: [...commonAmenities],
    hasRealPhotography: true,
    image: roomImages.smallDouble[0],
    gallery: [...roomImages.smallDouble],
  },
  {
    slug: "standard-triple",
    name: "Triple Occupancy on Request",
    summary: "Triple configuration available on request.",
    description:
      "Triple occupancy is available upon request. The hotel can add an extra bed to a suitable larger double room. This is an accommodation configuration, not a permanent room category.",
    capacity: "Up to 3 guests",
    bed: "An additional bed is added on request",
    amenities: [],
    tariffKey: "tripleOnRequest",
    inventoryType: "onRequest",
    image: images.triple,
    gallery: gallery(images.triple, 0),
  },
  {
    slug: "deluxe-twin",
    name: "Deluxe Twin",
    summary: "A spacious twin setting with an elevated finish and quiet mood.",
    description:
      "Ideal for two guests traveling together, the Deluxe Twin balances individual comfort with a generous shared setting and Friday's signature sense of warmth.",
    capacity: "Up to 2 guests",
    bed: "Twin bed details to be confirmed",
    size: "Room size to be confirmed",
    amenities: [...commonAmenities],
    hasRealPhotography: true,
    image: roomImages.deluxeTwin[0],
    gallery: [...roomImages.deluxeTwin],
  },
  {
    slug: "basic-double-or-twin",
    name: "Basic Double or Twin",
    summary: "An uncomplicated, restful room with flexible sleeping options.",
    description:
      "A welcoming room focused on the essentials: a restful atmosphere, useful amenities and a flexible layout for a comfortable city stay.",
    capacity: "Up to 2 guests",
    bed: "Double or twin configuration — to be confirmed",
    size: "Room size to be confirmed",
    amenities: [...commonAmenities],
    image: images.basic,
    gallery: gallery(images.basic, 2),
  },
];

export function getRoom(slug: string) {
  return rooms.find((room) => room.slug === slug);
}

export function getRelatedRooms(slug: string, count = 3) {
  const index = rooms.findIndex((room) => room.slug === slug);
  if (index < 0) return rooms.slice(0, count);

  return Array.from({ length: count }, (_, offset) => rooms[(index + offset + 1) % rooms.length]);
}
