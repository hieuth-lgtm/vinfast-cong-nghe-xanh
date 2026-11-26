import type { Metadata } from "next";
import { PolicyShell } from "@/components/policy-shell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chính sách mua hàng",
  description: `Chính sách mua hàng tại ${siteConfig.name}.`,
};

export default function PurchasePolicyPage() {
  return (
    <PolicyShell title="Chính sách mua hàng">
      <section>
        <h2 className="text-base font-semibold text-neutral-900">1. Đối tượng áp dụng</h2>
        <p className="mt-2">
          Áp dụng cho khách hàng cá nhân/tổ chức mua xe máy điện VinFast tại {siteConfig.name} thông qua tư vấn trên website,
          hotline, Zalo hoặc tại điểm bán.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">2. Quy trình mua hàng</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Đăng ký tư vấn / để lại thông tin trên website hoặc liên hệ hotline.</li>
          <li>Tư vấn viên xác nhận nhu cầu, báo giá, ưu đãi và lịch lái thử (nếu có).</li>
          <li>Khách hàng chọn mẫu xe, màu sắc, hình thức thanh toán (trả thẳng/trả góp).</li>
          <li>Đặt cọc theo chính sách đại lý và ký hợp đồng mua bán.</li>
          <li>Nhận xe, xuất hóa đơn và hướng dẫn bảo hành/sử dụng.</li>
        </ol>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">3. Giá bán & ưu đãi</h2>
        <p className="mt-2">
          Giá niêm yết và chương trình khuyến mại trên website mang tính tham khảo tại thời điểm đăng tải.
          Giá cuối cùng được xác nhận trên hợp đồng/phiếu báo giá. Ưu đãi có thể thay đổi theo từng đợt và điều kiện áp dụng cụ thể.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">4. Thanh toán</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Thanh toán tiền mặt, chuyển khoản hoặc trả góp qua đối tác tài chính (nếu đủ điều kiện).</li>
          <li>Khách hàng vui lòng chỉ chuyển khoản theo hướng dẫn chính thức từ tư vấn viên/đại lý.</li>
          <li>Hóa đơn điện tử/hóa đơn GTGT được xuất theo quy định và thỏa thuận trên hợp đồng.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">5. Đặt cọc</h2>
        <p className="mt-2">
          Khoản đặt cọc nhằm giữ xe/giữ ưu đãi theo thỏa thuận. Điều kiện hoàn/hủy cọc được ghi rõ trong phiếu đặt cọc hoặc hợp đồng.
          Khách hàng cần đọc kỹ trước khi ký xác nhận.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">6. Liên hệ hỗ trợ mua hàng</h2>
        <p className="mt-2">
          Hotline: {siteConfig.hotlineDisplay}
          <br />
          Email: {siteConfig.email}
          <br />
          Địa chỉ: {siteConfig.address}
        </p>
      </section>
    </PolicyShell>
  );
}
