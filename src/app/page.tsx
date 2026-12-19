import { HowItWorks, SiteFooter } from "@/components/InfoSections";
import { Marketplace } from "@/components/Marketplace";
import { getBasketViews, getDistrictStats, getDistricts, getFeaturedSellers, getPrices } from "@/lib/catalog";

// Ana səhifə: müştərinin ilk gördüyü səhifə.
// Başlıq (rayon seçimi və axtarış) Marketplace-in içindədir, çünki onun vəziyyətini dəyişir.
export default function HomePage() {
  return (
    <>
      <Marketplace
        baskets={getBasketViews()}
        districts={getDistricts()}
        sellers={getFeaturedSellers()}
        prices={getPrices()}
        districtStats={getDistrictStats()}
      >
        <HowItWorks />
      </Marketplace>
      <SiteFooter />
    </>
  );
}
