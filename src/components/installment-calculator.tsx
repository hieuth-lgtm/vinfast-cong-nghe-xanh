"use client";

import { useMemo, useState } from "react";
import { formatVnd } from "@/lib/format";

type BikeOption = {
  slug: string;
  name: string;
  price: number;
};

export function InstallmentCalculator({ bikes }: { bikes: BikeOption[] }) {
  const [slug, setSlug] = useState(bikes[0]?.slug || "");
  const [prepayRate, setPrepayRate] = useState(0.3);
  const [months, setMonths] = useState(12);
  const [annualRate, setAnnualRate] = useState(0);

  const selected = bikes.find((bike) => bike.slug === slug) || bikes[0];
  const result = useMemo(() => {
    if (!selected) return null;
    const prepay = Math.round(selected.price * prepayRate);
    const loan = selected.price - prepay;
    const monthlyRate = annualRate / 12 / 100;
    const monthly =
      monthlyRate === 0
        ? loan / months
        : (loan * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);
    return {
      prepay,
      monthly: Math.round(monthly),
      loan,
    };
  }, [selected, prepayRate, months, annualRate]);

  if (!selected || !result) return null;

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-8">
      <h2 className="text-2xl font-semibold tracking-tight">Dự toán trả góp</h2>
      <p className="mt-2 text-sm text-neutral-500">
        Kết quả mang tính ước tính. Lãi suất và điều kiện vay thực tế do đối tác tài chính quyết định.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Chọn dòng xe</span>
          <select className="field" value={slug} onChange={(event) => setSlug(event.target.value)}>
            {bikes.map((bike) => (
              <option key={bike.slug} value={bike.slug}>
                {bike.name} — {formatVnd(bike.price)}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Trả trước</span>
          <select
            className="field"
            value={prepayRate}
            onChange={(event) => setPrepayRate(Number(event.target.value))}
          >
            <option value={0.2}>20%</option>
            <option value={0.3}>30%</option>
            <option value={0.5}>50%</option>
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Kỳ hạn</span>
          <select className="field" value={months} onChange={(event) => setMonths(Number(event.target.value))}>
            <option value={6}>6 tháng</option>
            <option value={12}>12 tháng</option>
            <option value={24}>24 tháng</option>
            <option value={36}>36 tháng</option>
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium">Lãi suất năm ước tính (%)</span>
          <input
            type="number"
            min={0}
            max={30}
            step={0.1}
            className="field"
            value={annualRate}
            onChange={(event) => setAnnualRate(Number(event.target.value))}
          />
        </label>
      </div>

      <div className="mt-6 space-y-3 rounded-2xl bg-neutral-50 p-5 text-sm">
        <div className="flex justify-between gap-4">
          <span>Số tiền trả trước</span>
          <strong>{formatVnd(result.prepay)}</strong>
        </div>
        <div className="flex justify-between gap-4">
          <span>Khoản vay ước tính</span>
          <strong>{formatVnd(result.loan)}</strong>
        </div>
        <div className="flex justify-between gap-4 border-t border-dashed border-neutral-300 pt-3 text-base">
          <span>Trả hàng tháng ước tính</span>
          <strong className="text-[#1464f4]">{formatVnd(result.monthly)}/tháng</strong>
        </div>
      </div>
    </div>
  );
}
