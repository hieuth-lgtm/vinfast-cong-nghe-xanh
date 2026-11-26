import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { formatVnd } from "@/lib/format";
import { deleteProductAction } from "@/app/admin/(panel)/products/actions";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { images: { take: 1 } },
    orderBy: { sortOrder: "asc" },
  });

  const statusLabels: Record<string, string> = {
    ACTIVE: "Đang bán",
    HIDDEN: "Ẩn",
    DISCONTINUED: "Ngừng kinh doanh",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">Sản phẩm</h1>
          <p className="text-neutral-500">Quản lý danh mục xe máy điện VinFast.</p>
        </div>
        <Link href="/admin/products/new" className="rounded-xl bg-[#1464f4] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0b4bcc]">
          Thêm xe mới
        </Link>
      </div>

      <Card>
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 text-left">
              <tr>
                <th className="px-4 py-3 font-medium text-neutral-700">Ảnh</th>
                <th className="px-4 py-3 font-medium text-neutral-700">Xe</th>
                <th className="px-4 py-3 font-medium text-neutral-700">Phân khúc</th>
                <th className="px-4 py-3 font-medium text-neutral-700">Giá</th>
                <th className="px-4 py-3 font-medium text-neutral-700">Trạng thái</th>
                <th className="px-4 py-3 font-medium text-neutral-700"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="relative h-12 w-12 rounded-xl overflow-hidden border border-neutral-200">
                      {product.images[0]?.url ? (
                        <Image src={product.images[0].url} alt={product.shortName} fill className="object-cover" />
                      ) : (
                        <div className="h-full w-full bg-neutral-100 flex items-center justify-center">
                          <span className="text-[10px] text-neutral-400">Không ảnh</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-neutral-900">{product.shortName}</td>
                  <td className="px-4 py-3 text-neutral-600">{product.category}</td>
                  <td className="px-4 py-3 font-medium text-neutral-900">{formatVnd(product.price)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={product.status === "ACTIVE" ? "success" : "outline"} className="text-xs">
                      {statusLabels[product.status] || product.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link href={`/admin/products/${product.id}`} className="text-[#1464f4] hover:text-[#0b4bcc]">
                        Sửa
                      </Link>
                      <form action={deleteProductAction} className="inline" onSubmit={(e) => {
                        if (!confirm("Bạn chắc chắn muốn xóa sản phẩm này?")) e.preventDefault();
                      }}>
                        <input type="hidden" name="id" value={product.id} />
                        <button className="text-red-600 hover:text-red-700" type="submit">
                          Xóa
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-neutral-500">
                    Chưa có sản phẩm nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

