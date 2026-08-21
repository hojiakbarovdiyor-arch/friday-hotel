"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AirVent,
  ArrowRight,
  Bell,
  Camera,
  Car,
  CircleParking,
  Clock3,
  Coffee,
  ConciergeBell,
  Luggage,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plane,
  Send,
  UtensilsCrossed,
  Wifi,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { FormEvent, ReactNode } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { EditorialImageShowcase } from "@/components/editorial-image-showcase";
import type { GalleryImageAsset } from "@/data/gallery-types";
import type { SecondBannerImage } from "@/data/second-banner-types";
import { getLocalizedRooms } from "@/data/localized-rooms";
import { realRoomSlugs } from "@/data/room-images";
import { getNightlyRate } from "@/data/tariffs";
import { getDictionary } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";

const amenities: { key: string; icon: LucideIcon }[] = [
  { key: "Free Wi-Fi", icon: Wifi }, { key: "Restaurant", icon: UtensilsCrossed },
  { key: "Lobby Bar", icon: Coffee }, { key: "Free Parking", icon: CircleParking },
  { key: "Airport Transfer", icon: Plane }, { key: "24/7 Reception", icon: Bell },
  { key: "Luggage Storage", icon: Luggage }, { key: "Taxi Service", icon: Car },
  { key: "Room Service", icon: ConciergeBell }, { key: "Air Conditioning", icon: AirVent },
];

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="grid size-9 place-items-center border border-[#DAB56C]/70 text-[11px] font-semibold tracking-[0.16em] text-[#E8CC91]">
        F
      </span>
      <span className={compact ? "hidden sm:block" : "block"}>
        <span className="block font-serif text-[17px] leading-none tracking-[0.04em] text-white">
          Friday
        </span>
        <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.3em] text-[#E8CC91]">
          Old City Hotel
        </span>
      </span>
    </span>
  );
}

function formatLocalDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const subscribeToCalendarDate = () => () => undefined;
const getClientCalendarDate = () => formatLocalDate(new Date());
const getServerCalendarDate = () => "";

