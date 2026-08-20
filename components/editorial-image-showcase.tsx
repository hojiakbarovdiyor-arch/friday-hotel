"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SecondBannerImage } from "@/data/second-banner-types";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

const AUTOPLAY_DELAY = 5000;
const EASE = [0.76, 0, 0.24, 1] as const;

export function EditorialImageShowcase({ images, locale }: { images: SecondBannerImage[]; locale: Locale }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const dictionary = getDictionary(locale);

  const move = useCallback((step: 1 | -1) => {
    if (images.length < 2) return;
    setDirection(step);
    setActiveIndex((current) => (current + step + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (paused || images.length < 2) return;
    const timer = window.setTimeout(() => move(1), AUTOPLAY_DELAY);
    return () => window.clearTimeout(timer);
  }, [activeIndex, images.length, move, paused]);

  if (images.length === 0) return null;

  const active = images[activeIndex];
  const next = images[(activeIndex + 1) % images.length];
  const counter = `${String(activeIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

  return (
    <div
      className="relative mx-auto w-full max-w-[660px] overflow-hidden pb-7 sm:pb-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(event) => {
        setPaused(true);
        touchStartX.current = event.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        touchStartX.current = null;
        setPaused(false);
        if (start === null) return;
        const distance = (event.changedTouches[0]?.clientX ?? start) - start;
        if (Math.abs(distance) > 48) move(distance < 0 ? 1 : -1);
      }}
    >
      <div className="relative aspect-[16/11] touch-pan-y sm:aspect-[4/5]">
        {images.length > 1 && (
          <button
            type="button"
            className="group absolute bottom-[7%] right-0 top-[7%] z-0 w-[18%] cursor-e-resize overflow-hidden bg-[#073D37]"
            onClick={() => move(1)}
            aria-label={`${dictionary.a11y.nextImage}: ${activeIndex + 2 > images.length ? 1 : activeIndex + 2}`}
          >
            <Image src={next.src} alt="" fill sizes="(max-width: 639px) 18vw, 110px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]" />
            <span className="absolute inset-0 bg-[#073D37]/20 transition-colors group-hover:bg-[#073D37]/5" aria-hidden="true" />
          </button>
        )}

        <div className="absolute inset-y-0 left-0 z-10 w-[88%] overflow-hidden bg-[#DAD4C8]">
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.div
              key={active.id}
              custom={direction}
              className="absolute inset-0"
              initial={reduceMotion ? { opacity: 0 } : { clipPath: direction > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", x: direction * 28 }}
              animate={reduceMotion ? { opacity: 1 } : { clipPath: "inset(0 0 0 0)", x: 0, opacity: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { x: direction * -22, scale: 1.025, opacity: 1 }}
              transition={{ duration: reduceMotion ? 0.25 : 1.05, ease: EASE }}
            >
              <motion.div
                className="absolute inset-0"
                animate={reduceMotion ? { scale: 1 } : { scale: [1, 1.035], x: [0, -5], y: [0, 3] }}
                transition={{ duration: AUTOPLAY_DELAY / 1000, ease: "linear" }}
              >
                <Image
                  src={active.src}
                  alt={`${dictionary.common.tashkent} — ${activeIndex + 1}`}
                  fill
                  priority={activeIndex === 0}
                  sizes="(max-width: 639px) 88vw, (max-width: 1023px) 75vw, 560px"
                  className="object-cover object-center"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#031E1B]/45 to-transparent" />
        </div>

        {images.length > 1 && (
          <div className="absolute bottom-[10%] right-[2.5%] top-[10%] z-20 w-px bg-[#DAB56C]/30" aria-hidden="true">
            <motion.span className="block h-full w-px origin-top bg-[#DAB56C]" animate={{ scaleY: (activeIndex + 1) / images.length }} transition={{ duration: 0.9, ease: EASE }} />
          </div>
        )}

        <p className="absolute bottom-4 right-[16%] z-30 text-[9px] font-bold uppercase tracking-[0.24em] text-[#FAFAF7]" aria-live="polite">{counter}</p>
      </div>

      <div className="absolute bottom-0 left-0 z-30 border border-[#DAB56C] bg-[#073D37] px-5 py-4 text-[#F6F1E7] sm:px-6 sm:py-5">
        <p className="font-serif text-lg sm:text-xl">{dictionary.common.tashkent}</p>
        <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.24em] text-[#E8CC91]">41.2995° N, 69.2401° E</p>
      </div>
    </div>
  );
}
