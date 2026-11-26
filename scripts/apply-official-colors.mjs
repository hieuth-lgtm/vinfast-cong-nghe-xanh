import { createWriteStream } from "node:fs";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import path from "node:path";

const HEX = {
  đỏ: "#b71c1c",
  "đỏ tươi": "#b71c1c",
  "đỏ đen": "#b71c1c",
  trắng: "#f5f5f5",
  "trắng ngọc trai": "#f5f5f5",
  đen: "#000000",
  "đen bóng": "#000000",
  xám: "#37474f",
  "xám xi măng": "#37474f",
  nâu: "#6d4c41",
  "nâu ánh kim": "#6d4c41",
  xanh: "#1565c0",
  "xanh dương": "#1565c0",
  "xanh navy": "#0d47a1",
  "xanh lá": "#00695c",
  "xanh ngọc": "#00897b",
  "xanh oliu": "#6b7c3a",
  "xanh rêu": "#3d5c3a",
  "đen nhám": "#212121",
  "trắng cam": "#e65100",
  "trắng tím": "#ad1457",
  cam: "#e65100",
  hồng: "#ad1457",
  tím: "#ad1457",
};

function guessHex(name) {
  const key = name.toLowerCase().trim();
  for (const [k, v] of Object.entries(HEX)) {
    if (key.includes(k)) return v;
  }
  return "#212121";
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await pipeline(res.body, createWriteStream(dest));
}

const catalogPath = path.join("scripts", "official-colors.json");
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));

await mkdir("public/img/colors", { recursive: true });
const result = {};

for (const [slug, colors] of Object.entries(catalog)) {
  result[slug] = [];
  for (const [index, item] of colors.entries()) {
    const safe = item.name
      .toLowerCase()
      .replace(/đ/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const file = `${slug}-${safe || index}.webp`;
    const dest = path.join("public/img/colors", file);
    await download(item.source, dest);
    result[slug].push({
      hex: item.hex || guessHex(item.name),
      name: item.name,
      imageUrl: `/img/colors/${file}`,
    });
    console.log("OK", slug, item.name);
  }
}

await writeFile("scripts/color-variants.json", JSON.stringify(result, null, 2));
console.log("updated color-variants.json");
