"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { logActivity } from "@/lib/activity";

export async function saveBannerAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  const id = String(formData.get("id") || "");
  const data = {
    title: String(formData.get("title") || ""),
    subtitle: String(formData.get("subtitle") || "") || null,
    imageDesktop: String(formData.get("imageDesktop") || ""),
    imageMobile: String(formData.get("imageMobile") || "") || null,
    ctaLabel: String(formData.get("ctaLabel") || "") || null,
    ctaHref: String(formData.get("ctaHref") || "") || null,
    isActive: true,
  };
  if (id) {
    await prisma.banner.update({ where: { id }, data });
  } else {
    await prisma.banner.create({ data });
  }
  await logActivity({ userId: session.user.id, action: "UPSERT", entity: "Banner", entityId: id || undefined });
  revalidatePath("/");
  revalidatePath("/admin/banners");
}
