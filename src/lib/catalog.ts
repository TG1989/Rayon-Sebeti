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

const villageById = new Map(villages.map((v) => [v.id, v]));
const districtById = new Map(districts.map((d) => [d.id, d]));
const sellerById = new Map(sellers.map((s) => [s.id, s]));

export function villageName(id: string) {
  return villageById.get(id)?.name ?? "";
}

export function districtOf(seller: Seller) {
  return districtById.get(seller.districtId)!;
}

export function getDistricts() {
  return districts;
}

export function getBasketViews(): BasketView[] {
  return baskets
    .filter((b) => b.isActive)
    .map((b) => {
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
    .map((s) => ({
      ...s,
      villageName: villageName(s.villageId),
      districtName: districtOf(s).name,
      districtSlug: districtOf(s).slug,
      basketCount: baskets.filter((b) => b.sellerId === s.id && b.isActive).length,
    }));
}

export function getPriceCategories() {
  const all = getBasketViews();
  return BASKET_PRICES.map((price) => {
    const items = all.filter((b) => b.price === price);
    const counts = items.map((b) => b.products.length);
    return {
      price,
      basketCount: items.length,
      sellerCount: new Set(items.map((b) => b.sellerId)).size,
      minProducts: counts.length ? Math.min(...counts) : 0,
      maxProducts: counts.length ? Math.max(...counts) : 0,
    };
  });
}

export function getStats() {
  const active = districts.filter((d) => d.isActive);
  return {
    activeDistricts: active.map((d) => d.name),
    sellerCount: sellers.length,
    basketCount: baskets.filter((b) => b.isActive).length,
    villageCount: villages.filter((v) => active.some((d) => d.id === v.districtId)).length,
  };
}

/** "80 ₼" formatında qiymət */
export function formatPrice(price: number) {
  return `${price} ₼`;
}
