import { createWriteStream } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import path from "node:path";

const models = {
  kinet: ["red", "gray", "white", "black", "brown"],
  viper: ["red", "gray", "white", "black"],
  kyo: ["white", "black", "gray", "green", "orange", "red", "blue"],
  "vero-x": ["white", "black", "gray", "red", "blue"],
  verox: ["white", "black", "gray", "red", "blue"],
  feliz: ["white", "black", "gray", "red", "blue", "pink"],
  "feliz-ii": ["white", "black", "gray", "red", "blue", "pink"],
  evo: ["white", "black", "gray", "red", "blue"],
  "evo-neo": ["white", "black", "gray", "red", "blue"],
  "evo-lite": ["white", "black", "gray", "red", "blue"],
  "evo-grand": ["white", "black", "gray", "red", "blue"],
  "evo-grand-ii": ["white", "black", "gray", "red", "blue"],
  amio: ["white", "black", "gray", "red", "blue"],
  "amio-s": ["white", "black", "gray", "red", "blue", "orange"],
  "amio-s2": ["white", "black", "gray", "red", "blue", "green"],
  flazz: ["white", "black", "gray", "red", "blue"],
  "flazz-max": ["white", "black", "gray", "red", "blue", "orange"],
  zgoo: ["white", "black", "gray", "red", "blue", "pink"],
};

const templates = [
  (slug, color) =>
    `https://static-cms-prod.vinfastauto.com/statics/e-scooter/updated/${slug}/${slug}-${color}-desktop.webp`,
  (slug, color) =>
    `https://static-cms-prod.vinfastauto.com/statics/e-scooter/${slug}/${slug}-${color}-desktop.webp`,
];

const nameMap = {
  red: "Đỏ",
  white: "Trắng",
  black: "Đen",
  gray: "Xám",
  blue: "Xanh dương",
  brown: "Nâu",
  green: "Xanh lá",
  orange: "Cam",
  pink: "Hồng",
};

const hexMap = {
  red: "#b71c1c",
  white: "#f5f5f5",
  black: "#000000",
  gray: "#37474f",
  blue: "#1565c0",
  brown: "#6d4c41",
  green: "#00695c",
  orange: "#e65100",
  pink: "#ad1457",
};

async function exists(url) {
  try {
    const res = await fetch(url, {
      method: "GET",
      headers: { Range: "bytes=0-0", "user-agent": "Mozilla/5.0" },
    });
    return res.ok || res.status === 206;
  } catch {
    return false;
  }
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  await pipeline(res.body, createWriteStream(dest));
}

await mkdir("public/img/colors", { recursive: true });
const catalog = {};

for (const [slug, colors] of Object.entries(models)) {
  catalog[slug] = [];
  for (const color of colors) {
    let found = null;
    for (const template of templates) {
      const url = template(slug, color);
      if (await exists(url)) {
        found = url;
        break;
      }
    }
    if (!found) continue;
    const file = `${slug}-${color}.webp`;
    const dest = path.join("public/img/colors", file);
    try {
      await download(found, dest);
      catalog[slug].push({
        hex: hexMap[color],
        name: nameMap[color],
        imageUrl: `/img/colors/${file}`,
        source: found,
      });
      console.log("OK", slug, color);
    } catch (error) {
      console.warn("FAIL", slug, color, error.message);
    }
  }
}

await writeFile("scripts/color-catalog.json", JSON.stringify(catalog, null, 2));
console.log("done");
