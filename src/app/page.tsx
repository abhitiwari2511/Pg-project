import { MARQUEE_ITEMS } from "@/data/pg-data";
import { CloudEntranceHero } from "@/components/hero/cloud-entrance-hero";
import { MarqueeStrip } from "@/components/motion/motion-primitives";
import { PropertyShowcase } from "@/components/sections/property-showcase";
import { CoreBenefits } from "@/components/sections/core-benefits";
import { AmenitiesGrid } from "@/components/sections/amenities-grid";
import { RentEstimator } from "@/components/sections/rent-estimator";
import { LoyaltyBanner } from "@/components/sections/loyalty-banner";
import { LocationsSection } from "@/components/sections/locations-section";
import { FaqSection } from "@/components/sections/faq-section";

export default function HomePage() {
  return (
    <main>
      <CloudEntranceHero />
      <MarqueeStrip items={MARQUEE_ITEMS} />
      <PropertyShowcase />
      <CoreBenefits />
      <AmenitiesGrid />
      <RentEstimator />
      <LoyaltyBanner />
      <LocationsSection />
      <FaqSection />
    </main>
  );
}
