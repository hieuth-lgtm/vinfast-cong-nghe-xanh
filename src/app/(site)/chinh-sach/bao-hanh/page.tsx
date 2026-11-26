import type { Metadata } from "next";
import { PolicyShell } from "@/components/policy-shell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chính sách bảo hành",
  description: `Chính sách bảo hành xe máy điện VinFast tại ${siteConfig.name}.`,
};

export default function WarrantyPolicyPage() {
  return (
    <PolicyShell title="Chính sách bảo hành">
      <section>
        <h2 className="text-base font-semibold text-neutral-900">1. Nguyên tắc chung</h2>
        <p className="mt-2">
          Xe máy điện VinFast được bảo hành theo chính sách chính hãng VinFast tại hệ thống xưởng dịch vụ/đại lý được ủy quyền.
          Thời hạn bảo hành xe và pin theo từng dòng sản phẩm (ví dụ một số mẫu có bảo hành pin dài hạn theo công bố của hãng).
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">2. Điều kiện bảo hành</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Xe còn trong thời hạn bảo hành và có đầy đủ giấy tờ/hồ sơ mua hàng hợp lệ.</li>
          <li>Lỗi kỹ thuật thuộc phạm vi bảo hành theo quy định của nhà sản xuất.</li>
          <li>Xe được sử dụng, bảo dưỡng đúng hướng dẫn của hãng.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">3. Trường hợp không thuộc bảo hành</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Hư hỏng do tai nạn, thiên tai, sử dụng sai mục đích hoặc tự ý can thiệp kỹ thuật.</li>
          <li>Hao mòn tự nhiên của vật tư tiêu hao theo thời gian sử dụng.</li>
          <li>Tháo lắp/sửa chữa tại đơn vị không được ủy quyền gây ảnh hưởng đến điều kiện bảo hành.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">4. Quy trình tiếp nhận</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Liên hệ {siteConfig.name} qua hotline {siteConfig.hotlineDisplay} hoặc đến điểm bán/xưởng dịch vụ.</li>
          <li>Cung cấp thông tin xe, mô tả lỗi và giấy tờ liên quan.</li>
          <li>Kỹ thuật viên kiểm tra, xác định phạm vi bảo hành và tiến hành xử lý theo quy trình chính hãng.</li>
        </ol>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">5. Lưu ý</h2>
        <p className="mt-2">
          Chi tiết thời hạn và điều kiện bảo hành cụ thể theo từng mẫu xe được tư vấn viên cung cấp tại thời điểm mua
          và theo tài liệu chính thức của VinFast.
        </p>
      </section>
    </PolicyShell>
  );
}
