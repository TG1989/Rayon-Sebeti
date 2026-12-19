// Məlumatları oxumaq üçün köməkçi funksiyalar.
// Səhifələr məlumatı birbaşa fayldan yox, bu funksiyalardan alır.
// Verilənlər bazasına keçəndə yalnız bu fayl dəyişəcək, səhifələr eyni qalacaq.

import { baskets, districts, sellers, villages } from "@/data/catalog";
import { BASKET_PRICES, type Basket, type Seller } from "@/data/types";

export type BasketView = Basket & {
  seller: Seller;
  villageName: string;
  districtName: string;
  districtSlug: string;
};

export type FeaturedSeller = ReturnType<typeof getFeaturedSellers>[number];

/** Seçilmiş rayon üzrə rəqəmlər (hero bölməsi üçün). */
export type DistrictStats = {
  sellerCount: number;
  basketCount: number;
  villageCount: number;
  minPrice: number | null;
  maxPrice: number | null;
};

const villageById = new Map(villages.map((v) => [v.id, v]));
const districtById = new Map(districts.map((d) => [d.id, d]));
const sellerById = new Map(sellers.map((s) => [s.id, s]));
const activeBaskets = baskets.filter((b) => b.isActive);

// Hər səbət id, slug və ad ilə tək olmalıdır: eyni adlı iki səbət müştərini çaşdırar.
for (const key of ["id", "slug", "name"] as const) {
  const seen = new Set<string>();
  for (const b of baskets) {
    if (seen.has(b[key])) throw new Error(`Təkrarlanan səbət ${key}: "${b[key]}"`);
    seen.add(b[key]);
  }
}

function villageName(id: string) {
  return villageById.get(id)?.name ?? "";
}

function districtOf(seller: Seller) {
  return districtById.get(seller.districtId)!;
}

export function getDistricts() {
  return districts;
}

export function getBasketViews(): BasketView[] {
  return activeBaskets.map((b) => {
    const seller = sellerById.get(b.sellerId)!;
    const district = districtOf(seller);
    return {
      ...b,
      seller,
      villageName: villageName(seller.villageId),
      districtName: district.name,
      districtSlug: district.slug,
    };
  });
}

export function getFeaturedSellers() {
  return sellers
    .filter((s) => s.isFeatured)
    .map((s) => {
      const district = districtOf(s);
      return {
        ...s,
        villageName: villageName(s.villageId),
        districtName: district.name,
        districtSlug: district.slug,
        basketCount: activeBaskets.filter((b) => b.sellerId === s.id).length,
      };
    });
}

/** Səbətlərin sabit qiymətləri (80, 150, 200, 300). */
export function getPrices(): number[] {
  return [...BASKET_PRICES];
}

/** Hər aktiv rayon üçün (slug → rəqəmlər): satıcı, səbət, kənd sayı və qiymət aralığı. */
export function getDistrictStats(): Record<string, DistrictStats> {
  const result: Record<string, DistrictStats> = {};
  for (const d of districts.filter((d) => d.isActive)) {
    const districtSellers = sellers.filter((s) => s.districtId === d.id);
    const sellerIds = new Set(districtSellers.map((s) => s.id));
    const prices = activeBaskets.filter((b) => sellerIds.has(b.sellerId)).map((b) => b.price);
    result[d.slug] = {
      sellerCount: districtSellers.length,
      basketCount: prices.length,
      villageCount: villages.filter((v) => v.districtId === d.id).length,
      minPrice: prices.length ? Math.min(...prices) : null,
      maxPrice: prices.length ? Math.max(...prices) : null,
    };
  }
  return result;
}
