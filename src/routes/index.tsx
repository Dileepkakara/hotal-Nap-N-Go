import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Headphones,
  MapPin,
  Menu,
  Navigation,
  PhoneCall,
  QrCode,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  getGoogleReviewUrl,
  getPhoneHref,
  getPublicWebUrl,
  siteConfig,
} from "@/config/siteConfig";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hotel Nap N Go | Seethammadhara, Visakhapatnam" },
      {
        name: "description",
        content:
          "A comfortable place to relax in Seethammadhara, Visakhapatnam. Explore Hotel Nap N Go, guest services, location, and real room photos.",
      },
      { property: "og:title", content: "Hotel Nap N Go | Visakhapatnam" },
      {
        property: "og:description",
        content: "Your comfort, your place to relax in Seethammadhara, Visakhapatnam.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Guest Services", href: "#assistance" },
  { label: "Location", href: "#location" },
];

function PhoneAction({
  phone,
  label,
  wide = false,
}: {
  phone: string;
  label: string;
  wide?: boolean;
}) {
  const href = getPhoneHref(phone);
  const className = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-red-600 px-5 text-sm font-bold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-lg active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
    wide ? "w-full" : ""
  } ${!href ? "cursor-not-allowed opacity-60" : ""}`;

  if (!href) {
    return (
      <button
        type="button"
        className={className}
        disabled
        aria-label={`${label}. Phone number not configured`}
        title="Setup needed: add a verified phone number to enable calls."
      >
        <PhoneCall aria-hidden="true" className="size-4" />
        {label}
      </button>
    );
  }

  return (
    <a className={className} href={href}>
      <PhoneCall aria-hidden="true" className="size-4" />
      {label}
    </a>
  );
}

function useRevealAnimations() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (elements.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("revealed"));
      return;
    }

    elements.forEach((element) => element.classList.add("reveal-ready"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const bookingUrl = getPublicWebUrl(siteConfig.bookingUrl);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sections = navigation
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top);
        const currentSection = visibleSections[0]?.target;
        if (currentSection instanceof HTMLElement) setActiveSection(`#${currentSection.id}`);
      },
      { rootMargin: "-18% 0px -68% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-primary-foreground transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-primary-foreground/10 bg-brand-navy/95 shadow-lg backdrop-blur-xl"
          : "border-b border-transparent bg-transparent backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:h-[76px] sm:px-8">
        <a href="#home" className="shrink-0" aria-label="Hotel Nap N Go home">
          <img
            src={siteConfig.logoPath}
            alt="Hotel Nap N Go"
            width={240}
            height={80}
            className="h-10 w-auto max-w-[164px] object-contain sm:h-11 sm:max-w-[190px]"
          />
        </a>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Main navigation">
          {navigation.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`nav-link relative whitespace-nowrap py-2 text-[12px] font-medium transition-colors xl:text-[13px] ${
                  isActive ? "text-brand-leaf after:scale-x-100" : "text-primary-foreground/75"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {bookingUrl && (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary-foreground/25 px-4 text-xs font-bold transition hover:border-brand-leaf hover:text-brand-leaf"
            >
              Book a Room
            </a>
          )}
          <a
            href="#assistance"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-leaf px-4 text-xs font-bold text-brand-navy transition hover:-translate-y-0.5 hover:brightness-95"
          >
            Contact Us
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#assistance"
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-brand-leaf px-4 text-xs font-bold text-brand-navy transition hover:brightness-95"
          >
            Contact Us
          </a>
          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition hover:bg-primary-foreground/10"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className={`mobile-nav-panel border-t border-primary-foreground/10 bg-brand-navy/95 px-5 lg:hidden ${
          menuOpen ? "is-open" : ""
        }`}
        aria-label="Mobile navigation"
      >
        <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
          {navigation.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-12 items-center justify-between rounded-xl px-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-primary-foreground/10 text-brand-leaf"
                    : "text-primary-foreground/85 hover:bg-primary-foreground/10 hover:text-brand-leaf"
                }`}
              >
                {item.label}
                <ArrowUpRight aria-hidden="true" className="size-4 opacity-60" />
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}

