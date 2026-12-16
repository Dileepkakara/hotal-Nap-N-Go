import bedroomDetail from "@/assets/hotel/bedroom-detail.png.asset.json";
import bedroomMain from "@/assets/hotel/bedroom-main.png.asset.json";
import hotelLogo from "@/assets/hotel/hotel-nap-n-go-logo.png.asset.json";
import hotelSignage from "@/assets/hotel/hotel-signage.png.asset.json";
import roomInterior from "@/assets/hotel/room-interior.png.asset.json";

export const siteConfig = {
  hotelName: "Hotel Nap N Go",
  address: [
    "50-48-13, P&T Colony,",
    "Seethammadhara,",
    "Visakhapatnam, Andhra Pradesh, India.",
  ],
  phoneNumbers: {
    helpLine: "",
    housekeeping: "",
    foodService: "",
  },
  googleMapsUrl: "",
  productionUrl: "",
  logoPath: hotelLogo.url,
  hotelImages: [
    {
      src: bedroomMain.url,
      title: "Bedroom",
      alt: "A neatly made bed in a Hotel Nap N Go bedroom",
    },
    {
      src: bedroomDetail.url,
      title: "Room details",
      alt: "A bed and room interior at Hotel Nap N Go",
    },
    {
      src: hotelSignage.url,
      title: "Hotel entrance",
      alt: "Hotel Nap N Go signage at the entrance",
    },
    {
      src: roomInterior.url,
      title: "Room interior",
      alt: "A Hotel Nap N Go guest room with a bed and sitting area",
    },
  ],
} as const;

export function getPhoneHref(phone: string): string | undefined {
  const normalized = phone.trim().replace(/[\s().-]/g, "");
  return normalized ? `tel:${normalized}` : undefined;
}