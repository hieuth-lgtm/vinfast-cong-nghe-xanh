import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const articles = await prisma.article.findMany({
    where: { published: true },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div className="mx-auto w-full max-w-[1100px] px-5 py-10">
      <h1 className="text-4xl font-semibold tracking-tight">Tin tức</h1>
      <p className="mt-3 text-neutral-600">Cập nhật sản phẩm, ưu đãi và kinh nghiệm sử dụng xe điện.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {articles.map((article) => (
          <Link key={article.id} href={`/tin-tuc/${article.slug}`} className="rounded-3xl border border-neutral-200 p-6 transition hover:border-[#1464f4]">
            <p className="text-sm text-[#1464f4]">{article.category}</p>
            <h2 className="mt-2 text-2xl font-semibold">{article.title}</h2>
            <p className="mt-3 text-sm text-neutral-600">{article.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
