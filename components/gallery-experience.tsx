"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { galleryCategories, galleryImages } from "@/data/gallery";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

export function GalleryExperience({ locale }: { locale: Locale }) {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>("All");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const dictionary = getDictionary(locale);

  const filteredImages = useMemo(
    () => category === "All" ? galleryImages : galleryImages.filter((image) => image.category === category),
    [category],
  );
  const selectedIndex = filteredImages.findIndex((image) => image.id === selectedId);
  const selectedImage = selectedIndex >= 0 ? filteredImages[selectedIndex] : null;

  useEffect(() => {
    if (!selectedImage) return;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
      if (event.key === "ArrowLeft") {
        const nextIndex = (selectedIndex - 1 + filteredImages.length) % filteredImages.length;
        setSelectedId(filteredImages[nextIndex].id);
      }
      if (event.key === "ArrowRight") {
        const nextIndex = (selectedIndex + 1) % filteredImages.length;
        setSelectedId(filteredImages[nextIndex].id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [filteredImages, selectedImage, selectedIndex]);

  const move = (direction: -1 | 1) => {
    const nextIndex = (selectedIndex + direction + filteredImages.length) % filteredImages.length;
    setSelectedId(filteredImages[nextIndex].id);
  };

  return (
    <>
      <div className="mb-12 flex flex-wrap gap-x-7 gap-y-3 border-b border-[#073D37]/15" role="tablist" aria-label={dictionary.galleryPage.categoryLabel}>
        {galleryCategories.map((item) => (
          <button key={item} type="button" role="tab" aria-selected={category === item} className={`relative pb-4 text-[10px] font-bold uppercase tracking-[0.18em] transition-colors ${category === item ? "text-[#073D37]" : "text-[#151515]/42 hover:text-[#0D5B50]"}`} onClick={() => { setCategory(item); setSelectedId(null); }}>
            {dictionary.galleryPage.categories[item]}
            {category === item && <motion.span layoutId="gallery-tab" className="absolute inset-x-0 bottom-[-1px] h-0.5 bg-[#DAB56C]" />}
          </button>
        ))}
      </div>

      <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {filteredImages.map((item, index) => (
            <motion.button key={item.id} layout type="button" className="group relative mb-4 block w-full break-inside-avoid overflow-hidden bg-[#E8E2D6] text-left" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.42, delay: index * 0.025 }} onClick={() => setSelectedId(item.id)} aria-label={`${dictionary.a11y.openImage}: ${dictionary.galleryPage.categories[item.category]}`}>
              <div className={`bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.025] ${item.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"}`} role="img" aria-label={item.title} style={{ backgroundImage: `url('${item.image}')` }} />
              <div className="absolute inset-0 bg-[#073D37]/0 transition-colors group-hover:bg-[#073D37]/35" />
              <div className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between p-5 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                <div><p className="text-[8px] font-bold uppercase tracking-[0.2em] text-[#E8CC91]">{dictionary.galleryPage.categories[item.category]}</p><p className="mt-1 font-serif text-xl text-white">{dictionary.galleryPage.categories[item.category]}</p></div>
                <Expand size={18} className="text-white" />
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#031E1B]/96 p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={selectedImage.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedId(null); }}>
            <button ref={closeButtonRef} type="button" className="absolute right-4 top-4 z-10 grid size-12 place-items-center border border-white/25 text-white sm:right-8 sm:top-8" aria-label={dictionary.a11y.closeImage} onClick={() => setSelectedId(null)}><X size={21} /></button>
            <button type="button" className="absolute left-3 z-10 grid size-11 place-items-center border border-white/25 text-white sm:left-8 sm:size-12" aria-label={dictionary.a11y.previousImage} onClick={() => move(-1)}><ChevronLeft size={22} /></button>
            <motion.div key={selectedImage.id} className="h-[72vh] w-[82vw] max-w-6xl bg-contain bg-center bg-no-repeat" role="img" aria-label={selectedImage.title} style={{ backgroundImage: `url('${selectedImage.image}')` }} initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }} />
            <button type="button" className="absolute right-3 z-10 grid size-11 place-items-center border border-white/25 text-white sm:right-8 sm:size-12" aria-label={dictionary.a11y.nextImage} onClick={() => move(1)}><ChevronRight size={22} /></button>
            <div className="absolute inset-x-5 bottom-5 text-center sm:bottom-8"><p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8CC91]">{dictionary.galleryPage.categories[selectedImage.category]}</p><p className="mt-2 font-serif text-xl text-white">{dictionary.galleryPage.categories[selectedImage.category]}</p></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
