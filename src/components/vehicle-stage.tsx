"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { formatPriceFrom } from "@/lib/format";

type StageProduct = {
  slug: string;
  shortName: string;
  price: number;
  rangeKm: string | null;
  maxSpeed: string | null;
  battery: string | null;
  publicCategory: string;
  images: Array<{ url: string; alt: string | null }>;
};

const groups = [
  { id: "cao-cap", label: "Cao cấp" },
  { id: "trung-cap", label: "Trung cấp" },
  { id: "pho-thong", label: "Phổ thông" },
];

export function VehicleStage({ products }: { products: StageProduct[] }) {
  const [segment, setSegment] = useState("cao-cap");
  const [index, setIndex] = useState(0);

  const list = useMemo(
    () => products.filter((item) => item.publicCategory === segment),
    [products, segment],
  );

  const current = list[Math.min(index, Math.max(list.length - 1, 0))];

  if (!current) {
    return null;
  }

  const image = current.images[0];

  return (
    <section className="bg-[#f7f8fa] py-12 md:py-16">
      <div className="mx-auto w-full max-w-[1320px] px-5">
        <div className="mb-8 flex justify-center gap-1 border-b border-neutral-200/80 md:justify-end">
          {groups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => {
                setSegment(group.id);
                setIndex(0);
              }}
              className={`relative px-5 py-3 text-sm font-medium tracking-wide transition md:text-base ${
                segment === group.id
                  ? "text-[#1464f4]"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {group.label}
              {segment === group.id ? (
                <span className="absolute inset-x-3 -bottom-px h-0.5 bg-[#1464f4]" />
              ) : null}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-[40px_minmax(0,1fr)_40px] items-center gap-1 md:grid-cols-[48px_minmax(0,1fr)_48px] md:gap-4">
          <button
            type="button"
            aria-label="Xe trước"
            className="flex h-10 w-10 items-center justify-center text-2xl text-neutral-400 transition hover:text-neutral-900 md:h-12 md:w-12"
            onClick={() => setIndex((value) => (value - 1 + list.length) % list.length)}
          >
            ‹
          </button>
          <Link
            href={`/xe-may-dien/${current.slug}`}
            className="flex min-h-[280px] items-center justify-center md:min-h-[400px]"
          >
            {image ? (
              <Image
                key={`${current.slug}-${image.url}`}
                src={image.url}
                alt={image.alt || current.shortName}
                width={960}
                height={640}
                quality={90}
                sizes="(max-width: 768px) 85vw, 720px"
                className="animate-stage-crossfade w-[min(720px,92%)] object-contain"
                priority
              />
            ) : null}
          </Link>
          <button
            type="button"
            aria-label="Xe sau"
            className="flex h-10 w-10 items-center justify-center text-2xl text-neutral-400 transition hover:text-neutral-900 md:h-12 md:w-12"
            onClick={() => setIndex((value) => (value + 1) % list.length)}
          >
            ›
          </button>
        </div>

        <div
          key={current.slug}
          className="animate-stage-crossfade mx-auto mt-8 grid max-w-[960px] gap-8 text-center md:grid-cols-3 md:gap-6 md:text-left"
        >
          <div>
            <p className="text-[2rem] font-medium tracking-tight text-neutral-900 md:text-[2.25rem]">
              {current.rangeKm || "—"}
            </p>
            <p className="mt-1 text-sm text-neutral-500">Tầm hoạt động</p>
          </div>
          <div>
            <p className="text-[2rem] font-medium tracking-tight text-neutral-900 md:text-[2.25rem]">
              {current.maxSpeed || "—"}
            </p>
            <p className="mt-1 text-sm text-neutral-500">Tốc độ tối đa</p>
          </div>
          <div>
            <p className="text-[2rem] font-medium tracking-tight text-neutral-900 md:text-[2.25rem]">
              {current.battery || "—"}
            </p>
            <p className="mt-1 text-sm text-neutral-500">Pin</p>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-[960px] flex-col items-start justify-between gap-5 border-t border-neutral-200 pt-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-medium tracking-tight text-neutral-900 md:text-4xl">
              {current.shortName}
            </h2>
            <p className="mt-2 text-base text-neutral-500">{formatPriceFrom(current.price)}</p>
          </div>
          <div className="flex gap-6">
            <Link
              href={`/xe-may-dien/${current.slug}`}
              className="text-base font-medium text-[#1464f4] transition hover:text-[#0b4bcc]"
            >
              Mua xe
            </Link>
            <Link
              href={`/tu-van?xe=${current.slug}`}
              className="text-base font-medium text-[#1464f4] transition hover:text-[#0b4bcc]"
            >
              Đặt cọc / Tư vấn
            </Link>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-1 overflow-x-auto pb-1 md:justify-start">
          {list.map((item, itemIndex) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setIndex(itemIndex)}
              className={`shrink-0 px-3 py-2 text-xs tracking-[0.08em] uppercase transition ${
                itemIndex === index
                  ? "font-semibold text-neutral-900"
                  : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              {item.shortName}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
