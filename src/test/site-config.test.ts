import { describe, expect, it } from "vitest";

import {
  getGoogleReviewUrl,
  getPhoneHref,
  getPublicWebUrl,
  siteConfig,
} from "@/config/siteConfig";

describe("getPhoneHref", () => {
  it("normalizes a configured international number", () => {
    expect(getPhoneHref("+91 98765-43210")).toBe("tel:+919876543210");
  });

  it("does not enable calls for placeholders or malformed numbers", () => {
    expect(getPhoneHref("+91XXXXXXXXXX")).toBeUndefined();
    expect(getPhoneHref("12345")).toBeUndefined();
  });

  it("uses the configured direct-dial number for every guest service", () => {
    const hrefs = Object.values(siteConfig.phoneNumbers).map(getPhoneHref);
    expect(hrefs).toEqual([
      "tel:+918523095454",
      "tel:+918523095454",
      "tel:+918523095454",
    ]);
  });
});

describe("getPublicWebUrl", () => {
  it("allows a configured public website URL", () => {
    expect(getPublicWebUrl("https://hotel.example/")).toBe("https://hotel.example/");
  });

  it("rejects localhost and malformed URLs", () => {
    expect(getPublicWebUrl("http://localhost:5173")).toBeUndefined();
    expect(getPublicWebUrl("not-a-url")).toBeUndefined();
  });
});

describe("getGoogleReviewUrl", () => {
  it("allows Google review link domains", () => {
    expect(getGoogleReviewUrl("https://g.page/r/example/review")).toBe(
      "https://g.page/r/example/review",
    );
    expect(getGoogleReviewUrl("https://maps.app.goo.gl/example")).toBe(
      "https://maps.app.goo.gl/example",
    );
  });

  it("rejects non-Google and local URLs", () => {
    expect(getGoogleReviewUrl("https://hotel.example/reviews")).toBeUndefined();
    expect(getGoogleReviewUrl("http://localhost:5173")).toBeUndefined();
  });
});

describe("location configuration", () => {
  it("uses the requested directions destination and direct-dial phone number", () => {
    expect(siteConfig.address).toEqual([
      "Gurudwara Junction, Seetamma Peta,",
      "Visakhapatnam, Andhra Pradesh – 530001.",
    ]);
    expect(getPublicWebUrl(siteConfig.googleMapsUrl)).toBe(
      "https://www.google.com/maps/dir/?api=1&destination=Hotel+Nap+N+Go%2C+Gurudwara+Junction%2C+Seetamma+Peta%2C+Visakhapatnam%2C+Andhra+Pradesh+530001",
    );
    expect(getPhoneHref(siteConfig.phoneNumbers.helpLine)).toBe("tel:+918523095454");
  });
});
