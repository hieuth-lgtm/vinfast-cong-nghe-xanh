import { prisma } from "@/lib/prisma";
import { saveBannerAction } from "@/app/admin/(panel)/banners/actions";

export const dynamic = "force-dynamic";

export default async function AdminBannersPage() {
  const banners = await prisma.banner.findMany({ orderBy: { sortOrder: "asc" } });
  const banner = banners[0];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Banner trang chủ</h1>
      <form action={saveBannerAction} className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
        {banner ? <input type="hidden" name="id" value={banner.id} /> : null}
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Tiêu đề</span><input name="title" className="field" defaultValue={banner?.title || ""} required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Mô tả</span><input name="subtitle" className="field" defaultValue={banner?.subtitle || ""} /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Ảnh desktop</span><input name="imageDesktop" className="field" defaultValue={banner?.imageDesktop || "/img/hero-desktop.webp"} required /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">Ảnh mobile</span><input name="imageMobile" className="field" defaultValue={banner?.imageMobile || "/img/hero-mobile.webp"} /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">CTA label</span><input name="ctaLabel" className="field" defaultValue={banner?.ctaLabel || ""} /></label>
        <label className="block text-sm"><span className="mb-1.5 block font-medium">CTA link</span><input name="ctaHref" className="field" defaultValue={banner?.ctaHref || "/xe-may-dien"} /></label>
        <button className="rounded-xl bg-[#1464f4] px-4 py-2 text-sm font-semibold text-white">Lưu banner</button>
      </form>
    </div>
  );
}
