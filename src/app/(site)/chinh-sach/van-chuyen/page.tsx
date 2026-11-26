import type { Metadata } from "next";
import { PolicyShell } from "@/components/policy-shell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chính sách vận chuyển",
  description: `Chính sách giao nhận xe tại ${siteConfig.name}.`,
};

export default function ShippingPolicyPage() {
  return (
    <PolicyShell title="Chính sách vận chuyển & giao nhận">
      <section>
        <h2 className="text-base font-semibold text-neutral-900">1. Phạm vi giao nhận</h2>
        <p className="mt-2">
          {siteConfig.name} hỗ trợ giao nhận xe tại showroom/điểm bán hoặc giao tận nơi theo thỏa thuận với khách hàng
          (tùy khu vực và điều kiện vận chuyển tại thời điểm mua).
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">2. Thời gian giao xe</h2>
        <p className="mt-2">
          Thời gian giao xe phụ thuộc tình trạng tồn kho, màu sắc/phiên bản đã chọn và tiến độ hoàn tất hồ sơ thanh toán.
          Tư vấn viên sẽ thông báo lịch giao cụ thể sau khi hợp đồng/đặt cọc được xác nhận.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">3. Phí vận chuyển</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Nhận xe tại showroom: theo lịch hẹn, không phát sinh phí vận chuyển.</li>
          <li>Giao tận nơi: phí (nếu có) được báo trước và ghi nhận trên phiếu/hợp đồng.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">4. Kiểm tra khi nhận xe</h2>
        <p className="mt-2">
          Khách hàng nên kiểm tra ngoại thất, phụ kiện đi kèm và giấy tờ trước khi ký nhận.
          Mọi bất thường cần phản ánh ngay cho nhân viên giao nhận/đại lý để được hỗ trợ xử lý.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">5. Liên hệ</h2>
        <p className="mt-2">
          Hotline: {siteConfig.hotlineDisplay} · Email: {siteConfig.email}
        </p>
      </section>
    </PolicyShell>
  );
}
