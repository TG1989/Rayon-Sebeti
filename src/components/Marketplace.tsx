"use client";

import { useMemo, useRef, useState } from "react";
import type { District } from "@/data/types";
import type { BasketView, DistrictStats, FeaturedSeller } from "@/lib/catalog";
import { BasketVisual } from "./BasketVisual";
import { ProductIcon } from "./ProductIcon";
import { SellerAvatar } from "./SellerAvatar";

type Sort = "popular" | "price-asc" | "price-desc";

type Props = {
  baskets: BasketView[];
  districts: District[];
  sellers: FeaturedSeller[];
  prices: number[];
  districtStats: Record<string, DistrictStats>;
};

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

function searchText(b: BasketView) {
  return fold(
    [b.name, b.summary, b.seller.name, b.villageName, b.districtName, ...b.products.map((p) => p.name)].join(" "),
  );
}

/**
 * Hero-dakı nümunə: seçilmiş rayonda ən çox satıcının səbət təklif etdiyi qiymət
 * və həmin qiymətə hər satıcıdan bir səbət (ən çox 3). Rayonda eyni qiymətə iki satıcı
 * yoxdursa, hər satıcının ən populyar səbəti göstərilir.
 */
function heroBaskets(districtBaskets: BasketView[], prices: number[]) {
  const onePerSeller = (list: BasketView[]) => {
    const seen = new Set<string>();
    return [...list]
      .sort((a, b) => b.orderCount - a.orderCount)
      .filter((b) => !seen.has(b.sellerId) && seen.add(b.sellerId))
      .slice(0, 3);
  };
  let best: BasketView[] = [];
  for (const price of prices) {
    const group = onePerSeller(districtBaskets.filter((b) => b.price === price));
    if (group.length > best.length) best = group;
  }
  if (best.length >= 2) return { samePrice: true, items: best };
  return { samePrice: false, items: onePerSeller(districtBaskets) };
}

