import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: `Liên hệ với ${siteConfig.name} — đại lý xe máy điện VinFast tại ${siteConfig.address}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1100px] gap-10 px-5 py-12 md:py-16 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-900">Liên hệ</h1>
        <p className="mt-3 text-neutral-600">
          Bạn có thắc mắc về sản phẩm, dịch vụ hoặc cần tư vấn mua xe? Chúng tôi sẵn sàng hỗ trợ bạn.
        </p>
        <div className="mt-8 space-y-5">
          <div className="flex items-start gap-4">
            <div className="flex shrink-0 items-center justify-center rounded-lg bg-[#1464f4]/10 p-3 text-[#1464f4]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22-2L11 8H3zM13 18l-7-8.55a2 2 0 01-.62-1.21l.76-.76a2 2 0 012.81 1.06l2.62 2.62a2 2 0 002.81 0l2.62-2.62a2 2 0 012.81 0l2.62 2.62a2 2 0 002.81 0l.76.76a2 2 0 01-.62 1.21L13 18zM3 3l18 18" /></svg>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Hotline</p>
              <p className="text-neutral-600">
                <a href={`tel:${siteConfig.hotline}`} className="font-medium text-[#1464f4] hover:underline">
                  {siteConfig.hotlineDisplay}
                </a>{" "}
                ·{" "}
                <a href={`tel:${siteConfig.hotline2}`} className="font-medium text-[#1464f4] hover:underline">
                  {siteConfig.hotline2Display}
                </a>
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex shrink-0 items-center justify-center rounded-lg bg-[#00a862]/10 p-3 text-[#00a862]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Zalo</p>
              <p className="text-neutral-600">
                <a href={`https://zalo.me/${siteConfig.zalo}`} className="font-medium text-[#1464f4] hover:underline">
                  {siteConfig.zalo}
                </a>
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex shrink-0 items-center justify-center rounded-lg bg-neutral-100 p-3 text-neutral-600">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22-2L11 8H3zM3 12a1 1 0 011-1h16a1 1 0 110 2H4a1 1 0 01-1-1zM3 16l7.89 5.26a2 2 0 002.22-2L13 18H3z" /></svg>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Email</p>
              <p className="text-neutral-600">
                <a href={`mailto:${siteConfig.email}`} className="font-medium text-[#1464f4] hover:underline">
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="flex shrink-0 items-center justify-center rounded-lg bg-neutral-100 p-3 text-neutral-600">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-2.828-2.828a1.998 1.998 0 010-2.828l4.242-4.242a1.998 1.998 0 012.828 0L16 13.172l4.242-4.242a1.998 1.998 0 012.828 0l2.828 2.828a1.998 1.998 0 010 2.828l-4.242 4.242a1.998 1.998 0 01-2.828 0zM13.414 20.9a1.998 1.998 0 01-2.828 0l-2.828-2.828a1.998 1.998 0 010-2.828l4.242-4.242a1.998 1.998 0 012.828 0L16 13.172l4.242-4.242a1.998 1.998 0 012.828 0l2.828 2.828a1.998 1.998 0 010 2.828l-4.242 4.242a1.998 1.998 0 01-2.828 0zM4 16l4.586-4.586a1.998 1.998 0 012.828 0L11.414 16M4 8l4.586-4.586a1.998 1.998 0 012.828 0L11.414 8M4 8a1.998 1.998 0 010-2.828l2.828-2.828a1.998 1.998 0 012.828 0L16.586 4M16.586 4a1.998 1.998 0 012.828 0l2.828 2.828a1.998 1.998 0 010 2.828L13.414 16M6.343 19.657l-2.828 2.828a1.998 1.998 0 01-2.828 0l-2.828-2.828a1.998 1.998 0 010-2.828l2.828-2.828a1.998 1.998 0 012.828 0l2.828 2.828a1.998 1.998 0 010 2.828z" /></svg>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Địa chỉ</p>
              <p className="text-neutral-600">{siteConfig.address}</p>
            </div>
          </div>
        </div>
      </div>
      <LeadForm title="Gửi thông tin liên hệ" submitLabel="Gửi yêu cầu" />
    </div>
  );
}
