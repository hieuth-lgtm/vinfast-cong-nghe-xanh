"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { logActivity } from "@/lib/activity";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/format";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  return session;
}

export async function deleteProductAction(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") || "");
  await prisma.product.delete({ where: { id } });
  await logActivity({
    userId: session.user.id,
    action: "DELETE",
    entity: "Product",
    entityId: id,
  });
  revalidatePath("/admin/products");
  revalidatePath("/");
  revalidatePath("/xe-may-dien");
}

export async function saveProductAction(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "").trim();
  const shortName = String(formData.get("shortName") || "").trim() || name.replace(/^VinFast\s+/i, "");
  const slugInput = String(formData.get("slug") || "").trim();
  const slug = slugify(slugInput || shortName);
  const category = String(formData.get("category") || "pho-thong");
  const price = Number(formData.get("price") || 0);
  const originalPriceRaw = String(formData.get("originalPrice") || "");
  const originalPrice = originalPriceRaw ? Number(originalPriceRaw) : null;
  const tagline = String(formData.get("tagline") || "") || null;
  const badge = String(formData.get("badge") || "") || null;
  const rangeKm = String(formData.get("rangeKm") || "") || null;
  const maxSpeed = String(formData.get("maxSpeed") || "") || null;
  const battery = String(formData.get("battery") || "") || null;
  const trunk = String(formData.get("trunk") || "") || null;
  const chargingTime = String(formData.get("chargingTime") || "") || null;
  const description = String(formData.get("description") || "");
  const highlights = String(formData.get("highlights") || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
  const status = String(formData.get("status") || "ACTIVE");
  const imageUrl = String(formData.get("imageUrl") || "").trim();
  const colorsRaw = String(formData.get("colors") || "");
  const colors = colorsRaw
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item, index) => {
      const [hex, name, imageUrl] = item.split("|").map((part) => part.trim());
      return {
        hex,
        name: name || `Màu ${index + 1}`,
        imageUrl: imageUrl || null,
      };
    })
    .filter((item) => item.hex);
  const isNew = formData.get("isNew") === "on";
  const isBestseller = formData.get("isBestseller") === "on";
  const isFeatured = formData.get("isFeatured") === "on";

  if (!name || !slug || !price || !description) {
    throw new Error("Thiếu dữ liệu bắt buộc");
  }

  const payload = {
    name,
    shortName,
    slug,
    category,
    price,
    originalPrice,
    tagline,
    badge,
    rangeKm,
    maxSpeed,
    battery,
    trunk,
    chargingTime,
    description,
    highlights: JSON.stringify(highlights),
    status,
    isNew,
    isBestseller,
    isFeatured,
  };

  if (id) {
    await prisma.product.update({
      where: { id },
      data: payload,
    });
    await prisma.productImage.deleteMany({ where: { productId: id } });
    await prisma.productColor.deleteMany({ where: { productId: id } });
    await prisma.productSpec.deleteMany({ where: { productId: id } });
    if (imageUrl) {
      await prisma.productImage.create({
        data: { productId: id, url: imageUrl, alt: name, isPrimary: true },
      });
    }
    if (colors.length) {
      await prisma.productColor.createMany({
        data: colors.map((color, index) => ({
          productId: id,
          hex: color.hex,
          name: color.name,
          imageUrl: color.imageUrl,
          sortOrder: index,
        })),
      });
    }
    await prisma.productSpec.createMany({
      data: [
        { productId: id, label: "Tầm hoạt động", value: rangeKm || "—", groupName: "Vận hành", sortOrder: 0 },
        { productId: id, label: "Tốc độ tối đa", value: maxSpeed || "—", groupName: "Vận hành", sortOrder: 1 },
        { productId: id, label: "Pin", value: battery || "—", groupName: "Pin & sạc", sortOrder: 2 },
        { productId: id, label: "Thời gian sạc", value: chargingTime || "—", groupName: "Pin & sạc", sortOrder: 3 },
        { productId: id, label: "Dung tích cốp", value: trunk || "—", groupName: "Tiện ích", sortOrder: 4 },
      ],
    });
    await logActivity({ userId: session.user.id, action: "UPDATE", entity: "Product", entityId: id, detail: name });
    revalidatePath("/admin/products");
    revalidatePath(`/xe-may-dien/${slug}`);
    revalidatePath("/");
    redirect("/admin/products");
  }

  const created = await prisma.product.create({
    data: {
      ...payload,
      images: imageUrl
        ? { create: [{ url: imageUrl, alt: name, isPrimary: true }] }
        : undefined,
      colors: colors.length
        ? {
            create: colors.map((color, index) => ({
              hex: color.hex,
              name: color.name,
              imageUrl: color.imageUrl,
              sortOrder: index,
            })),
          }
        : undefined,
      specs: {
        create: [
          { label: "Tầm hoạt động", value: rangeKm || "—", groupName: "Vận hành", sortOrder: 0 },
          { label: "Tốc độ tối đa", value: maxSpeed || "—", groupName: "Vận hành", sortOrder: 1 },
          { label: "Pin", value: battery || "—", groupName: "Pin & sạc", sortOrder: 2 },
          { label: "Thời gian sạc", value: chargingTime || "—", groupName: "Pin & sạc", sortOrder: 3 },
          { label: "Dung tích cốp", value: trunk || "—", groupName: "Tiện ích", sortOrder: 4 },
        ],
      },
    },
  });

  await logActivity({ userId: session.user.id, action: "CREATE", entity: "Product", entityId: created.id, detail: name });
  revalidatePath("/admin/products");
  revalidatePath("/");
  revalidatePath("/xe-may-dien");
  redirect("/admin/products");
}
