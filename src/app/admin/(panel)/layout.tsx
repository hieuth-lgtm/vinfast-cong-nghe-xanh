"use client";

import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { useState } from "react";
import { logoutAction } from "@/app/admin/(auth)/logout-action";

const nav = [
  { href: "/admin", label: "Tổng quan", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { href: "/admin/products", label: "Sản phẩm", icon: "M3 3v18h18V3H3zm2 16L2.038 7.548a2 2 0 013.476-3.476L5 5.618V6h4v2H6.418L9.48 9.48a2 2 0 012.828-2.828L13.686 5H17v2h-2v2.314c0 .612-.185 1.19-.512 1.692l-3.314 5z" },
  { href: "/admin/leads", label: "Khách hàng", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zm-7 4a5 5 0 11-10 0 5 5 0 0110 0z" },
  { href: "/admin/banners", label: "Banner", icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" },
  { href: "/admin/promotions", label: "Ưu đãi", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { href: "/admin/showrooms", label: "Cửa hàng", icon: "M3 10h18M3 10v15a2 2 0 002 2h12a2 2 0 002-2V10M3 10l2 2m-3 4h18M5 14v-4a2 2 0 012-2h14a2 2 0 012 2v4M5 14l2 2m-2-2h18m-9 2v-4m-9 0V6m15 12v-4m0 4a2 2 0 012-2h14a2 2 0 012 2v4m-15-10l2-2m11 2v-4a2 2 0 012-2h14a2 2 0 012 2v4M11 6l2 2" },
  { href: "/admin/articles", label: "Tin tức", icon: "M20 12H4" },
];

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#1464f4]">VinFast</span>
            <p className="text-sm font-semibold text-neutral-900">CMS · Công Nghệ Xanh</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="rounded-xl border border-neutral-200 px-3 py-1.5 text-sm text-[#1464f4] transition hover:bg-[#1464f4]/5">
              Xem website
            </Link>
            <form action={logoutAction}>
              <button className="rounded-xl border border-neutral-200 px-3 py-1.5 text-sm text-neutral-700 transition hover:bg-neutral-100">
                Đăng xuất
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="mx-auto grid w-full max-w-[1320px] gap-6 px-5 py-6 lg:grid-cols-[240px_1fr]">
        <aside className={`h-fit rounded-2xl border border-neutral-200 bg-white p-3 transition-all duration-300 ${collapsed ? "w-16" : ""}`}>
          <nav className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="w-full flex items-center justify-center rounded-xl px-3 py-2 text-neutral-500 hover:bg-neutral-50 transition-colors"
              aria-label="Thu gọn menu"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 35H4l2-3m0 0l2-3m-2 3V3m0 0l2-3m-2 3v18M4 15l2-3m0 0l2-3m-2 3V3m0 0l2-3m-2 3v18" /></svg>
            </button>
            {!collapsed && (
              <>
                {nav.map((item) => (
                  <Link key={item.href} href={item.href} className="rounded-xl px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors">
                    <svg className="mr-2 h-4 w-4 shrink-0 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} /></svg>
                    {item.label}
                  </Link>
                ))}
              </>
            )}
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
