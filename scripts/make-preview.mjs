// Önizləmə üçün statik sayt (out/) yığır və onu istənilən ünvanda işləyən hala gətirir:
// "/_next/..." kimi mütləq yolları "./next/..." nisbi yollara çevirir.
// Windows, macOS və Linux-da eyni işləyir: "npm run preview".
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

// next.config.ts-dəki output: "export" saytı həmişə out/ qovluğuna yığır
const root = "out";

// 1) PREVIEW_EXPORT=1 ilə statik build (mühit dəyişəni shell-dən asılı olmadan ötürülür)
rmSync(root, { recursive: true, force: true });
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");
const build = spawnSync(process.execPath, [nextBin, "build"], {
  stdio: "inherit",
  env: { ...process.env, PREVIEW_EXPORT: "1" },
});
if (build.status !== 0) process.exit(build.status ?? 1);

// 2) Yolları nisbi etmək
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|js)$/.test(name)) {
      const src = readFileSync(p, "utf8");
      const out = src.replaceAll('"/_next/', '"./next/').replaceAll('\\"/_next/', '\\"./next/').replaceAll('"./_next/', '"./next/')
        // public/ qovluğundakı şəkillər (məs. /images/demo/...) də nisbi yolla açılmalıdır
        .replaceAll('"/images/', '"./images/')
        .replaceAll('\\"/images/', '\\"./images/');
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
    '<meta name="claude:search" content="Rayon Səbəti onlayn bazarının ana səhifəsinin önizləməsi. Rayonu seçib satıcıların kənd məhsulları səbətlərini qiymətə, satıcıya və məhsula görə müqayisə etmək olur. Tünd yaşıl və krem rənglərdə, nümunə məhsul fotoları olan e-ticarət vitrinidir."/>';
  writeFileSync(index, html.replace("</title>", "</title>" + meta));
}
console.log("Önizləmə hazırdır:", root);
