import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Gallery } from "@/components/sections/Gallery";
import { GuestAssistance } from "@/components/sections/GuestAssistance";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { QRSection } from "@/components/sections/QRSection";
import { useRevealAnimations } from "@/hooks/useRevealAnimations";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hotel Nap N Go | Seethammadhara, Visakhapatnam" },
      {
        name: "description",
        content:
          "A comfortable place to relax in Seethammadhara, Visakhapatnam. Explore Hotel Nap N Go, guest services, location, and real room photos.",
      },
      { property: "og:title", content: "Hotel Nap N Go | Visakhapatnam" },
      {
        property: "og:description",
        content: "Your comfort, your place to relax in Seethammadhara, Visakhapatnam.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useRevealAnimations();

  return (
    <>
      <Header />
      <main>
        <GuestAssistance />
        <Hero />
        <About />
        <Gallery />
        <Location />
        <QRSection />
      </main>
      <Footer />
    </>
  );
}
