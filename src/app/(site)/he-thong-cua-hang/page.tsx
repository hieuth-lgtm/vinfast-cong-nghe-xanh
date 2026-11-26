import { prisma } from "@/lib/prisma";
import { LeadForm } from "@/components/lead-form";

export const dynamic = "force-dynamic";

export default async function ShowroomsPage() {
  const showrooms = await prisma.showroom.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="mx-auto w-full max-w-[1100px] px-5 py-10">
      <h1 className="text-4xl font-semibold tracking-tight">Hệ thống cửa hàng</h1>
      <p className="mt-3 text-neutral-600">Điểm bán và tư vấn VinFast Công Nghệ Xanh.</p>
      <div className="mt-8 grid gap-4">
        {showrooms.map((item) => (
          <article key={item.id} className="rounded-3xl border border-neutral-200 p-6">
            <h2 className="text-xl font-semibold">{item.name}</h2>
            <p className="mt-2 text-sm text-neutral-600">{item.address}</p>
            <p className="mt-1 text-sm text-neutral-500">{item.city}</p>
            {item.phone ? <p className="mt-3 text-sm">Hotline: {item.phone}</p> : null}
            {item.hours ? <p className="text-sm text-neutral-500">{item.hours}</p> : null}
          </article>
        ))}
      </div>
      <div className="mt-10 max-w-xl">
        <LeadForm type="CONSULT" title="Đăng ký tư vấn tại cửa hàng" />
      </div>
    </div>
  );
}
