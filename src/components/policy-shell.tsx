import type { ReactNode } from "react";
import Link from "next/link";

const LINKS = [
  { href: "/chinh-sach/bao-mat", label: "Bảo mật" },
  { href: "/chinh-sach/dieu-khoan", label: "Điều khoản" },
  { href: "/chinh-sach/mua-hang", label: "Mua hàng" },
  { href: "/chinh-sach/bao-hanh", label: "Bảo hành" },
  { href: "/chinh-sach/van-chuyen", label: "Vận chuyển" },
  { href: "/chinh-sach/doi-tra", label: "Đổi trả" },
];

export function PolicyShell({
  title,
  updatedAt = "10/11/2026",
  children,
}: {
  title: string;
  updatedAt?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[920px] px-5 py-10">
      <nav className="mb-8 flex flex-wrap gap-2">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600 transition hover:border-neutral-400 hover:text-neutral-900"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-neutral-500">Cập nhật lần cuối: {updatedAt}</p>
      <div className="mt-8 space-y-6 text-sm leading-7 text-neutral-700">{children}</div>
    </div>
  );
}
