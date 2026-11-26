import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, articles, promotions] = await Promise.all([
    prisma.product.findMany({ where: { status: "ACTIVE" }, select: { slug: true, updatedAt: true } }),
    prisma.article.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
    prisma.promotion.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } }),
  ]);

  const staticRoutes = [
    "",
    "/xe-may-dien",
    "/so-sanh",
    "/uu-dai",
    "/tra-gop",
    "/tin-tuc",
    "/tuyen-dung",
    "/he-thong-cua-hang",
    "/lien-he",
    "/tu-van",
    "/lai-thu",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...products.map((item) => ({
      url: `${siteConfig.url}/xe-may-dien/${item.slug}`,
      lastModified: item.updatedAt,
    })),
    ...articles.map((item) => ({
      url: `${siteConfig.url}/tin-tuc/${item.slug}`,
      lastModified: item.updatedAt,
    })),
    ...promotions.map((item) => ({
      url: `${siteConfig.url}/uu-dai/${item.slug}`,
      lastModified: item.updatedAt,
    })),
  ];
}
