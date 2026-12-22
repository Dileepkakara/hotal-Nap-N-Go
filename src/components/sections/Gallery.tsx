import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { siteConfig } from "@/config/siteConfig";

export function Gallery() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const [galleryVisible, setGalleryVisible] = useState(false);
  const photos = siteConfig.hotelImages.filter(
    (photo) => photo.src !== "/hotel/bedroom-gray.png",
  );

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
