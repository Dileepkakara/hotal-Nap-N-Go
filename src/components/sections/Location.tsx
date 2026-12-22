import { MapPin, PhoneCall } from "lucide-react";

import { getPhoneHref, getPublicWebUrl, siteConfig } from "@/config/siteConfig";

export function Location() {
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
            Seethammadhara, Gurudwara Junction to Sathyam Junction Highway, Visakhapatnam.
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
            title="Map preview for Hotel Nap N Go at Seethammadhara, Gurudwara Junction, Visakhapatnam"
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
