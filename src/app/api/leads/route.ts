import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const leadSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  phone: z
    .string()
    .trim()
    .transform((value) => value.replace(/[\s.\-]/g, "").replace(/^\+84/, "0"))
    .refine((value) => /^0[0-9]{8,10}$/.test(value), "Số điện thoại không hợp lệ"),
  email: z.string().trim().email().optional().or(z.literal("")),
  city: z.string().trim().max(120).optional(),
  need: z.string().trim().max(200).optional(),
  note: z.string().trim().max(1000).optional(),
  type: z.enum(["CONSULT", "TEST_DRIVE", "QUOTE", "INSTALLMENT", "CAREER"]).default("CONSULT"),
  productId: z.string().optional(),
  productName: z.string().optional(),
  consent: z.literal(true),
});

const recentSubmissions = new Map<string, number>();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dữ liệu không hợp lệ" },
        { status: 400 },
      );
    }

    const data = {
      ...parsed.data,
      phone: parsed.data.phone.replace(/[\s.\-]/g, "").replace(/^\+84/, "0"),
    };
    const rateKey = data.phone;
    const now = Date.now();
    const last = recentSubmissions.get(rateKey) || 0;
    if (now - last < 60_000) {
      return NextResponse.json(
        { error: "Bạn vừa gửi yêu cầu. Vui lòng thử lại sau 1 phút." },
        { status: 429 },
      );
    }
    recentSubmissions.set(rateKey, now);

    const lead = await prisma.lead.create({
      data: {
        fullName: data.fullName,
        phone: data.phone,
        email: data.email || null,
        city: data.city || null,
        need: data.need || null,
        note: data.note || null,
        type: data.type,
        productId: data.productId || null,
        productName: data.productName || null,
        source: "website",
        status: "NEW",
      },
    });

    return NextResponse.json({ ok: true, id: lead.id });
  } catch {
    return NextResponse.json({ error: "Không lưu được yêu cầu." }, { status: 500 });
  }
}
