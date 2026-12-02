import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AdoptSection } from "@/components/sections/adopt";
import { FactsSection } from "@/components/sections/facts";
import { FaqSection } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { PetMarquee } from "@/components/sections/pet-marquee";
import { ServicesSection } from "@/components/sections/services";
import { ShopSection } from "@/components/sections/shop";

export default function Home() {
  return (
    <CartProvider>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Lewati ke konten
      </a>
      <SiteHeader />
      <main id="konten">
        <Hero />
        <PetMarquee />
        <AdoptSection />
        <ServicesSection />
        <ShopSection />
        <FactsSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </CartProvider>
  );
}
