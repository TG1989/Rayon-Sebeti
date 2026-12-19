"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { BASKET_PRICES, type District } from "@/data/types";
import type { BasketView, DistrictStats, FeaturedSeller } from "@/lib/catalog";
import Image from "next/image";
import { heroImage, productImages } from "@/data/demoImages";
import { closestBaskets, kindName, type Comparison } from "@/lib/compare";
import { DemoPhoto } from "./DemoPhoto";
import { ProductIcon } from "./ProductIcon";
import { BasketHandle, Weave } from "./Weave";
import { SellerAvatar } from "./SellerAvatar";
import { SiteHeader } from "./SiteHeader";

type Sort = "popular" | "price-asc" | "price-desc";

type Props = {
  baskets: BasketView[];
  districts: District[];
  sellers: FeaturedSeller[];
  prices: number[];
  districtStats: Record<string, DistrictStats>;
  /** Səbətlərdən sonra göstərilən bölmələr (məs. "Necə işləyir") */
  children?: ReactNode;
};

const POPULAR_LIMIT = 6;
const PRODUCT_LIMIT = 8;

/** Axtarışda "Nərmin" sözünü "nermin" yazanda da tapmaq üçün hərfləri sadələşdirir. */
function fold(s: string) {
  return s
    .toLocaleLowerCase("az")
    .replace(/ə/g, "e")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g");
}

/** Cümlənin yalnız ilk hərfini kiçildir: "Astara", "Hirkan" kimi xüsusi adlar dəyişmir. */
function lowerFirst(s: string) {
  return s.charAt(0).toLocaleLowerCase("az") + s.slice(1);
}

function searchText(b: BasketView) {
  return fold(
    [b.name, b.summary, b.seller.name, b.villageName, b.districtName, ...b.products.map((p) => p.name)].join(" "),
  );
}

