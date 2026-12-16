import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Headphones,
  MapPin,
  Menu,
  Navigation,
  Phone,
  QrCode,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { getPhoneHref, siteConfig } from "@/config/siteConfig";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hotel Nap N Go | A Comfortable Stay in Visakhapatnam" },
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
  { label: "Contact", href: "#contact" },
];

function PhoneAction({
  phone,
  label,
  light = false,
}: {
  phone: string;
  label: string;
  light?: boolean;
}) {
  const href = getPhoneHref(phone);
  const className = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition duration-200 ${
    light
      ? "bg-brand-leaf text-brand-navy hover:brightness-95"
      : "bg-brand-leaf text-brand-navy hover:-translate-y-0.5 hover:brightness-95"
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
        <Phone aria-hidden="true" className="size-4" />
        {label}
      </button>
    );
  }

  return (
    <a className={className} href={href}>
      <Phone aria-hidden="true" className="size-4" />
      {label}
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-primary-foreground/10 bg-brand-navy text-primary-foreground shadow-sm">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <a href="#home" className="shrink-0" aria-label="Hotel Nap N Go home">
          <img
            src={siteConfig.logoPath}
            alt="Hotel Nap N Go"
            width={240}
            height={80}
            className="h-10 w-auto max-w-[190px] object-contain sm:h-12 sm:max-w-[220px]"
          />
        </a>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-medium text-primary-foreground/75 transition-colors hover:text-brand-leaf"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 xl:block">
          <PhoneAction phone={siteConfig.phoneNumbers.helpLine} label="Call now" light />
        </div>

        <div className="flex items-center gap-3 xl:hidden">
          <PhoneAction phone={siteConfig.phoneNumbers.helpLine} label="Call" light />
          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-primary-foreground/20 text-primary-foreground transition hover:bg-primary-foreground/10"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-primary-foreground/10 bg-brand-navy px-5 py-3 xl:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center justify-between rounded-xl px-3 text-sm font-medium text-primary-foreground/85 transition hover:bg-primary-foreground/10 hover:text-brand-leaf"
              >
                {item.label}
                <ArrowUpRight aria-hidden="true" className="size-4 opacity-60" />
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[min(760px,calc(100svh-76px))] items-center overflow-hidden bg-brand-navy text-primary-foreground"
    >
      <img
        src={siteConfig.hotelImages[3]?.src ?? ""}
        alt="A guest room at Hotel Nap N Go with a bed and sitting area"
        width={1024}
        height={768}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-navy/95 via-brand-navy/75 to-brand-navy/25" />

      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="max-w-[660px]">
          <p className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-brand-leaf sm:text-sm">
            <MapPin aria-hidden="true" className="size-4" />
            Seethammadhara · Visakhapatnam
          </p>
          <h1 className="max-w-[620px] text-5xl font-bold leading-[1.05] tracking-[-0.045em] text-primary-foreground sm:text-6xl lg:text-7xl">
            Your comfort, your place to relax.
          </h1>
          <p className="mt-6 max-w-[520px] text-base leading-7 text-primary-foreground/80 sm:text-lg sm:leading-8">
            Welcome to Hotel Nap N Go, a comfortable stay in Seethammadhara, Visakhapatnam.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#about"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-leaf px-6 text-sm font-bold text-brand-navy transition hover:-translate-y-0.5 hover:brightness-95"
            >
              Explore rooms <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href="#assistance"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary-foreground/35 px-6 text-sm font-bold text-primary-foreground transition hover:border-brand-leaf hover:text-brand-leaf"
            >
              Contact hotel <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>

        <a
          href="#about"
          className="mt-20 hidden items-center gap-3 text-xs font-medium uppercase tracking-[0.17em] text-primary-foreground/70 transition hover:text-brand-leaf sm:inline-flex"
        >
          Discover Nap N Go <ChevronDown aria-hidden="true" className="size-4" />
        </a>
      </div>

      <div className="absolute bottom-8 right-5 hidden max-w-48 rounded-2xl border border-primary-foreground/20 bg-brand-navy/60 px-4 py-3 backdrop-blur-sm sm:right-8 md:block">
        <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-brand-leaf">A stay in</p>
        <p className="mt-1 text-sm font-semibold text-primary-foreground">Visakhapatnam</p>
      </div>
    </section>
  );
}

