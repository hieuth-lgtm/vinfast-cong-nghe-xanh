import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tuyển dụng",
  description: `Cơ hội nghề nghiệp tại ${siteConfig.name} — đại lý xe máy điện VinFast.`,
};

export default function CareersPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1100px] gap-8 px-5 py-10 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight">Tuyển dụng</h1>
        <p className="mt-3 text-neutral-600">
          Gia nhập đội ngũ {siteConfig.name} — cùng tư vấn và đồng hành cùng khách hàng chuyển đổi xanh.
        </p>
        <div className="mt-6 space-y-3 text-sm leading-6 text-neutral-700">
          <p>
            Chúng tôi thường xuyên tuyển nhân sự tư vấn bán hàng, chăm sóc khách hàng và kỹ thuật dịch vụ xe máy điện
            VinFast.
          </p>
          <p>
            Ứng viên gửi CV về email{" "}
            <a href={`mailto:${siteConfig.email}`} className="font-medium text-[#1464f4]">
              {siteConfig.email}
            </a>{" "}
            hoặc để lại thông tin bên cạnh để được liên hệ lại.
          </p>
          <p>
            Hotline:{" "}
            <a href={`tel:${siteConfig.hotline}`} className="font-medium text-[#1464f4]">
              {siteConfig.hotlineDisplay}
            </a>
          </p>
        </div>
      </div>
      <LeadForm
        type="CAREER"
        title="Ứng tuyển / để lại thông tin"
        submitLabel="Gửi hồ sơ ứng tuyển"
      />
    </div>
  );
}
