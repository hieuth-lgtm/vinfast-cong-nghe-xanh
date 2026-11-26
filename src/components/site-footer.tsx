import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

const navLinks = [
  { href: "/xe-may-dien", label: "Xe máy điện" },
  { href: "/so-sanh", label: "So sánh xe" },
  { href: "/uu-dai", label: "Ưu đãi" },
  { href: "/tra-gop", label: "Trả góp" },
  { href: "/he-thong-cua-hang", label: "Showroom & Đại lý" },
  { href: "/tin-tuc", label: "Tin tức" },
];

const policyLinks = [
  { href: "/chinh-sach/bao-mat", label: "Bảo mật thông tin" },
  { href: "/chinh-sach/dieu-khoan", label: "Điều khoản sử dụng" },
  { href: "/chinh-sach/mua-hang", label: "Mua hàng" },
  { href: "/chinh-sach/bao-hanh", label: "Bảo hành" },
  { href: "/chinh-sach/van-chuyen", label: "Vận chuyển" },
  { href: "/chinh-sach/doi-tra", label: "Đổi trả" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-neutral-50 text-neutral-700">
      <div className="mx-auto w-full max-w-7xl px-5 pt-8 pb-3">
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-12">
          <div className="sm:col-span-3 lg:col-span-5 lg:pr-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/img/vinfast-logo.webp" alt="VinFast" width={180} height={36} className="h-9 w-auto" />
              <span className="h-9 w-px bg-neutral-300" />
              <span className="flex flex-col leading-tight">
                <span className="whitespace-nowrap text-base font-semibold tracking-tight text-[#1464f4]">
                  CÔNG NGHỆ <span className="text-[#00a862]">XANH</span>
                </span>
                <span className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.08em] text-neutral-500">
                  Đại lý xe máy điện VinFast
                </span>
              </span>
            </Link>
            <div className="mt-6 space-y-2 text-sm leading-6 text-neutral-600">
              <p className="font-semibold text-neutral-900">{siteConfig.legal.companyName}</p>
              <p>MST/MSDN: {siteConfig.legal.taxCode}</p>
              <p className="whitespace-nowrap">Địa chỉ: E6/159-160 Quốc Lộ 50, Xã Bình Hưng, TP.HCM</p>
              <p>Người đại diện theo pháp luật: {siteConfig.legal.representative}</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-neutral-900">Khám phá</p>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-blue-600">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-sm font-semibold text-neutral-900">Chính sách</p>
            <ul className="mt-4 space-y-3 text-sm">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-blue-600">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-neutral-900">Dịch vụ khách hàng</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={`tel:${siteConfig.hotline}`} className="flex items-center gap-2 text-blue-600 hover:underline">
                  <PhoneIcon />
                  {siteConfig.hotlineDisplay}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.hotline2}`} className="flex items-center gap-2 text-blue-600 hover:underline">
                  <PhoneIcon />
                  {siteConfig.hotline2Display}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-blue-600 hover:underline">
                  <MailIcon />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="flex flex-col gap-3 border-t border-neutral-200 sm:flex-row sm:items-center sm:justify-between"
          style={{ marginTop: 20, paddingTop: 12, paddingBottom: 4 }}
        >
          <div className="flex items-center gap-6">
            <div className="flex shrink-0 flex-col items-center gap-1">
              <a
                href={siteConfig.legal.moitVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Đã thông báo Bộ Công Thương"
                className="transition hover:opacity-90"
              >
                <Image
                  src={siteConfig.legal.moitBadgeSrc}
                  alt="Đã thông báo Bộ Công Thương"
                  width={130}
                  height={49}
                  className="h-11 w-auto"
                />
              </a>
              <p className="text-[11px] font-medium text-neutral-800">Website Thử Nghiệm</p>
            </div>
            <p className="text-[11px] leading-4 text-neutral-500">
              VinFast Công Nghệ Xanh. All rights reserved.
              <br />© Copyright {new Date().getFullYear()}
            </p>
          </div>
          <p className="text-[11px] text-neutral-500">Đại lý ủy quyền xe máy điện VinFast</p>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2.2 2.2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden>
      <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm8 7.2L5 7.6V17h14V7.6l-7 4.6zM5.8 7l6.2 4 6.2-4H5.8z" />
    </svg>
  );
}
