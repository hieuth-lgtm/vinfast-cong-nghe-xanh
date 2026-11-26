import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { getProductBySlug } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Đăng ký lái thử",
  description: "Trải nghiệm thực tế mẫu xe máy điện VinFast tại đại lý Công Nghệ Xanh.",
};

type SearchParams = Promise<{ xe?: string }>;

export default async function TestDrivePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const product = params.xe ? await getProductBySlug(params.xe) : null;

  return (
    <div className="mx-auto grid w-full max-w-[1000px] gap-10 px-5 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-900">Đăng ký lái thử</h1>
        <p className="mt-3 text-neutral-600">
          Trải nghiệm thực tế mẫu xe bạn quan tâm. Chúng tôi sẽ liên hệ xác nhận lịch và địa điểm.
        </p>
        <div className="mt-8 space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex shrink-0 items-center justify-center rounded-lg bg-[#1464f4]/10 p-3 text-[#1464f4]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Lịch trình linh hoạt</p>
              <p className="text-neutral-600 text-sm">Chọn ngày và giờ lái thử phù hợp với bạn</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex shrink-0 items-center justify-center rounded-lg bg-[#00a862]/10 p-3 text-[#00a862]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.029-.55L12.387 10.175a1.31 1.31 0 00-1.802.801A10 10 0 006.592 12.5c-.363 1.055-.71 2.154-1.039 3.268a2 2 0 00-.383 1.234c-.264 1.034-.497 2.075-.696 3.115a9.86 9.86 0 00-.043 2.045c0 2.866 1.077 5.546 2.949 7.498a9.9 9.9 0 002.886 1.43c.64.213 1.297.376 1.955.482a10 10 0 005.332-.482 9.9 9.9 0 004.105-1.43 22.6 22.6 0 003.002-2.167c.2-.131.424-.237.622-.337M15 15a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Xác nhận nhanh</p>
              <p className="text-neutral-600 text-sm">Nhân viên sẽ gọi xác nhận lịch hẹn sớm nhất</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex shrink-0 items-center justify-center rounded-lg bg-neutral-100 p-3 text-neutral-600">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.324 1.324 0 002.154.243L18.367 7c1.219.815 1.828 2.438 1.615 3.885a4.44 4.44 0 01-.417 2.043L17.23 12h5c.552 0 1.062.273 1.362.716a2.05 2.05 0 010 1.472c-.249.431-.81.71-1.362.716H5.699c-.552 0-1.062-.273-1.362-.716a2.05 2.05 0 010-1.472c.249-.431.81-.71 1.362-.716h3.696l-.078-.132a4.44 4.44 0 01-.417-2.043 21.8 21.8 0 011.615-3.885l2.607-2.443a1.324 1.324 0 00.243-2.154z" /></svg>
            </div>
            <div>
              <p className="font-medium text-neutral-900">Hỗ trợ toàn diện</p>
              <p className="text-neutral-600 text-sm">Tư vấn kỹ thuật và các gói ưu đãi khi mua xe</p>
            </div>
          </div>
        </div>
      </div>
      <LeadForm
        type="TEST_DRIVE"
        productId={product?.id}
        productName={product?.name}
        title="Form đăng ký lái thử"
        submitLabel="Đăng ký lái thử"
      />
    </div>
  );
}
