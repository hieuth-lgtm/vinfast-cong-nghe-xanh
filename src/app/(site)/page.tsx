import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { VehicleStage } from "@/components/vehicle-stage";
import { LeadForm } from "@/components/lead-form";
import { prisma } from "@/lib/prisma";
import { getFeaturedProducts, getStageProducts } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import { formatPriceFrom } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Xe máy điện VinFast`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} | Xe máy điện VinFast`,
    description: siteConfig.description,
    type: "website",
  },
};

const stats = [
  { value: "8 năm", label: "Bảo hành pin", desc: "Chính hãng VinFast, không giới hạn số km" },
  { value: "6 năm", label: "Bảo hành xe", desc: "Đảm bảo chất lượng mỗi quãng đường" },
  { value: "30+", label: "Điểm bán", desc: "Hệ thống showroom và đại lý trên toàn quốc" },
  { value: "24/7", label: "Hỗ trợ", desc: "Tư vấn và chăm sóc khách hàng" },
];

const trustBars = [
  { label: "Thanh toán an toàn", desc: "Tiền mặt, chuyển khoản, trả góp linh hoạt" },
  { label: "Giao xe tận nơi", desc: "Hỗ trợ hoàn tất thủ tục đăng ký" },
  { label: "Bảo hành chính hãng", desc: "Xe và pin bảo hành theo tiêu chuẩn VinFast" },
  { label: "Lì xế ưu đãi", desc: "Đến 6 triệu đồng cho các mẫu xe chọn lọc" },
];

