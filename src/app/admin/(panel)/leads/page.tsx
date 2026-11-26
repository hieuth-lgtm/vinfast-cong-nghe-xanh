import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { updateLeadStatusAction } from "@/app/admin/(panel)/leads/actions";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

const statusLabels: Record<string, string> = {
  NEW: "Mới",
  RECEIVED: "Đã tiếp nhận",
  CONSULTING: "Đang tư vấn",
  TEST_DRIVE: "Đã hẹn lái thử",
  QUOTED: "Đã báo giá",
  WON: "Đã mua xe",
  LOST: "Không thành công",
};

const statusColors: Record<string, string> = {
  NEW: "text-neutral-600 border-neutral-200 bg-neutral-50",
  RECEIVED: "text-blue-600 border-blue-100 bg-blue-50",
  CONSULTING: "text-indigo-600 border-indigo-100 bg-indigo-50",
  TEST_DRIVE: "text-orange-600 border-orange-100 bg-orange-50",
  QUOTED: "text-purple-600 border-purple-100 bg-purple-50",
  WON: "text-emerald-600 border-emerald-100 bg-emerald-50",
  LOST: "text-red-600 border-red-100 bg-red-50",
};

export default async function AdminLeadsPage() {
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">Khách hàng</h1>
          <p className="text-neutral-500">Quản lý danh sách khách hàng và nhu cầu tư vấn.</p>
        </div>
        <a href="/api/admin/leads/export" className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50">
          Xuất Excel
        </a>
      </div>

      <Card>
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 text-left">
              <tr>
                <th className="px-4 py-3 font-medium text-neutral-700">Khách hàng</th>
                <th className="px-4 py-3 font-medium text-neutral-700">Nhu cầu</th>
                <th className="px-4 py-3 font-medium text-neutral-700">Trạng thái</th>
                <th className="px-4 py-3 font-medium text-neutral-700">Thời gian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {leads.map((lead) => (
                <tr key={lead.id} className="align-top hover:bg-neutral-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <p className="font-medium text-neutral-900">{lead.fullName}</p>
                      <p className="text-neutral-500">{lead.phone}</p>
                      {lead.city ? <p className="text-neutral-500">{lead.city}</p> : null}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="space-y-1">
                      <p className="text-neutral-600">{lead.type}</p>
                      <p className="text-neutral-500">{lead.productName || lead.need || "—"}</p>
                      {lead.note ? <p className="mt-1 text-neutral-500 text-xs line-clamp-2">{lead.note}</p> : null}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <form action={updateLeadStatusAction} className="flex items-center gap-2">
                      <input type="hidden" name="id" value={lead.id} />
                      <select name="status" defaultValue={lead.status} className="field !py-2">
                        {["NEW", "RECEIVED", "CONSULTING", "TEST_DRIVE", "QUOTED", "WON", "LOST"].map((s) => (
                          <option key={s} value={s}>
                            {statusLabels[s]}
                          </option>
                        ))}
                      </select>
                      <button className="text-[#1464f4] hover:text-[#0b4bcc] text-sm">Lưu</button>
                    </form>
                  </td>
                  <td className="px-4 py-3 text-neutral-500">
                    {new Date(lead.createdAt).toLocaleString("vi-VN")}
                  </td>
                </tr>
              ))}
              {!leads.length && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-neutral-500">
                    Chưa có khách hàng nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
      <p className="text-xs text-neutral-400">
        Tip: mở <Link href="/tu-van" className="text-[#1464f4] hover:text-[#0b4bcc] underline-offset-2">
          form tư vấn
        </Link>{" "}
        trên website để kiểm tra luồng lưu khách hàng.
      </p>
    </div>
  );
}
