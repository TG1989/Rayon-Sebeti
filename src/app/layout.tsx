import type { Metadata } from "next";
// Manrope şrifti npm paketindən lokal yüklənir: sayt yığılarkən Google Fonts-a müraciət olunmur.
import "@fontsource-variable/manrope/wght.css";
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
