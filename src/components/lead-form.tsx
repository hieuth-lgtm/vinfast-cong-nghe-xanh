"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { TextArea } from "@/components/ui/textarea";

type LeadFormProps = {
  type?: "CONSULT" | "TEST_DRIVE" | "QUOTE" | "INSTALLMENT" | "CAREER";
  productId?: string;
  productName?: string;
  title?: string;
  submitLabel?: string;
  description?: string;
};

const needOptionsByType: Record<NonNullable<LeadFormProps["type"]>, string[]> = {
  CONSULT: ["Tư vấn mua xe", "Đăng ký lái thử", "Nhận báo giá", "Tư vấn trả góp"],
  TEST_DRIVE: ["Đăng ký lái thử", "Tư vấn mua xe", "Nhận báo giá"],
  QUOTE: ["Nhận báo giá", "Tư vấn mua xe", "Tư vấn trả góp"],
  INSTALLMENT: ["Tư vấn trả góp", "Tư vấn mua xe", "Nhận báo giá"],
  CAREER: ["Tư vấn bán hàng", "Chăm sóc khách hàng", "Kỹ thuật / dịch vụ", "Khác"],
};

export function LeadForm({
  type = "CONSULT",
  productId,
  productName,
  title = "Đăng ký tư vấn",
  submitLabel = "Gửi yêu cầu",
  description,
}: LeadFormProps) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const isCareer = type === "CAREER";
  const needOptions = needOptionsByType[type];
  const dealerName = process.env.NEXT_PUBLIC_DEALER_NAME || "VinFast Công Nghệ Xanh";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage(null);
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      fullName: String(formData.get("fullName") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      city: String(formData.get("city") || ""),
      need: String(formData.get("need") || ""),
      note: String(formData.get("note") || ""),
      type,
      productId,
      productName: productName || String(formData.get("productName") || ""),
      consent: formData.get("consent") === "on",
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Không gửi được yêu cầu.");
      }
      setMessage(
        isCareer
          ? "Cảm ơn bạn đã ứng tuyển. Bộ phận nhân sự sẽ liên hệ nếu hồ sơ phù hợp."
          : "Cảm ơn bạn. Tư vấn viên sẽ liên hệ trong thời gian sớm nhất.",
      );
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Có lỗi xảy ra.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-6 md:p-8 shadow-sm">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">{title}</h2>
        <p className="mt-2 text-sm text-neutral-500">
          {description ||
            (isCareer
              ? `Điền thông tin để ứng tuyển tại ${dealerName}.`
              : `Điền thông tin để nhận tư vấn từ ${dealerName}.`)}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          label="Họ và tên *"
          name="fullName"
          required
          placeholder="Nguyễn Văn An"
          hint="Họ tên của bạn sẽ được giữ kín mật"
        />
        <Input
          label="Số điện thoại *"
          name="phone"
          required
          type="tel"
          placeholder="09xx xxx xxx"
          hint="Chúng tôi sẽ gọi hoặc nhắn Zalo để xác nhận"
        />
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="email@gmail.com"
          hint="Để nhận báo giá và ưu đãi qua email"
        />
        <Input
          label="Khu vực"
          name="city"
          placeholder="TP. Hồ Chí Minh"
          defaultValue="TP. Hồ Chí Minh"
          hint="Để tư vấn viên liên hệ showroom gần nhất"
        />
      </div>

      {!isCareer ? (
        !productName ? (
          <Input
            label="Dòng xe quan tâm"
            name="productName"
            placeholder="Evo Grand II, Vero X..."
            hint="Bỏ trống nếu bạn chưa chọn mẫu xe"
          />
        ) : (
          <div className="rounded-xl bg-neutral-50 p-4 text-sm text-neutral-700">
            <p className="font-medium">Xe quan tâm</p>
            <p className="mt-1">{productName}</p>
          </div>
        )
      ) : null}

      <Select
        label={isCareer ? "Vị trí ứng tuyển" : "Nhu cầu"}
        name="need"
        defaultValue={needOptions[0]}
      >
        {needOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </Select>

      <TextArea
        label="Ghi chú"
        name="note"
        rows={3}
        placeholder={isCareer ? "Kinh nghiệm, mức lương mong muốn..." : "Thời gian liên hệ mong muốn..."}
      />

      <label className="flex items-start gap-3 text-sm text-neutral-600">
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 rounded border-neutral-300 text-[#1464f4] focus:ring-[#1464f4]" />
        <span className="leading-relaxed">
          Tôi đồng ý với{" "}
          <a href="/chinh-sach/bao-mat" className="font-medium text-[#1464f4] underline-offset-2 hover:underline">
            chính sách bảo mật
          </a>{" "}
          {isCareer ? "và việc liên hệ tuyển dụng từ đại lý." : "và việc liên hệ tư vấn từ đại lý."}
        </span>
      </label>

      {message ? (
        <p className="rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3 text-sm text-emerald-700">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-[#1464f4] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b4bcc] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? "Đang gửi..." : submitLabel}
      </button>
    </form>
  );
}
