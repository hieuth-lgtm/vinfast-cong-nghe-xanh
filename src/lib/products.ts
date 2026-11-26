import { prisma } from "@/lib/prisma";
import { mapPublicCategory } from "@/lib/format";

export async function getActiveProducts(filters?: {
  category?: string;
  q?: string;
  sort?: string;
}) {
  const where: {
    status: string;
    OR?: Array<Record<string, unknown>>;
    category?: string | { in: string[] };
  } = { status: "ACTIVE" };

  if (filters?.category && filters.category !== "all") {
    if (filters.category === "pho-thong") {
      where.category = { in: ["pho-thong", "hoc-sinh"] };
    } else {
      where.category = filters.category;
    }
  }

  if (filters?.q) {
    const q = filters.q.trim();
    where.OR = [
      { name: { contains: q } },
      { shortName: { contains: q } },
      { tagline: { contains: q } },
    ];
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      colors: { orderBy: { sortOrder: "asc" } },
      specs: { orderBy: { sortOrder: "asc" } },
    },
    orderBy: [{ sortOrder: "asc" }, { price: "asc" }],
  });

  if (filters?.sort === "price-asc") {
    return products.sort((a, b) => a.price - b.price);
  }
  if (filters?.sort === "price-desc") {
    return products.sort((a, b) => b.price - a.price);
  }
  if (filters?.sort === "newest") {
    return products.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  return products;
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findFirst({
    where: { slug, status: "ACTIVE" },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      colors: { orderBy: { sortOrder: "asc" } },
      specs: { orderBy: { sortOrder: "asc" } },
    },
  });
}

export async function getFeaturedProducts() {
  return prisma.product.findMany({
    where: { status: "ACTIVE", OR: [{ isFeatured: true }, { isBestseller: true }] },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      colors: { orderBy: { sortOrder: "asc" } },
    },
    orderBy: [{ sortOrder: "asc" }],
    take: 8,
  });
}

export async function getStageProducts() {
  const products = await prisma.product.findMany({
    where: { status: "ACTIVE" },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      colors: true,
      specs: true,
    },
    orderBy: [{ sortOrder: "asc" }],
  });

  return products.map((product) => ({
    ...product,
    publicCategory: mapPublicCategory(product.category),
  }));
}

export async function getAllProductSlugs() {
  return prisma.product.findMany({
    where: { status: "ACTIVE" },
    select: { slug: true, shortName: true, price: true },
    orderBy: { sortOrder: "asc" },
  });
}