export function Marketplace({ baskets, districts, sellers, prices, districtStats, children }: Props) {
  const [district, setDistrict] = useState("astara");
  const [queryInput, setQueryInput] = useState("");
  const [query, setQuery] = useState("");
  const [price, setPrice] = useState<number | null>(null);
  const [sellerId, setSellerId] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("popular");
  const [showAll, setShowAll] = useState(false);
  const [openBasket, setOpenBasket] = useState<BasketView | null>(null);
  /** true: pəncərədə səbətin tərkibi yox, ən yaxın səbətlərlə müqayisə göstərilir */
  const [comparing, setComparing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeDistrict = districts.find((d) => d.slug === district);
  const stats = districtStats[district];
  const districtBaskets = useMemo(() => baskets.filter((b) => b.districtSlug === district), [baskets, district]);
  const byPopularity = useMemo(
    () => [...districtBaskets].sort((a, b) => b.orderCount - a.orderCount),
    [districtBaskets],
  );
  const featured = byPopularity[0];

  // Rayonun səbətlərindən seçilmiş məhsullar: hər məhsul adı bir dəfə, ən populyar səbətdən
  const products = useMemo(() => {
    const seen = new Set<string>();
    const list: { product: BasketView["products"][number]; basket: BasketView }[] = [];
    for (const basket of byPopularity) {
      for (const product of basket.products) {
        if (seen.has(product.name)) continue;
        seen.add(product.name);
        list.push({ product, basket });
      }
    }
    return list.slice(0, PRODUCT_LIMIT);
  }, [byPopularity]);

  const results = useMemo(() => {
    const q = fold(query.trim());
    const list = districtBaskets.filter(
      (b) =>
        (price === null || b.price === price) &&
        (sellerId === null || b.sellerId === sellerId) &&
        (q === "" || q.split(/\s+/).every((w) => searchText(b).includes(w))),
    );
    return list.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price || b.orderCount - a.orderCount;
      if (sort === "price-desc") return b.price - a.price || b.orderCount - a.orderCount;
      return b.orderCount - a.orderCount;
    });
  }, [districtBaskets, price, sellerId, query, sort]);

  const districtPrices = new Set<number>(districtBaskets.map((b) => b.price));
  const activeSeller = sellers.find((s) => s.id === sellerId);
  const districtSellers = sellers.filter((s) => s.districtSlug === district);
  const isFiltered = price !== null || sellerId !== null || query !== "";
  const visible = isFiltered || showAll ? results : results.slice(0, POPULAR_LIMIT);
  const activeDistricts = districts.filter((d) => d.isActive);
  const upcomingDistricts = districts.filter((d) => !d.isActive);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView();
  }

  function openDetails(b: BasketView) {
    setOpenBasket(b);
    setComparing(false);
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
    dialogRef.current?.querySelector("[data-scroll]")?.scrollTo(0, 0);
  }

  function resetFilters() {
    setPrice(null);
    setSellerId(null);
    setQuery("");
    setQueryInput("");
    setShowAll(false);
  }

  // Rayon dəyişəndə əvvəlki rayonun filtrləri (qiymət, satıcı, axtarış) sıfırlanır:
  // əks halda yeni rayonda boş və ya yanlış nəticə görünə bilər.
  function selectDistrict(slug: string) {
    setDistrict(slug);
    resetFilters();
  }

  return (
    <>
      <SiteHeader
        districts={districts}
        district={district}
        onDistrictChange={selectDistrict}
        queryInput={queryInput}
        onQueryInput={setQueryInput}
        onSearch={() => {
          setQuery(queryInput);
          scrollTo("sebetler");
        }}
      />

      <main>
        {/* ───────────── HERO ───────────── */}
        <section className="bg-cream">
          <div className="mx-auto grid max-w-[84rem] gap-12 px-5 pb-16 pt-12 sm:px-8 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
            <div>
              <p className="text-[0.95rem] font-semibold text-market">
                {activeDistrict?.name} rayonundan {stats?.sellerCount ?? 0} ailə təsərrüfatı, {stats?.basketCount ?? 0} səbət
              </p>
              <h1 className="mt-5 max-w-[14ch] text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-forest sm:text-6xl lg:text-[4.4rem]">
                Rayonların təbii nemətləri, birbaşa süfrənizdə.
              </h1>
              <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink/80 sm:text-xl">
                Sevdiyiniz rayonun yerli satıcılarından təbii məhsullar seçin və sifariş edin.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#sebetler"
                  className="inline-flex h-13 items-center rounded-xl bg-forest px-7 text-base font-bold text-warm transition-colors hover:bg-market"
                >
                  Səbətlərə bax
                </a>
                <a
                  href="#rayonlar"
                  className="inline-flex h-13 items-center rounded-xl border border-forest/25 bg-warm px-6 text-base font-bold text-forest transition-colors hover:border-forest"
                >
                  Rayonu dəyiş
                </a>
              </div>
              {stats?.minPrice != null && (
                <p className="mt-8 text-[0.95rem] text-ink/80">
                  Səbətlər{" "}
                  <strong className="font-bold text-ink">
                    {stats.minPrice === stats.maxPrice ? `${stats.minPrice} ₼` : `${stats.minPrice} ₼ – ${stats.maxPrice} ₼`}
                  </strong>{" "}
                  arası, {stats.villageCount} kənddən.
                </p>
              )}
            </div>

            {featured && <HeroTag basket={featured} onOpen={() => openDetails(featured)} />}
          </div>
          <Weave rows={3} />
        </section>

        {/* ───────────── RAYONLAR ───────────── */}
        <section id="rayonlar" aria-labelledby="rayonlar-basliq" className="bg-warm">
          <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 lg:py-24">
            <SectionHeading id="rayonlar-basliq">Hansı rayonun məhsullarını axtarırsınız?</SectionHeading>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {activeDistricts.map((d) => {
                const selected = d.slug === district;
                const s = districtStats[d.slug];
                return (
                  <li key={d.id}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        selectDistrict(d.slug);
                        scrollTo("sebetler");
                      }}
                      className={`flex h-full w-full flex-col rounded-2xl border p-6 text-left transition-colors sm:p-7 ${
                        selected
                          ? "border-forest bg-forest text-cream"
                          : "border-line bg-cream text-ink hover:border-forest/50"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-4">
                        <span className="flex items-center gap-4">
                          {d.symbol && (
                            <span
                              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ring-4 ${
                                selected ? "bg-cream ring-wicker" : "bg-sage ring-wicker/60"
                              }`}
                              aria-hidden="true"
                            >
                              <ProductIcon kind={d.symbol} size={46} />
                            </span>
                          )}
                          <span className={`text-3xl font-extrabold tracking-[-0.03em] ${selected ? "text-cream" : "text-forest"}`}>
                            {d.name}
                          </span>
                        </span>
                        <span
                          className={`mt-1 flex h-7 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-semibold ${
                            selected ? "bg-sage text-forest" : "border border-line bg-warm text-ink/80"
                          }`}
                        >
                          {selected && (
                            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                              <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                          {selected ? "Seçilib" : "Seç"}
                        </span>
                      </span>
                      {d.tagline && (
                        <span className={`mt-3 max-w-md leading-relaxed ${selected ? "text-cream/80" : "text-ink/80"}`}>
                          {d.tagline}
                        </span>
                      )}
                      <span className={`mt-6 text-sm font-semibold ${selected ? "text-cream" : "text-forest"}`}>
                        {s?.basketCount ?? 0} səbət, {s?.sellerCount ?? 0} satıcı, {s?.villageCount ?? 0} kənd
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {upcomingDistricts.length > 0 && (
              <p className="mt-6 leading-relaxed text-muted">
                <span className="font-semibold text-ink">Tezliklə qoşulacaq:</span>{" "}
                {upcomingDistricts.map((d) => d.name).join(", ")}.
              </p>
            )}
          </div>
        </section>

        {/* ───────────── SATICILARIN SƏBƏTLƏRİ ───────────── */}
        <section id="sebetler" aria-labelledby="sebetler-basliq" className="border-t border-line bg-warm">
          <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 lg:py-24">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionHeading id="sebetler-basliq">Satıcıların hazır səbətləri</SectionHeading>
                <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
                  {activeDistrict?.name}
                  {activeDistrict?.tagline ? `: ${lowerFirst(activeDistrict.tagline)}.` : ""}
                </p>
              </div>
              <label className="flex shrink-0 items-center gap-3 text-sm font-medium text-muted">
                Sıralama
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="h-11 cursor-pointer rounded-xl border border-line bg-warm px-3 font-semibold text-ink"
                >
                  <option value="popular">Ən populyar</option>
                  <option value="price-asc">Əvvəlcə ucuz</option>
                  <option value="price-desc">Əvvəlcə bahalı</option>
                </select>
              </label>
            </div>

            {/* filtrlər */}
            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Qiymətə görə süz">
                {[null, ...prices].map((p) => (
                  <Chip
                    key={p ?? "all"}
                    pressed={price === p}
                    disabled={p !== null && !districtPrices.has(p)}
                    onClick={() => setPrice(p)}
                  >
                    {p === null ? "Bütün qiymətlər" : `${p} ₼`}
                  </Chip>
                ))}
              </div>
              {districtSellers.length > 0 && (
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Satıcıya görə süz">
                  <Chip pressed={sellerId === null} onClick={() => setSellerId(null)}>
                    Bütün satıcılar
                  </Chip>
                  {districtSellers.map((s) => (
                    <Chip key={s.id} pressed={sellerId === s.id} onClick={() => setSellerId(s.id)}>
                      {s.name}
                    </Chip>
                  ))}
                </div>
              )}
              {query && (
                <div className="flex flex-wrap items-center gap-2">
                  <FilterChip
                    label={`Axtarış: “${query}”`}
                    onClear={() => {
                      setQuery("");
                      setQueryInput("");
                    }}
                  />
                </div>
              )}
            </div>

            <p className="mt-6 text-sm font-medium text-muted" aria-live="polite">
              {isFiltered
                ? `${results.length} səbət tapıldı${activeSeller ? `, satıcı: ${activeSeller.name}` : ""}`
                : visible.length < results.length
                  ? `${results.length} səbətdən ${visible.length} ən populyarı`
                  : `${results.length} səbət`}
            </p>

            {results.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-line bg-cream p-10 text-center">
                <p className="text-xl font-bold text-forest">Bu seçimə uyğun səbət yoxdur</p>
                <p className="mt-2 text-ink/80">Başqa məhsul adı yazın və ya filtrləri sıfırlayın.</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 h-12 rounded-xl bg-forest px-6 font-bold text-warm hover:bg-market"
                >
                  Filtrləri sıfırla
                </button>
              </div>
            ) : (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((b) => (
                  <li key={b.id}>
                    <BasketCard basket={b} onOpen={() => openDetails(b)} />
                  </li>
                ))}
              </ul>
            )}
            {visible.length < results.length && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="h-12 rounded-xl border border-forest px-7 font-bold text-forest transition-colors hover:bg-forest hover:text-warm"
                >
                  Bütün səbətləri göstər ({results.length})
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ───────────── MƏHSULLAR ───────────── */}
        <section id="mehsullar" aria-labelledby="mehsullar-basliq" className="bg-cream">
          <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 lg:py-24">
            <SectionHeading id="mehsullar-basliq">Rayonlardan seçilmiş məhsullar</SectionHeading>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink/80">
              Məhsullar ayrıca yox, satıcının səbətinin içində satılır. Qiymət həmin səbətin qiymətidir.
            </p>
            <ul className="mt-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
              {products.map(({ product, basket }) => (
                <li key={`${basket.id}-${product.name}`}>
                  <ProductCard product={product} basket={basket} onOpen={() => openDetails(basket)} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Weave rows={3} />
        {children}
      </main>

      {/* ───────────── SƏBƏTİN TƏRKİBİ (pəncərə) ───────────── */}
      <dialog
        ref={dialogRef}
        onClose={() => setOpenBasket(null)}
        aria-labelledby="sebet-basliq"
        className="basket-dialog m-auto w-[min(44rem,calc(100%-1.5rem))] max-h-[calc(100dvh-2rem)] overflow-hidden rounded-2xl bg-warm p-0 text-ink shadow-2xl"
      >
        {openBasket && (
          <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
            <div className="relative h-40 shrink-0 overflow-hidden bg-sage sm:h-52">
              <div key={openBasket.id} className="basket-settle absolute inset-0">
                <BasketPhoto basket={openBasket} sizes="(min-width: 768px) 44rem, 100vw" />
              </div>
              <PriceTag price={openBasket.price} large />
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-warm text-ink shadow"
                aria-label="Bağla"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <Weave rows={1} />
            <div data-scroll className="overflow-y-auto p-6 sm:p-8">
              {comparing ? (
                <CompareView
                  base={openBasket}
                  comparisons={closestBaskets(openBasket, baskets)}
                  onBack={() => setComparing(false)}
                  onOpen={openDetails}
                />
              ) : (
                <>
              <h3 id="sebet-basliq" className="text-2xl font-extrabold tracking-[-0.02em] text-forest">
                {openBasket.name}
              </h3>
              <div className="mt-3 flex items-center gap-3 text-muted">
                <SellerAvatar seller={openBasket.seller} size={36} />
                <span>
                  <span className="font-semibold text-ink">{openBasket.seller.name}</span>, {openBasket.villageName} kəndi,{" "}
                  {openBasket.districtName}
                </span>
              </div>
              <p className="mt-5 leading-relaxed text-ink/80">{openBasket.summary}</p>

              <h4 className="mt-7 font-bold text-ink">Səbətin tərkibi</h4>
              <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
                {openBasket.products.map((p, i) => (
                  <li key={i} className="flex items-center gap-4 px-4 py-3">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sage">
                      <DemoPhoto image={productImages[p.kind]} sizes="48px" label={false} decorative />
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold text-ink">{p.name}</span>
                      <span className="block text-sm text-muted">{p.description}</span>
                    </span>
                    <span className="shrink-0 text-sm font-bold text-forest">{p.quantity}</span>
                  </li>
                ))}
              </ul>

              {!openBasket.imageUrl && (
                <p className="mt-3 text-sm text-muted">Şəkillər nümunədir, satıcının real məhsulunu göstərmir.</p>
              )}

              <p className="mt-6 rounded-xl bg-sage p-4 text-sm leading-relaxed text-forest">
                Bu səbəti {openBasket.seller.name} özü hazırlayıb göndərir. Çatdırılma haqqı səbətin qiymətinə daxil
                deyil və sifarişdən əvvəl ayrıca göstərilir.
              </p>

                  <CompareButton
                    count={closestBaskets(openBasket, baskets).length}
                    onClick={() => {
                      setComparing(true);
                      dialogRef.current?.querySelector("[data-scroll]")?.scrollTo(0, 0);
                    }}
                  />
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="max-w-2xl text-[1.9rem] font-extrabold leading-tight tracking-[-0.03em] text-forest sm:text-[2.6rem]">
      {children}
    </h2>
  );
}

/**
 * Hero-nun sağ tərəfi: seçilmiş rayonun ən populyar səbəti, bazar etiketi kimi.
 * Etiketdə səbətin tərkibi və çəkisi yazılır: müştəri nə aldığını ilk baxışdan görür.
 */
function HeroTag({ basket: b, onOpen }: { basket: BasketView; onOpen: () => void }) {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sage">
        <DemoPhoto image={heroImage} sizes="(min-width: 640px) 34rem, 100vw" eager labelAtTop />
      </div>
      <div className="relative -mt-6 ml-4 mr-4 sm:-mt-12 rounded-xl border border-line bg-warm p-5 shadow-[0_20px_40px_-28px_rgb(24_61_50/0.55)] sm:ml-10 sm:mr-6 sm:p-6">
        {/* etiketin deşiyi */}
        <span className="absolute -top-2.5 right-8 h-5 w-5 rounded-full border border-line bg-cream" aria-hidden="true" />
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-market">Bu rayonda ən çox sifariş olunan</p>
            <p className="mt-1 text-xl font-extrabold tracking-[-0.02em] text-pretty text-forest">{b.name}</p>
          </div>
          <span className="shrink-0 text-3xl font-extrabold tracking-[-0.03em] text-forest">
            {b.price} <span className="text-[0.7em]">₼</span>
          </span>
        </div>
        <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1.5 text-[0.95rem] min-[420px]:grid-cols-2">
          {b.products.slice(0, 6).map((p, i) => (
            <li key={i} className="flex justify-between gap-3 border-b border-dashed border-line pb-1.5">
              <span className="truncate text-ink">{p.name}</span>
              <span className="shrink-0 font-semibold text-muted">{p.quantity}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between gap-4">
          <span className="flex min-w-0 items-center gap-2.5 text-sm text-muted">
            <SellerAvatar seller={b.seller} size={32} />
            <span className="truncate">
              <span className="font-semibold text-ink">{b.seller.name}</span>, {b.villageName}
            </span>
          </span>
          <button
            type="button"
            onClick={onOpen}
            className="h-11 shrink-0 rounded-xl bg-forest px-5 text-sm font-bold text-warm transition-colors hover:bg-market"
          >
            Səbətə bax
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Səbətin fotosu. Satıcının real fotosu (imageUrl) varsa o göstərilir.
 * Yoxdursa, səbətdəki məhsullardan birinin nümunə fotosu "Nümunə şəkil" yazısı ilə göstərilir.
 */
function BasketPhoto({ basket: b, sizes }: { basket: BasketView; sizes: string }) {
  if (b.imageUrl) {
    return <Image src={b.imageUrl} alt={`${b.name}, ${b.seller.name}`} fill sizes={sizes} className="object-cover" />;
  }
  // Eyni satıcının səbətləri eyni şəkillə görünməsin deyə məhsul qiymət pilləsinə görə seçilir
  const product = b.products[BASKET_PRICES.indexOf(b.price) % b.products.length];
  return <DemoPhoto image={productImages[product.kind]} sizes={sizes} />;
}

function Chip({
  pressed,
  disabled = false,
  onClick,
  children,
}: {
  pressed: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      className={`h-10 rounded-full px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
        pressed ? "bg-forest text-warm" : "border border-line bg-warm text-forest enabled:hover:border-forest"
      }`}
    >
      {children}
    </button>
  );
}

function PriceTag({ price, large = false }: { price: number; large?: boolean }) {
  return (
    <span
      className={`absolute right-3 top-3 inline-flex items-baseline gap-1 rounded-lg bg-forest font-extrabold text-warm ${
        large ? "px-4 py-2 text-xl" : "px-3 py-1.5 text-base"
      }`}
    >
      {price}
      <span className="text-[0.8em]">₼</span>
    </span>
  );
}

function FilterChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex h-10 items-center gap-1 rounded-full bg-sage pl-4 pr-1 text-sm font-semibold text-forest">
      {label}
      <button
        type="button"
        onClick={onClear}
        aria-label={`${label} filtrini sil`}
        className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-forest/10"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </span>
  );
}

function BasketCard({ basket: b, onOpen }: { basket: BasketView; onOpen: () => void }) {
  return (
    <div className="relative flex h-full flex-col pt-14">
      {/* səbətin qulpu: kartın arxasından çıxır */}
      <BasketHandle className="absolute left-[18%] top-1.5 h-28 w-[64%]" />
      <article className="relative flex flex-1 flex-col overflow-hidden rounded-2xl rounded-b-[2rem] border border-wicker-dark/30 bg-warm">
        <button
          type="button"
          onClick={onOpen}
          tabIndex={-1}
          aria-label={`${b.name}: tərkibinə bax`}
          className="relative block aspect-[4/3] bg-sage transition-transform active:scale-[0.985]"
        >
          <BasketPhoto basket={b} sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw" />
        </button>
        <Weave />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <SellerAvatar seller={b.seller} size={36} />
            <p className="text-sm leading-tight text-muted">
              <span className="block font-semibold text-ink">{b.seller.name}</span>
              {b.villageName} kəndi, {b.districtName}
            </p>
          </div>
          <h3 className="mt-4 text-xl font-extrabold leading-snug tracking-[-0.02em] text-pretty text-forest">{b.name}</h3>
          <p className="mt-2 line-clamp-2 leading-relaxed text-muted">{b.summary}</p>
          <p className="mt-3 text-sm text-ink">
            {b.products.length} məhsul, {b.orderCount} dəfə sifariş olunub
          </p>
          <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-5">
            <span className="text-2xl font-extrabold tracking-[-0.03em] text-forest">
              {b.price} <span className="text-[0.75em]">₼</span>
            </span>
            <button
              type="button"
              onClick={onOpen}
              className="h-11 rounded-xl bg-forest px-5 text-sm font-bold text-warm transition-colors hover:bg-market"
            >
              Səbətə bax
              <span className="sr-only">: {b.name}</span>
            </button>
          </div>
        </div>
        <Weave rows={1} />
      </article>
    </div>
  );
}

function CompareButton({ count, onClick }: { count: number; onClick: () => void }) {
  if (count === 0) {
    return (
      <p className="mt-6 rounded-xl border border-dashed border-line p-4 text-sm text-muted">
        Bu rayonda bu qiymətə başqa satıcının səbəti hələ yoxdur, ona görə müqayisə etmək mümkün deyil.
      </p>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-6 flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-forest px-6 font-bold text-warm transition-colors hover:bg-market"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M3 6h10M10 3l3 3-3 3M17 14H7M10 11l-3 3 3 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Müqayisə et: eyni qiymətli ən yaxın səbətlər
    </button>
  );
}

/** Seçilmiş səbəti eyni rayonda, eyni qiymətə olan ən yaxın səbətlərlə yan-yana qoyur. */
function CompareView({
  base,
  comparisons,
  onBack,
  onOpen,
}: {
  base: BasketView;
  comparisons: Comparison[];
  onBack: () => void;
  onOpen: (b: BasketView) => void;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="-ml-2 inline-flex h-11 items-center gap-2 rounded-lg px-2 text-sm font-bold text-forest hover:bg-cream"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {base.name} tərkibinə qayıt
      </button>
      <h3 id="sebet-basliq" className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-pretty text-forest">
        {base.seller.possessive} səbətinə ən yaxın səbətlər
      </h3>
      <p className="mt-2 leading-relaxed text-ink/80">
        {base.districtName} rayonunda, eyni qiymətə ({base.price} ₼) olan başqa satıcıların səbətləri. Tərkibcə ən çox
        oxşayan əvvəldədir.
      </p>

      <ol className="mt-6 space-y-6">
        {comparisons.map((c) => {
          const different = c.totalKinds - c.sharedCount;
          return (
            <li key={c.basket.id} className="overflow-hidden rounded-xl border border-line">
              <div className="flex items-center gap-3 bg-cream p-4">
                <SellerAvatar seller={c.basket.seller} size={40} />
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold text-forest">{c.basket.name}</p>
                  <p className="text-sm text-ink/80">
                    {c.sharedCount === 0
                      ? `Ortaq məhsul yoxdur, ${different} məhsul fərqlidir`
                      : `${c.sharedCount} ortaq məhsul, ${different} məhsul fərqlidir`}
                  </p>
                </div>
              </div>

              <ul className="space-y-1.5 px-4 pt-4 text-[0.95rem] leading-relaxed text-ink">
                {c.notes.map((n) => (
                  <li key={n} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" aria-hidden="true" />
                    {n}
                  </li>
                ))}
              </ul>

              <table className="mt-4 w-full text-sm">
                <caption className="sr-only">
                  {base.name} və {c.basket.name}: məhsullar və miqdarlar
                </caption>
                <thead>
                  <tr className="border-y border-line text-left text-muted">
                    <th scope="col" className="px-4 py-2 font-semibold">Məhsul</th>
                    <th scope="col" className="px-2 py-2 text-right font-semibold">{base.seller.name}</th>
                    <th scope="col" className="px-4 py-2 text-right font-semibold">{c.basket.seller.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.rows.map((r) => {
                    const same = r.base && r.other && r.base.quantity === r.other.quantity;
                    return (
                      <tr key={r.kind} className="border-b border-line last:border-b-0">
                        <th scope="row" className="px-4 py-2.5 text-left font-semibold text-ink">
                          {kindName(r.kind).charAt(0).toLocaleUpperCase("az") + kindName(r.kind).slice(1)}
                        </th>
                        <td className={`px-2 py-2.5 text-right ${r.base ? "text-ink" : "text-muted"}`}>
                          {r.base ? (r.base.quantity ?? r.base.names.join(", ")) : "yoxdur"}
                        </td>
                        <td
                          className={`px-4 py-2.5 text-right ${
                            !r.other ? "text-muted" : same ? "text-ink" : "font-bold text-forest"
                          }`}
                        >
                          {r.other ? (r.other.quantity ?? r.other.names.join(", ")) : "yoxdur"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <div className="border-t border-line p-4">
                <button
                  type="button"
                  onClick={() => onOpen(c.basket)}
                  className="h-11 w-full rounded-xl border border-forest/30 px-4 text-sm font-bold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-warm"
                >
                  {c.basket.name} tərkibinə bax
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function ProductCard({
  product: p,
  basket: b,
  onOpen,
}: {
  product: BasketView["products"][number];
  basket: BasketView;
  onOpen: () => void;
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-warm p-4 ring-1 ring-line">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sage">
        <DemoPhoto image={productImages[p.kind]} sizes="(min-width: 1024px) 19rem, (min-width: 480px) 50vw, 100vw" />
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug text-ink">{p.name}</h3>
      <p className="mt-1 text-sm text-muted">
        {p.quantity}, {lowerFirst(p.description)}
      </p>
      <p className="mt-3 text-sm text-ink/80">
        {b.seller.name}, {b.villageName} kəndi, {b.districtName}
      </p>
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <span className="text-sm leading-tight text-muted">
          <span className="block">{b.seller.possessive} səbətində</span>
          <span className="text-lg font-extrabold text-forest">{b.price} ₼</span>
        </span>
        <button
          type="button"
          onClick={onOpen}
          className="h-11 rounded-xl border border-forest/30 px-4 text-sm font-bold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-warm"
        >
          Səbətə bax
          <span className="sr-only">: {b.name}</span>
        </button>
      </div>
    </article>
  );
}
