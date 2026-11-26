"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { logActivity } from "@/lib/activity";
import { prisma } from "@/lib/prisma";

export async function updateLeadStatusAction(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "NEW");
  await prisma.lead.update({ where: { id }, data: { status } });
  await logActivity({
    userId: session.user.id,
    action: "UPDATE_STATUS",
    entity: "Lead",
    entityId: id,
    detail: status,
  });
  revalidatePath("/admin/leads");
}