function Header({ locale }: { locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dictionary = getDictionary(locale);
  const navItems = [
    [dictionary.nav.home, localePath(locale, "#home")], [dictionary.nav.rooms, localePath(locale, "/rooms")],
    [dictionary.nav.restaurant, localePath(locale, "/restaurant")], [dictionary.nav.amenities, localePath(locale, "/amenities")],
    [dictionary.nav.gallery, localePath(locale, "/gallery")], [dictionary.nav.about, localePath(locale, "/about")],
    [dictionary.nav.location, localePath(locale, "/location")], [dictionary.nav.contact, localePath(locale, "/contact")],
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 42);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
          scrolled || menuOpen
            ? "border-white/10 bg-[#073D37] py-3 shadow-[0_6px_28px_rgba(0,0,0,0.08)]"
            : "border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href={localePath(locale, "#home")} aria-label={dictionary.a11y.hotelHome}>
            <Wordmark compact />
          </Link>

          <nav className="hidden items-center gap-4 xl:flex" aria-label={dictionary.a11y.primaryNavigation}>
            {navItems.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/80 transition-colors hover:text-[#E8CC91]"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} />
            <Link
              href={localePath(locale, "#booking")}
              className="hidden border border-[#DAB56C] bg-[#DAB56C] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#073D37] transition-colors hover:bg-[#E8CC91] md:inline-flex"
            >
              {dictionary.nav.bookNow}
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center border border-white/30 text-white xl:hidden"
              aria-label={menuOpen ? dictionary.a11y.closeNavigation : dictionary.a11y.openNavigation}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex bg-[#073D37] px-6 pb-10 pt-28 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav className="flex w-full flex-col justify-center" aria-label={dictionary.a11y.mobileNavigation}>
              {navItems.map(([label, href], index) => (
                <motion.div
                  key={label}
                  className="border-b border-white/10 py-3 font-serif text-3xl text-white sm:text-4xl"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035 }}
                >
                  <Link href={href} className="block" onClick={() => setMenuOpen(false)}>{label}</Link>
                </motion.div>
              ))}
              <LanguageSwitcher locale={locale} mobile />
              <Link
                href={localePath(locale, "#booking")}
                className="mt-8 inline-flex w-full items-center justify-center bg-[#DAB56C] px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-[#073D37]"
                onClick={() => setMenuOpen(false)}
              >
                {dictionary.hero.bookStay}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function BookingBar({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const router = useRouter();
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("2");
  const [rooms, setRooms] = useState("1");
  const [error, setError] = useState("");
  const today = useSyncExternalStore(subscribeToCalendarDate, getClientCalendarDate, getServerCalendarDate);

  const checkoutMinimum = (() => {
    if (!checkin) return today;
    const date = new Date(`${checkin}T12:00:00`);
    date.setDate(date.getDate() + 1);
    return formatLocalDate(date);
  })();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!checkin || !checkout) {
      setError(dictionary.booking.requiredDates);
      return;
    }
    if (checkin < today) {
      setError(dictionary.booking.pastCheckIn);
      return;
    }
    if (checkout <= checkin) {
      setError(dictionary.booking.checkoutAfter);
      return;
    }

    setError("");
    const query = new URLSearchParams({ checkin, checkout, guests, rooms });
    router.push(`${localePath(locale, "/rooms")}?${query.toString()}`);
  };

  return (
    <form
      id="booking"
      className="mx-auto grid w-[calc(100%-2rem)] max-w-[1240px] grid-cols-2 bg-[#FAFAF7] text-[#151515] shadow-[0_20px_50px_rgba(0,0,0,0.16)] md:grid-cols-5"
      onSubmit={handleSubmit}
      noValidate
    >
      <label className="booking-field">
        <span>{dictionary.booking.checkIn}</span>
        <input
          type="date"
          name="checkin"
          min={today}
          value={checkin}
          aria-label={dictionary.booking.checkInAria}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "booking-error" : undefined}
          onChange={(event) => {
            const nextCheckin = event.target.value;
            setCheckin(nextCheckin);
            if (checkout && checkout <= nextCheckin) setCheckout("");
            setError("");
          }}
        />
      </label>
      <label className="booking-field border-l border-[#073D37]/10">
        <span>{dictionary.booking.checkOut}</span>
        <input
          type="date"
          name="checkout"
          min={checkoutMinimum}
          value={checkout}
          aria-label={dictionary.booking.checkOutAria}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "booking-error" : undefined}
          onChange={(event) => {
            setCheckout(event.target.value);
            setError("");
          }}
        />
      </label>
      <label className="booking-field border-t border-[#073D37]/10 md:border-l md:border-t-0">
        <span>{dictionary.booking.guests}</span>
        <select name="guests" value={guests} aria-label={dictionary.booking.guestsAria} onChange={(event) => setGuests(event.target.value)}>
          {dictionary.booking.guestOptions.map((label, index) => <option key={label} value={index + 1}>{label}</option>)}
        </select>
      </label>
      <label className="booking-field border-l border-t border-[#073D37]/10 md:border-t-0">
        <span>{dictionary.booking.room}</span>
        <select name="rooms" value={rooms} aria-label={dictionary.booking.roomsAria} onChange={(event) => setRooms(event.target.value)}>
          {dictionary.booking.roomOptions.map((label, index) => <option key={label} value={index + 1}>{label}</option>)}
        </select>
      </label>
      <button
        type="submit"
        className="col-span-2 flex min-h-[86px] items-center justify-center gap-3 bg-[#DAB56C] px-6 text-sm font-semibold uppercase tracking-[0.07em] text-[#073D37] transition-colors hover:bg-[#E8CC91] md:col-span-1"
      >
        {dictionary.booking.search} <ArrowRight size={15} />
      </button>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id="booking-error"
            role="alert"
            className="col-span-2 border-t border-[#DAB56C]/35 bg-[#073D37] px-5 py-3 text-center text-[13px] font-medium leading-[1.45] text-[#F6F1E7] md:col-span-5"
            initial={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
            animate={{ opacity: 1, height: "auto", paddingTop: 12, paddingBottom: 12 }}
            exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] ${
        light ? "text-[#E8CC91]" : "text-[#0D5B50]"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-[#DAB56C]" : "bg-[#DAB56C]"}`} />
      {children}
    </p>
  );
}

function HeroBackground() {
  const [videoEnabled, setVideoEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateVideoPreference = () => setVideoEnabled(!reducedMotion.matches);

    updateVideoPreference();
    reducedMotion.addEventListener("change", updateVideoPreference);
    return () => reducedMotion.removeEventListener("change", updateVideoPreference);
  }, []);

  return (
    <div className="hero-media-stage absolute inset-0 overflow-hidden" aria-hidden="true">
      {videoEnabled ? (
        <video
          className="hero-background-video pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hotel/hero.png"
          tabIndex={-1}
          disablePictureInPicture
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      ) : (
        <Image
          src="/images/hotel/hero.png"
          alt=""
          fill
          priority
          quality={100}
          sizes="100vw"
          className="hero-background-poster"
        />
      )}
    </div>
  );
}

export function HomePage({ galleryImages, locale, secondBannerImages }: { galleryImages: GalleryImageAsset[]; locale: Locale; secondBannerImages: SecondBannerImage[] }) {
  const reduceMotion = useReducedMotion();
  const dictionary = getDictionary(locale);
  const rooms = getLocalizedRooms(locale);
  const featuredRooms = realRoomSlugs.slice(0, 3).map((slug) => rooms.find((room) => room.slug === slug)!);
  const footerLinks = [
    [dictionary.nav.rooms, localePath(locale, "/rooms")], [dictionary.nav.restaurant, localePath(locale, "/restaurant")],
    [dictionary.nav.amenities, localePath(locale, "/amenities")], [dictionary.nav.gallery, localePath(locale, "/gallery")],
    [dictionary.nav.about, localePath(locale, "/about")], [dictionary.nav.location, localePath(locale, "/location")],
  ];

  return (
    <main className="overflow-hidden">
      <Header locale={locale} />

      <section
        id="home"
        className="relative min-h-[900px] bg-[#020d0c] md:min-h-[860px] lg:min-h-[920px] xl:min-h-[960px]"
      >
        <HeroBackground />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 mx-auto flex min-h-[720px] max-w-[1720px] items-center justify-center px-5 pb-28 pt-32 text-center sm:px-8 md:min-h-[760px] lg:min-h-[880px] lg:justify-start lg:px-12 lg:text-left xl:min-h-[920px]">
          <motion.div
            className="max-w-4xl lg:max-w-[680px] xl:max-w-[700px]"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-7 text-[10px] font-bold uppercase tracking-[0.38em] text-[#E8CC91] sm:text-xs">
              {dictionary.hero.eyebrow}
            </p>
            <h1 className="text-balance font-serif text-5xl font-normal leading-[0.98] tracking-[-0.035em] text-[#FAFAF7] sm:text-7xl lg:text-[82px] xl:text-[92px]">
              {dictionary.hero.title}
            </h1>
            <div className="ornament mx-auto my-7 lg:mx-0" aria-hidden="true" />
            <p className="font-serif text-xl text-[#FAFAF7] sm:text-2xl lg:text-[28px]">
              {dictionary.hero.subtitle}
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#FAFAF7]/75 sm:text-base lg:mx-0 lg:max-w-xl">
              {dictionary.hero.description}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href={localePath(locale, "#booking")}
                className="inline-flex min-w-48 items-center justify-center bg-[#DAB56C] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#073D37] transition-colors hover:bg-[#E8CC91]"
              >
                {dictionary.hero.bookStay}
              </Link>
              <Link
                href={localePath(locale, "#rooms")}
                className="inline-flex min-w-48 items-center justify-center border border-white/55 px-7 py-4 text-[10px] font-bold uppercase tracking-[0.22em] text-white transition-colors hover:border-[#E8CC91] hover:text-[#E8CC91]"
              >
                {dictionary.hero.exploreRooms}
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute inset-x-0 bottom-[-144px] z-20 md:bottom-[-48px]">
          <BookingBar locale={locale} />
        </div>
      </section>

      <section id="about" className="bg-[#F6F1E7] px-5 pb-24 pt-56 sm:px-8 md:pb-32 md:pt-40 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-24">
          <Reveal>
            <SectionLabel>Friday Old City Hotel</SectionLabel>
            <h2 className="max-w-xl font-serif text-4xl leading-[1.08] tracking-[-0.025em] text-[#073D37] sm:text-5xl lg:text-6xl">{dictionary.home.aboutTitle}</h2>
            <p className="mt-7 max-w-xl text-[15px] leading-7 text-[#151515]/65">
              {dictionary.home.aboutText}
            </p>

            <dl className="mt-10 grid grid-cols-2 border-t border-[#073D37]/15 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {[
                ["45", dictionary.common.rooms],
                ["24/7", dictionary.common.reception],
                ["2024", dictionary.common.opened],
                [dictionary.common.tashkent, dictionary.common.oldCity],
              ].map(([value, label]) => (
                <div key={label} className="border-b border-[#073D37]/15 py-5 sm:border-b-0 lg:border-b xl:border-b-0">
                  <dt className="font-serif text-2xl text-[#073D37]">{value}</dt>
                  <dd className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#151515]/50">{label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="relative lg:pl-10">
            <EditorialImageShowcase images={secondBannerImages} locale={locale} />
          </Reveal>
        </div>
      </section>

      <section id="rooms" className="bg-[#FAFAF7] px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <Reveal className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <SectionLabel>{dictionary.home.stayLabel}</SectionLabel>
              <h2 className="font-serif text-4xl text-[#073D37] sm:text-5xl lg:text-6xl">{dictionary.home.roomsTitle}</h2>
              <p className="mt-4 text-[15px] text-[#151515]/60">{dictionary.home.roomsText}</p>
            </div>
            <Link href={localePath(locale, "/rooms")} className="text-link w-fit">{dictionary.common.viewAllRooms} <ArrowRight size={15} /></Link>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {featuredRooms.map((room, index) => (
              <Reveal key={room.name} className={index === 1 ? "lg:mt-12" : ""}>
                <article className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#E6E1D8]">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.03]"
                      role="img"
                      aria-label={room.name}
                      style={{ backgroundImage: `url('${room.image}')` }}
                    />
                    <span className="absolute left-4 top-4 bg-[#FAFAF7]/95 px-3 py-2 text-[8px] font-bold uppercase tracking-[0.2em] text-[#073D37]">
                      {dictionary.common.room} {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-[#073D37]">{room.name}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-[#151515]/60">{room.summary}</p>
                  <div className="mt-4 border-l-2 border-[#DAB56C] pl-3">
                    <p className="font-serif text-lg text-[#073D37]">{getNightlyRate(room.tariffKey, locale)}</p>
                    <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.16em] text-[#A57E34]">{dictionary.pricing.breakfastIncluded}</p>
                  </div>
                  <Link href={localePath(locale, `/rooms/${room.slug}`)} className="text-link mt-5 w-fit">{dictionary.common.viewRoom} <ArrowRight size={14} /></Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="restaurant" className="restaurant-pattern relative bg-[#073D37] px-5 py-24 text-white sm:px-8 md:py-32 lg:px-12">
        <div className="relative z-10 mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-24">
          <Reveal>
            <div
              className="aspect-[5/4] bg-cover bg-center"
              role="img"
              aria-label={`Friday Restaurant ${dictionary.common.placeholder}`}
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=85')",
              }}
            />
          </Reveal>
          <Reveal>
            <SectionLabel light>{dictionary.home.diningLabel}</SectionLabel>
            <h2 className="font-serif text-5xl leading-none sm:text-6xl">Friday Restaurant</h2>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/68">
              {dictionary.home.diningText}
            </p>
            <p className="mt-3 max-w-lg text-xs leading-6 text-white/52">{dictionary.pricing.mealsShort}</p>
            <div className="mt-10 grid max-w-md grid-cols-2 border-y border-[#DAB56C]/35 py-6">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#E8CC91]">{dictionary.home.breakfast}</p>
                <p className="mt-2 font-serif text-xl">07:00 – 10:30</p>
              </div>
              <div className="border-l border-[#DAB56C]/35 pl-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#E8CC91]">{dictionary.home.service}</p>
                <p className="mt-2 font-serif text-xl">{dictionary.home.buffet}</p>
              </div>
            </div>
            <Link href={localePath(locale, "/restaurant")} className="mt-9 inline-flex items-center gap-3 border-b border-[#DAB56C] pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E8CC91]">
              {dictionary.home.discoverRestaurant} <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="amenities" className="bg-[#F6F1E7] px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <Reveal className="mx-auto max-w-2xl text-center">
            <SectionLabel>{dictionary.home.amenityLabel}</SectionLabel>
            <h2 className="font-serif text-4xl text-[#073D37] sm:text-5xl lg:text-6xl">{dictionary.home.amenityTitle}</h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-7 text-[#151515]/60">
              {dictionary.home.amenityText}
            </p>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 border-l border-t border-[#073D37]/15 sm:grid-cols-3 lg:grid-cols-5">
            {amenities.map(({ key, icon: Icon }) => (
              <Reveal key={key}>
                <div className="flex min-h-40 flex-col items-center justify-center border-b border-r border-[#073D37]/15 px-3 text-center transition-colors hover:bg-[#FAFAF7]">
                  <Icon size={24} strokeWidth={1.35} className="text-[#0D5B50]" aria-hidden="true" />
                  <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#151515]/70">{dictionary.amenityNames[key as keyof typeof dictionary.amenityNames]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-[#FAFAF7] px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <Reveal className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>{dictionary.home.galleryLabel}</SectionLabel>
              <h2 className="font-serif text-4xl text-[#073D37] sm:text-5xl lg:text-6xl">{dictionary.home.galleryTitle}</h2>
            </div>
            <Link href={localePath(locale, "/gallery")} className="text-link w-fit">{dictionary.home.exploreGallery} <ArrowRight size={15} /></Link>
          </Reveal>

          <div className="gallery-grid grid gap-3 md:grid-cols-12 md:grid-rows-2">
            {galleryImages.map((item, index) => (
              <Reveal key={item.id} className={`gallery-item gallery-item-${index + 1}`}>
                <div className="relative h-full min-h-72 overflow-hidden">
                  <Image src={item.src} alt={`${dictionary.galleryPage.title} ${index + 1}`} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover transition-transform duration-700 hover:scale-[1.015]" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="location" className="bg-[#F6F1E7] px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-stretch lg:gap-20">
          <Reveal className="flex flex-col justify-center">
            <SectionLabel>{dictionary.home.findUs}</SectionLabel>
            <h2 className="font-serif text-4xl leading-[1.08] text-[#073D37] sm:text-5xl lg:text-6xl">{dictionary.home.locationTitle}</h2>
            <p className="mt-7 max-w-md text-[15px] leading-7 text-[#151515]/65">
              {dictionary.common.addressShort}, {dictionary.common.uzbekistan}
            </p>
            <Link href={localePath(locale, "/contact")} className="text-link mt-8 w-fit">{dictionary.common.contactHotel} <ArrowRight size={15} /></Link>
          </Reveal>

          <Reveal>
            <div className="map-placeholder relative flex min-h-[460px] items-center justify-center overflow-hidden bg-[#E8E2D6]">
              <div className="absolute inset-0 opacity-75" aria-hidden="true" />
              <div className="relative z-10 flex max-w-xs flex-col items-center bg-[#073D37] px-8 py-9 text-center text-white">
                <MapPin size={28} strokeWidth={1.25} className="text-[#DAB56C]" aria-hidden="true" />
                <p className="mt-4 font-serif text-2xl">Friday Old City Hotel</p>
                <p className="mt-3 text-[10px] leading-5 uppercase tracking-[0.16em] text-white/60">{dictionary.home.mapPlaceholder}<br />Olmazor</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer id="contact" className="footer-pattern relative bg-[#073D37] px-5 pb-8 pt-20 text-white sm:px-8 lg:px-12">
        <div className="relative z-10 mx-auto max-w-[1240px]">
          <div className="grid gap-12 border-b border-white/12 pb-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_0.8fr]">
            <div>
              <Wordmark />
              <p className="mt-7 max-w-xs text-sm leading-6 text-white/55">
                {dictionary.common.footerText}
              </p>
            </div>
            <div>
              <h3 className="footer-heading">{dictionary.common.explore}</h3>
              <nav className="mt-5 grid gap-3 text-sm text-white/60" aria-label={dictionary.a11y.footerNavigation}>
                {footerLinks.map(([label, href]) => (
                  <Link key={label} href={href} className="transition-colors hover:text-[#E8CC91]">{label}</Link>
                ))}
              </nav>
            </div>
            <div>
              <h3 className="footer-heading">{dictionary.common.contact}</h3>
              <div className="mt-5 space-y-4 text-sm leading-6 text-white/60">
                <p className="flex gap-3"><MapPin className="mt-1 shrink-0 text-[#DAB56C]" size={15} />{dictionary.common.addressShort}</p>
                <p className="flex items-center gap-3"><Phone className="shrink-0 text-[#DAB56C]" size={15} />{dictionary.common.phoneSoon}</p>
                <p className="flex items-center gap-3"><Clock3 className="shrink-0 text-[#DAB56C]" size={15} />{dictionary.common.open24}</p>
              </div>
            </div>
            <div>
              <h3 className="footer-heading">{dictionary.common.follow}</h3>
              <div className="mt-5 flex gap-3">
                {[
                  ["Instagram", Camera],
                  ["Telegram", Send],
                  ["WhatsApp", MessageCircle],
                ].map(([label, Icon]) => {
                  const SocialIcon = Icon as LucideIcon;
                  return (
                    <a key={label as string} href="#contact" aria-label={label as string} className="grid size-10 place-items-center border border-white/20 text-white/70 transition-colors hover:border-[#DAB56C] hover:text-[#E8CC91]">
                      <SocialIcon size={17} strokeWidth={1.5} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 py-7 text-[9px] uppercase tracking-[0.18em] text-white/38 sm:flex-row sm:items-center sm:justify-between">
            <p>{dictionary.common.rights}</p>
            <p>{dictionary.common.tashkent}, {dictionary.common.uzbekistan}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