export default async function HomePage() {
  const [banners, featured, stageProducts, promotions] = await Promise.all([
    prisma.banner.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" }, take: 1 }),
    getFeaturedProducts(),
    getStageProducts(),
    prisma.promotion.findMany({ where: { isActive: true }, take: 3, orderBy: { updatedAt: "desc" } }),
  ]);

  const banner = banners[0];
  const heroTitle = banner?.title || "Xe máy điện VinFast cho mọi hành trình";
  const heroSubtitle =
    banner?.subtitle || "Khám phá sản phẩm, so sánh thông số và đăng ký tư vấn tại đại lý ủy quyền.";
  const heroHref = banner?.ctaHref || "/xe-may-dien";
  const heroCta = banner?.ctaLabel || "Xem sản phẩm";

  return (
    <>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-neutral-900">
        {banner ? (
          <div className="absolute inset-0">
            <div className="absolute inset-0 animate-[hero-ken_8s_ease-out_both]">
              {banner.imageMobile ? (
                <Image
                  src={banner.imageMobile}
                  alt=""
                  fill
                  priority
                  quality={90}
                  sizes="100vw"
                  className="object-cover object-center md:hidden"
                />
              ) : null}
              <Image
                src={banner.imageDesktop}
                alt=""
                fill
                priority
                quality={90}
                sizes="100vw"
                className={`object-cover object-center ${banner.imageMobile ? "hidden md:block" : ""}`}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/20" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-black/55 to-transparent" aria-hidden />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-[#0b2a6e]" />
        )}

        <div className="relative mx-auto flex min-h-[72vh] w-full max-w-[1320px] flex-col justify-end px-5 pb-14 pt-28 md:min-h-[78vh] md:pb-16 md:pt-32 lg:min-h-[min(88vh,900px)] lg:justify-center lg:pb-20">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#1464f4]/10 px-3 py-1 text-xs font-semibold text-[#1464f4] uppercase tracking-wider animate-fade-up">
            Đại lý ủy quyền VinFast
          </div>
          <p className="animate-fade-up mt-3 text-sm font-semibold tracking-[0.18em] text-white/80 uppercase">
            VinFast
          </p>
          <h1 className="animate-fade-up mt-3 max-w-[48rem] text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-[3.5rem] lg:leading-[1.12]" style={{ animationDelay: "80ms" }}>
            {heroTitle.split(/\s*[—–-]\s*/).length >= 2 ? (
              <>
                {heroTitle.split(/\s*[—–-]\s*/)[0].trim()}
                <br />
                <span className="whitespace-nowrap text-[#00a862]">
                  {heroTitle.split(/\s*[—–-]\s*/).slice(1).join(" — ").trim()}
                </span>
              </>
            ) : (
              heroTitle
            )}
          </h1>
          <p className="animate-fade-up mt-4 max-w-[44rem] text-base text-white/85 md:text-lg" style={{ animationDelay: "140ms" }}>
            {heroSubtitle}
          </p>
          <div className="animate-fade-up mt-10 flex flex-wrap gap-3" style={{ animationDelay: "200ms" }}>
            <Link href={heroHref} className="rounded-xl bg-[#1464f4] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0b4bcc]">
              {heroCta}
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
            <Link href="/tu-van" className="rounded-xl border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/70 hover:bg-white/10">
              Đăng ký tư vấn
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-neutral-200 bg-white">
        <div className="mx-auto w-full max-w-[1320px] px-5">
          <div className="grid w-full gap-y-8 px-5 py-10 md:gap-0 md:px-10 md:py-12 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-l border-neutral-100 pl-8 py-4 md:pl-0 md:py-0 text-center md:text-left last:border-l-0">
                <p className="text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">{stat.value}</p>
                <p className="mt-1 text-sm font-medium text-neutral-900">{stat.label}</p>
                <p className="mt-1 text-sm text-neutral-500">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Stage */}
      <VehicleStage
        products={stageProducts.map((product) => ({
          slug: product.slug,
          shortName: product.shortName,
          price: product.price,
          rangeKm: product.rangeKm,
          maxSpeed: product.maxSpeed,
          battery: product.battery,
          publicCategory: product.publicCategory,
          images: product.images,
        }))}
      />

      {/* Featured Products */}
      <section className="bg-[#f7f8fa] py-16 md:py-20">
        <Container>
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm tracking-[0.14em] text-neutral-500 uppercase">Sản phẩm nổi bật</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Được quan tâm nhiều nhất</h2>
            </div>
            <Link href="/xe-may-dien" className="rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-[#1464f4] shadow-sm transition hover:bg-[#1464f4]/5 hover:text-[#0b4bcc]">
              Xem tất cả sản phẩm
            </Link>
          </div>
          <div className="grid gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCardPro
                key={product.id}
                slug={product.slug}
                shortName={product.shortName}
                price={product.price}
                imageUrl={product.images[0]?.url}
                badge={product.badge}
                tagline={product.tagline}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Trust Bars */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-y-10 gap-x-8 md:grid-cols-4 items-start">
            {trustBars.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="flex shrink-0 items-center justify-center rounded-xl bg-[#1464f4]/10 p-3 text-[#1464f4]">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">{item.label}</p>
                  <p className="mt-1 text-sm text-neutral-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Ecosystem */}
      <section className="bg-[#f7f8fa] py-16 md:py-20">
        <Container>
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.14em] text-neutral-500 uppercase">Hệ sinh thái</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Từ mua xe đến hậu mãi</h2>
            <p className="mt-4 max-w-2xl mx-auto text-neutral-600">
              Hành trình sở hữu VinFast liền mạch — từ tư vấn, giao xe đến bảo hành và năng lượng.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Mua xe thuận tiện",
                desc: "Sở hữu xe tại đại lý ủy quyền hoặc đăng ký tư vấn online.",
                href: "/tu-van",
                icon: "M5 13l4 4L19 7",
              },
              {
                title: "An tâm hậu mãi",
                desc: "Bảo hành, bảo dưỡng và hỗ trợ theo tiêu chuẩn VinFast.",
                href: "/chinh-sach/bao-hanh",
                icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4",
              },
              {
                title: "Nạp năng lượng dễ dàng",
                desc: "Hệ thống cổng sạc / tủ đổi pin VinFast phủ rộng toàn quốc.",
                href: "/he-thong-cua-hang",
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
              },
            ].map((item) => (
              <Link key={item.title} href={item.href} className="group block rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-[#1464f4]/50 hover:shadow-md">
                <div className="flex shrink-0 items-center justify-center rounded-full bg-[#1464f4]/10 p-3 text-[#1464f4] group-hover:bg-[#1464f4] group-hover:text-white transition-colors">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-neutral-900 group-hover:text-[#1464f4] transition-colors">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.desc}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Tools */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.14em] text-neutral-500 uppercase">Công cụ hỗ trợ</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Mua xe dễ dàng hơn</h2>
            <p className="mt-4 max-w-2xl mx-auto text-neutral-600">
              Các công cụ giúp bạn chọn xe, trải nghiệm và hoàn tất thủ tục nhanh chóng.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Đăng ký lái thử", href: "/lai-thu", icon: "M17 8l4 4m0 0l-4 4m4-4H3" },
              { label: "So sánh xe", href: "/so-sanh", icon: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" },
              { label: "Tư vấn trả góp", href: "/tra-gop", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
              { label: "Đăng ký tư vấn", href: "/tu-van", icon: "M3 8l7.89 5.26a2 2 0 002.22-2L11 8H3zM13 18l-7-8.55a2 2 0 01-.62-1.21l.76-.76a2 2 0 012.81 1.06l2.62 2.62a2 2 0 002.81 0l2.62-2.62a2 2 0 012.81 0l2.62 2.62a2 2 0 002.81 0l.76.76a2 2 0 01-.62 1.21L13 18zM3 3l18 18" },
            ].map((item) => (
              <Link key={item.label} href={item.href} className="group block rounded-2xl border border-neutral-200 bg-white p-6 hover:border-[#1464f4]/50 hover:shadow-sm transition-all">
                <div className="flex shrink-0 items-center justify-center rounded-full bg-[#1464f4]/10 p-3 text-[#1464f4] group-hover:bg-[#1464f4] group-hover:text-white transition-colors">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-neutral-900 group-hover:text-[#1464f4] transition-colors">{item.label}</h3>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Promotions */}
      {promotions.length > 0 ? (
        <section className="bg-neutral-950 py-16 text-white md:py-20">
          <Container>
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm tracking-[0.14em] text-[#7eb3ff] uppercase">Ưu đãi</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">Ưu đãi đang áp dụng</h2>
              </div>
              <Link href="/uu-dai" className="rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10">
                Xem tất cả
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {promotions.map((promo) => (
                <Link key={promo.id} href={`/uu-dai/${promo.slug}`} className="group block rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-white/30 hover:bg-white/10">
                  <p className="text-sm text-[#7eb3ff] font-medium">{promo.discountNote || "Ưu đãi"}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{promo.title}</h3>
                  <p className="mt-3 text-sm text-neutral-300 line-clamp-2">{promo.summary}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Final CTA / Lead */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto grid w-full max-w-[1100px] gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
                Sẵn sàng tư vấn mua xe
              </h2>
              <p className="mt-3 max-w-lg text-neutral-600">
                Để lại thông tin, đại lý VinFast Công Nghệ Xanh sẽ liên hệ báo giá, lịch lái thử hoặc hỗ trợ trả góp.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-neutral-600">
                <li>• Phản hồi nhanh qua điện thoại / Zalo</li>
                <li>• Tư vấn đúng dòng xe theo nhu cầu</li>
                <li>• Hỗ trợ giao xe và thủ tục đăng ký</li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/tu-van" className="rounded-xl bg-[#1464f4] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b4bcc]">
                  Đăng ký tư vấn
                </Link>
                <Link href="/he-thong-cua-hang" className="rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-[#1464f4]/50">
                  Tìm Showroom
                </Link>
              </div>
            </div>
            <LeadForm title="Đăng ký tư vấn" submitLabel="Gửi yêu cầu" />
          </div>
        </Container>
      </section>
    </>
  );
}

function ProductCardPro({ slug, shortName, price, imageUrl, badge, tagline }: { slug: string; shortName: string; price: number; imageUrl?: string | null; badge?: string | null; tagline?: string | null }) {
  return (
    <Link href={`/xe-may-dien/${slug}`} className="group flex flex-col">
      <div className="relative mb-5 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50">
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
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
            className="max-h-full w-auto object-contain transition duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="h-full w-full bg-neutral-100 flex items-center justify-center">
            <span className="text-neutral-400 text-sm">Không có ảnh</span>
          </div>
        )}
      </div>
      <h3 className="text-lg font-semibold tracking-tight text-neutral-900 md:text-xl">{shortName}</h3>
      {tagline ? <p className="mt-1 text-sm text-neutral-500">{tagline}</p> : null}
      <p className="mt-2.5 text-sm font-semibold text-[#1464f4]">{formatPriceFrom(price)}</p>
    </Link>
  );
}
