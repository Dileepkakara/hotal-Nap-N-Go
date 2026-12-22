import { Headphones, PhoneCall, Sparkles, UserRound, UtensilsCrossed } from "lucide-react";

import { getPhoneHref, siteConfig } from "@/config/siteConfig";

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

export function GuestAssistance() {
  const services = [
    {
      title: "Front Office / Reception – Help Line",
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
      title: "Room Service",
      description: "Contact us for food and room service assistance.",
      label: "DIAL NOW",
      phone: siteConfig.phoneNumbers.foodService,
      Icon: UtensilsCrossed,
    },
    {
      title: "Manager",
      description: "Contact the hotel manager for assistance.",
      label: "DIAL NOW",
      phone: siteConfig.phoneNumbers.manager,
      Icon: UserRound,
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
