import { ArrowDown, QrCode } from "lucide-react";
import { useEffect, useState } from "react";

import { getGoogleReviewUrl, siteConfig } from "@/config/siteConfig";

export function QRSection() {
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
