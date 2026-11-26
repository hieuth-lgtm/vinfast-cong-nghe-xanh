"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { logActivity } from "@/lib/activity";
import { prisma } from "@/lib/prisma";

export async function saveShowroomAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  const created = await prisma.showroom.create({
    data: {
      name: String(formData.get("name") || ""),
      address: String(formData.get("address") || ""),
      city: String(formData.get("city") || ""),
      phone: String(formData.get("phone") || "") || null,
      hours: String(formData.get("hours") || "") || null,
      isActive: true,
    },
  });
  await logActivity({ userId: session.user.id, action: "CREATE", entity: "Showroom", entityId: created.id });
  revalidatePath("/he-thong-cua-hang");
  revalidatePath("/admin/showrooms");
}
