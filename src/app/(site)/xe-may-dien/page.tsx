import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Select } from "@/components/ui/select";
import { getActiveProducts } from "@/lib/products";
import { CATEGORY_LABELS } from "@/lib/format";
import { formatPriceFrom } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Xe máy điện VinFast",
  description:
    "Danh mục xe máy điện VinFast tại đại lý Công Nghệ Xanh — cao cấp, trung cấp, phổ thông. So sánh giá và thông số.",
};

const categories = [
  { id: "all", label: "Tất cả xe" },
  { id: "cao-cap", label: "Xe cao cấp" },
  { id: "trung-cap", label: "Xe trung cấp" },
  { id: "pho-thong", label: "Xe phổ thông" },
  { id: "hoc-sinh", label: "Xe học sinh" },
];

type SearchParams = Promise<{ category?: string; q?: string; sort?: string }>;

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const category = params.category || "all";
  const q = params.q || "";
  const sort = params.sort || "default";
  const products = await getActiveProducts({ category, q, sort });

  return (
    <div className="mx-auto w-full max-w-[1320px] px-5 py-12 md:py-16">
      <Container>
        <div className="max-w-3xl mb-12">
          <p className="text-sm tracking-[0.14em] text-neutral-500 uppercase">Danh mục</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">Xe máy điện VinFast</h1>
          <p className="mt-4 max-w-2xl text-pretty text-neutral-600 md:text-lg">
            Linh hoạt phân khúc — từ đi học, đi làm đến di chuyển hằng ngày. Lọc theo nhu cầu và ngân sách
            của&nbsp;bạn.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 md:p-8 mb-12 shadow-sm">
          <form className="grid gap-4 md:grid-cols-12 items-end">
            <div className="md:col-span-4 lg:col-span-5">
              <label className="block text-sm font-medium text-neutral-700 mb-2">Tìm kiếm</label>
              <input
                name="q"
                defaultValue={q}
                placeholder="Tìm kiếm xe phù hợp"
                className="field"
              />
            </div>
            <div className="md:col-span-3 lg:col-span-3">
              <label className="block text-sm font-medium text-neutral-700 mb-2">Phân khúc</label>
              <Select
                name="category"
                defaultValue={category}
                className="field"
              >
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </Select>
            </div>
            <div className="md:col-span-3 lg:col-span-2">
              <label className="block text-sm font-medium text-neutral-700 mb-2">Sắp xếp</label>
              <Select name="sort" defaultValue={sort} className="field">
                <option value="default">Mặc định</option>
                <option value="price-asc">Giá tăng dần</option>
                <option value="price-desc">Giá giảm dần</option>
                <option value="newest">Mới nhất</option>
              </Select>
            </div>
            <div className="md:col-span-2 lg:col-span-2 flex items-end">
              <Button type="submit" className="w-full">
                Áp dụng
              </Button>
            </div>
          </form>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((item) => {
            const active = category === item.id;
            const href =
              item.id === "all"
                ? `/xe-may-dien?q=${encodeURIComponent(q)}&sort=${sort}`
                : `/xe-may-dien?category=${item.id}&q=${encodeURIComponent(q)}&sort=${sort}`;
            return (
              <Link
                key={item.id}
                href={href}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-[#1464f4] text-white shadow-sm"
                    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 border border-transparent hover:border-neutral-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Products Grid */}
        <div className="grid gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              slug={product.slug}
              shortName={product.shortName}
              price={product.price}
              category={product.category}
              imageUrl={product.images[0]?.url}
              badge={product.badge}
              tagline={product.tagline}
            />
          ))}
        </div>

        {!products.length ? (
          <div className="mt-16 text-center py-12">
            <p className="text-neutral-500 text-sm">Không tìm thấy mẫu xe phù hợp.</p>
            <Button
              asChild
              variant="outline"
              className="mt-4"
            >
              <Link href="/xe-may-dien">Bỏ qua bộ lọc</Link>
            </Button>
          </div>
        ) : null}
      </Container>
    </div>
  );
}

function ProductCard({ slug, shortName, price, imageUrl, badge, tagline, category }: { slug: string; shortName: string; price: number; imageUrl?: string | null; badge?: string | null; tagline?: string | null; category: string }) {
  const categoryLabel = CATEGORY_LABELS[category] || category;
  return (
    <Link href={`/xe-may-dien/${slug}`} className="group flex flex-col">
      <Card className="p-0 hover:shadow-md transition-shadow border-neutral-100">
        <div className="relative mb-0 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-t-2xl border-b border-neutral-100 bg-neutral-50">
          {badge ? (
            <span className="absolute top-3 left-3 z-10 px-2 py-1 rounded text-[10px] font-bold tracking-wide text-[#1464f4] uppercase bg-white shadow-sm">
              {badge}
            </span>
          ) : null}
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={shortName}
              width={480}
              height={360}
              quality={90}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
              className="max-h-full w-auto object-contain transition duration-500 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="h-full w-full bg-neutral-100 flex items-center justify-center">
              <span className="text-neutral-400 text-sm">Không có ảnh</span>
            </div>
          )}
        </div>
        <div className="p-5">
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wider">{categoryLabel}</span>
            {badge ? null : null}
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-neutral-900">{shortName}</h3>
          {tagline ? <p className="mt-1 text-sm text-neutral-500">{tagline}</p> : null}
          <p className="mt-3 text-sm font-semibold text-[#1464f4]">{formatPriceFrom(price)}</p>
        </div>
      </Card>
    </Link>
  );
}
