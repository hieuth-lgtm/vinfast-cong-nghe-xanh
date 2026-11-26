import type { Metadata } from "next";
import { CompareClient } from "@/components/compare-client";
import { getActiveProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "So sánh xe máy điện",
  description: "So sánh giá, pin, quãng đường và tốc độ các mẫu xe máy điện VinFast tại Công Nghệ Xanh.",
};

export default async function ComparePage() {
  const products = await getActiveProducts();
  return (
    <div className="mx-auto w-full max-w-[1320px] px-5 py-10">
      <h1 className="text-4xl font-semibold tracking-tight">So sánh xe máy điện</h1>
      <p className="mt-3 max-w-2xl text-neutral-600">
        Chọn từ 2 đến 4 mẫu xe để đối chiếu giá, pin, quãng đường, tốc độ và tiện ích.
      </p>
      <div className="mt-8">
        <CompareClient
          products={products.map((product) => ({
            slug: product.slug,
            shortName: product.shortName,
            price: product.price,
            rangeKm: product.rangeKm,
            maxSpeed: product.maxSpeed,
            battery: product.battery,
            trunk: product.trunk,
            chargingTime: product.chargingTime,
            imageUrl: product.images[0]?.url || null,
          }))}
        />
      </div>
    </div>
  );
}
