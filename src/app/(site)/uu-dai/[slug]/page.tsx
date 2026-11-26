import { notFound } from "next/navigation";
import { LeadForm } from "@/components/lead-form";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export default async function PromotionDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const promo = await prisma.promotion.findUnique({ where: { slug } });
  if (!promo || !promo.isActive) notFound();

  return (
    <div className="mx-auto grid w-full max-w-[1100px] gap-8 px-5 py-10 lg:grid-cols-[1.1fr_0.9fr]">
      <article>
        <p className="text-sm text-[#1464f4]">{promo.discountNote || "Ưu đãi"}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{promo.title}</h1>
        <p className="mt-4 text-neutral-600">{promo.summary}</p>
        <div className="prose mt-6 max-w-none whitespace-pre-wrap text-sm leading-relaxed text-neutral-700">
          {promo.content}
        </div>
      </article>
      <LeadForm type="CONSULT" title="Đăng ký nhận ưu đãi" submitLabel="Nhận tư vấn ưu đãi" />
    </div>
  );
}
