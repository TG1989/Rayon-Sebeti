// SƏBƏT MÜQAYİSƏSİ
// Seçilmiş səbətə eyni rayonda, eyni qiymətə olan başqa satıcıların səbətləri arasından
// tərkibcə ən yaxın olanları tapır və fərqləri sadə dillə izah edir.
// Yalnız kataloqdakı məlumatlardan istifadə olunur: heç nə uydurulmur.

import type { BasketProduct, ProductKind } from "@/data/types";
import type { BasketView } from "./catalog";

/** Müqayisədə məhsul növünün ümumi adı (kiçik hərflə, cümlə içində işlənir) */
const KIND_NAME: Record<ProductKind, string> = {
  honey: "bal",
  butter: "kərə yağı",
  meat: "ət",
  herbs: "göyərti",
  chickpeas: "noxud",
  mandarin: "mandarin",
  orange: "portağal",
  walnut: "qoz",
  tea: "çay",
  jam: "mürəbbə",
  feijoa: "feyxoa",
  eggs: "yumurta",
  rice: "düyü",
  fish: "balıq",
  cheese: "pendir",
  lemon: "limon",
  hazelnut: "fındıq",
  chestnut: "şabalıd",
  persimmon: "xurma",
};

export function kindName(kind: ProductKind) {
  return KIND_NAME[kind];
}

type Amount = { value: number; unit: string };

/** "1,5 kq" → 1.5 kq, "500 q" → 0.5 kq, "30 ədəd" → 30 ədəd. Başa düşülməyəndə null. */
export function parseQuantity(q: string): Amount | null {
  const m = q.trim().match(/^(\d+(?:,\d+)?)\s*(.+)$/);
  if (!m) return null;
  const value = Number(m[1].replace(",", "."));
  const unit = m[2].trim().toLocaleLowerCase("az");
  if (unit === "q") return { value: value / 1000, unit: "kq" };
  return { value, unit };
}

function formatAmount(a: Amount) {
  const v = Math.round(a.value * 100) / 100;
  return `${String(v).replace(".", ",")} ${a.unit}`;
}

/** Bir səbətdə eyni növdən bir neçə məhsul ola bilər (məs. iki mürəbbə): onları toplayırıq. */
function groupByKind(products: BasketProduct[]) {
  const map = new Map<ProductKind, { names: string[]; amount: Amount | null }>();
  for (const p of products) {
    const amount = parseQuantity(p.quantity);
    const prev = map.get(p.kind);
    if (!prev) {
      map.set(p.kind, { names: [p.name], amount });
    } else {
      prev.names.push(p.name);
      prev.amount =
        prev.amount && amount && prev.amount.unit === amount.unit
          ? { value: prev.amount.value + amount.value, unit: amount.unit }
          : null;
    }
  }
  return map;
}

export type CompareRow = {
  kind: ProductKind;
  /** Seçilmiş səbətdə (yoxdursa null) */
  base: { names: string[]; quantity: string | null } | null;
  /** Müqayisə olunan səbətdə (yoxdursa null) */
  other: { names: string[]; quantity: string | null } | null;
};

export type Comparison = {
  basket: BasketView;
  /** 0–1: ortaq məhsul növlərinin bütün növlərə nisbəti */
  similarity: number;
  sharedCount: number;
  totalKinds: number;
  rows: CompareRow[];
  /** Sadə dildə fərqlər, məs. "Fəhmində mandarin 1 kq artıqdır" */
  notes: string[];
};

function amountLabel(g: { amount: Amount | null }) {
  return g.amount ? formatAmount(g.amount) : null;
}

export function compareBaskets(base: BasketView, other: BasketView): Comparison {
  const a = groupByKind(base.products);
  const b = groupByKind(other.products);
  const kinds = [...new Set([...a.keys(), ...b.keys()])];
  const shared = kinds.filter((k) => a.has(k) && b.has(k));

  const rows: CompareRow[] = kinds.map((kind) => {
    const ga = a.get(kind);
    const gb = b.get(kind);
    return {
      kind,
      base: ga ? { names: ga.names, quantity: amountLabel(ga) } : null,
      other: gb ? { names: gb.names, quantity: amountLabel(gb) } : null,
    };
  });
  // Ortaq məhsullar əvvəl, sonra yalnız birində olanlar
  rows.sort((x, y) => Number(!(x.base && x.other)) - Number(!(y.base && y.other)));

  const notes: string[] = [];
  const otherBasket = `${other.seller.possessive} səbətində`;
  const baseBasket = `${base.seller.possessive} səbətində`;

  for (const kind of shared) {
    const qa = a.get(kind)!.amount;
    const qb = b.get(kind)!.amount;
    if (!qa || !qb || qa.unit !== qb.unit) continue;
    const diff = Math.round((qb.value - qa.value) * 100) / 100;
    if (diff === 0) continue;
    const amount = formatAmount({ value: Math.abs(diff), unit: qa.unit });
    notes.push(`${otherBasket} ${kindName(kind)} ${amount} ${diff > 0 ? "artıqdır" : "azdır"}.`);
  }

  const sameAmount = shared.filter((k) => {
    const qa = a.get(k)!.amount;
    const qb = b.get(k)!.amount;
    return qa && qb && qa.unit === qb.unit && qa.value === qb.value;
  });
  if (sameAmount.length) notes.push(`Hər iki səbətdə eyni miqdarda var: ${sameAmount.map(kindName).join(", ")}.`);

  const onlyOther = kinds.filter((k) => b.has(k) && !a.has(k)).map(kindName);
  const onlyBase = kinds.filter((k) => a.has(k) && !b.has(k)).map(kindName);
  if (onlyOther.length) notes.push(`Yalnız ${otherBasket} var: ${onlyOther.join(", ")}.`);
  if (onlyBase.length) notes.push(`Yalnız ${baseBasket} var: ${onlyBase.join(", ")}.`);

  return {
    basket: other,
    similarity: kinds.length ? shared.length / kinds.length : 0,
    sharedCount: shared.length,
    totalKinds: kinds.length,
    rows,
    notes,
  };
}

/**
 * Seçilmiş səbətə ən yaxın səbətlər: eyni rayon, eyni qiymət, başqa satıcı.
 * Sıralama: əvvəl ortaq məhsul nisbəti, sonra ortaq məhsulların miqdar fərqi (az fərq daha yaxındır).
 */
export function closestBaskets(base: BasketView, all: BasketView[], limit = 2): Comparison[] {
  return all
    .filter((b) => b.id !== base.id && b.sellerId !== base.sellerId && b.districtSlug === base.districtSlug && b.price === base.price)
    .map((b) => compareBaskets(base, b))
    .sort((x, y) => y.similarity - x.similarity || x.notes.length - y.notes.length || y.basket.orderCount - x.basket.orderCount)
    .slice(0, limit);
}