export function Marketplace({ baskets, districts, sellers, prices, districtStats }: Props) {
  const [district, setDistrict] = useState("astara");
  const [queryInput, setQueryInput] = useState("");
  const [query, setQuery] = useState("");
  const [price, setPrice] = useState<number | null>(null);
  const [sellerId, setSellerId] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("popular");
  const [showAll, setShowAll] = useState(false);
  const [openBasket, setOpenBasket] = useState<BasketView | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeDistrict = districts.find((d) => d.slug === district);
  const stats = districtStats[district];
  const districtBaskets = useMemo(() => baskets.filter((b) => b.districtSlug === district), [baskets, district]);
  const hero = useMemo(() => heroBaskets(districtBaskets, prices), [districtBaskets, prices]);

  // Qiymət kateqoriyaları seçilmiş rayona görə hesablanır
  const categories = useMemo(
    () =>
      prices.map((price) => {
        const items = districtBaskets.filter((b) => b.price === price);
        const counts = items.map((b) => b.products.length);
        return {
          price,
          basketCount: items.length,
          sellerCount: new Set(items.map((b) => b.sellerId)).size,
          minProducts: counts.length ? Math.min(...counts) : 0,
          maxProducts: counts.length ? Math.max(...counts) : 0,
        };
      }),
    [districtBaskets, prices],
  );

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

  const activeSeller = sellers.find((s) => s.id === sellerId);
  const districtSellers = sellers.filter((s) => s.districtSlug === district);
  const isFiltered = price !== null || sellerId !== null || query !== "";
  const POPULAR_LIMIT = 6;
  const visible = isFiltered || showAll ? results : results.slice(0, POPULAR_LIMIT);

  function goToBaskets() {
    document.getElementById("sebetler")?.scrollIntoView();
  }

  function openDetails(b: BasketView) {
    setOpenBasket(b);
    dialogRef.current?.showModal();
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
      {/* ───────────── HERO ───────────── */}
      <section className="relative overflow-hidden bg-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pb-24 lg:pt-20">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-forest ring-1 ring-line">
              <span className="h-2 w-2 rounded-full bg-leaf" aria-hidden="true" />
              {activeDistrict?.name} rayonundan {stats?.sellerCount ?? 0} ailə təsərrüfatı
            </p>
            <h1 className="font-display text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.02em] text-forest sm:text-5xl lg:text-[3.6rem]">
              Rayonların təbii nemətləri bir səbətdə!
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Hər səbəti konkret bir kənd ailəsi yığır. Eyni qiymətə olan səbətləri müqayisə edin və kimin bağından
              almaq istədiyinizi özünüz seçin.
            </p>

            <form
              role="search"
              className="mt-9 flex flex-col gap-2 rounded-3xl bg-white p-2 shadow-[0_18px_40px_-24px_rgb(30_74_52/0.45)] ring-1 ring-line sm:flex-row sm:items-center sm:rounded-full"
              onSubmit={(e) => {
                e.preventDefault();
                setQuery(queryInput);
                goToBaskets();
              }}
            >
              <label className="flex items-center gap-2 rounded-full px-4 py-2 sm:border-r sm:border-line">
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="shrink-0 text-leaf">
                  <path d="M9 16s5.5-5 5.5-9A5.5 5.5 0 0 0 3.5 7c0 4 5.5 9 5.5 9z" fill="none" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="9" cy="7" r="1.8" fill="currentColor" />
                </svg>
                <span className="sr-only">Rayon</span>
                <select
                  value={district}
                  onChange={(e) => selectDistrict(e.target.value)}
                  className="cursor-pointer bg-transparent py-1 pr-1 font-semibold text-forest outline-none"
                >
                  {districts.map((d) => (
                    <option key={d.id} value={d.slug} disabled={!d.isActive}>
                      {d.name}
                      {d.isActive ? "" : " (tezliklə)"}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-1 items-center gap-2 px-4 py-2">
                <span className="sr-only">Axtarış</span>
                <input
                  type="search"
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  placeholder="Bal, mandarin, satıcının adı…"
                  className="w-full bg-transparent py-1 text-ink outline-none placeholder:text-ink-soft/60"
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-forest px-7 py-3 font-semibold text-cream transition-colors hover:bg-forest-deep"
              >
                Axtar
              </button>
            </form>

            <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-4 text-sm text-ink-soft">
              <div>
                <dt>Səbətlər</dt>
                <dd className="font-display text-2xl font-semibold text-forest">{stats?.basketCount ?? 0}</dd>
              </div>
              <div>
                <dt>Kəndlər</dt>
                <dd className="font-display text-2xl font-semibold text-forest">{stats?.villageCount ?? 0}</dd>
              </div>
              <div>
                <dt>Qiymətlər</dt>
                <dd className="font-display text-2xl font-semibold text-forest">
                  {stats?.minPrice == null
                    ? "—"
                    : stats.minPrice === stats.maxPrice
                      ? `${stats.minPrice} ₼`
                      : `${stats.minPrice}–${stats.maxPrice} ₼`}
                </dd>
              </div>
            </dl>
          </div>

          {/* Eyni qiymət, fərqli satıcı: əsas ideyanın canlı nümunəsi */}
          <div className="relative">
            <p className="mb-4 text-sm font-medium text-ink-soft lg:text-right">
              {hero.samePrice
                ? `Eyni qiymət, ${hero.items.length} fərqli satıcı`
                : `${activeDistrict?.name}: ən populyar səbətlər`}
            </p>
            <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-3">
              {hero.items.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => openDetails(b)}
                  className="deal-card group relative flex flex-col overflow-hidden rounded-[1.4rem] bg-white text-left ring-1 ring-line transition-transform hover:-translate-y-1"
                  style={{
                    animationDelay: `${150 + i * 120}ms`,
                    transform: `rotate(${[-2.5, 0, 2.5][i]}deg)`,
                  }}
                >
                  <div className="relative aspect-[4/3.4]">
                    <BasketVisual basket={b} />
                    <PriceTag price={b.price} />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
                    <span className="text-sm font-semibold leading-snug text-ink sm:text-base">{b.name}</span>
                    <span className="mt-auto flex items-center gap-2 text-xs text-ink-soft sm:text-sm">
                      <SellerAvatar seller={b.seller} size={28} />
                      {b.villageName}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── RAYONLAR ───────────── */}
      <section aria-labelledby="rayonlar-basliq" className="border-y border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:gap-8">
          <h2 id="rayonlar-basliq" className="shrink-0 font-semibold text-ink">
            Rayonu seçin
          </h2>
          <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
            {districts.map((d) => (
              <li key={d.id} className="shrink-0">
                {d.isActive ? (
                  <button
                    type="button"
                    onClick={() => {
                      selectDistrict(d.slug);
                      goToBaskets();
                    }}
                    aria-pressed={district === d.slug}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      district === d.slug ? "bg-forest text-cream" : "bg-sprout text-forest hover:bg-forest hover:text-cream"
                    }`}
                  >
                    {d.name}
                    <span className="ml-1.5 font-normal opacity-75">
                      {baskets.filter((b) => b.districtSlug === d.slug).length} səbət
                    </span>
                  </button>
                ) : (
                  <span className="inline-block rounded-full border border-dashed border-line px-4 py-2 text-sm text-ink-soft">
                    {d.name} <span className="opacity-70">tezliklə</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── QİYMƏT KATEQORİYALARI ───────────── */}
      <section id="qiymetler" aria-labelledby="qiymetler-basliq" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <h2 id="qiymetler-basliq" className="font-display text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
              Dörd sabit qiymət
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Qiyməti seçin, həmin qiymətə olan bütün satıcıların səbətlərini yan-yana görün. Fərq qiymətdə yox,
              səbətin içindədir.
            </p>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <li key={c.price}>
                <button
                  type="button"
                  disabled={c.basketCount === 0}
                  onClick={() => {
                    setPrice(c.price);
                    setSellerId(null);
                    goToBaskets();
                  }}
                  className="group flex h-full w-full flex-col rounded-[1.75rem] border border-line bg-cream-soft p-6 text-left transition-colors enabled:hover:border-forest enabled:hover:bg-forest disabled:cursor-not-allowed disabled:opacity-55"
                >
                  <span className="font-display text-[3.4rem] font-semibold leading-none tracking-[-0.04em] text-forest transition-colors group-hover:text-cream">
                    {c.price}
                    <span className="ml-1 text-[0.5em] text-mandarin">₼</span>
                  </span>
                  {/* səbətin "dolğunluğu": qiymət artdıqca daha çox məhsul */}
                  <span className="mt-6 flex gap-1" aria-hidden="true">
                    {Array.from({ length: 6 }).map((_, j) => (
                      <span
                        key={j}
                        className={`h-2 flex-1 rounded-full ${
                          j < c.maxProducts ? "bg-mandarin" : "bg-line group-hover:bg-white/20"
                        }`}
                      />
                    ))}
                  </span>
                  <span className="mt-3 text-sm text-ink-soft transition-colors group-hover:text-cream/80">
                    {c.basketCount === 0
                      ? "Bu rayonda hələ yoxdur"
                      : `${c.minProducts === c.maxProducts ? c.minProducts : `${c.minProducts}–${c.maxProducts}`} növ məhsul`}
                  </span>
                  <span className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-4 transition-colors group-hover:border-white/20">
                    <span className="text-sm font-medium text-ink transition-colors group-hover:text-cream">
                      {c.basketCount === 0 ? "Tezliklə" : `${c.basketCount} səbət, ${c.sellerCount} satıcı`}
                    </span>
                    {c.basketCount > 0 && (
                      <span className="text-sm font-semibold text-leaf transition-colors group-hover:text-mandarin">
                        Müqayisə et
                      </span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── SATICILAR ───────────── */}
      <section id="saticilar" aria-labelledby="saticilar-basliq" className="bg-sprout/60">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 id="saticilar-basliq" className="font-display text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
                Səbəti kim yığır
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                {activeDistrict?.name} rayonunun satıcıları. Hər birini tanıyırıq: kəndini, təsərrüfatını, nə becərdiyini.
                Səbətin üzərində həmişə onun adı olur.
              </p>
            </div>
          </div>

          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {districtSellers.map((s) => (
              <li key={s.id} className="flex flex-col rounded-[1.75rem] bg-white p-6 ring-1 ring-line">
                <div className="flex items-center gap-4">
                  <SellerAvatar seller={s} size={56} />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-forest">{s.name}</h3>
                    <p className="text-sm text-ink-soft">
                      {s.villageName} kəndi, {s.districtName}
                    </p>
                  </div>
                </div>
                <p className="mt-5 font-medium text-ink">{s.specialty}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{s.bio}</p>
                <div className="mt-auto pt-6">
                  <div className="flex items-center gap-4 text-sm text-ink-soft">
                    <span className="inline-flex items-center gap-1 font-semibold text-ink">
                      <Star /> {s.rating.toFixed(1).replace(".", ",")}
                      <span className="font-normal text-ink-soft">({s.reviewCount} rəy)</span>
                    </span>
                    <span>{s.sinceYear}-dən</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSellerId(s.id);
                      setPrice(null);
                      goToBaskets();
                    }}
                    className="mt-5 w-full rounded-full border border-forest px-4 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
                  >
                    {s.possessive} səbətləri ({s.basketCount})
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── SƏBƏTLƏR ───────────── */}
      <section id="sebetler" aria-labelledby="sebetler-basliq" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="sebetler-basliq" className="font-display text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
                {isFiltered ? "Seçdiyiniz səbətlər" : "Ən çox sifariş olunan səbətlər"}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                {activeDistrict?.name}: {activeDistrict?.tagline?.toLocaleLowerCase("az")}.
              </p>
            </div>
            <label className="flex items-center gap-3 text-sm text-ink-soft">
              Sıralama
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="cursor-pointer rounded-full border border-line bg-white px-4 py-2.5 font-medium text-ink"
              >
                <option value="popular">Ən populyar</option>
                <option value="price-asc">Əvvəlcə ucuz</option>
                <option value="price-desc">Əvvəlcə bahalı</option>
              </select>
            </label>
          </div>

          {/* filtrlər */}
          <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Qiymətə görə süz">
            {[null, ...prices].map((p) => (
              <button
                key={p ?? "all"}
                type="button"
                aria-pressed={price === p}
                onClick={() => setPrice(p)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  price === p ? "bg-forest text-cream" : "bg-cream text-forest hover:bg-sprout"
                }`}
              >
                {p === null ? "Bütün qiymətlər" : `${p} ₼`}
              </button>
            ))}
            {activeSeller && (
              <FilterChip label={`Satıcı: ${activeSeller.name}`} onClear={() => setSellerId(null)} />
            )}
            {query && <FilterChip label={`“${query}”`} onClear={() => { setQuery(""); setQueryInput(""); }} />}
          </div>

          <p className="mt-6 text-sm text-ink-soft" aria-live="polite">
            {isFiltered
              ? `${results.length} səbət tapıldı`
              : visible.length < results.length
                ? `${results.length} səbətdən ${visible.length} ən populyarı`
                : `${results.length} səbət`}
          </p>

          {results.length === 0 ? (
            <div className="mt-6 rounded-[1.75rem] border border-dashed border-line bg-cream-soft p-10 text-center">
              <p className="font-display text-xl font-semibold text-forest">Bu seçimə uyğun səbət yoxdur</p>
              <p className="mt-2 text-ink-soft">Başqa məhsul adı yazın və ya filtrləri sıfırlayın.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full bg-forest px-6 py-3 font-semibold text-cream hover:bg-forest-deep"
              >
                Filtrləri sıfırla
              </button>
            </div>
          ) : (
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                className="rounded-full border border-forest px-7 py-3 font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                Bütün səbətləri göstər ({results.length})
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ───────────── SƏBƏTİN TƏRKİBİ (pəncərə) ───────────── */}
      <dialog
        ref={dialogRef}
        onClose={() => setOpenBasket(null)}
        aria-labelledby="sebet-basliq"
        className="m-auto w-[min(44rem,calc(100%-1.5rem))] max-h-[calc(100dvh-2rem)] overflow-hidden rounded-[1.75rem] bg-white p-0 text-ink shadow-2xl"
      >
        {openBasket && (
          <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
            <div className="relative h-36 shrink-0 bg-cream sm:h-44">
              <BasketVisual basket={openBasket} contain />
              <PriceTag price={openBasket.price} large />
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow"
                aria-label="Bağla"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="overflow-y-auto p-6 sm:p-8">
              <h3 id="sebet-basliq" className="font-display text-2xl font-semibold tracking-tight text-forest">
                {openBasket.name}
              </h3>
              <div className="mt-3 flex items-center gap-3 text-ink-soft">
                <SellerAvatar seller={openBasket.seller} size={36} />
                <span>
                  <span className="font-semibold text-ink">{openBasket.seller.name}</span>, {openBasket.villageName} kəndi,{" "}
                  {openBasket.districtName}
                </span>
              </div>
              <p className="mt-5 leading-relaxed text-ink-soft">{openBasket.summary}</p>

              <h4 className="mt-7 font-semibold text-ink">Səbətin tərkibi</h4>
              <ul className="mt-3 divide-y divide-line rounded-2xl border border-line">
                {openBasket.products.map((p, i) => (
                  <li key={i} className="flex items-center gap-4 px-4 py-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cream">
                      <ProductIcon kind={p.kind} size={36} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium text-ink">{p.name}</span>
                      <span className="block text-sm text-ink-soft">{p.description}</span>
                    </span>
                    <span className="shrink-0 font-display text-sm font-semibold text-forest">{p.quantity}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 rounded-2xl bg-sprout/70 p-4 text-sm leading-relaxed text-forest">
                Bu səbəti {openBasket.seller.name} özü hazırlayıb göndərir. Çatdırılma haqqı səbətin qiymətinə daxil
                deyil və sifarişdən əvvəl ayrıca göstərilir.
              </p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function PriceTag({ price, large = false }: { price: number; large?: boolean }) {
  return (
    <span
      className={`absolute right-3 top-3 inline-flex items-baseline gap-0.5 rounded-full bg-mandarin font-display font-semibold text-white shadow-sm ${
        large ? "px-4 py-2 text-xl" : "px-3 py-1.5 text-base"
      }`}
    >
      {price}
      <span className="text-[0.75em]">₼</span>
    </span>
  );
}

function Star() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="text-mandarin">
      <path d="M7 1l1.8 3.8 4.2.5-3.1 2.9.8 4.1L7 10.3 3.3 12.3l.8-4.1L1 5.3l4.2-.5z" fill="currentColor" />
    </svg>
  );
}

function FilterChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-mandarin/15 py-1 pl-4 pr-1 text-sm font-semibold text-mandarin-deep">
      {label}
      <button
        type="button"
        onClick={onClear}
        aria-label={`${label} filtrini sil`}
        className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-mandarin/20"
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
    <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line">
      <div className="relative aspect-[4/3]">
        <BasketVisual basket={b} />
        <PriceTag price={b.price} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <SellerAvatar seller={b.seller} size={36} />
          <p className="text-sm leading-tight text-ink-soft">
            <span className="block font-semibold text-ink">{b.seller.name}</span>
            {b.villageName} kəndi, {b.districtName}
          </p>
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight text-forest">{b.name}</h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {b.products.map((p, i) => (
            <li key={i} className="rounded-full bg-cream px-3 py-1 text-sm text-ink">
              {p.name}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="text-sm text-ink-soft">{b.orderCount} dəfə sifariş olunub</span>
          <button
            type="button"
            onClick={onOpen}
            className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
          >
            Tərkibinə bax
            <span className="sr-only">: {b.name}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
