// Paste into browser console / CDP to extract color images
(() => {
  const imgs = [...document.querySelectorAll("img")].map((i) => ({
    alt: (i.alt || "").trim(),
    src: i.currentSrc || i.src,
  }));
  const colors = imgs.filter(
    (i) =>
      /màu/i.test(i.alt) &&
      /-desktop\.webp/i.test(i.src) &&
      !/dot|hero|banner|detail|front|slider|icon/i.test(i.src),
  );
  const uniq = [];
  const seen = new Set();
  for (const c of colors) {
    if (seen.has(c.src)) continue;
    seen.add(c.src);
    uniq.push({
      name: (c.alt.match(/màu\s+(.+)$/i) || [, c.alt])[1],
      source: c.src,
    });
  }
  return uniq;
})();
