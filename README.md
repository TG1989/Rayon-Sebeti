# Rayon Səbəti

Rayon Səbəti Azərbaycanın rayonlarından yerli və kənd məhsulları satan onlayn bazardır.

- Hər satıcının öz adı ilə səbətləri var (məsələn, "Nərminin Səbəti").
- Səbətlər sabit qiymətlərlə satılır: 80, 150, 200 və 300 AZN.
- Müştəri eyni qiymətli səbətləri müxtəlif satıcılar arasında müqayisə edib seçir.
- Layihə Astara rayonundan başlayır və sonra bütün Azərbaycana genişlənəcək.

Layihənin tam tapşırığı: [docs/PROMPT.md](docs/PROMPT.md)

## Hazırda nə var

Yalnız **ana səhifə** (müştərinin ilk gördüyü səhifə), nümunə məlumatlarla:
başlıq və menyu, rayon seçimi, axtarış, 4 qiymət kateqoriyası, satıcılar,
populyar səbətlər (tərkibinə baxmaq olur), "necə işləyir", etibar bölməsi və footer.

## Mətni və məlumatları necə dəyişmək olar

| Nəyi dəyişmək istəyirsiniz | Hansı fayl |
| --- | --- |
| Satıcılar, səbətlər, məhsullar, kəndlər, rayonlar | `src/data/catalog.ts` |
| Rənglər | `src/app/globals.css` (yuxarıdakı `@theme` hissəsi) |
| "Necə işləyir", etibar bölməsi, footer, əlaqə | `src/components/InfoSections.tsx` |
| Ana səhifənin əsas hissələri | `src/components/Marketplace.tsx` |

Səbətə real foto əlavə etmək üçün `catalog.ts`-də səbətə `imageUrl: "/images/fayl.jpg"` yazıb
şəkli `public/images/` qovluğuna qoymaq kifayətdir. Foto olmayanda səbət illüstrasiya ilə göstərilir.

## Kompüterdə işə salmaq (proqramçı üçün)

```bash
npm install
npm run dev        # http://localhost:3000
npm run preview    # önizləmə üçün statik versiya (out/ qovluğu)
```

Texnologiya: Next.js + TypeScript + Tailwind CSS. Növbəti mərhələdə verilənlər bazası və
giriş üçün Supabase qoşulacaq; məlumatlar `src/lib/catalog.ts` vasitəsilə oxunduğu üçün
səhifələri dəyişmək lazım olmayacaq.
