import { prisma } from "@/lib/prisma";
import { savePromotionAction } from "@/app/admin/(panel)/promotions/actions";

export const dynamic = "force-dynamic";

export default async function AdminPromotionsPage() {
  const promotions = await prisma.promotion.findMany({ orderBy: { updatedAt: "desc" } });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Ưu đãi</h1>
      <form action={savePromotionAction} className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Thêm / cập nhật ưu đãi</h2>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Tiêu đề</span><input name="title" className="field" required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Slug</span><input name="slug" className="field" required placeholder="uu-dai-thang-11" /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Tóm tắt</span><input name="summary" className="field" required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Nội dung</span><textarea name="content" className="field" rows={4} required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Nhãn ưu đãi</span><input name="discountNote" className="field" placeholder="Đến 6 triệu" /></label>
        <button className="rounded-xl bg-[#1464f4] px-4 py-2 text-sm font-semibold text-white">Lưu ưu đãi</button>
      </form>
      <div className="space-y-3">
        {promotions.map((item) => (
          <div key={item.id} className="rounded-2xl border border-neutral-200 bg-white p-4 text-sm">
            <p className="font-semibold">{item.title}</p>
            <p className="text-neutral-500">/{item.slug} · {item.isActive ? "Đang mở" : "Ẩn"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
