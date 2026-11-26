export function formatVnd(amount: number) {
  return new Intl.NumberFormat("vi-VN").format(amount) + " đ";
}

export function formatPriceFrom(amount: number) {
  return "Giá chỉ từ " + new Intl.NumberFormat("vi-VN").format(amount) + " VNĐ";
}

export function parseJsonArray(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const CATEGORY_LABELS: Record<string, string> = {
  "cao-cap": "Xe cao cấp",
  "trung-cap": "Xe trung cấp",
  "pho-thong": "Xe phổ thông",
  "hoc-sinh": "Xe học sinh - sinh viên",
};

export function mapPublicCategory(category: string) {
  if (category === "hoc-sinh") return "pho-thong";
  return category;
}
