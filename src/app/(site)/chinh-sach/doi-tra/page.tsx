import type { Metadata } from "next";
import { PolicyShell } from "@/components/policy-shell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chính sách đổi trả",
  description: `Chính sách đổi trả xe tại ${siteConfig.name}.`,
};

export default function ReturnPolicyPage() {
  return (
    <PolicyShell title="Chính sách đổi trả">
      <section>
        <h2 className="text-base font-semibold text-neutral-900">1. Nguyên tắc</h2>
        <p className="mt-2">
          Xe máy điện là sản phẩm có giá trị cao và điều kiện đổi/trả được thực hiện theo hợp đồng mua bán,
          chính sách của nhà sản xuất và quy định bảo vệ người tiêu dùng hiện hành.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">2. Trường hợp được xem xét đổi/trả</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Xe giao không đúng mẫu/màu/phiên bản đã thỏa thuận trên hợp đồng.</li>
          <li>Lỗi kỹ thuật thuộc trách nhiệm nhà sản xuất và đủ điều kiện xử lý theo chính sách bảo hành/đổi trả chính hãng.</li>
          <li>Các trường hợp khác được ghi rõ trong hợp đồng hoặc văn bản thỏa thuận bổ sung.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">3. Trường hợp không áp dụng</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Đã sử dụng, trầy xước, hư hỏng do người dùng hoặc bên thứ ba.</li>
          <li>Thay đổi nhu cầu cá nhân sau khi đã nhận xe và ký nghiệm thu (trừ thỏa thuận riêng).</li>
          <li>Mất/thiếu giấy tờ, phụ kiện đi kèm theo quy định đổi trả.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">4. Quy trình yêu cầu</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Liên hệ hotline {siteConfig.hotlineDisplay} hoặc đến điểm bán trong thời hạn thỏa thuận.</li>
          <li>Cung cấp hợp đồng/hóa đơn và mô tả lý do đổi/trả.</li>
          <li>Đại lý kiểm tra tình trạng xe và phản hồi phương án xử lý.</li>
        </ol>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">5. Lưu ý về đặt cọc</h2>
        <p className="mt-2">
          Việc hoàn trả khoản đặt cọc (nếu có) tuân theo điều khoản trên phiếu đặt cọc/hợp đồng đã ký.
        </p>
      </section>
    </PolicyShell>
  );
}
