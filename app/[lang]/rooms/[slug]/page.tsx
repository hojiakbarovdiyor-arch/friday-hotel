import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, BedDouble, Check, Users } from "lucide-react";
import Link from "next/link";
import { BookingRequestButton } from "@/components/booking-request-form";
import { InteriorFooter } from "@/components/interior-footer";
import { InteriorHeader } from "@/components/interior-header";
import { RoomCard } from "@/components/room-card";
import { RoomPhotoGallery } from "@/components/room-photo-gallery";
import { buildBookingQuery, parseBookingSearch, type BookingSearchParams } from "@/data/booking-search";
import { rooms } from "@/data/rooms";
import { getNightlyRate, getStayTotal } from "@/data/tariffs";
import { getLocalizedRelatedRooms, getLocalizedRoom } from "@/data/localized-rooms";
import { getDictionary } from "@/i18n";
import { isLocale, localeAlternates, localePath, locales } from "@/i18n/config";

type Props = {
  params: Promise<{ lang: string; slug: string }>;
  searchParams: Promise<BookingSearchParams>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => rooms.map((room) => ({ lang, slug: room.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const room = getLocalizedRoom(lang, slug);
  const dictionary = getDictionary(lang);

  if (!room) {
    return { title: dictionary.roomDetail.notFound };
  }

  const title = `${room.name} | Friday Old City Hotel`;
  const description = room.summary;

  return {
    title: room.name,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: room.image, alt: room.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [room.image],
    },
    alternates: localeAlternates(lang, `/rooms/${slug}`),
  };
}

export default async function RoomDetailPage({ params, searchParams }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const room = getLocalizedRoom(lang, slug);

  if (!room) notFound();

  const relatedRooms = getLocalizedRelatedRooms(lang, room.slug);
  const dictionary = getDictionary(lang);
  const page = dictionary.roomDetail;
  const search = parseBookingSearch(await searchParams);
  const searchQuery = search ? buildBookingQuery(search) : undefined;
  const roomsHref = `${localePath(lang, "/rooms")}${searchQuery ? `?${searchQuery}` : ""}`;

  return (
    <main>
      <InteriorHeader locale={lang} />
      <section className="relative flex min-h-[680px] items-end bg-[#073D37] px-5 pb-16 pt-32 text-white sm:px-8 md:min-h-[760px] md:pb-20 lg:px-12">
        <div className="absolute inset-0 bg-cover bg-center" role="img" aria-label={room.name} style={{ backgroundImage: `url('${room.image}')` }} />
        <div className="detail-hero-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-[1240px]">
          <Link href={roomsHref} className="mb-9 inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8CC91] transition-colors hover:text-white"><ArrowLeft size={14} />{page.allRooms}</Link>
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8CC91]">Friday Old City Hotel</p>
          <h1 className="max-w-5xl font-serif text-5xl leading-[0.98] tracking-[-0.03em] sm:text-7xl lg:text-[88px]">{room.name}</h1>
        </div>
      </section>

      <section className="bg-[#F6F1E7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-24">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]"><span className="h-px w-8 bg-[#DAB56C]" />{page.room}</p>
            <h2 className="max-w-2xl font-serif text-4xl leading-[1.08] text-[#073D37] sm:text-5xl">{page.restTitle}</h2>
            <p className="mt-7 max-w-2xl text-[15px] leading-8 text-[#151515]/64">{room.description}</p>
            <p className="mt-5 max-w-2xl text-xs leading-6 text-[#151515]/45">{page.specificationsPendingNote}</p>
          </div>
          <aside className="border border-[#073D37]/15 bg-[#FAFAF7] p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-[#073D37]">{page.glance}</h2>
            <dl className="mt-6 divide-y divide-[#073D37]/10 border-y border-[#073D37]/10">
              <div className="flex gap-4 py-5"><Users size={19} strokeWidth={1.4} className="mt-0.5 shrink-0 text-[#0D5B50]" /><div><dt className="text-xs font-semibold uppercase leading-[1.35] tracking-[0.1em] text-[#151515]/70">{page.capacity}</dt><dd className="mt-1 text-sm leading-6 text-[#151515]/75">{room.capacity}</dd></div></div>
              <div className="flex gap-4 py-5"><BedDouble size={19} strokeWidth={1.4} className="mt-0.5 shrink-0 text-[#0D5B50]" /><div><dt className="text-xs font-semibold uppercase leading-[1.35] tracking-[0.1em] text-[#151515]/70">{page.beds}</dt><dd className="mt-1 text-sm leading-6 text-[#151515]/75">{room.bed}</dd></div></div>
            </dl>
            <div className="mt-6 border-l-2 border-[#DAB56C] pl-4">
              <p className="text-xs font-semibold uppercase leading-[1.35] tracking-[0.1em] text-[#0D5B50]">{dictionary.pricing.directRate}</p>
              <p className="mt-2 font-serif text-2xl text-[#073D37]">{getNightlyRate(room.tariffKey, lang)}</p>
              {search ? <p className="mt-2 text-sm font-semibold text-[#073D37]">{getStayTotal(room.tariffKey, search.nights, search.rooms, lang)}</p> : null}
              <p className="mt-2 text-xs font-semibold uppercase leading-[1.35] tracking-[0.1em] text-[#A57E34]">{dictionary.pricing.breakfastIncluded}</p>
            </div>
            <div className="mt-5 space-y-1 text-[13px] leading-[1.5] text-[#151515]/72">
              <p>{dictionary.pricing.breakfastText}</p>
              <p>{dictionary.pricing.otherMealsText}</p>
            </div>
            <BookingRequestButton locale={lang} roomKey={room.slug} searchQuery={searchQuery} className="mt-7 inline-flex min-h-14 w-full items-center justify-center bg-[#DAB56C] px-5 text-sm font-semibold uppercase tracking-[0.06em] text-[#073D37] transition-colors hover:bg-[#E8CC91]">{dictionary.common.checkAvailability}</BookingRequestButton>
          </aside>
        </div>
      </section>

      <section className="bg-[#FAFAF7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]">{page.gallery}</p>
              <h2 className="mt-4 font-serif text-4xl text-[#073D37] sm:text-5xl">{page.details}</h2>
            </div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#151515]/40">{page.authenticPhotography}</p>
          </div>
          <RoomPhotoGallery images={room.gallery} locale={lang} roomName={room.name} />
        </div>
      </section>

      {room.amenities.length > 0 && (
        <section className="bg-[#F6F1E7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]">{page.included}</p>
              <h2 className="mt-5 font-serif text-4xl text-[#073D37] sm:text-5xl">{page.amenities}</h2>
            </div>
            <ul className="grid border-l border-t border-[#073D37]/15 sm:grid-cols-2">
              <li className="flex min-h-20 items-center gap-4 border-b border-r border-[#073D37]/15 px-5 text-sm font-semibold text-[#073D37]"><Check size={17} strokeWidth={1.5} className="text-[#A57E34]" />{dictionary.pricing.breakfastIncluded}</li>
              {room.amenities.map((amenity) => (
                <li key={amenity} className="flex min-h-20 items-center gap-4 border-b border-r border-[#073D37]/15 px-5 text-sm text-[#151515]/68"><Check size={17} strokeWidth={1.5} className="text-[#0D5B50]" />{amenity}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="restaurant-pattern relative bg-[#073D37] px-5 py-20 text-center text-white sm:px-8 md:py-28 lg:px-12">
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#E8CC91]">{page.stay}</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">{page.makeRoom.replace("{room}", room.name)}</h2>
          <BookingRequestButton locale={lang} roomKey={room.slug} searchQuery={searchQuery} className="mt-9 inline-flex min-h-14 items-center justify-center bg-[#DAB56C] px-8 text-sm font-semibold uppercase tracking-[0.06em] text-[#073D37] transition-colors hover:bg-[#E8CC91]">{dictionary.common.checkAvailability}</BookingRequestButton>
        </div>
      </section>

      <section className="bg-[#FAFAF7] px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#0D5B50]">{page.continue}</p>
              <h2 className="mt-4 font-serif text-4xl text-[#073D37] sm:text-5xl">{page.related}</h2>
            </div>
            <Link href={roomsHref} className="text-link w-fit">{dictionary.common.viewAllRooms}</Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {relatedRooms.map((related) => <RoomCard key={related.slug} room={related} locale={lang} searchQuery={searchQuery} stayNights={search?.nights} roomCount={search?.rooms} />)}
          </div>
        </div>
      </section>
      <InteriorFooter locale={lang} />
    </main>
  );
}
