import { ArrowUpRight } from "lucide-react";

import { navigation } from "@/config/navigation";
import { getPhoneHref, getPublicWebUrl, siteConfig } from "@/config/siteConfig";

export function Footer() {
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
