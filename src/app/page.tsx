import { HowItWorks, SiteFooter, Trust } from "@/components/InfoSections";
import { Marketplace } from "@/components/Marketplace";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getBasketViews,
  getDistricts,
  getFeaturedSellers,
  getPriceCategories,
  getStats,
} from "@/lib/catalog";

// Ana səhifə: müştərinin ilk gördüyü səhifə.
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Marketplace
          baskets={getBasketViews()}
          districts={getDistricts()}
          sellers={getFeaturedSellers()}
          priceCategories={getPriceCategories()}
          stats={getStats()}
        />
        <HowItWorks />
        <Trust />
      </main>
      <SiteFooter />
    </>
  );
}
