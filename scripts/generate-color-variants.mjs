import { access, mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const COLOR_NAMES = {
  "#102027": "Đen",
  "#212121": "Đen",
  "#000000": "Đen bóng",
  "#263238": "Xám đậm",
  "#37474f": "Xám xi măng",
  "#b0bec5": "Xám bạc",
  "#ffffff": "Trắng",
  "#f5f5f5": "Trắng ngọc trai",
  "#b71c1c": "Đỏ",
  "#c62828": "Đỏ",
  "#e53935": "Đỏ",
  "#d32f2f": "Đỏ",
  "#bf360c": "Cam đỏ",
  "#1565c0": "Xanh dương",
  "#1e88e5": "Xanh dương",
  "#0288d1": "Xanh dương",
  "#0d47a1": "Xanh navy",
  "#004d40": "Xanh đậm",
  "#00695c": "Xanh lá",
  "#00897b": "Xanh ngọc",
  "#00bcd4": "Xanh cyan",
  "#1b5e20": "Xanh lá",
  "#fb8c00": "Cam",
  "#e65100": "Cam",
  "#f4511e": "Cam",
  "#e91e63": "Hồng",
  "#ad1457": "Hồng",
  "#6d4c41": "Nâu ánh kim",
};

// Prefer real CDN downloads when present
const OFFICIAL = {
  kinet: {
    "#b71c1c": "/img/colors/kinet-red.webp",
    "#37474f": "/img/colors/kinet-gray.webp",
    "#f5f5f5": "/img/colors/kinet-white.webp",
    "#000000": "/img/colors/kinet-black.webp",
    "#6d4c41": "/img/colors/kinet-brown.webp",
  },
  viper: {
    "#212121": "/img/colors/viper-black.webp",
    "#b71c1c": "/img/colors/viper-red.webp",
    "#ffffff": "/img/colors/viper-white.webp",
  },
  kyo: {
    "#ffffff": "/img/colors/kyo-white.webp",
    "#212121": "/img/colors/kyo-black.webp",
    "#b71c1c": "/img/colors/kyo-red.webp",
  },
  "feliz-ii": {
    "#ffffff": "/img/colors/feliz-ii-white.webp",
    "#212121": "/img/colors/feliz-ii-black.webp",
    "#ad1457": "/img/colors/feliz-ii-red.webp",
  },
  verox: {
    "#ffffff": "/img/colors/verox-white.webp",
    "#212121": "/img/colors/verox-black.webp",
  },
};

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? value.split("").map((c) => c + c).join("") : value;
  const num = Number.parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function ensureTinted(baseAbs, outAbs, hex) {
  if (await exists(outAbs)) return;
  const rgb = hexToRgb(hex);
  const isLight = (rgb.r + rgb.g + rgb.b) / 3 > 210;
  const image = sharp(baseAbs).resize({ width: 1200, withoutEnlargement: true });
  if (isLight) {
    await image.modulate({ brightness: 1.08, saturation: 0.85 }).toFile(outAbs);
  } else {
    await image.tint(rgb).modulate({ brightness: 0.95, saturation: 1.05 }).toFile(outAbs);
  }
}

// Product color definitions mirrored from seed (slug -> {image, colors[]})
const products = [
  { id: "amio", image: "/img/amio.webp", colors: ["#ffffff", "#e53935", "#1e88e5", "#212121"] },
  { id: "amio-s", image: "/img/amio-s.webp", colors: ["#f5f5f5", "#fb8c00", "#1e88e5", "#37474f"] },
  { id: "amio-s2", image: "/img/amio-s2.webp", colors: ["#263238", "#ffffff", "#00897b", "#d32f2f"] },
  { id: "flazz-max", image: "/img/flazz-max.webp", colors: ["#0288d1", "#212121", "#ffffff", "#f4511e"] },
  { id: "zgoo", image: "/img/zgoo.webp", colors: ["#f5f5f5", "#37474f", "#e91e63", "#00bcd4"] },
  { id: "flazz", image: "/img/flazz.webp", colors: ["#ffffff", "#1e88e5", "#212121", "#e53935"] },
  { id: "evo-lite", image: "/img/evo-lite.webp", colors: ["#ffffff", "#e53935", "#1e88e5", "#212121"] },
  { id: "evo-neo", image: "/img/evo-neo.webp", colors: ["#ffffff", "#263238", "#1565c0", "#c62828"] },
  { id: "evo", image: "/img/evo.webp", colors: ["#ffffff", "#e53935", "#1e88e5", "#212121"] },
  { id: "evo-grand", image: "/img/evo-grand.webp", colors: ["#ffffff", "#0d47a1", "#212121", "#b71c1c"] },
  { id: "evo-grand-ii", image: "/img/evo-grand-ii.webp", colors: ["#c62828", "#ffffff", "#212121", "#1565c0"] },
  { id: "evo-grand-premia", image: "/img/evo-grand-premia.webp", colors: ["#212121", "#ffffff", "#0d47a1", "#b71c1c"] },
  { id: "evo-grand-limited", image: "/img/evo-grand-limited.webp", colors: ["#263238", "#b0bec5", "#ffffff", "#bf360c"] },
  { id: "feliz-ii", image: "/img/feliz-ii.webp", colors: ["#ffffff", "#ad1457", "#212121", "#1565c0"] },
  { id: "feliz-2025", image: "/img/feliz.webp", colors: ["#ffffff", "#c62828", "#0d47a1", "#212121"] },
  { id: "kyo", image: "/img/kyo.webp", colors: ["#ffffff", "#00695c", "#212121", "#e65100"] },
  { id: "verox", image: "/img/vero-x.webp", colors: ["#212121", "#ffffff", "#0d47a1", "#b71c1c"] },
  { id: "viper", image: "/img/viper.webp", colors: ["#212121", "#b71c1c", "#ffffff", "#1565c0"] },
  {
    id: "kinet",
    image: "/img/colors/kinet-red.webp",
    colors: ["#b71c1c", "#37474f", "#f5f5f5", "#000000", "#6d4c41"],
  },
];

await mkdir("public/img/colors", { recursive: true });
const result = {};

for (const product of products) {
  const baseAbs = path.join(process.cwd(), "public", product.image.replace(/^\//, ""));
  if (!(await exists(baseAbs))) {
    console.warn("missing base", product.id, product.image);
    continue;
  }

  result[product.id] = [];
  for (const [index, hex] of product.colors.entries()) {
    const official = OFFICIAL[product.id]?.[hex.toLowerCase()] || OFFICIAL[product.id]?.[hex];
    let imageUrl = official;
    if (official) {
      const officialAbs = path.join(process.cwd(), "public", official.replace(/^\//, ""));
      if (!(await exists(officialAbs))) imageUrl = null;
    }

    if (!imageUrl) {
      const file = `${product.id}-${index}.webp`;
      const outAbs = path.join(process.cwd(), "public/img/colors", file);
      await ensureTinted(baseAbs, outAbs, hex);
      imageUrl = `/img/colors/${file}`;
    }

    result[product.id].push({
      hex,
      name: COLOR_NAMES[hex.toLowerCase()] || COLOR_NAMES[hex] || `Màu ${index + 1}`,
      imageUrl,
    });
  }
  console.log(product.id, result[product.id].length);
}

await import("node:fs/promises").then(({ writeFile }) =>
  writeFile("scripts/color-variants.json", JSON.stringify(result, null, 2)),
);
console.log("wrote scripts/color-variants.json");
