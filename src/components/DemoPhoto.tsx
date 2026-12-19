import Image from "next/image";
import type { DemoImage } from "@/data/demoImages";

/**
 * Nümunə (illüstrativ) foto: valideyn elementi tam doldurur (relative olmalıdır).
 * Üzərində həmişə "Nümunə şəkil" yazılır ki, satıcının real məhsulu kimi görünməsin.
 */
export function DemoPhoto({
  image,
  sizes,
  eager = false,
  label = true,
  labelAtTop = false,
  decorative = false,
}: {
  image: DemoImage;
  /** Brauzerə hansı enində şəkil lazım olduğunu deyir, məs. "(min-width: 1024px) 33vw, 100vw" */
  sizes: string;
  /** Ekranın yuxarısındakı əsas foto üçün: gecikmədən və öncəliklə yüklənir */
  eager?: boolean;
  label?: boolean;
  /** Fotonun aşağı hissəsi başqa elementlə örtülürsə, yazını yuxarıda göstərmək üçün */
  labelAtTop?: boolean;
  /** Foto yanındakı mətni təkrarlayırsa (məs. tərkib siyahısında): ekran oxuyucusu onu oxumur */
  decorative?: boolean;
}) {
  return (
    <>
      <Image
        src={image.src}
        alt={decorative ? "" : image.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="object-cover"
      />
      {label && (
        <span
          className={`absolute left-2.5 rounded-md ${labelAtTop ? "top-2.5" : "bottom-2.5"} bg-warm/90 px-2 py-0.5 text-xs font-semibold text-ink`}
        >
          Nümunə şəkil
        </span>
      )}
    </>
  );
}
