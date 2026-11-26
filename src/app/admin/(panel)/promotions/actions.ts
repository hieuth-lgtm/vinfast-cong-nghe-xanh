"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { logActivity } from "@/lib/activity";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/format";

export async function savePromotionAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  const title = String(formData.get("title") || "");
  const slug = slugify(String(formData.get("slug") || title));
  const data = {
    title,
    slug,
    summary: String(formData.get("summary") || ""),
    content: String(formData.get("content") || ""),
    discountNote: String(formData.get("discountNote") || "") || null,
    isActive: true,
  };
  await prisma.promotion.upsert({
    where: { slug },
    update: data,
    create: data,
  });
  await logActivity({ userId: session.user.id, action: "UPSERT", entity: "Promotion", detail: slug });
  revalidatePath("/uu-dai");
  revalidatePath("/admin/promotions");
}
