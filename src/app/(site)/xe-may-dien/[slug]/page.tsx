import { notFound } from "next/navigation";
import { ProductPdp } from "@/components/product-pdp";
import { parseJsonArray } from "@/lib/format";
import { getProductBySlug } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Không tìm thấy xe" };
  return {
    title: product.seoTitle || `${product.name} - Giá & thông số`,
    description: product.seoDescription || product.description.slice(0, 155),
    openGraph: {
      title: product.name,
      description: product.seoDescription || product.description.slice(0, 155),
      images: product.images[0] ? [product.images[0].url] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const primaryImage = product.images[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: primaryImage ? [`${siteConfig.url}${primaryImage.url}`] : [],
    brand: { "@type": "Brand", name: "VinFast" },
    offers: {
      "@type": "Offer",
      priceCurrency: "VND",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${siteConfig.url}/xe-may-dien/${product.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductPdp
        product={{
          id: product.id,
          slug: product.slug,
          name: product.name,
          shortName: product.shortName,
          tagline: product.tagline,
          badge: product.badge,
          price: product.price,
          originalPrice: product.originalPrice,
          rangeKm: product.rangeKm,
          maxSpeed: product.maxSpeed,
          battery: product.battery,
          trunk: product.trunk,
          chargingTime: product.chargingTime,
          description: product.description,
          highlights: parseJsonArray(product.highlights),
          images: product.images.map((image) => ({
            id: image.id,
            url: image.url,
            alt: image.alt,
          })),
          colors: product.colors.map((color) => ({
            id: color.id,
            name: color.name,
            hex: color.hex,
            imageUrl: color.imageUrl,
          })),
          specs: product.specs.map((spec) => ({
            id: spec.id,
            label: spec.label,
            value: spec.value,
            groupName: spec.groupName,
          })),
        }}
      />
    </>
  );
}
