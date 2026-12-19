// Önizləmə üçün statik saytı (out/) istənilən ünvanda işləyən hala gətirir:
// "/_next/..." kimi mütləq yolları "./_next/..." nisbi yollara çevirir.
import { existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] ?? "out";
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|js)$/.test(name)) {
      const src = readFileSync(p, "utf8");
      const out = src.replaceAll('"/_next/', '"./next/').replaceAll('\\"/_next/', '\\"./next/').replaceAll('"./_next/', '"./next/');
      if (out !== src) writeFileSync(p, out);
    }
  }
}
walk(root);
// Hostinq "_" ilə başlayan qovluq adlarını qəbul etmir: _next → next
if (existsSync(join(root, "_next"))) renameSync(join(root, "_next"), join(root, "next"));

// Önizləmə səhifəsi üçün qısa təsvir (axtarış üçün)
const index = join(root, "index.html");
const html = readFileSync(index, "utf8");
if (!html.includes('name="claude:search"')) {
  const meta =
    '<meta name="claude:search" content="Rayon Səbəti onlayn bazarının ana səhifəsinin önizləməsi. Kənd məhsulları səbətlərini qiymətə, satıcıya və məhsula görə axtarmaq və müqayisə etmək olur. Yaşıl, krem və ağ rənglərdə e-ticarət vitrinidir."/>';
  writeFileSync(index, html.replace("</title>", "</title>" + meta));
}
console.log("Önizləmə hazırdır:", root);
