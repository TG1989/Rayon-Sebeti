// Bu fayl məlumatların "formasını" təsvir edir.
// Gələcəkdə verilənlər bazasında (Supabase) eyni adlı cədvəllər olacaq:
// districts, villages, sellers, baskets, basket_products, products.

/** Səbətlərin sabit qiymətləri (AZN). Başqa qiymət olmur. */
export const BASKET_PRICES = [80, 150, 200, 300] as const;
export type BasketPrice = (typeof BASKET_PRICES)[number];

export type District = {
  id: string;
  slug: string;
  name: string;
  /** Rayon hələ açılmayıbsa false: "Tezliklə" kimi göstərilir. */
  isActive: boolean;
  tagline?: string;
  /** Rayonun simvolu kimi göstərilən məhsul (məs. Astara üçün mandarin) */
  symbol?: ProductKind;
};

export type Village = {
  id: string;
  districtId: string;
  name: string;
};

export type Seller = {
  id: string;
  slug: string;
  /** Satıcının adı, məs. "Nərmin" */
  name: string;
  /** Səbət adlarında işlənən yiyəlik forma, məs. "Nərminin" */
  possessive: string;
  districtId: string;
  villageId: string;
  bio: string;
  /** Satıcının əsas ixtisası, kartda qısa göstərilir */
  specialty: string;
  photoUrl?: string;
  sinceYear: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
};

export type ProductKind =
  | "honey"
  | "butter"
  | "meat"
  | "herbs"
  | "chickpeas"
  | "mandarin"
  | "orange"
  | "walnut"
  | "tea"
  | "jam"
  | "feijoa"
  | "eggs"
  | "rice"
  | "fish"
  | "cheese"
  | "lemon"
  | "hazelnut"
  | "chestnut"
  | "persimmon";

export type BasketProduct = {
  kind: ProductKind;
  name: string;
  quantity: string;
  description: string;
};

export type Basket = {
  id: string;
  slug: string;
  sellerId: string;
  name: string;
  price: BasketPrice;
  summary: string;
  imageUrl?: string;
  products: BasketProduct[];
  /** Neçə dəfə sifariş olunub: "populyarlıq" üçün */
  orderCount: number;
  isActive: boolean;
};
