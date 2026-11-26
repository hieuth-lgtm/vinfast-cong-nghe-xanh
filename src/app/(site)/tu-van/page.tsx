import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { getProductBySlug } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Đăng ký tư vấn",
  description: "Để lại thông tin để nhận tư vấn mua xe máy điện VinFast tại đại lý Công Nghệ Xanh.",
};

type SearchParams = Promise<{ xe?: string }>;

export default async function ConsultPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const product = params.xe ? await getProductBySlug(params.xe) : null;

  return (
    <div className="mx-auto grid w-full max-w-[1000px] gap-10 px-5 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-900">Đăng ký tư vấn</h1>
        <p className="mt-3 text-neutral-600">
          Để lại thông tin, chuyên viên VinFast Công Nghệ Xanh sẽ liên hệ tư vấn mua xe, ưu đãi và lịch hẹn phù hợp.
        </p>
        <div className="mt-8 space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex shrink-0 items-center justify-center rounded-lg bg-[#1464f4]/10 p-3 text-[#1464f4]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Phản hồi nhanh</p>
              <p className="text-neutral-600 text-sm">Qua điện thoại, Zalo hoặc email trong 24h</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex shrink-0 items-center justify-center rounded-lg bg-[#00a862]/10 p-3 text-[#00a862]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Tư vấn đúng phân khúc</p>
              <p className="text-neutral-600 text-sm">Từ học sinh, công sở đến cao cấp, chúng tôi có mẫu xe phù hợp</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex shrink-0 items-center justify-center rounded-lg bg-neutral-100 p-3 text-neutral-600">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Hỗ trợ thủ tục</p>
              <p className="text-neutral-600 text-sm">Giao xe, đăng ký và hỗ trợ trả góp linh hoạt</p>
            </div>
          </div>
        </div>
      </div>
      <LeadForm
        type="CONSULT"
        productId={product?.id}
        productName={product?.name}
        title="Form đăng ký tư vấn"
        submitLabel="Gửi yêu cầu"
      />
    </div>
  );
}
