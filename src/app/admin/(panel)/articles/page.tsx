import { prisma } from "@/lib/prisma";
import { saveArticleAction } from "@/app/admin/(panel)/articles/actions";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const articles = await prisma.article.findMany({ orderBy: { updatedAt: "desc" } });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Tin tức</h1>
      <form action={saveArticleAction} className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Tiêu đề</span><input name="title" className="field" required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Slug</span><input name="slug" className="field" required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Tóm tắt</span><input name="excerpt" className="field" required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Nội dung</span><textarea name="content" className="field" rows={5} required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Chuyên mục</span><input name="category" className="field" defaultValue="Tin tức" /></label>
        <button className="rounded-xl bg-[#1464f4] px-4 py-2 text-sm font-semibold text-white">Đăng bài</button>
      </form>
      <div className="space-y-3">
        {articles.map((item) => (
          <div key={item.id} className="rounded-2xl border border-neutral-200 bg-white p-4 text-sm">
            <p className="font-semibold">{item.title}</p>
            <p className="text-neutral-500">/{item.slug} · {item.published ? "Đã xuất bản" : "Nháp"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
