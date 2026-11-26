"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { formatPriceFrom } from "@/lib/format";

type CompareProduct = {
  slug: string;
  shortName: string;
  price: number;
  rangeKm: string | null;
  maxSpeed: string | null;
  battery: string | null;
  trunk: string | null;
  chargingTime: string | null;
  imageUrl: string | null;
};

export function CompareClient({ products }: { products: CompareProduct[] }) {
  const [selected, setSelected] = useState<string[]>(products.slice(0, 2).map((item) => item.slug));

  const chosen = useMemo(
    () => products.filter((item) => selected.includes(item.slug)).slice(0, 4),
    [products, selected],
  );

  function toggle(slug: string) {
    setSelected((current) => {
      if (current.includes(slug)) return current.filter((item) => item !== slug);
      if (current.length >= 4) return current;
      return [...current, slug];
    });
  }

  const rows: Array<[string, (item: CompareProduct) => string]> = [
    ["Giá", (item) => formatPriceFrom(item.price)],
    ["Tầm hoạt động", (item) => item.rangeKm || "—"],
    ["Tốc độ tối đa", (item) => item.maxSpeed || "—"],
    ["Pin", (item) => item.battery || "—"],
    ["Thời gian sạc", (item) => item.chargingTime || "—"],
    ["Cốp", (item) => item.trunk || "—"],
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const active = selected.includes(product.slug);
          return (
            <button
              key={product.slug}
              type="button"
              onClick={() => toggle(product.slug)}
              className={`rounded-2xl border px-4 py-3 text-left text-sm ${
                active ? "border-[#1464f4] bg-[#1464f4]/5" : "border-neutral-200"
              }`}
            >
              {product.shortName}
            </button>
          );
        })}
      </div>

      {chosen.length < 2 ? (
        <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">Chọn tối thiểu 2 mẫu xe để so sánh.</p>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-neutral-200">
          <table className="min-w-[720px] w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50">
                <th className="px-4 py-4 text-left font-medium text-neutral-500">Tiêu chí</th>
                {chosen.map((item) => (
                  <th key={item.slug} className="px-4 py-4 text-left">
                    <div className="flex flex-col gap-2">
                      {item.imageUrl ? (
                        <Image src={item.imageUrl} alt={item.shortName} width={140} height={90} className="h-16 w-auto object-contain" />
                      ) : null}
                      <span className="font-semibold">{item.shortName}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, getter]) => (
                <tr key={label} className="border-b border-neutral-100">
                  <td className="px-4 py-3 font-medium text-neutral-500">{label}</td>
                  {chosen.map((item) => (
                    <td key={`${item.slug}-${label}`} className="px-4 py-3 text-neutral-800">
                      {getter(item)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
