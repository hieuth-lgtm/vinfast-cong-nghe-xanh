"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Trang chủ" },
  { href: "/lien-he", label: "Giới thiệu" },
  { href: "/xe-may-dien", label: "Sản phẩm" },
  { href: "/he-thong-cua-hang", label: "Hệ thống cửa hàng" },
  { href: "/tin-tuc", label: "Tin tức" },
  { href: "/tuyen-dung", label: "Tuyển dụng" },
  { href: "/uu-dai", label: "Ưu đãi" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-50 overflow-x-clip border-b border-black/5 bg-white/95 backdrop-blur">
      <style>{`
        .cnx-header-row {
          margin: 0 auto;
          display: flex;
          height: 74px;
          width: 100%;
          max-width: 1600px;
          align-items: center;
          gap: 16px;
          padding: 0 24px;
          box-sizing: border-box;
        }
        .cnx-desktop-nav {
          display: none;
          flex: 1 1 auto;
          min-width: 0;
          align-items: center;
          justify-content: space-evenly;
          padding: 0 8px;
        }
        .cnx-menu-btn {
          display: inline-flex;
          height: 40px;
          width: 40px;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          border: 1px solid #e5e7eb;
          background: #fff;
        }
        @media (min-width: 1024px) {
          .cnx-desktop-nav { display: flex !important; }
          .cnx-menu-btn { display: none !important; }
          .cnx-mobile-panel { display: none !important; }
        }
      `}</style>

      <div className="cnx-header-row">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          style={{ display: "flex", flexShrink: 0, alignItems: "center", gap: 10 }}
        >
          <Image src="/img/vinfast-logo.webp" alt="VinFast" width={160} height={32} className="h-9 w-auto" priority />
          <span style={{ width: 1, height: 28, background: "#e5e7eb" }} className="hidden sm:block" />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="whitespace-nowrap text-lg font-bold tracking-tight text-[#1464f4] xl:text-xl">
              CÔNG NGHỆ <span className="text-[#00a862]">XANH</span>
            </span>
            <span className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.08em] text-neutral-500">
              Đại lý xe máy điện VinFast
            </span>
          </span>
        </Link>

        <nav className="cnx-desktop-nav">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  position: "relative",
                  flexShrink: 0,
                  whiteSpace: "nowrap",
                  padding: "4px 6px",
                  fontSize: 13,
                  fontWeight: active ? 700 : 400,
                  color: active ? "#1464f4" : "#404040",
                  textDecoration: "none",
                }}
              >
                {link.label}
                {active ? (
                  <span
                    style={{
                      position: "absolute",
                      left: 6,
                      right: 6,
                      bottom: 0,
                      height: 2,
                      borderRadius: 999,
                      background: "#1464f4",
                    }}
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div style={{ display: "flex", flexShrink: 0, alignItems: "center", gap: 8 }}>
          <Link
            href="/lai-thu"
            className="hidden sm:inline-flex"
            style={{
              whiteSpace: "nowrap",
              borderRadius: 4,
              background: "#1464f4",
              padding: "8px 14px",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Đặt lịch lái thử &gt;
          </Link>
          <button
            type="button"
            className="cnx-menu-btn"
            aria-label="Mở menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span style={{ fontSize: 18 }}>{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="cnx-mobile-panel border-t border-neutral-100 bg-white px-5 py-4">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: "4px 0",
                  fontSize: 16,
                  fontWeight: 400,
                  color: "#262626",
                  textDecoration: "none",
                }}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/lai-thu"
              style={{
                marginTop: 4,
                borderRadius: 4,
                background: "#1464f4",
                padding: "10px 16px",
                textAlign: "center",
                fontSize: 14,
                fontWeight: 600,
                textTransform: "uppercase",
                color: "#fff",
                textDecoration: "none",
              }}
              onClick={() => setOpen(false)}
            >
              Đặt lịch lái thử &gt;
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