function AboutHotel() {
  const roomPhoto = siteConfig.hotelImages[0];

  return (
    <section id="about" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.92fr] lg:gap-20">
        <div className="relative">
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

        <div className="pt-3 lg:pt-0">
          <p className="section-kicker">A little room to unwind</p>
          <h2 className="section-heading mt-4 max-w-xl">Welcome to Nap N Go</h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">
            Discover a comfortable and convenient place to relax during your stay in Visakhapatnam.
            Hotel Nap N Go welcomes you to Seethammadhara.
          </p>

          <div className="mt-9 grid max-w-md grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-card px-5 py-5">
              <BedDouble aria-hidden="true" className="size-5 text-brand-navy" />
              <p className="mt-4 text-3xl font-bold tracking-tight text-foreground">01</p>
              <p className="mt-1 text-sm text-muted-foreground">Bedroom</p>
            </div>
            <div className="rounded-2xl border border-border bg-card px-5 py-5">
              <BedDouble aria-hidden="true" className="size-5 text-brand-navy" />
              <p className="mt-4 text-3xl font-bold tracking-tight text-foreground">01</p>
              <p className="mt-1 text-sm text-muted-foreground">Bed</p>
            </div>
          </div>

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
          <div className="max-w-2xl">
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
          onScroll={(event) => {
            const width = event.currentTarget.clientWidth;
            if (width > 0) setActivePhoto(Math.round(event.currentTarget.scrollLeft / width));
          }}
          aria-label="Hotel photo gallery"
        >
          {photos.map((photo, index) => (
            <figure key={photo.src} className="min-w-full snap-center px-0.5">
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
              src={photos[lightboxIndex].src}
              alt={photos[lightboxIndex].alt}
              width={1024}
              height={768}
              className="mx-auto max-h-[78svh] w-auto max-w-full rounded-2xl object-contain"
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
      title: "Hotel Help Line",
      description: "Contact our team for general assistance and enquiries.",
      label: "Call Help Line",
      phone: siteConfig.phoneNumbers.helpLine,
      Icon: Headphones,
    },
    {
      title: "Housekeeping",
      description: "Need room cleaning or housekeeping assistance? Contact our team.",
      label: "Call Housekeeping",
      phone: siteConfig.phoneNumbers.housekeeping,
      Icon: Sparkles,
    },
    {
      title: "Food & Room Service",
      description: "Contact us for food and room service assistance.",
      label: "Call Food Service",
      phone: siteConfig.phoneNumbers.foodService,
      Icon: UtensilsCrossed,
    },
  ];

  return (
    <section id="assistance" className="scroll-mt-24 bg-brand-navy py-20 text-primary-foreground sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-kicker section-kicker-light">Here when you need us</p>
          <h2 className="section-heading mt-4 text-primary-foreground">How can we help you?</h2>
          <p className="mt-4 text-base leading-7 text-primary-foreground/70">
            Need assistance during your stay? Our team is just one call away.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {services.map(({ title, description, label, phone, Icon }, index) => (
            <article
              key={title}
              className="rounded-[1.75rem] border border-primary-foreground/10 bg-card p-6 text-card-foreground transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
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
              <div className="mt-6">
                <PhoneAction phone={phone} label={label} />
              </div>
              {!getPhoneHref(phone) && (
                <p className="mt-3 text-xs text-muted-foreground">Setup needed: add a verified number to enable calls.</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  const addressText = siteConfig.address.join(", ");
  const mapSearch = encodeURIComponent(`${siteConfig.hotelName}, ${addressText}`);
  const embedUrl = `https://www.google.com/maps?q=${mapSearch}&output=embed`;

  return (
    <section id="location" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <div>
          <p className="section-kicker">Easy to find</p>
          <h2 className="section-heading mt-4">Find us in Visakhapatnam</h2>
          <p className="mt-5 text-base leading-7 text-muted-foreground">
            Hotel Nap N Go is located in Seethammadhara.
          </p>
          <div className="mt-7 flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-leaf/20 text-brand-navy">
              <MapPin aria-hidden="true" className="size-5" />
            </span>
            <address className="not-italic text-sm leading-7 text-foreground">
              {siteConfig.address.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
          </div>
          <div className="mt-8">
            {siteConfig.googleMapsUrl ? (
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-navy px-6 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-brand-navy/90"
              >
                Get directions <Navigation aria-hidden="true" className="size-4" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Setup needed: add the verified Google Maps link."
                className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-full bg-brand-navy px-6 text-sm font-bold text-primary-foreground opacity-60"
              >
                Get directions <Navigation aria-hidden="true" className="size-4" />
              </button>
            )}
          </div>
          {!siteConfig.googleMapsUrl && (
            <p className="mt-3 text-xs text-muted-foreground">Setup needed: add the verified Google Maps link to enable directions.</p>
          )}
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-border bg-muted shadow-lg">
          <iframe
            title="Map preview for Hotel Nap N Go in Seethammadhara, Visakhapatnam"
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
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [qrError, setQrError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!siteConfig.productionUrl.trim()) return;

    void import("qrcode")
      .then(({ toDataURL }) =>
        toDataURL(siteConfig.productionUrl, {
          width: 512,
          margin: 2,
          color: { dark: "#071A35", light: "#FFFFFF" },
        }),
      )
      .then((dataUrl) => {
        if (!cancelled) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setQrError(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="bg-muted/55 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-[2rem] bg-brand-navy text-primary-foreground shadow-xl lg:grid-cols-[1fr_0.72fr]">
          <div className="px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-leaf text-brand-navy">
              <QrCode aria-hidden="true" className="size-6" />
            </span>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-brand-leaf">A little more convenient</p>
            <h2 className="mt-3 max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Scan. Connect. Relax.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-primary-foreground/75 sm:text-base">
              Scan the QR code to access Hotel Nap N Go guest services and contact information.
            </p>
            {!siteConfig.productionUrl && (
              <p className="mt-6 max-w-lg rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-3 text-sm leading-6 text-primary-foreground/75">
                Setup needed: add the public website address to generate the guest QR code.
              </p>
            )}
            {qrError && (
              <p role="status" className="mt-6 text-sm text-brand-leaf">
                The QR preview could not be created. Please check the configured website address.
              </p>
            )}
            {qrDataUrl && (
              <a
                href={qrDataUrl}
                download="hotel-nap-n-go-guest-services.png"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-leaf px-6 text-sm font-bold text-brand-navy transition hover:-translate-y-0.5 hover:brightness-95"
              >
                Download QR code (PNG) <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            )}
          </div>
          <div className="flex items-center justify-center bg-primary-foreground/5 p-7 sm:p-10">
            <div className="flex min-h-[260px] w-full max-w-[320px] flex-col items-center justify-center rounded-[1.75rem] bg-card p-6 text-center text-card-foreground shadow-lg">
              {qrDataUrl ? (
                <img src={qrDataUrl} alt="QR code for the Hotel Nap N Go website" width={220} height={220} className="size-52 rounded-lg" />
              ) : (
                <div className="grid size-52 place-items-center rounded-2xl border-2 border-dashed border-border bg-muted text-muted-foreground">
                  <QrCode aria-hidden="true" className="size-16 opacity-50" />
                </div>
              )}
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.15em]">Hotel Nap N Go</p>
              <p className="mt-1 text-xs text-muted-foreground">Guest information</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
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
            {siteConfig.googleMapsUrl && (
              <a href={siteConfig.googleMapsUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-leaf hover:underline">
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
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutHotel />
        <HotelGallery />
        <GuestAssistance />
        <LocationSection />
        <QRSection />
      </main>
      <Footer />
    </>
  );
}
