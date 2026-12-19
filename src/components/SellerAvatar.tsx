/* eslint-disable @next/next/no-img-element */
import type { Seller } from "@/data/types";

const tones = ["#1E4A34", "#B8641A", "#3F7A4E", "#8E2F3B", "#2F5D6B"];

/** Satıcının fotosu varsa foto, yoxdursa adının ilk hərfi göstərilir. */
export function SellerAvatar({ seller, size = 44 }: { seller: Seller; size?: number }) {
  if (seller.photoUrl) {
    return (
      <img
        src={seller.photoUrl}
        alt={seller.name}
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  const idx = [...seller.id].reduce((a, c) => a + c.charCodeAt(0), 0) % tones.length;
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full font-display font-semibold text-cream ring-2 ring-white"
      style={{ width: size, height: size, background: tones[idx], fontSize: size * 0.4 }}
    >
      {seller.name.charAt(0)}
    </span>
  );
}
