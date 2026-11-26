import ExcelJS from "exceljs";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Leads");
  sheet.columns = [
    { header: "Họ tên", key: "fullName", width: 24 },
    { header: "Điện thoại", key: "phone", width: 16 },
    { header: "Email", key: "email", width: 24 },
    { header: "Khu vực", key: "city", width: 18 },
    { header: "Loại", key: "type", width: 14 },
    { header: "Sản phẩm", key: "productName", width: 24 },
    { header: "Nhu cầu", key: "need", width: 20 },
    { header: "Trạng thái", key: "status", width: 16 },
    { header: "Ghi chú", key: "note", width: 30 },
    { header: "Thời gian", key: "createdAt", width: 22 },
  ];

  for (const lead of leads) {
    sheet.addRow({
      fullName: lead.fullName,
      phone: lead.phone,
      email: lead.email || "",
      city: lead.city || "",
      type: lead.type,
      productName: lead.productName || "",
      need: lead.need || "",
      status: lead.status,
      note: lead.note || "",
      createdAt: lead.createdAt.toISOString(),
    });
  }

  const buffer = await workbook.xlsx.writeBuffer();
  return new Response(buffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="leads-${Date.now()}.xlsx"`,
    },
  });
}
