"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

type RoomPhotoGalleryProps = {
  images: string[];
  locale: Locale;
  roomName: string;
};

export function RoomPhotoGallery({ images, locale, roomName }: RoomPhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const dictionary = getDictionary(locale);
  const selectedImage = selectedIndex === null ? null : images[selectedIndex];

  useEffect(() => {
    if (selectedIndex === null) return;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) => current === null ? null : (current - 1 + images.length) % images.length);
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) => current === null ? null : (current + 1) % images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [images.length, selectedIndex]);

  const move = (direction: -1 | 1) => {
    setSelectedIndex((current) => current === null ? null : (current + direction + images.length) % images.length);
  };

  const imageLabel = (index: number) => `${roomName} — ${index + 1} / ${images.length}`;

  return (
    <>
      <div className="grid gap-3 lg:grid-cols-[1.55fr_0.45fr]">
        <button
          type="button"
          className="group relative aspect-[4/3] overflow-hidden bg-[#E8E2D6] lg:aspect-auto lg:min-h-[680px]"
          onClick={() => setSelectedIndex(0)}
          aria-label={`${dictionary.a11y.openImage}: ${imageLabel(0)}`}
        >
          <Image src={images[0]} alt={imageLabel(0)} fill sizes="(max-width: 1024px) 100vw, 72vw" className="object-contain" />
          <span className="absolute bottom-4 right-4 grid size-11 place-items-center bg-[#073D37]/90 text-[#E8CC91] transition-colors group-hover:bg-[#073D37]" aria-hidden="true"><Expand size={18} /></span>
        </button>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:max-h-[680px] lg:grid-cols-2 lg:overflow-y-auto lg:pr-1">
          {images.map((image, index) => (
            <button
              type="button"
              key={image}
              className="group relative aspect-square overflow-hidden bg-[#E8E2D6]"
              onClick={() => setSelectedIndex(index)}
              aria-label={`${dictionary.a11y.openImage}: ${imageLabel(index)}`}
            >
              <Image src={image} alt={imageLabel(index)} fill sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 12vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
              <span className="absolute inset-0 border border-transparent transition-colors group-hover:border-[#DAB56C]" aria-hidden="true" />
              <span className="absolute bottom-2 right-2 bg-[#073D37]/82 px-2 py-1 text-[8px] font-bold tracking-[0.12em] text-white">{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[#031E1B]/97 p-3 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={imageLabel(selectedIndex)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedIndex(null); }}
          >
            <button ref={closeButtonRef} type="button" className="absolute right-3 top-3 z-20 grid size-11 place-items-center border border-white/25 bg-[#031E1B]/75 text-white sm:right-8 sm:top-8 sm:size-12" aria-label={dictionary.a11y.closeImage} onClick={() => setSelectedIndex(null)}><X size={21} /></button>
            <button type="button" className="absolute left-2 z-20 grid size-10 place-items-center border border-white/25 bg-[#031E1B]/75 text-white sm:left-8 sm:size-12" aria-label={dictionary.a11y.previousImage} onClick={() => move(-1)}><ChevronLeft size={22} /></button>

            <motion.div key={selectedImage} className="relative h-[78vh] w-[88vw] max-w-[1440px]" initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
              <Image src={selectedImage} alt={imageLabel(selectedIndex)} fill sizes="100vw" className="object-contain" />
            </motion.div>

            <button type="button" className="absolute right-2 z-20 grid size-10 place-items-center border border-white/25 bg-[#031E1B]/75 text-white sm:right-8 sm:size-12" aria-label={dictionary.a11y.nextImage} onClick={() => move(1)}><ChevronRight size={22} /></button>
            <p className="absolute inset-x-16 bottom-4 text-center text-[9px] font-bold uppercase tracking-[0.18em] text-[#E8CC91] sm:bottom-8">{selectedIndex + 1} / {images.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
