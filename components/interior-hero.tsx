import type { ReactNode } from "react";

export function InteriorHero({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-[590px] items-end bg-[#073D37] px-5 pb-20 pt-32 text-white sm:px-8 md:min-h-[650px] md:pb-24 lg:px-12">
      <div className="absolute inset-0 bg-cover bg-center" role="img" aria-label={title} style={{ backgroundImage: `url('${image}')` }} />
      <div className="rooms-hero-overlay absolute inset-0" />
      <div className="relative z-10 mx-auto w-full max-w-[1240px]">
        <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#E8CC91]"><span className="h-px w-8 bg-[#DAB56C]" />{eyebrow}</p>
        <h1 className="max-w-5xl text-balance font-serif text-5xl leading-[0.98] tracking-[-0.03em] sm:text-7xl lg:text-[88px]">{title}</h1>
        <p className="mt-6 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">{description}</p>
        {children}
      </div>
    </section>
  );
}
