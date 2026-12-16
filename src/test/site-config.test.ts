import { describe, expect, it } from "vitest";

import { getPhoneHref, getPublicWebUrl } from "@/config/siteConfig";

describe("getPhoneHref", () => {
  it("normalizes a configured international number", () => {
    expect(getPhoneHref("+91 98765-43210")).toBe("tel:+919876543210");
  });

  it("does not enable calls for placeholders or malformed numbers", () => {
    expect(getPhoneHref("+91XXXXXXXXXX")).toBeUndefined();
    expect(getPhoneHref("12345")).toBeUndefined();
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
