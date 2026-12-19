import type { Metadata } from "next";
import { Onest, Unbounded } from "next/font/google";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rayon Səbəti — rayonların təbii nemətləri bir səbətdə",
  description:
    "Astaradan və digər rayonlardan kənd məhsulları. Satıcını özünüz seçin: hər səbət konkret bir ailənin bağından və təsərrüfatından gəlir.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="az" className={`${onest.variable} ${unbounded.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
