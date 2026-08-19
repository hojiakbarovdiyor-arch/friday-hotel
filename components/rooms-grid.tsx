"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RoomCard } from "@/components/room-card";
import type { Room } from "@/data/rooms";
import type { Locale } from "@/i18n/config";

export function RoomsGrid({ rooms, locale }: { rooms: Room[]; locale: Locale }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
      {rooms.map((room, index) => (
        <motion.div key={room.slug} className={index % 3 === 1 ? "xl:mt-12" : ""} initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.65, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}>
          <RoomCard room={room} locale={locale} index={index} />
        </motion.div>
      ))}
    </div>
  );
}
