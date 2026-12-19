import { Logo } from "./Logo";

const links = [
  { href: "#qiymetler", label: "Qiymətlər" },
  { href: "#sebetler", label: "Səbətlər" },
  { href: "#saticilar", label: "Satıcılar" },
  { href: "#nece-isleyir", label: "Necə işləyir" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#" aria-label="Rayon Səbəti, ana səhifə" className="shrink-0">
          <Logo />
        </a>

        <nav aria-label="Əsas menyu" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[0.95rem] font-medium text-ink-soft">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-forest">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#elaqe"
            className="hidden rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep sm:inline-block"
          >
            Bizə yazın
          </a>

          <details className="group relative md:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-line bg-white [&::-webkit-details-marker]:hidden"
              aria-label="Menyunu aç"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </summary>
            <ul className="absolute right-0 mt-2 w-52 rounded-2xl border border-line bg-white p-2 shadow-lg">
              {[...links, { href: "#elaqe", label: "Bizə yazın" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="block rounded-xl px-4 py-2.5 font-medium hover:bg-cream">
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
