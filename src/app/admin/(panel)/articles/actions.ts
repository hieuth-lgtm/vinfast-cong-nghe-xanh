"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { logActivity } from "@/lib/activity";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/format";

export async function saveArticleAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  const title = String(formData.get("title") || "");
  const slug = slugify(String(formData.get("slug") || title));
  const data = {
    title,
    slug,
    excerpt: String(formData.get("excerpt") || ""),
    content: String(formData.get("content") || ""),
    category: String(formData.get("category") || "Tin tức"),
    published: true,
    publishedAt: new Date(),
  };
  await prisma.article.upsert({
    where: { slug },
    update: data,
    create: data,
  });
  await logActivity({ userId: session.user.id, action: "UPSERT", entity: "Article", detail: slug });
  revalidatePath("/tin-tuc");
  revalidatePath("/admin/articles");
}
