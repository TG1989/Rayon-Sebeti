import type { District } from "@/data/types";
import { Logo } from "./Logo";

const links = [
  { href: "#rayonlar", label: "Rayonlar" },
  { href: "#sebetler", label: "Səbətlər" },
  { href: "#mehsullar", label: "Məhsullar" },
  { href: "#nece-isleyir", label: "Necə işləyir" },
];

type Props = {
  districts: District[];
  district: string;
  onDistrictChange: (slug: string) => void;
  queryInput: string;
  onQueryInput: (value: string) => void;
  onSearch: () => void;
  /** Səbətdəki məhsul sayı. Onlayn sifariş hələ yoxdur, ona görə hazırda həmişə 0 ötürülür. */
  cartCount?: number;
};

/**
 * Saytın başlığı: loqo, rayon seçimi, axtarış, səbət göstəricisi və menyu.
 * Rayon və axtarış vəziyyəti Marketplace-dədir, başlıq yalnız onu göstərir və dəyişir.
 */
export function SiteHeader({
  districts,
  district,
  onDistrictChange,
  queryInput,
  onQueryInput,
  onSearch,
  cartCount = 0,
}: Props) {
  const finder = (
    <form
      role="search"
      className="flex h-12 min-w-0 flex-1 items-center rounded-xl border border-line bg-warm focus-within:border-forest"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <label className="flex h-full shrink-0 items-center gap-1.5 border-r border-line pl-3 pr-1">
        <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true" className="shrink-0 text-forest">
          <path d="M9 16s5.5-5 5.5-9A5.5 5.5 0 0 0 3.5 7c0 4 5.5 9 5.5 9z" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="9" cy="7" r="1.8" fill="currentColor" />
        </svg>
        <span className="sr-only">Rayon</span>
        <select
          value={district}
          onChange={(e) => onDistrictChange(e.target.value)}
          className="h-full max-w-[7.5rem] cursor-pointer bg-transparent pr-1 text-[0.95rem] font-semibold text-forest outline-none"
        >
          {districts.map((d) => (
            <option key={d.id} value={d.slug} disabled={!d.isActive}>
              {d.name}
              {d.isActive ? "" : " (tezliklə)"}
            </option>
          ))}
        </select>
      </label>
      <label className="flex h-full min-w-0 flex-1 items-center">
        <span className="sr-only">Məhsul və ya satıcı axtar</span>
        <input
          type="search"
          value={queryInput}
          onChange={(e) => onQueryInput(e.target.value)}
          placeholder="Məhsul və ya satıcı"
          className="h-full w-full min-w-0 bg-transparent px-3 text-[0.95rem] text-ink outline-none placeholder:text-muted"
        />
      </label>
      <button
        type="submit"
        className="mr-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest text-warm transition-colors hover:bg-market"
      >
        <span className="sr-only">Axtar</span>
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12.2 12.2 16 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </form>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-warm/95 backdrop-blur">
      <div className="mx-auto flex max-w-[84rem] flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3 sm:px-8 lg:flex-nowrap">
        <a href="#" aria-label="Rayon Səbəti, ana səhifə" className="shrink-0">
          <Logo />
        </a>

        {/* Mobil və planşetdə axtarış ikinci sətirdə, böyük ekranda loqonun yanında */}
        <div className="order-last flex w-full lg:order-none lg:w-auto lg:max-w-xl lg:flex-1">{finder}</div>

        <nav aria-label="Əsas menyu" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-7 text-[0.95rem] font-medium text-ink">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-market">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-0">
          <CartIndicator count={cartCount} />

          <details className="group relative xl:hidden">
            <summary
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-line text-forest [&::-webkit-details-marker]:hidden"
              aria-label="Menyunu aç"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </summary>
            <ul className="absolute right-0 z-50 mt-2 w-56 rounded-xl border border-line bg-warm p-2 shadow-lg">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")}
                    className="block rounded-lg px-4 py-3 font-medium text-ink hover:bg-cream"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </header>
  );
}

/**
 * Səbət göstəricisi. Hazırda yalnız sayı göstərir (onlayn sifariş tezliklə).
 * Səbət funksiyası hazır olanda real sayı "count" ilə ötürmək və bunu link/düyməyə çevirmək kifayətdir.
 */
function CartIndicator({ count }: { count: number }) {
  const label = count === 0 ? "Səbətiniz boşdur. Onlayn sifariş tezliklə." : `Səbətinizdə ${count} məhsul var.`;
  return (
    <span
      className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-line text-forest"
      title={count === 0 ? "Onlayn sifariş tezliklə" : undefined}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 9h18l-1.6 9.6A2 2 0 0 1 17.4 20H6.6a2 2 0 0 1-2-1.4z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M8 9l3-5M16 9l-3-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      <span
        aria-hidden="true"
        className={`absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-bold ${
          count === 0 ? "bg-sage text-forest" : "bg-forest text-warm"
        }`}
      >
        {count}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
