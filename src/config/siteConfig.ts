export const siteConfig = {
  hotelName: "Hotel Nap N Go",
  address: [
    "Gurudwara Junction, Seetamma Peta,",
    "Visakhapatnam, Andhra Pradesh – 530001.",
  ],
  phoneNumbers: {
    helpLine: "+918523095454",
    housekeeping: "+918523095454",
    foodService: "+918523095454",
  },
  googleMapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Hotel+Nap+N+Go%2C+Gurudwara+Junction%2C+Seetamma+Peta%2C+Visakhapatnam%2C+Andhra+Pradesh+530001",
  productionUrl: "",
  // Set this to the hotel's verified Google Review URL.
  googleReviewUrl: "",
  // Set this to the public path of the hotel's original PNG under public/.
  paymentQrImage: "",
  bookingUrl: "",
  logoPath: "/hotel-nap-n-go-logo.png",
  hotelImages: [
    {
      src: "/hotel/bedroom-main.png",
      title: "Bedroom",
      alt: "A neatly made double bed with a wooden headboard at Hotel Nap N Go",
    },
    {
      src: "/hotel/hotel-signage.png",
      title: "Hotel entrance",
      alt: "Hotel Nap N Go signage on the hotel exterior",
    },
    {
      src: "/hotel/bedroom-gray.png",
      title: "Guest bedroom",
      alt: "A guest bedroom with a gray bed and softly lit curtains",
    },
    {
      src: "/hotel/room-with-sofa.png",
      title: "Bedroom with sitting area",
      alt: "A Hotel Nap N Go room with a bed, sofa, and sitting area",
    },
    {
      src: "/hotel/room-with-tv.png",
      title: "Guest room",
      alt: "A Hotel Nap N Go guest room with a bed and wall-mounted television",
    },
    {
      src: "/hotel/bathroom.png",
      title: "Bathroom",
      alt: "A clean hotel bathroom with a shower and toilet",
    },
    {
      src: "/hotel/reception.png",
      title: "Reception",
      alt: "Hotel Nap N Go reception desk and waiting area",
    },
    {
      src: "/hotel/lobby-lounge.png",
      title: "Lobby lounge",
      alt: "Guest seating area in the Hotel Nap N Go lobby",
    },
  ],
} as const;

export function getPhoneHref(phone: string): string | undefined {
  const normalized = phone.trim().replace(/[\s().-]/g, "");
  return /^\+?\d{7,15}$/.test(normalized) ? `tel:${normalized}` : undefined;
}

export function getPublicWebUrl(value: string): string | undefined {
  try {
    const url = new URL(value.trim());
    const hostname = url.hostname.replace(/\.$/, "").toLowerCase();
    const isLocalHost =
      hostname === "localhost" ||
      hostname.endsWith(".localhost") ||
      hostname.startsWith("127.") ||
      hostname === "0.0.0.0" ||
      hostname === "::1" ||
      hostname === "[::1]";
    if (!["http:", "https:"].includes(url.protocol) || isLocalHost) return undefined;
    return url.toString();
  } catch {
    return undefined;
  }
}

export function getGoogleReviewUrl(value: string): string | undefined {
  const publicUrl = getPublicWebUrl(value);
  if (!publicUrl) return undefined;

  const hostname = new URL(publicUrl).hostname.replace(/\.$/, "").toLowerCase();
  const isGoogleHost =
    hostname === "google.com" ||
    hostname.endsWith(".google.com") ||
    hostname === "g.page" ||
    hostname.endsWith(".g.page") ||
    hostname === "goo.gl" ||
    hostname.endsWith(".goo.gl");

  return isGoogleHost ? publicUrl : undefined;
}