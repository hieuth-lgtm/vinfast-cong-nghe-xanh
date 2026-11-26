import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({ where: { slug } });
  if (!article || !article.published) notFound();

  return (
    <article className="mx-auto w-full max-w-[800px] px-5 py-10">
      <p className="text-sm text-[#1464f4]">{article.category}</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">{article.title}</h1>
      <p className="mt-4 text-neutral-600">{article.excerpt}</p>
      <div className="mt-8 whitespace-pre-wrap text-sm leading-7 text-neutral-800">{article.content}</div>
    </article>
  );
}
