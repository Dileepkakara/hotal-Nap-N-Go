import { ArrowRight, ArrowUpRight, ChevronDown, MapPin, Navigation } from "lucide-react";

import { getPublicWebUrl, siteConfig } from "@/config/siteConfig";

export function Hero() {
  const mapsUrl = getPublicWebUrl(siteConfig.googleMapsUrl);
  const heroPhoto = siteConfig.hotelImages[0];

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[min(780px,100svh)] items-center overflow-hidden bg-brand-navy text-primary-foreground"
    >
      <img
        src={heroPhoto?.src ?? ""}
        alt={heroPhoto?.alt ?? "A guest bedroom at Hotel Nap N Go"}
        width={1024}
        height={768}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-navy/95 via-brand-navy/75 to-brand-navy/30" />

      <div className="mx-auto w-full max-w-7xl px-5 pb-28 pt-36 sm:px-8 sm:pb-32 sm:pt-40">
        <div className="max-w-[680px]" data-reveal>
          <p className="mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-brand-leaf sm:text-xs">
            <MapPin aria-hidden="true" className="size-4" />
            Seethammadhara · Visakhapatnam
          </p>
          <h1 className="max-w-[640px] text-[clamp(2.35rem,5.4vw,4.6rem)] font-bold leading-[1.03] tracking-[-0.045em] text-primary-foreground">
            Your Comfort, Your Place to Relax.
          </h1>
          <p className="mt-5 max-w-[520px] text-[15px] leading-7 text-primary-foreground/80 sm:mt-6 sm:text-base sm:leading-8">
            Discover a comfortable stay at Hotel Nap N Go, Seethammadhara, Visakhapatnam.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#gallery"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-leaf px-5 text-sm font-bold text-brand-navy shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:brightness-95 sm:px-6"
            >
              Explore Our Rooms <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href="#assistance"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/40 bg-brand-navy/20 px-5 text-sm font-bold text-primary-foreground backdrop-blur-sm transition hover:border-brand-leaf hover:bg-brand-navy/45 hover:text-brand-leaf sm:px-6"
            >
              Contact Us <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            {mapsUrl ? (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold text-primary-foreground/85 transition hover:text-brand-leaf"
              >
                Get Directions <Navigation aria-hidden="true" className="size-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Setup needed: add the verified Google Maps link."
                className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold text-primary-foreground/55"
              >
                Get Directions <Navigation aria-hidden="true" className="size-4" />
              </button>
            )}
          </div>
        </div>

        <a href="#about" className="hero-scroll-indicator absolute bottom-7 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full border border-primary-foreground/35 text-primary-foreground/75 transition hover:border-brand-leaf hover:text-brand-leaf" aria-label="Scroll to learn about Hotel Nap N Go">
          <ChevronDown aria-hidden="true" className="size-5" />
        </a>
      </div>

      <div className="absolute bottom-7 right-5 hidden max-w-48 rounded-2xl border border-primary-foreground/15 bg-brand-navy/55 px-4 py-3 shadow-xl backdrop-blur-md sm:right-8 md:block">
        <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-brand-leaf">A stay in</p>
        <p className="mt-1 text-sm font-semibold text-primary-foreground">Visakhapatnam</p>
      </div>
    </section>
  );
}