function Hero() {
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

function AboutHotel() {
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

function HotelGallery() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const [galleryVisible, setGalleryVisible] = useState(false);
  const photos = siteConfig.hotelImages;

  const moveTo = (index: number) => {
    const boundedIndex = (index + photos.length) % photos.length;
    galleryRef.current?.scrollTo({
      left: galleryRef.current.clientWidth * boundedIndex,
      behavior: "smooth",
    });
    setActivePhoto(boundedIndex);
  };

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const observer = new IntersectionObserver(
      ([entry]) => setGalleryVisible(entry?.isIntersecting ?? false),
      { threshold: 0.1 },
    );
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      autoplayPaused ||
      !galleryVisible ||
      lightboxIndex !== null ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      const nextPhoto = (activePhoto + 1) % photos.length;
      galleryRef.current?.scrollTo({
        left: galleryRef.current.clientWidth * nextPhoto,
        behavior: "smooth",
      });
      setActivePhoto(nextPhoto);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [activePhoto, autoplayPaused, galleryVisible, lightboxIndex, photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((index) => (index === null ? null : (index + 1) % photos.length));
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((index) => (index === null ? null : (index - 1 + photos.length) % photos.length));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, photos.length]);

  return (
    <section id="gallery" className="scroll-mt-24 bg-muted/55 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl" data-reveal>
            <p className="section-kicker">A look around</p>
            <h2 className="section-heading mt-4">A closer look at your stay</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              Explore the real spaces and details of Hotel Nap N Go.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => moveTo(activePhoto - 1)}
              className="grid size-12 place-items-center rounded-full border border-border bg-card text-foreground transition hover:border-brand-navy hover:bg-brand-navy hover:text-primary-foreground"
              aria-label="Previous photo"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => moveTo(activePhoto + 1)}
              className="grid size-12 place-items-center rounded-full border border-border bg-card text-foreground transition hover:border-brand-navy hover:bg-brand-navy hover:text-primary-foreground"
              aria-label="Next photo"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        <div
          ref={galleryRef}
          className="gallery-track mt-9 flex snap-x snap-mandatory overflow-x-auto rounded-[2rem]"
          onMouseEnter={() => setAutoplayPaused(true)}
          onMouseLeave={() => setAutoplayPaused(false)}
          onFocusCapture={() => setAutoplayPaused(true)}
          onBlurCapture={(event) => {
            const nextTarget = event.relatedTarget;
            if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
              setAutoplayPaused(false);
            }
          }}
          onScroll={(event) => {
            const width = event.currentTarget.clientWidth;
            if (width > 0) setActivePhoto(Math.round(event.currentTarget.scrollLeft / width));
          }}
          aria-label="Hotel photo gallery"
        >
          {photos.map((photo, index) => (
            <figure key={photo.src} className="min-w-full snap-center px-0.5" data-reveal>
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View photo: ${photo.title}`}
                className="group relative block w-full overflow-hidden rounded-[2rem] bg-brand-navy text-left"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="aspect-[4/3] max-h-[690px] w-full object-cover transition duration-500 group-hover:scale-[1.015] sm:aspect-[16/8]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 bg-linear-to-t from-brand-navy/85 via-brand-navy/35 to-transparent px-5 pb-5 pt-16 text-primary-foreground sm:px-8 sm:pb-7">
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-brand-leaf">
                      {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
                    </span>
                    <span className="mt-2 block text-lg font-bold sm:text-2xl">{photo.title}</span>
                  </span>
                  <span className="mb-0.5 grid size-11 shrink-0 place-items-center rounded-full border border-primary-foreground/45 bg-brand-navy/25 transition group-hover:bg-brand-leaf group-hover:text-brand-navy">
                    <ArrowUpRight aria-hidden="true" className="size-5" />
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">Swipe or use the arrows to explore</p>
          <div className="flex items-center gap-2" aria-label="Choose a gallery photo">
            {photos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => moveTo(index)}
                aria-label={`Show photo ${index + 1}: ${photo.title}`}
                aria-current={activePhoto === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all ${
                  activePhoto === index ? "w-8 bg-brand-navy" : "w-2.5 bg-brand-navy/25 hover:bg-brand-navy/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {lightboxIndex !== null && photos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo preview: ${photos[lightboxIndex].title}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-navy/95 p-4 sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxIndex(null);
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo preview"
            className="absolute right-4 top-4 grid size-12 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition hover:bg-primary-foreground/10 sm:right-8 sm:top-8"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => setLightboxIndex((index) => (index === null ? null : (index - 1 + photos.length) % photos.length))}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition hover:bg-primary-foreground/10 sm:left-8"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <figure className="w-full max-w-6xl text-center">
            <img
              key={photos[lightboxIndex].src}
              src={photos[lightboxIndex].src}
              alt={photos[lightboxIndex].alt}
              width={1024}
              height={768}
              className="gallery-lightbox-image mx-auto max-h-[78svh] w-auto max-w-full rounded-2xl object-contain"
            />
            <figcaption className="mt-4 text-sm font-medium text-primary-foreground/80">
              {photos[lightboxIndex].title}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={() => setLightboxIndex((index) => (index === null ? null : (index + 1) % photos.length))}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-primary-foreground/25 text-primary-foreground transition hover:bg-primary-foreground/10 sm:right-8"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      )}
    </section>
  );
}

function GuestAssistance() {
  const services = [
    {
      title: "Help Line",
      description: "Contact our team for general assistance and enquiries.",
      label: "DIAL NOW",
      phone: siteConfig.phoneNumbers.helpLine,
      Icon: Headphones,
    },
    {
      title: "Housekeeping / Maid",
      description: "Need room cleaning or housekeeping assistance? Contact our team.",
      label: "DIAL NOW",
      phone: siteConfig.phoneNumbers.housekeeping,
      Icon: Sparkles,
    },
    {
      title: "Food & Room Service",
      description: "Contact us for food and room service assistance.",
      label: "DIAL NOW",
      phone: siteConfig.phoneNumbers.foodService,
      Icon: UtensilsCrossed,
    },
  ];

  return (
    <section id="assistance" className="scroll-mt-24 bg-muted/55 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="section-kicker">Here when you need us</p>
          <h2 className="section-heading mt-4">Guest Assistance</h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Need assistance during your stay? Our team is just one call away.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {services.map(({ title, description, label, phone, Icon }, index) => (
            <article
              key={title}
              data-reveal
              style={{ transitionDelay: `${index * 90}ms` }}
              className="flex h-full flex-col rounded-[1.75rem] border border-border/80 bg-card p-6 text-card-foreground shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-leaf/20 text-brand-navy">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <span className="text-xs font-bold tracking-[0.14em] text-muted-foreground">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-bold tracking-tight">{title}</h3>
              <p className="mt-3 min-h-[3.5rem] text-sm leading-6 text-muted-foreground">
                {description}
              </p>
              <p className="mt-4 text-lg font-semibold tracking-wide text-foreground">
                {phone.replace(/^\+91/, "")}
              </p>
              <div className="mt-auto pt-6">
                <PhoneAction phone={phone} label={label} wide />
              </div>
              {!getPhoneHref(phone) && (
                <p className="mt-3 text-xs text-muted-foreground">Call unavailable until a verified number is configured.</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  const addressText = siteConfig.address.join(" ").replace(/\s+/g, " ").trim();
  const mapSearch = encodeURIComponent(`${siteConfig.hotelName}, ${addressText}`);
  const embedUrl = `https://www.google.com/maps?q=${mapSearch}&output=embed`;
  const mapsUrl = getPublicWebUrl(siteConfig.googleMapsUrl);
  const callHref = getPhoneHref(siteConfig.phoneNumbers.helpLine);
  const phoneDisplay = siteConfig.phoneNumbers.helpLine.replace(/^\+91/, "");

  return (
    <section id="location" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-12">
        <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-sm sm:p-8" data-reveal>
          <p className="section-kicker">Easy to find</p>
          <h2 className="section-heading mt-4">Find us in Visakhapatnam</h2>
          <p className="mt-5 text-base leading-7 text-muted-foreground">
            Hotel Nap N Go is located at Gurudwara Junction, Seetamma Peta.
          </p>
          <div className="mt-7 flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-leaf/20 text-brand-navy">
              <MapPin aria-hidden="true" className="size-5" />
            </span>
            <address className="not-italic text-sm leading-7 text-foreground">
              <span className="block font-bold">{siteConfig.hotelName}</span>
              {siteConfig.address.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {mapsUrl ? (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Get directions to Hotel Nap N Go in Google Maps"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-navy px-5 text-sm font-bold text-primary-foreground shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-brand-navy/90 hover:shadow-md active:scale-[0.98] sm:flex-1"
              >
                GET DIRECTIONS <MapPin aria-hidden="true" className="size-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Setup needed: add the verified Google Maps link."
                className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-brand-navy px-5 text-sm font-bold text-primary-foreground opacity-60 sm:flex-1"
              >
                GET DIRECTIONS <MapPin aria-hidden="true" className="size-4" />
              </button>
            )}
            {callHref ? (
              <a
                href={callHref}
                aria-label={`Dial Hotel Nap N Go at ${phoneDisplay}`}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-red-600 px-5 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-md active:scale-[0.98] sm:flex-1"
              >
                <PhoneCall aria-hidden="true" className="size-4" />
                <span className="flex flex-col items-start leading-tight">
                  <span>DIAL NOW</span>
                  <span className="text-xs font-medium opacity-90">{phoneDisplay}</span>
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Setup needed: add a verified phone number."
                className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-red-600 px-5 text-sm font-bold text-white opacity-60 sm:flex-1"
              >
                <PhoneCall aria-hidden="true" className="size-4" />
                DIAL NOW
              </button>
            )}
          </div>
          {!mapsUrl && (
            <p className="mt-3 text-xs text-muted-foreground">
              Setup needed: add the verified Google Maps link to enable directions.
            </p>
          )}
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-border bg-muted shadow-lg" data-reveal>
          <iframe
            title="Map preview for Hotel Nap N Go at Gurudwara Junction, Seetamma Peta, Visakhapatnam"
            src={embedUrl}
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block min-h-[320px] w-full border-0 sm:min-h-[420px]"
          />
        </div>
      </div>
    </section>
  );
}

function QRSection() {
  const [reviewQrDataUrl, setReviewQrDataUrl] = useState("");
  const [reviewQrError, setReviewQrError] = useState(false);
  const [paymentQrReady, setPaymentQrReady] = useState(false);
  const [paymentQrError, setPaymentQrError] = useState(false);
  const reviewUrl = getGoogleReviewUrl(siteConfig.googleReviewUrl);
  const paymentQrImage = siteConfig.paymentQrImage;

  useEffect(() => {
    let cancelled = false;
    if (!reviewUrl) return;

    void import("qrcode")
      .then(({ toDataURL }) =>
        toDataURL(reviewUrl, {
          width: 512,
          margin: 2,
          color: { dark: "#071A35", light: "#FFFFFF" },
        }),
      )
      .then((dataUrl) => {
        if (!cancelled) setReviewQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setReviewQrError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [reviewUrl]);

  return (
    <section
      aria-label="Payment and Google Reviews QR codes"
      className="bg-muted/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <article
            data-reveal
            className="flex flex-col rounded-[2rem] border border-border/80 bg-card p-6 text-card-foreground shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-leaf/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-brand-navy">
              <QrCode aria-hidden="true" className="size-4" />
              Payment QR Code
            </span>
            <h2 className="mt-5 text-2xl font-bold tracking-tight text-brand-navy">Scan &amp; Pay</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
              Scan the QR code to make your payment easily.
            </p>
            <div className="mt-6 grid min-h-[19rem] flex-1 place-items-center rounded-[1.5rem] bg-brand-navy/5 p-4 sm:p-6">
              <div className="grid min-h-[17rem] w-full max-w-[320px] place-items-center rounded-[1.25rem] border border-border bg-white p-5 text-center shadow-sm">
                {paymentQrImage && !paymentQrError ? (
                  <img
                    key={paymentQrImage}
                    src={paymentQrImage}
                    alt="Original Hotel Nap N Go payment QR code"
                    onLoad={() => setPaymentQrReady(true)}
                    onError={() => {
                      setPaymentQrReady(false);
                      setPaymentQrError(true);
                    }}
                    loading="lazy"
                    className="max-h-64 max-w-full object-contain"
                  />
                ) : (
                  <div className="max-w-[260px] text-sm leading-6 text-muted-foreground">
                    <p className="font-semibold text-brand-navy">
                      {paymentQrError ? "Payment QR unavailable" : "Payment QR setup needed"}
                    </p>
                    <p className="mt-2">
                      Add the hotel&apos;s original PNG to public/hotel and configure
                      paymentQrImage in siteConfig.ts.
                    </p>
                  </div>
                )}
              </div>
            </div>
            {paymentQrImage && !paymentQrError && paymentQrReady && (
              <a
                href={paymentQrImage}
                download="hotel-payment-qr.png"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-brand-leaf px-6 text-sm font-bold text-brand-navy shadow-sm transition hover:-translate-y-0.5 hover:brightness-95 hover:shadow-md"
              >
                Download QR as PNG <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            )}
          </article>

          <article
            data-reveal
            className="flex flex-col rounded-[2rem] border border-border/80 bg-card p-6 text-card-foreground shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-leaf/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-brand-navy">
              <QrCode aria-hidden="true" className="size-4" />
              Google Reviews QR Code
            </span>
            <h2 className="mt-5 text-2xl font-bold tracking-tight text-brand-navy">
              Share Your Experience
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
              Scan the QR code to rate us and share your experience on Google.
            </p>
            <div className="mt-6 grid min-h-[19rem] flex-1 place-items-center rounded-[1.5rem] bg-brand-navy/5 p-4 sm:p-6">
              <div className="grid min-h-[17rem] w-full max-w-[320px] place-items-center rounded-[1.25rem] border border-border bg-white p-5 text-center shadow-sm">
                {reviewQrDataUrl ? (
                  <img
                    src={reviewQrDataUrl}
                    alt="Google Reviews QR code for Hotel Nap N Go"
                    width={256}
                    height={256}
                    className="size-56"
                  />
                ) : (
                  <p
                    role="status"
                    className="max-w-[260px] text-sm leading-6 text-muted-foreground"
                  >
                    {reviewQrError
                      ? "Google Reviews QR unavailable. Check the configured Google Review URL."
                      : reviewUrl
                        ? "Preparing the Google Reviews QR code."
                        : "Google Reviews QR setup needed. Add the hotel's verified Google Review URL to googleReviewUrl in siteConfig.ts."}
                  </p>
                )}
              </div>
            </div>
            {reviewQrDataUrl && (
              <a
                href={reviewQrDataUrl}
                download="hotel-google-reviews-qr.png"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-brand-leaf px-6 text-sm font-bold text-brand-navy shadow-sm transition hover:-translate-y-0.5 hover:brightness-95 hover:shadow-md"
              >
                Download QR as PNG <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const mapsUrl = getPublicWebUrl(siteConfig.googleMapsUrl);
  const contacts = [
    { label: "Help Line", phone: siteConfig.phoneNumbers.helpLine },
    { label: "Housekeeping", phone: siteConfig.phoneNumbers.housekeeping },
    { label: "Food Service", phone: siteConfig.phoneNumbers.foodService },
  ];

  return (
    <footer id="contact" className="scroll-mt-24 bg-brand-navy text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 pb-7 pt-14 sm:px-8 sm:pt-16">
        <div className="grid gap-10 border-b border-primary-foreground/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_0.9fr] lg:gap-16">
          <div>
            <a href="#home" aria-label="Hotel Nap N Go home" className="inline-flex">
              <img
                src={siteConfig.logoPath}
                alt="Hotel Nap N Go"
                width={240}
                height={80}
                loading="lazy"
                className="h-12 w-auto max-w-[215px] object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-7 text-primary-foreground/65">
              A comfortable place to relax in Seethammadhara, Visakhapatnam.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-brand-leaf">Explore</h2>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {navigation.slice(1).map((item) => (
                <a key={item.href} href={item.href} className="text-sm text-primary-foreground/70 transition hover:text-brand-leaf">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-brand-leaf">Visit or call</h2>
            <address className="mt-4 not-italic text-sm leading-6 text-primary-foreground/70">
              {siteConfig.address.map((line) => <span key={line} className="block">{line}</span>)}
            </address>
            <div className="mt-4 space-y-2">
              {contacts.map(({ label, phone }) => {
                const href = getPhoneHref(phone);
                return (
                  <p key={label} className="text-sm text-primary-foreground/70">
                    <span className="text-primary-foreground/50">{label}: </span>
                    {href ? <a href={href} className="transition hover:text-brand-leaf">Call {label}</a> : <span>Phone number not configured</span>}
                  </p>
                );
              })}
            </div>
            {mapsUrl && (
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-leaf hover:underline">
                Open in Google Maps <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-primary-foreground/50 sm:flex-row sm:items-center">
          <p>© 2026 Hotel Nap N Go. All Rights Reserved.</p>
          <a href="#home" className="inline-flex items-center gap-2 transition hover:text-brand-leaf">
            Back to top <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  useRevealAnimations();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <GuestAssistance />
        <AboutHotel />
        <HotelGallery />
        <LocationSection />
        <QRSection />
      </main>
      <Footer />
    </>
  );
}
