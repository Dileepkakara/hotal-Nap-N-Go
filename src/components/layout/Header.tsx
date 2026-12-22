import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navigation } from "@/config/navigation";
import { getPublicWebUrl, siteConfig } from "@/config/siteConfig";

export function Header() {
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
