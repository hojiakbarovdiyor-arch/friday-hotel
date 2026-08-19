export const galleryCategories = ["All", "Exterior", "Rooms", "Restaurant", "Interior", "Tashkent"] as const;

export type GalleryCategory = Exclude<(typeof galleryCategories)[number], "All">;

export type GalleryImage = {
  id: number;
  category: GalleryCategory;
  title: string;
  image: string;
  orientation: "landscape" | "portrait";
};

export const galleryImages: GalleryImage[] = [
  { id: 1, category: "Exterior", title: "Hotel facade placeholder", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=86", orientation: "landscape" },
  { id: 2, category: "Exterior", title: "Courtyard placeholder", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1500&q=86", orientation: "portrait" },
  { id: 3, category: "Exterior", title: "Arrival placeholder", image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1800&q=86", orientation: "landscape" },
  { id: 4, category: "Rooms", title: "Premium room placeholder", image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1800&q=86", orientation: "landscape" },
  { id: 5, category: "Rooms", title: "Guest room placeholder", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1500&q=86", orientation: "portrait" },
  { id: 6, category: "Rooms", title: "Suite placeholder", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1800&q=86", orientation: "landscape" },
  { id: 7, category: "Restaurant", title: "Friday Restaurant placeholder", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=86", orientation: "landscape" },
  { id: 8, category: "Restaurant", title: "Dining room placeholder", image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1500&q=86", orientation: "portrait" },
  { id: 9, category: "Restaurant", title: "Breakfast setting placeholder", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1800&q=86", orientation: "landscape" },
  { id: 10, category: "Interior", title: "Hotel lobby placeholder", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1800&q=86", orientation: "landscape" },
  { id: 11, category: "Interior", title: "Interior detail placeholder", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=86", orientation: "portrait" },
  { id: 12, category: "Interior", title: "Lounge placeholder", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=86", orientation: "landscape" },
  { id: 13, category: "Tashkent", title: "Tashkent city placeholder", image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1800&q=86", orientation: "landscape" },
  { id: 14, category: "Tashkent", title: "Old City architecture placeholder", image: "https://images.unsplash.com/photo-1548018560-c7196548e84d?auto=format&fit=crop&w=1500&q=86", orientation: "portrait" },
  { id: 15, category: "Tashkent", title: "Architectural detail placeholder", image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1800&q=86", orientation: "landscape" },
];
