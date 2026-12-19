import type { Metadata } from "next";
// Şriftlər npm paketlərindən lokal yüklənir: sayt Google Fonts-dan asılı deyil.
// Manrope əsas şriftdir; onda olmayan simvollar (Ə, ₼) Noto Sans ilə göstərilir.
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/noto-sans/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rayon Səbəti — rayonların təbii nemətləri bir səbətdə",
  description:
    "Astaradan və digər rayonlardan kənd məhsulları. Satıcını özünüz seçin: hər səbət konkret bir ailənin bağından və təsərrüfatından gəlir.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="az" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
