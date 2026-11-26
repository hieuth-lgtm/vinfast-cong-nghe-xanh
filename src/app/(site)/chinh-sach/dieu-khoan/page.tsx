import type { Metadata } from "next";
import { PolicyShell } from "@/components/policy-shell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Điều khoản sử dụng",
  description: `Điều khoản sử dụng website ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <PolicyShell title="Điều khoản sử dụng website">
      <section>
        <h2 className="text-base font-semibold text-neutral-900">1. Chấp nhận điều khoản</h2>
        <p className="mt-2">
          Khi truy cập và sử dụng website {siteConfig.url}, Quý khách được xem là đã đọc, hiểu và đồng ý với các điều khoản này.
          Nếu không đồng ý, vui lòng ngừng sử dụng website.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">2. Mục đích website</h2>
        <p className="mt-2">
          Website cung cấp thông tin sản phẩm xe máy điện VinFast, chương trình ưu đãi, công cụ so sánh/trả góp mang tính tham khảo,
          và tiếp nhận yêu cầu tư vấn, lái thử từ khách hàng quan tâm. Việc đặt cọc, ký hợp đồng mua bán thực hiện trực tiếp tại đại lý
          hoặc theo quy trình bán hàng chính thức được xác nhận bởi tư vấn viên.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">3. Thông tin trên website</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Giá, thông số, hình ảnh và ưu đãi có thể thay đổi theo từng thời điểm mà không cần báo trước.</li>
          <li>Hình ảnh sản phẩm mang tính minh họa; màu sắc/chi tiết thực tế có thể khác nhẹ so với ảnh đăng tải.</li>
          <li>Quý khách nên xác nhận lại thông tin với tư vấn viên trước khi quyết định mua.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">4. Nghĩa vụ người dùng</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Cung cấp thông tin trung thực khi đăng ký tư vấn/lái thử.</li>
          <li>Không sử dụng website để spam, tấn công hệ thống hoặc phát tán nội dung bất hợp pháp.</li>
          <li>Không sao chép, tái sử dụng nội dung vì mục đích thương mại khi chưa được đồng ý bằng văn bản.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">5. Sở hữu trí tuệ</h2>
        <p className="mt-2">
          Thương hiệu VinFast thuộc quyền sở hữu của chủ sở hữu tương ứng. Nội dung do {siteConfig.name} biên soạn trên website
          (bố cục, bài viết, tài liệu tư vấn) thuộc quyền quản lý của đại lý, trừ phần thuộc về bên thứ ba.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">6. Giới hạn trách nhiệm</h2>
        <p className="mt-2">
          Chúng tôi nỗ lực duy trì thông tin chính xác nhưng không cam kết website luôn không gián đoạn hoặc hoàn toàn không có sai sót kỹ thuật.
          Trong phạm vi pháp luật cho phép, Chúng tôi không chịu trách nhiệm đối với thiệt hại phát sinh từ việc sử dụng thông tin mang tính tham khảo trên website
          mà chưa được xác nhận chính thức.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">7. Luật áp dụng</h2>
        <p className="mt-2">
          Điều khoản này được điều chỉnh bởi pháp luật Việt Nam. Mọi tranh chấp sẽ ưu tiên giải quyết thông qua thương lượng;
          nếu không đạt được thỏa thuận, sẽ được giải quyết tại cơ quan có thẩm quyền theo quy định.
        </p>
      </section>
    </PolicyShell>
  );
}
