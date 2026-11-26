"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPriceFrom, formatVnd } from "@/lib/format";
import { LeadForm } from "@/components/lead-form";

type PdpProduct = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string | null;
  badge: string | null;
  price: number;
  originalPrice: number | null;
  rangeKm: string | null;
  maxSpeed: string | null;
  battery: string | null;
  trunk: string | null;
  chargingTime: string | null;
  description: string;
  highlights: string[];
  images: Array<{ id: string; url: string; alt: string | null }>;
  colors: Array<{ id: string; name: string; hex: string; imageUrl?: string | null }>;
  specs: Array<{ id: string; label: string; value: string; groupName: string }>;
};

function speedValue(raw: string | null) {
  if (!raw) return "—";
  return raw.replace(/\s*km\/h.*/i, "").trim();
}

export function ProductPdp({ product }: { product: PdpProduct }) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]?.url || null);
  const [colorId, setColorId] = useState(product.colors[0]?.id || "");
  const [openGroup, setOpenGroup] = useState<string | null>(
    product.specs[0]?.groupName ?? "Thông số",
  );
  const [featureIndex, setFeatureIndex] = useState(0);

  const selectedColor = product.colors.find((color) => color.id === colorId) || product.colors[0];
  const primaryImage = product.images[0];
  const displayImage = selectedColor?.imageUrl || selectedImage || primaryImage?.url || null;
  const displayAlt = selectedColor
    ? `${product.name} màu ${selectedColor.name}`
    : primaryImage?.alt || product.name;

  const ghostWords = useMemo(() => {
    const parts = product.shortName.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return { top: parts.slice(0, -1).join(" "), bottom: parts[parts.length - 1] };
    return { top: "VinFast", bottom: product.shortName };
  }, [product.shortName]);

  const specGroups = useMemo(() => {
    const map = new Map<string, Array<{ id: string; label: string; value: string }>>();
    for (const spec of product.specs) {
      const list = map.get(spec.groupName) || [];
      list.push({ id: spec.id, label: spec.label, value: spec.value });
      map.set(spec.groupName, list);
    }
    if (map.size === 0) {
      map.set("Thông số", [
        { id: "range", label: "Quãng đường", value: product.rangeKm || "—" },
        { id: "speed", label: "Tốc độ tối đa", value: product.maxSpeed || "—" },
        { id: "battery", label: "Pin", value: product.battery || "—" },
        { id: "charge", label: "Thời gian sạc", value: product.chargingTime || "—" },
        { id: "trunk", label: "Dung tích cốp", value: product.trunk || "—" },
      ]);
    }
    return Array.from(map.entries());
  }, [product]);

  const featureCards = product.highlights.length
    ? product.highlights.map((item, index) => ({
        title: item,
        body:
          index === 0 && product.rangeKm
            ? `Trải nghiệm hành trình di chuyển lên tới ${product.rangeKm}.`
            : index === 1 && product.chargingTime
              ? `Thời gian sạc tiêu chuẩn khoảng ${product.chargingTime}.`
              : product.description.slice(0, 140) + (product.description.length > 140 ? "…" : ""),
      }))
    : [
        {
          title: "QUÃNG ĐƯỜNG",
          body: `Trải nghiệm hành trình di chuyển lên tới ${product.rangeKm || "—"}.`,
        },
        {
          title: "THỜI GIAN SẠC",
          body: `Thời gian sạc tiêu chuẩn khoảng ${product.chargingTime || "—"}.`,
        },
        {
          title: "THIẾT KẾ",
          body: product.tagline || product.description,
        },
        {
          title: "PIN",
          body: product.battery ? `Pin ${product.battery} — tối ưu chi phí vận hành hằng ngày.` : product.description,
        },
      ];

  const activeFeature = featureCards[featureIndex] || featureCards[0];
  const activeGroup = openGroup ?? specGroups[0]?.[0] ?? null;

  const handleThumbnailClick = useCallback((url: string) => {
    setSelectedImage(url);
  }, []);

  return (
    <div className="bg-white">
      {/* Sticky Header */}
      <section className="sticky top-[74px] z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-3 lg:px-10">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1464f4]">VinFast</span>
            <p className="truncate text-base font-semibold tracking-tight text-neutral-900 md:text-lg">
              {product.shortName}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 md:gap-3">
            <Link href={`/tu-van?xe=${product.slug}`} className="rounded-xl bg-[#1464f4] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0b4bcc]">
              Đặt cọc ngay
            </Link>
            <Link href={`/lai-thu?xe=${product.slug}`} className="hidden rounded-xl border border-neutral-200 px-4 py-2.5 text-sm font-semibold text-neutral-800 transition hover:border-[#1464f4]/50 sm:inline-flex">
              Đăng ký lái thử
            </Link>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="relative overflow-hidden bg-[#f4f5f7]">
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-10 pt-8 lg:px-10 lg:pb-14 lg:pt-12">
          <div className="max-w-3xl">
            <h1 className="text-[2rem] font-semibold leading-[1.1] tracking-tight text-neutral-900 md:text-5xl lg:text-[3.5rem]">
              VinFast {product.shortName}
            </h1>
            {product.badge && (
              <span className="inline-block mt-3 px-3 py-1 rounded-full bg-[#1464f4]/10 text-[11px] font-bold tracking-wider text-[#1464f4] uppercase">
                {product.badge}
              </span>
            )}
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-neutral-600 md:text-base">
              {product.description}
            </p>
          </div>

          <div className="relative mx-auto mt-8 flex min-h-[300px] items-center justify-center md:mt-2 md:min-h-[480px] lg:min-h-[560px]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center select-none"
            >
              <span className="text-[clamp(2.5rem,10vw,7rem)] font-light italic leading-none tracking-tight text-[#e7e9ec]">
                {ghostWords.top}
              </span>
              <span className="-mt-1 text-[clamp(3rem,12vw,8rem)] font-semibold italic leading-none tracking-tight text-[#e7e9ec] uppercase">
                {ghostWords.bottom}
              </span>
            </div>

            {displayImage ? (
              <Image
                key={displayImage}
                src={displayImage}
                alt={displayAlt}
                width={1400}
                height={900}
                priority
                quality={95}
                sizes="(max-width: 768px) 96vw, 920px"
                className="animate-fade-up relative z-10 w-[min(920px,96%)] object-contain"
              />
            ) : (
              <div className="relative z-10 h-64 w-full max-w-xl rounded-3xl bg-neutral-200 flex items-center justify-center">
                <span className="text-neutral-400 text-sm">Chưa có ảnh sản phẩm</span>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              {product.images.map((image) => {
                const active = image.url === selectedImage;
                return (
                  <button
                    key={image.id}
                    type="button"
                    aria-label={image.alt || product.name}
                    onClick={() => handleThumbnailClick(image.url)}
                    className={`flex shrink-0 items-center justify-center rounded-xl border p-1 transition ${active ? "border-[#1464f4] ring-2 ring-[#1464f4]/30" : "border-transparent hover:border-neutral-300"}`}
                  >
                    <Image
                      src={image.url}
                      alt={image.alt || product.name}
                      width={80}
                      height={60}
                      quality={85}
                      className="rounded-xl object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}

          {/* Color Selector */}
          {product.colors.length > 1 && (
            <div className="relative z-10 mt-6 text-center">
              <p className="text-sm font-medium text-neutral-700">Chọn màu sắc</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                {product.colors.map((color) => {
                  const active = selectedColor?.id === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      aria-label={`Chọn màu ${color.name}`}
                      aria-pressed={active}
                      onClick={() => setColorId(color.id)}
                      className={`relative h-9 w-9 rounded-full border transition ${active ? "border-[#1464f4] ring-2 ring-[#1464f4]/30 scale-110" : "border-white shadow-[0_0_0_1px_#d4d4d8]"}`}
                      style={{ backgroundColor: color.hex }}
                    >
                      {active && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <svg className="h-3 w-3 text-[#1464f4]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-sm text-neutral-600">{selectedColor?.name}</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats & Price */}
      <section className="border-b border-neutral-100 bg-white">
        <div className="mx-auto grid w-full max-w-[1100px] gap-10 px-5 py-12 text-center sm:grid-cols-3 lg:py-16">
          <div>
            <p className="text-5xl font-semibold tracking-tight text-neutral-900 md:text-6xl">
              {speedValue(product.maxSpeed)}
              <span className="ml-1 text-xl font-medium text-neutral-500">km/h</span>
            </p>
            <p className="mt-3 text-sm text-neutral-500">Tốc độ tối đa</p>
          </div>
          <div>
            <p className="text-5xl font-semibold tracking-tight text-neutral-900 md:text-6xl">
              {product.rangeKm?.match(/\d+/)?.[0] ? `~${product.rangeKm.match(/\d+/)?.[0]}` : "—"}
              <span className="ml-1 text-xl font-medium text-neutral-500">km</span>
            </p>
            <p className="mt-3 text-sm text-neutral-500">Quãng đường di chuyển</p>
          </div>
          <div>
            <p className="text-5xl font-semibold tracking-tight text-neutral-900 md:text-6xl">
              8<span className="ml-1 text-xl font-medium text-neutral-500">năm</span>
            </p>
            <p className="mt-3 text-sm text-neutral-500">Bảo hành pin</p>
          </div>
        </div>
        <div className="mx-auto max-w-[1100px] px-5 pb-12 text-center">
          <p className="text-lg text-neutral-800">
            Giá niêm yết <span className="font-semibold">{formatVnd(product.price).replace("đ", "đồng")}</span>
          </p>
          {product.originalPrice ? (
            <p className="mt-1 text-sm text-neutral-400 line-through">{formatVnd(product.originalPrice)}</p>
          ) : null}
          <p className="mt-2 text-sm text-neutral-500">{formatPriceFrom(product.price)} tại đại lý Công Nghệ Xanh</p>
        </div>
      </section>

      {/* Warranty */}
      <section className="bg-[#f5f6f8] py-16">
        <div className="mx-auto w-full max-w-[1100px] px-5">
          <h2 className="text-center text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
            Thời hạn bảo hành xe máy điện
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl bg-white p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <p className="text-sm text-neutral-500">Thời hạn bảo hành xe</p>
              <p className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
                6 năm/không giới hạn số km
              </p>
            </article>
            <article className="rounded-2xl bg-white p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
              <p className="text-sm text-neutral-500">Thời hạn bảo hành pin</p>
              <p className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
                8 năm/không giới hạn số km
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section className="bg-white py-16">
        <div className="mx-auto w-full max-w-[1200px] px-5">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-5xl">Nâng tầm trải nghiệm</h2>
            <p className="mt-3 text-neutral-500">Hiệu suất · Tiện nghi · Công nghệ</p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="relative overflow-hidden rounded-3xl bg-[#f4f5f7] p-6 md:p-10">
              {displayImage ? (
                <Image
                  src={displayImage}
                  alt={displayAlt}
                  width={1000}
                  height={700}
                  quality={95}
                  sizes="(max-width: 1024px) 90vw, 520px"
                  className="mx-auto w-full max-w-lg object-contain"
                />
              ) : null}
            </div>
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold uppercase tracking-wide text-neutral-900 md:text-2xl">
                  {activeFeature.title}
                </h3>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Trước"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 text-lg hover:bg-neutral-50 transition-colors"
                    onClick={() => setFeatureIndex((i) => (i - 1 + featureCards.length) % featureCards.length)}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Sau"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 text-lg hover:bg-neutral-50 transition-colors"
                    onClick={() => setFeatureIndex((i) => (i + 1) % featureCards.length)}
                  >
                    ›
                  </button>
                </div>
              </div>
              <p className="mt-4 text-base leading-7 text-neutral-600">{activeFeature.body}</p>
              <div className="mt-8 flex gap-2">
                {featureCards.map((item, index) => (
                  <button
                    key={item.title + index}
                    type="button"
                    aria-label={`Điểm nổi bật ${index + 1}`}
                    onClick={() => setFeatureIndex(index)}
                    className={`h-1.5 flex-1 rounded-full transition ${index === featureIndex ? "bg-[#1464f4]" : "bg-neutral-200"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featureCards.slice(0, 4).map((item, index) => (
              <button
                key={item.title + index}
                type="button"
                onClick={() => setFeatureIndex(index)}
                className={`rounded-2xl border p-5 text-left transition ${index === featureIndex ? "border-[#1464f4] bg-[#1464f4]/5" : "border-neutral-200 bg-white hover:border-neutral-300 hover:shadow-sm"}`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">{item.title}</p>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-neutral-700">{item.body}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-[#f5f6f8] py-16">
        <div className="mx-auto w-full max-w-[1100px] px-5">
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">Thông số sản phẩm</h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-7 text-neutral-600">{product.description}</p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            {specGroups.map(([groupName, specs]) => {
              const open = activeGroup === groupName;
              return (
                <div key={groupName} className="border-b border-neutral-200 last:border-b-0">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-base font-semibold text-neutral-900 hover:bg-neutral-50 transition-colors"
                    aria-expanded={open}
                    onClick={() => setOpenGroup(open ? null : groupName)}
                  >
                    <span>{groupName}</span>
                    <span className="text-neutral-400">{open ? "−" : "+"}</span>
                  </button>
                  {open ? (
                    <div className="border-t border-neutral-100 px-5 pb-2">
                      {specs.map((spec) => (
                        <div key={spec.id} className="grid grid-cols-1 gap-1 border-b border-neutral-100 py-3 text-sm last:border-b-0 sm:grid-cols-2 sm:gap-6">
                          <span className="text-neutral-500">{spec.label}</span>
                          <span className="font-medium text-neutral-900">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-6 space-y-2 text-xs leading-5 text-neutral-500">
            <p>(*) Lưu ý:</p>
            <p>• Hình ảnh xe mang tính minh họa. Phiên bản thực tế có thể có một số điểm khác biệt.</p>
            <p>• Quãng đường thực tế phụ thuộc tốc độ, địa hình, tải trọng và thói quen sử dụng.</p>
            <p>• Thông tin sản phẩm có thể thay đổi; vui lòng xác nhận tại đại lý trước khi mua.</p>
          </div>
        </div>
      </section>

      {/* Lead CTA */}
      <section className="bg-white py-16">
        <div className="mx-auto grid w-full max-w-[1100px] gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
              Sẵn sàng sở hữu {product.shortName}?
            </h2>
            <p className="mt-4 text-neutral-600">
              Để lại thông tin, VinFast Công Nghệ Xanh tư vấn giá, lịch lái thử và hỗ trợ trả góp.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-neutral-600">
              <li>• Báo giá tại đại lý ủy quyền</li>
              <li>• Hỗ trợ đặt cọc / giao xe</li>
              <li>• Tư vấn trả góp linh hoạt</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/tu-van?xe=${product.slug}`} className="rounded-xl bg-[#1464f4] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b4bcc]">
                Đặt cọc / Tư vấn
              </Link>
              <Link href="/he-thong-cua-hang" className="rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-[#1464f4]/50">
                Tìm Showroom
              </Link>
            </div>
          </div>
          <LeadForm
            type="QUOTE"
            productId={product.id}
            productName={product.name}
            title="Nhận tư vấn sản phẩm"
            submitLabel="Đăng ký"
          />
        </div>
      </section>
    </div>
  );
}
