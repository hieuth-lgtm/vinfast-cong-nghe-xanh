import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function PromotionsPage() {
  const promotions = await prisma.promotion.findMany({
    where: { isActive: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="mx-auto w-full max-w-[1100px] px-5 py-10">
      <h1 className="text-4xl font-semibold tracking-tight">Ưu đãi</h1>
      <p className="mt-3 text-neutral-600">Các chương trình đang áp dụng tại VinFast Công Nghệ Xanh.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {promotions.map((promo) => (
          <Link key={promo.id} href={`/uu-dai/${promo.slug}`} className="rounded-3xl border border-neutral-200 p-6 transition hover:border-[#1464f4]">
            <p className="text-sm text-[#1464f4]">{promo.discountNote || "Ưu đãi"}</p>
            <h2 className="mt-2 text-2xl font-semibold">{promo.title}</h2>
            <p className="mt-3 text-sm text-neutral-600">{promo.summary}</p>
          </Link>
        ))}
      </div>
      {!promotions.length ? <p className="mt-8 text-neutral-500">Hiện chưa có chương trình ưu đãi đang mở.</p> : null}
    </div>
  );
}
