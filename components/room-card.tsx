import { ArrowRight, BedDouble, Users } from "lucide-react";
import Link from "next/link";
import { BookingRequestButton } from "@/components/booking-request-form";
import type { Room } from "@/data/rooms";
import { getNightlyRate, getStayTotal } from "@/data/tariffs";
import { getDictionary } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";

type RoomCardProps = {
  room: Room;
  locale: Locale;
  index?: number;
  searchQuery?: string;
  stayNights?: number;
  roomCount?: number;
};

export function RoomCard({ room, locale, index, searchQuery, stayNights, roomCount = 1 }: RoomCardProps) {
  const dictionary = getDictionary(locale);
  const roomHref = `${localePath(locale, `/rooms/${room.slug}`)}${searchQuery ? `?${searchQuery}` : ""}`;
  return (
    <article className="group flex h-full flex-col bg-[#FAFAF7]">
      <Link href={roomHref} className="relative block aspect-[4/3] overflow-hidden bg-[#E8E2D6]" aria-label={`${dictionary.common.viewRoom}: ${room.name}`}>
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.035]" role="img" aria-label={room.name} style={{ backgroundImage: `url('${room.image}')` }} />
        {typeof index === "number" && (
          <span className="absolute left-4 top-4 bg-[#FAFAF7]/95 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#073D37]">
            {dictionary.common.room} {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col border border-t-0 border-[#073D37]/12 p-6 sm:p-7">
        <h2 className="font-serif text-2xl font-medium leading-tight text-[#073D37] sm:text-[30px]">{room.name}</h2>
        <p className="mt-3 text-[15px] leading-7 text-[#151515]/72">{room.summary}</p>
        <div className="mt-5 border-l-2 border-[#DAB56C] pl-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0D5B50]">{dictionary.pricing.directRate}</p>
          <p className="mt-1.5 font-serif text-[21px] font-medium text-[#073D37]">{getNightlyRate(room.tariffKey, locale)}</p>
          {stayNights ? <p className="mt-2 text-base font-medium text-[#073D37]">{getStayTotal(room.tariffKey, stayNights, roomCount, locale)}</p> : null}
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#A57E34]">{dictionary.pricing.breakfastIncluded}</p>
        </div>
        <div className="mt-6 grid gap-3 border-y border-[#073D37]/10 py-4 text-[13px] leading-5 text-[#151515]/75">
          <p className="flex items-center gap-3"><Users size={15} strokeWidth={1.5} className="text-[#0D5B50]" />{room.capacity}</p>
          <p className="flex items-center gap-3"><BedDouble size={15} strokeWidth={1.5} className="text-[#0D5B50]" />{room.bed}</p>
        </div>
        {room.amenities.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold uppercase tracking-[0.07em] text-[#073D37]/75">
            {room.amenities.slice(0, 4).map((amenity) => <li key={amenity}>{amenity}</li>)}
          </ul>
        )}
        <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
          <Link href={roomHref} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 border border-[#073D37] px-4 text-center text-sm font-semibold uppercase leading-5 tracking-[0.06em] text-[#073D37] transition-colors hover:bg-[#073D37] hover:text-white">
            {dictionary.common.viewRoom} <ArrowRight size={13} />
          </Link>
          <BookingRequestButton locale={locale} roomKey={room.slug} searchQuery={searchQuery} className="inline-flex min-h-12 flex-1 items-center justify-center bg-[#DAB56C] px-4 text-center text-sm font-semibold uppercase leading-5 tracking-[0.06em] text-[#073D37] transition-colors hover:bg-[#E8CC91]">
            {dictionary.common.checkAvailability}
          </BookingRequestButton>
        </div>
      </div>
    </article>
  );
}
