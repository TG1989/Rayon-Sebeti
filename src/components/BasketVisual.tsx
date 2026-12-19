/* eslint-disable @next/next/no-img-element */
import type { Basket } from "@/data/types";
import { ProductIcon } from "./ProductIcon";

/**
 * Səbətin şəkli. Foto əlavə olunubsa (imageUrl) foto göstərilir,
 * yoxdursa səbətdəki məhsullar hörmə səbətin içinə "yığılır".
 */
export function BasketVisual({
  basket,
  className = "",
  contain = false,
}: {
  basket: Basket;
  className?: string;
  /** true: şəkil kəsilmədən, qutunun içinə sığdırılır */
  contain?: boolean;
}) {
  if (basket.imageUrl) {
    return <img src={basket.imageUrl} alt={basket.name} className={`h-full w-full ${contain ? "object-contain bg-cream" : "object-cover"} ${className}`} />;
  }

  const kinds = basket.products.map((p) => p.kind);
  // Arxa sıra (yuxarıda, kiçik) və ön sıra (aşağıda, böyük)
  const back = kinds.length > 3 ? kinds.slice(0, Math.floor(kinds.length / 2)) : [];
  const front = kinds.slice(back.length);

  const row = (items: typeof kinds, size: number, y: number, seed: number) => {
    const span = 196;
    const step = Math.min(size * 0.92, span / items.length);
    const start = 160 - (step * (items.length - 1)) / 2 - size / 2;
    return items.map((k, i) => (
      <g key={`${seed}-${i}`} transform={`rotate(${((i * 37 + seed) % 22) - 11} ${start + i * step + size / 2} ${y + size / 2})`}>
        <ProductIcon kind={k} size={size} x={start + i * step} y={y + (i % 2) * 6} />
      </g>
    ));
  };

  return (
    <svg
      viewBox="0 0 320 240"
      preserveAspectRatio={contain ? "xMidYMid meet" : "xMidYMid slice"}
      className={`block h-full w-full bg-cream ${className}`}
      aria-hidden="true"
    >
      {/* fon: yumşaq yaşıl dairə */}
      <circle cx="160" cy="118" r="104" fill="#E6EBD3" />
      {/* səbətin arxa kənarı */}
      <ellipse cx="160" cy="146" rx="112" ry="16" fill="#9C6E3D" />
      {row(back, 76, 44, 7)}
      {row(front, back.length ? 84 : 96, back.length ? 66 : 50, 3)}
      {/* səbətin ön tərəfi */}
      <path d="M46 146h228l-18 66a14 14 0 0 1-13.5 10.4H77.5A14 14 0 0 1 64 212.4z" fill="#C79A63" />
      <path d="M53 170h214M60 194h200" stroke="#A97B47" strokeWidth="4" />
      <path d="M100 148l-8 72M140 148l-3 74M180 148l3 74M220 148l8 72" stroke="#B5864F" strokeWidth="3" />
      <rect x="40" y="140" width="240" height="13" rx="6.5" fill="#A97B47" />
    </svg>
  );
}
