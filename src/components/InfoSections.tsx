import { Logo } from "./Logo";

const steps = [
  {
    title: "Rayonunu seç",
    text: "Məhsullarını almaq istədiyin rayonu seç. Həmin rayonun satıcıları və səbətləri bir yerdə görünəcək.",
  },
  {
    title: "Satıcının səbətini seç",
    text: "Eyni qiymətli səbətlərin tərkibini müqayisə et. Hər səbəti konkret bir kənd ailəsi öz təsərrüfatından yığır.",
  },
  {
    title: "Sifarişini qəbul et",
    text: "Satıcı səbəti hazırlayır, kuryer qapına gətirir. Çatdırılma haqqı ödənişdən əvvəl ayrıca göstərilir.",
  },
];

export function HowItWorks() {
  return (
    <section id="nece-isleyir" aria-labelledby="nece-basliq" className="bg-forest text-cream">
      <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 lg:py-24">
        <h2 id="nece-basliq" className="max-w-xl text-3xl font-extrabold leading-tight tracking-[-0.025em] sm:text-4xl">
          Rayon məhsulları sifariş etmək çox asandır
        </h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-cream/15 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-forest p-7 lg:p-9">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta text-lg font-extrabold text-ink"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-cream/80">{s.text}</p>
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
          <h2 id="etibar-basliq" className="text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">
            Niyə Rayon Səbətinə etibar etmək olar
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">
            Biz anbar deyilik. Səbəti satıcı özü yığır, biz isə satıcını yoxlayır, ödənişi qoruyur və çatdırılmanı
            təşkil edirik.
          </p>
        </div>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {promises.map((p) => (
            <li key={p.title}>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-warm text-market ring-1 ring-line">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  {p.icon}
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/80">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ƏLAQƏ MƏLUMATLARI
// Footer-də yalnız təsdiqlənmiş məlumat göstərilir. Aşağıdakı dəyərlər hələ təsdiqlənməyib,
// ona görə göstərilmir. Təsdiqlənəndə verified: true yazın.
const contact = {
  verified: false,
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

const footerLinks = [
  { href: "#rayonlar", label: "Rayonlar" },
  { href: "#sebetler", label: "Səbətlər" },
  { href: "#mehsullar", label: "Məhsullar" },
  { href: "#nece-isleyir", label: "Necə işləyir" },
];

export function SiteFooter() {
  return (
    <footer id="elaqe" className="mt-auto border-t border-line bg-warm">
      <div className="mx-auto grid max-w-[84rem] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            Azərbaycan rayonlarından kənd məhsulları. Astara və Balakəndən başlayırıq, sonra digər rayonlar da qoşulacaq.
          </p>
          {contact.verified && (
            <ul className="mt-5 space-y-1.5 text-sm text-muted">
              {contact.phone && (
                <li>
                  <a href={contact.phone.href} className="hover:text-forest">
                    {contact.phone.label}
                  </a>
                </li>
              )}
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-forest">
                  {contact.email}
                </a>
              </li>
              <li>{contact.city}</li>
              <li>{contact.hours}</li>
            </ul>
          )}
        </div>

        <nav aria-labelledby="footer-sayt">
          <h2 id="footer-sayt" className="font-bold text-ink">
            Sayt
          </h2>
          <ul className="mt-4 space-y-2.5 text-muted">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-forest">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-bold text-ink">Qaydalar</h2>
          <ul className="mt-4 space-y-2.5 text-muted">
            {policies.map((p) => (
              <li key={p.label}>
                {p.href ? (
                  <a href={p.href} className="hover:text-forest">
                    {p.label}
                  </a>
                ) : (
                  p.label
                )}
              </li>
            ))}
          </ul>
          {policies.some((p) => !p.href) && (
            <p className="mt-3 text-sm text-muted">Qaydaların tam mətni növbəti mərhələdə əlavə olunacaq.</p>
          )}
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-[84rem] px-5 py-5 text-sm text-muted sm:px-8">
          © 2026 Rayon Səbəti. Bütün qiymətlər AZN ilə göstərilir.
        </p>
      </div>
    </footer>
  );
}
