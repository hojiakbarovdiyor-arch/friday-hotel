"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImageAsset } from "@/data/gallery-types";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

type GalleryExperienceProps = { images: GalleryImageAsset[]; locale: Locale };

export function GalleryExperience({ images, locale }: GalleryExperienceProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const dictionary = getDictionary(locale);
  const selectedImage = selectedIndex === null ? null : images[selectedIndex];

  const move = useCallback((direction: -1 | 1) => {
    setSelectedIndex((current) => current === null ? null : (current + direction + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!selectedImage) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [move, selectedImage]);

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:gap-5">
        {images.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden bg-[#E8E2D6] text-left xl:mb-5"
            style={{ aspectRatio: `${item.width} / ${item.height}` }}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.025 }}
            onClick={() => setSelectedIndex(index)}
            aria-label={`${dictionary.a11y.openImage} ${index + 1}`}
          >
            <Image src={item.src} alt={`${dictionary.galleryPage.title} ${index + 1}`} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]" />
            <span className="absolute inset-0 bg-[#073D37]/0 transition-colors duration-500 group-hover:bg-[#073D37]/20" aria-hidden="true" />
            <span className="absolute bottom-4 right-4 grid size-10 translate-y-2 place-items-center border border-white/50 bg-[#031E1B]/55 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden="true"><Expand size={17} /></span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020b0a]/97 px-3 py-16 sm:px-16 sm:py-12"
            role="dialog"
            aria-modal="true"
            aria-label={`${dictionary.galleryPage.title} ${selectedIndex + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
            onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedIndex(null); }}
            onTouchStart={(event) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; }}
            onTouchEnd={(event) => {
              if (touchStartX.current === null) return;
              const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) > 50) move(delta > 0 ? -1 : 1);
            }}
          >
            <button ref={closeButtonRef} type="button" className="absolute right-3 top-3 z-20 grid size-11 place-items-center border border-white/25 text-white transition-colors hover:border-[#DAB56C] hover:text-[#E8CC91] sm:right-8 sm:top-8 sm:size-12" aria-label={dictionary.a11y.closeImage} onClick={() => setSelectedIndex(null)}><X size={21} /></button>
            <button type="button" className="absolute bottom-3 left-[calc(50%-3.5rem)] z-20 grid size-11 place-items-center border border-white/25 text-white transition-colors hover:border-[#DAB56C] hover:text-[#E8CC91] sm:bottom-auto sm:left-5 sm:size-12 lg:left-8" aria-label={dictionary.a11y.previousImage} onClick={() => move(-1)}><ChevronLeft size={23} /></button>
            <motion.div key={selectedImage.id} className="relative h-full w-full max-w-[1500px] touch-pan-y" initial={reduceMotion ? false : { opacity: 0, scale: 0.99 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
              <Image src={selectedImage.src} alt={`${dictionary.galleryPage.title} ${selectedIndex + 1}`} fill sizes="100vw" className="object-contain" priority />
            </motion.div>
            <button type="button" className="absolute bottom-3 right-[calc(50%-3.5rem)] z-20 grid size-11 place-items-center border border-white/25 text-white transition-colors hover:border-[#DAB56C] hover:text-[#E8CC91] sm:bottom-auto sm:right-5 sm:size-12 lg:right-8" aria-label={dictionary.a11y.nextImage} onClick={() => move(1)}><ChevronRight size={23} /></button>
            <p className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-[10px] font-bold tracking-[0.2em] text-white/65 sm:block">{selectedIndex + 1} / {images.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
