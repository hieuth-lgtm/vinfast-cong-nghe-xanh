import type { Metadata } from "next";
import { PolicyShell } from "@/components/policy-shell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chính sách bảo mật",
  description: `Chính sách bảo vệ dữ liệu cá nhân của ${siteConfig.name}.`,
};

export default function PrivacyPage() {
  return (
    <PolicyShell title="Chính sách bảo mật & bảo vệ dữ liệu cá nhân">
      <section>
        <h2 className="text-base font-semibold text-neutral-900">1. Phạm vi áp dụng</h2>
        <p className="mt-2">
          Chính sách này áp dụng cho việc thu thập, lưu trữ, sử dụng và bảo vệ dữ liệu cá nhân khi Quý khách
          truy cập website {siteConfig.url}, đăng ký tư vấn, đăng ký lái thử, yêu cầu báo giá hoặc liên hệ với{" "}
          {siteConfig.name} (sau đây gọi là “Chúng tôi”).
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">2. Căn cứ pháp lý</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Luật Bảo vệ dữ liệu cá nhân và các văn bản hướng dẫn thi hành.</li>
          <li>Nghị định về bảo vệ dữ liệu cá nhân hiện hành.</li>
          <li>Các quy định về thương mại điện tử và bảo vệ người tiêu dùng tại Việt Nam.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">3. Dữ liệu được thu thập</h2>
        <p className="mt-2">Tùy theo tương tác, Chúng tôi có thể thu thập:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Họ tên, số điện thoại, email.</li>
          <li>Khu vực/tỉnh thành quan tâm, mẫu xe quan tâm, nhu cầu tư vấn.</li>
          <li>Nội dung ghi chú Quý khách tự cung cấp.</li>
          <li>Thông tin kỹ thuật cơ bản khi truy cập website (địa chỉ IP, loại trình duyệt, thời điểm truy cập) phục vụ vận hành và bảo mật hệ thống.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">4. Mục đích xử lý</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Liên hệ tư vấn mua xe, báo giá, lịch lái thử và hỗ trợ trả góp.</li>
          <li>Chăm sóc khách hàng, phản hồi yêu cầu và khiếu nại.</li>
          <li>Cải thiện chất lượng dịch vụ, nội dung website và trải nghiệm người dùng.</li>
          <li>Tuân thủ nghĩa vụ pháp lý khi có yêu cầu hợp lệ từ cơ quan nhà nước có thẩm quyền.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">5. Chia sẻ dữ liệu</h2>
        <p className="mt-2">
          Chúng tôi không bán dữ liệu cá nhân cho bên thứ ba. Dữ liệu chỉ được chia sẻ khi cần thiết cho mục đích tư vấn/bán hàng
          (ví dụ: đơn vị vận hành hệ thống, đối tác hỗ trợ liên hệ trong phạm vi ủy quyền), hoặc theo yêu cầu của pháp luật.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">6. Thời gian lưu trữ & bảo mật</h2>
        <p className="mt-2">
          Dữ liệu được lưu trữ trong thời gian cần thiết để phục vụ tư vấn và chăm sóc khách hàng, hoặc theo thời hạn pháp luật quy định.
          Chúng tôi áp dụng các biện pháp kỹ thuật và tổ chức phù hợp để hạn chế truy cập trái phép, mất mát hoặc lộ lọt thông tin.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">7. Quyền của chủ thể dữ liệu</h2>
        <p className="mt-2">
          Quý khách có quyền yêu cầu được biết, chỉnh sửa, hạn chế xử lý hoặc xóa dữ liệu cá nhân (trong phạm vi pháp luật cho phép)
          bằng cách liên hệ hotline{" "}
          <a href={`tel:${siteConfig.hotline}`} className="font-medium text-[#1464f4]">
            {siteConfig.hotlineDisplay}
          </a>{" "}
          hoặc email {siteConfig.email}.
        </p>
      </section>

      <section>
        <h2 className="text-base font-semibold text-neutral-900">8. Liên hệ</h2>
        <p className="mt-2">
          {siteConfig.legal.companyName}
          <br />
          Địa chỉ: {siteConfig.address}
          <br />
          Hotline: {siteConfig.hotlineDisplay}
          <br />
          Email: {siteConfig.email}
        </p>
      </section>
    </PolicyShell>
  );
}
