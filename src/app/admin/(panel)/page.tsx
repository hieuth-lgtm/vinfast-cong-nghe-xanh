import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [productCount, leadCount, newLeads, recentLeads] = await Promise.all([
    prisma.product.count(),
    prisma.lead.count(),
    prisma.lead.count({ where: { status: "NEW" } }),
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const stats = [
    { label: "Sản phẩm", value: productCount.toString(), icon: "M3 3v18h18V3H3zm2 16L2.038 7.548a2 2 0 013.476-3.476L5 5.618V6h4v2H6.418L9.48 9.48a2 2 0 012.828-2.828L13.686 5H17v2h-2v2.314c0 .612-.185 1.19-.512 1.692l-3.314 5z" },
    { label: "Khách hàng", value: leadCount.toString(), icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zm-7 4a5 5 0 11-10 0 5 5 0 0110 0z" },
    { label: "Lead mới", value: newLeads.toString(), icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", color: "text-[#1464f4]" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">Tổng quan</h1>
          <p className="text-neutral-500">Theo dõi hiệu suất hoạt động của đại lý.</p>
        </div>
        <Link href="/admin/products/new" className="rounded-xl bg-[#1464f4] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0b4bcc]">
          Thêm xe mới
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-500">{stat.label}</p>
                <p className="mt-1 text-3xl font-semibold text-neutral-900">{stat.value}</p>
              </div>
              <div className="flex shrink-0 items-center justify-center rounded-lg bg-neutral-100 p-3">
                <svg className={`h-6 w-6 ${stat.color ?? "text-neutral-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={stat.icon} /></svg>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-0">
        <div className="border-b border-neutral-200 px-5 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-neutral-900">Khách hàng mới nhất</h2>
          <Link href="/admin/leads" className="text-sm text-[#1464f4] hover:text-[#0b4bcc]">
            Xem tất cả
          </Link>
        </div>
        <div className="divide-y divide-neutral-100">
          {recentLeads.length ? (
            recentLeads.map((lead) => (
              <div key={lead.id} className="px-5 py-4 flex flex-wrap items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-3">
                  <div className="flex shrink-0 items-center justify-center rounded-full bg-neutral-100 p-2">
                    <svg className="h-4 w-4 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  </div>
                  <div>
                    <p className="font-medium text-neutral-900">{lead.fullName}</p>
                    <p className="text-neutral-500">{lead.phone}</p>
                  </div>
                </div>
                <Badge variant="outline">{lead.status}</Badge>
              </div>
            ))
          ) : (
            <div className="px-5 py-8 text-center">
              <p className="text-sm text-neutral-500">Chưa có khách hàng đăng ký.</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
