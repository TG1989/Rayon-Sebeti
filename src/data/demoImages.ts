// NÜMUNƏ (İLLÜSTRATİV) FOTOLAR
// Bu fotolar Unsplash-dan götürülüb (Unsplash License) və satıcıların real məhsullarını göstərmir.
// Saytda hər birinin üzərində "Nümunə şəkil" yazılır. Mənbələr: public/images/demo/CREDITS.md
// Satıcının real fotosu olanda onu səbətə imageUrl ilə əlavə edin: real foto həmişə nümunədən üstündür.

import type { ProductKind } from "./types";

export type DemoImage = {
  src: string;
  /** Azərbaycan dilində alt mətn: fotoda nə olduğunu təsvir edir */
  alt: string;
};

export const heroImage: DemoImage = {
  src: "/images/demo/hero-basket.webp",
  alt: "Hörmə səbətdə pomidor, lobya, balqabaq və göyərti (nümunə şəkil)",
};

export const productImages: Record<ProductKind, DemoImage> = {
  honey: { src: "/images/demo/honey.webp", alt: "Şüşə bankada bal və bal qaşığı (nümunə şəkil)" },
  butter: { src: "/images/demo/butter.webp", alt: "Taxta lövhə üzərində kərə yağı (nümunə şəkil)" },
  meat: { src: "/images/demo/meat.webp", alt: "Taxta lövhə üzərində çiy ət tikələri (nümunə şəkil)" },
  herbs: { src: "/images/demo/herbs.webp", alt: "Təzə nanə yarpaqları (nümunə şəkil)" },
  chickpeas: { src: "/images/demo/chickpeas.webp", alt: "Qabda quru noxud (nümunə şəkil)" },
  mandarin: { src: "/images/demo/mandarin.webp", alt: "Yarpaqları ilə təzə yığılmış mandarinlər (nümunə şəkil)" },
  orange: { src: "/images/demo/orange.webp", alt: "Ağac budağında yetişmiş portağallar (nümunə şəkil)" },
  walnut: { src: "/images/demo/walnut.webp", alt: "Bütöv və sındırılmış qoz (nümunə şəkil)" },
  tea: { src: "/images/demo/tea.webp", alt: "Fincanda qara çay və quru çay yarpaqları (nümunə şəkil)" },
  jam: { src: "/images/demo/jam.webp", alt: "Qapaqlı şüşə bankada mürəbbə (nümunə şəkil)" },
  feijoa: { src: "/images/demo/feijoa.webp", alt: "Yaşıl feyxoa meyvələri (nümunə şəkil)" },
  eggs: { src: "/images/demo/eggs.webp", alt: "Hörmə səbətdə ağ və qəhvəyi kənd yumurtaları (nümunə şəkil)" },
  rice: { src: "/images/demo/rice.webp", alt: "Taxta lövhə üzərində düyü (nümunə şəkil)" },
  fish: { src: "/images/demo/fish.webp", alt: "Hisə verilən balıqlar (nümunə şəkil)" },
  cheese: { src: "/images/demo/cheese.webp", alt: "Dairəvi ağ pendirlər (nümunə şəkil)" },
  lemon: { src: "/images/demo/lemon.webp", alt: "Bütöv və yarıya kəsilmiş limonlar (nümunə şəkil)" },
  hazelnut: { src: "/images/demo/hazelnut.webp", alt: "Kisədən tökülmüş fındıq (nümunə şəkil)" },
  chestnut: { src: "/images/demo/chestnut.webp", alt: "Təzə şabalıd (nümunə şəkil)" },
  persimmon: { src: "/images/demo/persimmon.webp", alt: "Qabda yetişmiş xurma (nümunə şəkil)" },
};
