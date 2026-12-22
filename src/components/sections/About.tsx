import { ArrowRight, MapPin } from "lucide-react";

import { siteConfig } from "@/config/siteConfig";

export function About() {
  const roomPhoto = siteConfig.hotelImages[3] ?? siteConfig.hotelImages[0];

  return (
    <section id="about" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.92fr] lg:gap-20">
        <div className="relative" data-reveal>
          <div className="overflow-hidden rounded-[2rem] bg-muted shadow-xl">
            {roomPhoto && (
              <img
                src={roomPhoto.src}
                alt={roomPhoto.alt}
                width={1024}
                height={768}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            )}
          </div>
          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:right-8 sm:px-5">
            <span className="grid size-10 place-items-center rounded-full bg-brand-leaf/20 text-brand-navy">
              <MapPin aria-hidden="true" className="size-5" />
            </span>
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">
                Find us in
              </span>
              <span className="mt-0.5 block text-sm font-bold text-foreground">Seethammadhara</span>
            </span>
          </div>
        </div>

        <div className="pt-3 lg:pt-0" data-reveal>
          <p className="section-kicker">A little room to unwind</p>
          <h2 className="section-heading mt-4 max-w-xl">Welcome to Nap N Go</h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">
            Discover a comfortable and convenient place to relax during your stay in Visakhapatnam.
            Hotel Nap N Go welcomes you to Seethammadhara.
          </p>

          <a
            href="#gallery"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-brand-navy transition hover:gap-3"
          >
            See the hotel photos <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
