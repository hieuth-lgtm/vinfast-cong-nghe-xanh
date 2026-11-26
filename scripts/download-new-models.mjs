import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "public/img");
mkdirSync(outDir, { recursive: true });
mkdirSync(path.join(outDir, "colors"), { recursive: true });

const files = [
  {
    url: "https://static-cms-prod.vinfastauto.com/hinh-anh-vinfast-rasad-mau-den-menu_1.webp",
    dest: "rasad.webp",
  },
  {
    url: "https://static-cms-prod.vinfastauto.com/statics/e-scooter/rasad/hinh-anh-vinfast-rasad-360-desktop-01-hq-20261118.webp",
    dest: "colors/rasad-den-bong.webp",
  },
  {
    url: "https://static-cms-prod.vinfastauto.com/hinh-anh-vinfast-sadie-mau-den-menu_1.webp",
    dest: "sadie.webp",
  },
  {
    url: "https://static-cms-prod.vinfastauto.com/vinfast-feliz-2027-mau-trang-menu.webp",
    dest: "feliz-2027.webp",
  },
  {
    url: "https://static-cms-prod.vinfastauto.com/vinfast-evo-grand-lite-mau-tim-menu.webp",
    dest: "evo-grand-lite.webp",
  },
  {
    url: "https://static-cms-prod.vinfastauto.com/vinfast-drgnfly-mau-den-menu.webp",
    dest: "drgnfly.webp",
  },
];

for (const file of files) {
  const res = await fetch(file.url);
  if (!res.ok) {
    console.error("FAIL", res.status, file.url);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join(outDir, file.dest);
  writeFileSync(dest, buf);
  console.log("OK", file.dest, buf.length);
}
