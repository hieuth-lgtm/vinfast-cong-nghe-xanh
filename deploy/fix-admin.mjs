import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const email = (process.env.ADMIN_EMAIL || "admin@vinfastcongnghexanh.vn").toLowerCase();
const password = process.env.ADMIN_PASSWORD || "VfCnx@2026!ChangeMe";
const passwordHash = await bcrypt.hash(password, 10);

await prisma.user.upsert({
  where: { email },
  update: { passwordHash, name: "Quản trị viên", role: "ADMIN" },
  create: { email, passwordHash, name: "Quản trị viên", role: "ADMIN" },
});

console.log("Admin ready:", email);
await prisma.$disconnect();
