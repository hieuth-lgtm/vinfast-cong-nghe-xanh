import { prisma } from "@/lib/prisma";
import { saveShowroomAction } from "@/app/admin/(panel)/showrooms/actions";

export const dynamic = "force-dynamic";

export default async function AdminShowroomsPage() {
  const showrooms = await prisma.showroom.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Cửa hàng</h1>
      <form action={saveShowroomAction} className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Tên</span><input name="name" className="field" required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Địa chỉ</span><input name="address" className="field" required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Thành phố</span><input name="city" className="field" required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Điện thoại</span><input name="phone" className="field" /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Giờ làm việc</span><input name="hours" className="field" /></label>
        <button className="rounded-xl bg-[#1464f4] px-4 py-2 text-sm font-semibold text-white">Thêm cửa hàng</button>
      </form>
      <div className="space-y-3">
        {showrooms.map((item) => (
          <div key={item.id} className="rounded-2xl border border-neutral-200 bg-white p-4 text-sm">
            <p className="font-semibold">{item.name}</p>
            <p className="text-neutral-500">{item.address} · {item.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
