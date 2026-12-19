import { Logo } from "./Logo";

const steps = [
  {
    title: "Rayonu və qiyməti seçin",
    text: "80, 150, 200 və ya 300 manatlıq səbətlərdən birini seçin. Həmin qiymətə olan bütün səbətlər yan-yana çıxır.",
  },
  {
    title: "Satıcını seçin",
    text: "Səbətlərin tərkibini müqayisə edin: kimdə bal çoxdur, kimdə sitrus. Hər səbətin üzərində satıcının adı və kəndi yazılıb.",
  },
  {
    title: "Satıcı səbəti yığır",
    text: "Sifarişi alan satıcı məhsulu öz təsərrüfatından yığıb qablaşdırır. Fərqli satıcılardan aldığınız səbətlər ayrı-ayrı hazırlanır.",
  },
  {
    title: "Kuryer qapınıza gətirir",
    text: "Çatdırılmanı Rayon Səbəti təşkil edir. Üç satıcıdan sifariş versəniz, üç ayrı bağlama gələ bilər.",
  },
];

export function HowItWorks() {
  return (
    <section id="nece-isleyir" aria-labelledby="nece-basliq" className="bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="nece-basliq" className="max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Sifariş necə işləyir
        </h2>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t border-cream/25 pt-6">
              <span className="font-display text-5xl font-semibold leading-none text-mandarin">{i + 1}</span>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-cream/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const promises = [
  {
    title: "Satıcını tanıyırsınız",
    text: "Hər satıcı ilə şəxsən görüşür, təsərrüfatına baş çəkirik. Səbətdə kimin məhsulu olduğunu həmişə bilirsiniz.",
    icon: (
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9a7 7 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    ),
  },
  {
    title: "Çatdırılma haqqı əvvəlcədən görünür",
    text: "Çatdırılma pulsuz deyil və gizlədilmir. Hər satıcının bağlaması üçün haqq ödənişdən əvvəl ayrıca yazılır.",
    icon: (
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    ),
  },
  {
    title: "Ödəniş platforma üzərindən",
    text: "Pulu satıcıya birbaşa göndərmirsiniz. Ödəniş Rayon Səbəti vasitəsilə qəbul olunur və sifariş təhvil verilənə qədər izlənir.",
    icon: (
      <path d="M3 6h18v12H3zM3 10h18M7 15h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Problem olsa, biz həll edirik",
    text: "Məhsul təsvirə uyğun gəlməsə, 24 saat ərzində bizə yazın. Şikayətə baxıb dəyişdirmə və ya geri ödəniş təşkil edirik.",
    icon: (
      <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

export function Trust() {
  return (
    <section aria-labelledby="etibar-basliq" className="bg-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.6fr] lg:py-28">
        <div>
          <h2 id="etibar-basliq" className="font-display text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
            Niyə Rayon Səbətinə etibar etmək olar
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Biz anbar deyilik. Səbəti satıcı özü yığır, biz isə satıcını yoxlayır, ödənişi qoruyur və çatdırılmanı
            təşkil edirik.
          </p>
        </div>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {promises.map((p) => (
            <li key={p.title}>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-leaf ring-1 ring-line">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  {p.icon}
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ƏLAQƏ MƏLUMATLARI
// Real telefon nömrəsi hələ yoxdur: nömrə yazılana qədər footer-də zəng linki göstərilmir.
// E-poçt ünvanının işlək olduğu təsdiqlənməlidir.
const contact = {
  /** Məs. { href: "tel:+994...", label: "+994 ..." }. null: hələ yoxdur. */
  phone: null as { href: string; label: string } | null,
  email: "info@rayonsebeti.az",
  city: "Astara, Azərbaycan",
  hours: "Hər gün 09:00–20:00",
};

// QAYDALAR: səhifələr hazır olanda href yazın (məs. "/qaydalar/mexfilik"). null: hələ link yoxdur.
const policies: { label: string; href: string | null }[] = [
  { label: "İstifadə şərtləri", href: null },
  { label: "Çatdırılma qaydaları", href: null },
  { label: "Geri qaytarma qaydaları", href: null },
  { label: "Məxfilik siyasəti", href: null },
  { label: "Satıcılar üçün qaydalar", href: null },
];

export function SiteFooter() {
  return (
    <footer id="elaqe" className="mt-auto bg-forest-deep text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm leading-relaxed text-cream/70">
            Azərbaycan rayonlarından kənd məhsulları. Astara və Balakəndən başlayırıq, sonra digər rayonlar da qoşulacaq.
          </p>
        </div>

        <div>
          <h2 className="font-semibold">Əlaqə</h2>
          <ul className="mt-4 space-y-2.5 text-cream/75">
            <li>
              {contact.phone ? (
                <a href={contact.phone.href} className="hover:text-cream">
                  {contact.phone.label}
                </a>
              ) : (
                <span className="text-cream/50">Telefon nömrəsi tezliklə</span>
              )}
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-cream">
                {contact.email}
              </a>
            </li>
            <li>{contact.city}</li>
            <li>{contact.hours}</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold">Satıcılar üçün</h2>
          <p className="mt-4 leading-relaxed text-cream/75">
            Kənddə təsərrüfatınız var? Səbətinizi satışa çıxarmaq üçün bizə yazın.
          </p>
          <a
            href={`mailto:${contact.email}?subject=Sat%C4%B1c%C4%B1%20olmaq%20ist%C9%99yir%C9%99m`}
            className="mt-4 inline-block rounded-full bg-mandarin px-5 py-2.5 text-sm font-semibold text-white hover:bg-mandarin-deep"
          >
            Satıcı olmaq istəyirəm
          </a>
        </div>

        <div>
          <h2 className="font-semibold">Qaydalar</h2>
          <ul className="mt-4 space-y-2.5 text-cream/75">
            {policies.map((p) => (
              <li key={p.label}>
                {p.href ? (
                  <a href={p.href} className="hover:text-cream">
                    {p.label}
                  </a>
                ) : (
                  p.label
                )}
              </li>
            ))}
          </ul>
          {policies.some((p) => !p.href) && (
            <p className="mt-3 text-sm text-cream/50">Qaydaların tam mətni növbəti mərhələdə əlavə olunacaq.</p>
          )}
        </div>
      </div>
      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-cream/50 sm:px-8">
          © 2026 Rayon Səbəti. Bütün qiymətlər AZN ilə göstərilir.
        </p>
      </div>
    </footer>
  );
}
